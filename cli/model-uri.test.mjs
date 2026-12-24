// SPDX-License-Identifier: MIT
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse, resolve, litellmAliases, URI_RE } from "./model-uri.mjs";
import { normalizeLicense, weightsSuffixFor, checkLicenseConsistency } from "../tools/licenses.mjs";
import { carryOverV2Only, indexProvidersByCanonical, mergeSupplement, mergeV2Hosts, resolveNativeHosts } from "../tools/catalog.mjs";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const registry = JSON.parse(read("registry.json"));
const incompatible = JSON.parse(read("incompatible.json"));
const spec = read("SPEC.md");

// Section 8 of the spec: every backticked model URI in the examples is valid.
const examples = [...spec.slice(spec.indexOf("## 8. Examples"), spec.indexOf("## 9.")).matchAll(/`(model:[^`]+)`/g)].map((m) => m[1]);

test("every example in SPEC.md section 8 is valid", () => {
  assert.ok(examples.length > 20);
  for (const u of examples) assert.ok(parse(u), u);
});

test("invalid strings are rejected", () => {
  for (const u of ["Model:openai/text/core", "model://openai/text/core", "model:openai/text", "model:openai/text/mid", "model:openai/text/core-open-code", "model:openai/text/core/q4/35b", `model:openai/text/core:${"1".repeat(128)}`])
    assert.equal(parse(u), null, u);
});

test("size starts with a digit and quant with a letter, so one alone is unambiguous", () => {
  assert.equal(parse("model:alibaba/text/core-open/35b-a3b").size, "35b-a3b");
  assert.equal(parse("model:alibaba/text/core-open/mxfp4").quant, "mxfp4");
});

test("trillion-parameter sizes parse and unsupported size units are rejected", () => {
  assert.equal(parse("model:mistral/text/ultra/1t:4").size, "1t");
  assert.equal(parse("model:alibaba/text/ultra-weights/2.4t-a95b:3.8").size, "2.4t-a95b");
  assert.equal(parse("model:example/text/max/2.4t-a1.2t").size, "2.4t-a1.2t");
  assert.equal(parse("model:example/text/nano/500k"), null);
  assert.equal(parse("model:example/text/core/2.4g"), null);
});

test("URI_RE matches the reference regex in SPEC.md", () => {
  const m = spec.match(/Reference regex:\s*```text\s*([^\n]+)\s*```/);
  assert.ok(m, "Reference regex block not found in SPEC.md");
  assert.equal(new RegExp(m[1]).source, URI_RE.source);
});

test("all supported scopes and -rt combinations parse, unsupported scopes are rejected", () => {
  for (const s of ["text", "omni", "image", "video", "audio", "tts", "transcribe", "embed", "rerank", "decision", "timeseries"]) {
    assert.equal(parse(`model:example/${s}/core`)?.scope, s, s);
  }
  const omniRt = parse("model:openai/omni/core-rt:2.1");
  assert.equal(omniRt?.scope, "omni");
  assert.equal(omniRt?.special, "rt");
  const transcribeRt = parse("model:google/transcribe/core-rt:3.5");
  assert.equal(transcribeRt?.scope, "transcribe");
  assert.equal(transcribeRt?.special, "rt");
  for (const bad of ["speech", "stt", "realtime", "music", "forecast"]) {
    assert.equal(parse(`model:example/${bad}/core`), null, bad);
  }
});

test("non-standard publisher size notations are rejected as size", () => {
  assert.equal(parse("model:mistral/text/core-open/8x7b:0.1"), null);
  assert.equal(parse("model:meta/text/core-weights/17b-16e:4"), null);
  assert.equal(parse("model:google/text/light-weights/e4b/q4:4"), null);
  assert.equal(parse("model:google/text/light-weights/e4b:4")?.size, undefined);
});

test("special parses syntactically without colliding with access/weights, and registry rejects unregistered specials", () => {
  for (const sp of Object.keys(registry.specials)) {
    assert.equal(parse(`model:example/text/core-${sp}`)?.special, sp, sp);
  }
  const guard = parse("model:meta/text/core-guard-weights/12b:4@local");
  assert.equal(guard?.special, "guard");
  assert.equal(guard?.weights, "weights");
  assert.equal(guard?.size, "12b");
  assert.equal(guard?.version, "4");
  assert.equal(guard?.host, "local");
  const medical = parse("model:baichuan/text/core-medical-open/32b:2@local");
  assert.equal(medical?.special, "medical");
  assert.equal(medical?.weights, "open");
  assert.equal(medical?.size, "32b");
  assert.equal(medical?.version, "2");
  assert.equal(medical?.host, "local");
  const voiceclone = parse("model:xiaomi/tts/core-voiceclone:2.5");
  assert.equal(voiceclone?.scope, "tts");
  assert.equal(voiceclone?.special, "voiceclone");
  assert.equal(voiceclone?.version, "2.5");
  // Unregistered domains parse syntactically (SPEC.md rule 7) and do not eat access/weights keywords.
  const cyber = parse("model:example/text/ultra-cybersec-restricted");
  assert.equal(cyber?.special, "cybersec");
  assert.equal(cyber?.access, "restricted");
  const openmath = parse("model:example/text/core-openmath-open");
  assert.equal(openmath?.special, "openmath");
  assert.equal(openmath?.weights, "open");
  assert.equal(parse("model:example/text/core-open")?.special, undefined);
  assert.equal(parse("model:example/text/core-open")?.weights, "open");
  // Invalid special syntax (digits, uppercase, wrong suffix order) is still rejected by the parser.
  for (const bad of ["model:example/text/core-code2", "model:example/text/core-Code", "model:example/text/core-open-code", "model:example/text/core-restricted-code"]) {
    assert.equal(parse(bad), null, bad);
  }
  // Unregistered specials are flagged by the resolver against registry.specials.
  for (const unreg of ["fast", "thinking", "reasoning", "cybersec", "math"]) {
    const r = resolve(registry, `model:openai/text/core-${unreg}`);
    assert.equal(r.code, 1, unreg);
    assert.match(r.error, /unregistered special/, unreg);
  }
});

// A small registry, so these tests do not move when the real one is updated.
const e = (uri, current, native) => ({ uri, current, native });
const fixture = { entries: [
  e("model:p/text/core:2", true, { p: "p-2", bedrock: "p.p-2" }),
  e("model:p/text/core:1", false, { p: "p-1" }),
  e("model:p/text/light:1", false, { p: "p-light-1" }),
  e("model:p/text/core-open/35b-a3b/q4:2", true, { p: "p-q4" }),
] };

test("no version resolves to the current model and reports the pinned URI", () => {
  assert.deepEqual(resolve(fixture, "model:p/text/core"), { ok: true, uri: "model:p/text/core:2", native: "p-2" });
  assert.equal(resolve(fixture, "model:p/text/core:latest").uri, "model:p/text/core:2");
});

test("a version resolves to that release, current or not", () => {
  assert.equal(resolve(fixture, "model:p/text/core:1").native, "p-1");
  assert.equal(resolve(fixture, "model:p/text/core:9").code, 1);
});

test("a host picks its own native name and keeps the host in the pinned URI", () => {
  const r = resolve(fixture, "model:p/text/core@bedrock");
  assert.equal(r.uri, "model:p/text/core:2@bedrock");
  assert.equal(r.native, "p.p-2");
  assert.match(r.hint, /inference profile/);
});

test("an empty rung, an unserved host and an unknown host are not guessed", () => {
  assert.match(resolve(fixture, "model:p/text/max").error, /empty/);
  assert.match(resolve(fixture, "model:p/text/light").error, /only older releases/);
  assert.match(resolve(fixture, "model:p/text/core@azure").error, /unregistered host/);
  assert.match(resolve(fixture, "model:p/text/core:1@bedrock").error, /not served on bedrock/);
});

test("size and quant select their own slot", () => {
  assert.equal(resolve(fixture, "model:p/text/core-open/35b-a3b/q4").native, "p-q4");
  assert.equal(resolve(fixture, "model:p/text/core-open/35b-a3b/q8").code, 1);
});

test("local and edge resolve to the published weights repository", () => {
  const reg = { entries: [
    e("model:q/text/core-open/35b-a3b:3", true, { q: "q-3", huggingface: "Q/Q-3-35B-A3B" }),
    e("model:q/text/core-open/35b-a3b:2", false, { huggingface: "Q/Q-2-35B-A3B" }),
    e("model:q/text/core-open/35b-a3b/q4:3", true, { huggingface: "Q/Q-3-35B-A3B-Q4" }),
    e("model:q/text/light-weights:1", true, { q: "q-light" }),
    e("model:q/text/max:1", true, { q: "q-max" }),
  ] };
  assert.deepEqual(resolve(reg, "model:q/text/core-open/35b-a3b@local"), { ok: true, uri: "model:q/text/core-open/35b-a3b:3@local", native: "Q/Q-3-35B-A3B" });
  assert.equal(resolve(reg, "model:q/text/core-open/35b-a3b:2@edge").native, "Q/Q-2-35B-A3B");
  // A published quantisation wins; otherwise the weights as released, with a note.
  assert.equal(resolve(reg, "model:q/text/core-open/35b-a3b/q4@local").native, "Q/Q-3-35B-A3B-Q4");
  const mx = resolve(reg, "model:q/text/core-open/35b-a3b/mxfp4@local");
  assert.equal(mx.uri, "model:q/text/core-open/35b-a3b/mxfp4:3@local");
  assert.equal(mx.native, "Q/Q-3-35B-A3B");
  assert.match(mx.hint, /no mxfp4 release/);
  // Hosted quantisations are not guessed.
  assert.equal(resolve(reg, "model:q/text/core-open/35b-a3b/mxfp4@bedrock").code, 1);
  assert.match(resolve(reg, "model:q/text/light-weights@local").error, /no published weights repository/);
});

test("a closed model cannot be self-hosted", () => {
  for (const u of ["model:q/text/max@local", "model:q/text/max:1@edge", "model:q/text/core-restricted@local"]) {
    assert.equal(parse(u), null, u);
    const r = resolve(fixture, u);
    assert.equal(r.code, 2, u);
    assert.match(r.error, /closed model, no downloadable weights/, u);
  }
  assert.ok(parse("model:q/text/core-open@local"));
  assert.ok(parse("model:q/text/max@somehost"));
});

test("registry: local resolves for downloadable models", () => {
  assert.equal(resolve(registry, "model:baai/embed/core-open:m3@local").native, "BAAI/bge-m3");
  assert.equal(resolve(registry, "model:neoquasar/timeseries/core-finance-open:1@local").native, "NeoQuasar/Kronos-base");
  assert.equal(resolve(registry, "model:amazon/timeseries/core-open@local").native, "amazon/chronos-2");
  assert.equal(resolve(registry, "model:google/timeseries/core-open@local").native, "google/timesfm-2.5-200m-pytorch");
  assert.equal(resolve(registry, "model:google/timeseries/core-weights@local").native, "google/timesfm-3.0-pytorch");
  assert.equal(resolve(registry, "model:salesforce/timeseries/core-weights@local").native, "Salesforce/moirai-1.1-R-base");
  const qwen = resolve(registry, "model:alibaba/text/core-open/35b-a3b/mxfp4@local");
  assert.equal(qwen.ok, true, qwen.error);
  assert.match(qwen.uri, /^model:alibaba\/text\/core-open\/35b-a3b\/mxfp4:[0-9.]+@local$/);
  assert.equal(resolve(registry, "model:openai/text/core@local").code, 2);
});

test("a withdrawn release keeps its pinned URI and says no host serves it", () => {
  const reg = { entries: [{ uri: "model:example/decision/core:1", native: {}, current: false }] };
  assert.match(resolve(reg, "model:example/decision/core:1").error, /no longer served by any host/);
  assert.match(resolve(reg, "model:example/decision/core:1@vercel").error, /no longer served by any host/);
  assert.match(resolve(reg, "model:example/decision/core").error, /no current model/);
});

test("an over-long input is not echoed back", () => {
  assert.equal(resolve({ entries: [] }, "model:" + "a".repeat(500)).error, "not a valid model URI: longer than 128 characters");
});

test("derived models and invalid input are refused", () => {
  assert.equal(resolve(fixture, "model:p/text/core~x-ft").code, 1);
  assert.equal(resolve(fixture, "nope").code, 2);
});

// The real registry.
const slotOf = (uri) => uri.slice(0, uri.indexOf(":", 6));

test("registry: valid, unique, with evidence, tier source and native name", () => {
  const uris = registry.entries.map((x) => x.uri);
  assert.equal(new Set(uris).size, uris.length);
  assert.ok(registry.specials && typeof registry.specials === "object" && Object.keys(registry.specials).length >= 15);
  for (const x of registry.entries) {
    const g = parse(x.uri);
    assert.ok(g?.version, x.uri);
    if (g.special) assert.ok(g.special in registry.specials, `${x.uri} uses unregistered special: ${g.special}`);
    assert.match(x.evidence, /^https:\/\//, x.uri);
    assert.equal(x.tier_source, "registry");
    const hostKeys = Object.keys(x.native);
    assert.ok(hostKeys.length > 0 || !x.current, `${x.uri} is current but has no native hosts`);
    if (x.former_native) assert.ok(!x.current && !hostKeys.length, `${x.uri} has former_native but is still served`);
    for (const k of hostKeys) {
      assert.ok(k === g.publisher || /^[a-z][a-z0-9]*$/.test(k), `${x.uri} has invalid native key: ${k}`);
    }
    const lic = checkLicenseConsistency(g.weights, x.license);
    assert.equal(lic.ok, true, `${x.uri}: ${lic.error}`);
  }
});

test("registry: at most one current model per rung", () => {
  const cur = registry.entries.filter((x) => x.current).map((x) => slotOf(x.uri));
  assert.equal(new Set(cur).size, cur.length);
});

test("registry: every plain versioned text example of SPEC.md section 8 is there", () => {
  // Mythos is restricted to selected operators, so the registry does not list it; the spec keeps it as an example of the `restricted` suffix.
  const known = ["model:anthropic/text/ultra-restricted:5.2"];
  const wanted = examples.filter((u) => /^model:(openai|google|anthropic)\/text\/[a-z-]+:[0-9.]+$/.test(u) && !known.includes(u));
  assert.ok(wanted.length >= 10);
  for (const u of wanted) assert.ok(registry.entries.some((x) => x.uri === u), `${u} is in the spec but not in the registry`);
});

test("every example of SPEC.md section 8 resolves, except the illustrative rows", () => {
  // The spec names them under the table: the `example` publisher, `-restricted` / `-internal` models and derivations.
  const wanted = examples.filter((u) => {
    const g = parse(u);
    return g.publisher !== "example" && !g.access && !g.kind;
  });
  assert.ok(wanted.length >= 30);
  for (const u of wanted) assert.equal(resolve(registry, u).ok, true, `${u} does not resolve`);
});

test("the cross-publisher switch table resolves, and the empty rung reports itself", () => {
  for (const p of ["openai", "google", "anthropic"])
    for (const t of ["ultra", "core"]) assert.equal(resolve(registry, `model:${p}/text/${t}`).ok, true, `${p} ${t}`);
  assert.match(resolve(registry, "model:google/text/nano").error, /only older releases/);
});

test("litellm aliases: pinned URIs for every eligible entry, version-less ones for current models, file up to date", () => {
  const yaml = litellmAliases(registry);
  const names = [...yaml.matchAll(/model_name: "([^"]+)"/g)].map((m) => m[1]);
  const eligible = registry.entries.filter((x) => {
    const pub = parse(x.uri).publisher;
    return ["anthropic", "openai", "google", "xai"].includes(pub) && Boolean(x.native[pub]);
  });
  assert.equal(names.length, eligible.length + eligible.filter((x) => x.current).length);
  assert.equal(new Set(names).size, names.length);
  assert.equal(yaml.includes("/undefined"), false);
  assert.ok(yaml.includes('model_name: "model:anthropic/text/core"\n    litellm_params:\n      model: "anthropic/claude-sonnet-5-6"'));
  assert.equal(read("aliases/litellm.yaml"), yaml);
});

const INCOMPATIBLE_REASONS = [
  "rolling-alias",
  "opaque-size",
  "parameter-split",
  "slot-collision",
  "unmapped-special",
  "unmapped-scope",
  "missing-evidence",
];

function validateIncompatible(doc, reg) {
  assert.ok(typeof doc?.spec === "string" && doc.spec.length > 0, "spec is required");
  assert.match(doc.updated, /^\d{4}-\d{2}-\d{2}$/, "updated must be YYYY-MM-DD");
  assert.equal(doc.license, "CC0-1.0");
  assert.ok(typeof doc.note === "string" && doc.note.trim().length > 0, "note is required");
  assert.ok(Array.isArray(doc.entries), "entries must be an array");

  const registered = new Set();
  for (const e of reg.entries) {
    const pub = parse(e.uri)?.publisher;
    if (pub && e.native?.[pub]) registered.add(`${pub}/${e.native[pub]}`);
  }

  const seenIds = new Set();
  for (const entry of doc.entries) {
    assert.match(entry.id, /^[^/\s]+\/[^/\s]+$/, `invalid id: ${entry.id}`);
    assert.ok(!seenIds.has(entry.id), `duplicate id: ${entry.id}`);
    seenIds.add(entry.id);
    assert.match(entry.publisher, /^[a-z][a-z0-9-]*$/, `invalid publisher: ${entry.publisher}`);
    if ("name" in entry && entry.name !== undefined) {
      assert.ok(typeof entry.name === "string" && entry.name.trim().length > 0, `invalid name: ${entry.id}`);
    }
    assert.ok(INCOMPATIBLE_REASONS.includes(entry.reason), `invalid reason: ${entry.reason}`);
    assert.ok(typeof entry.detail === "string" && entry.detail.trim().length > 0, `missing detail: ${entry.id}`);
    assert.match(entry.evidence, /^https:\/\//, `evidence must be https: ${entry.id}`);
    if (entry.reason === "slot-collision" || entry.reason === "parameter-split") {
      assert.ok(typeof entry.conflicts_with === "string" && entry.conflicts_with.length > 0, `missing conflicts_with: ${entry.id}`);
    }
    if (entry.conflicts_with !== undefined) {
      assert.ok(parse(entry.conflicts_with) !== null, `invalid conflicts_with URI: ${entry.conflicts_with}`);
    }
    const slug = entry.id.split("/")[1];
    assert.ok(!registered.has(entry.id) && !registered.has(`${entry.publisher}/${slug}`), `overlap with registry.json: ${entry.id}`);
  }
}

test("incompatible.json conforms to SPEC.md section 5.1 and is mutually exclusive with registry.json", () => {
  const sec51 = spec.slice(spec.indexOf("### 5.1 Incompatible models"), spec.indexOf("## 6."));
  const specReasons = [...sec51.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
  assert.deepEqual(specReasons, INCOMPATIBLE_REASONS);
  validateIncompatible(incompatible, registry);
});

test("validateIncompatible accepts valid entries and rejects schema or overlap errors", () => {
  const baseDoc = (entries) => ({
    spec: "0.3.0",
    updated: "2026-11-28",
    license: "CC0-1.0",
    note: "Test incompatible registry",
    entries,
  });
  const opaque = {
    id: "google/gemma-4-E4B-it",
    publisher: "google",
    name: "Gemma 4 E4B IT",
    reason: "opaque-size",
    detail: "Proprietary effective-parameter label.",
    evidence: "https://huggingface.co/google/gemma-4-E4B-it",
  };
  const split = {
    id: "xai/grok-4.20-0309-non-reasoning",
    publisher: "xai",
    reason: "parameter-split",
    conflicts_with: "model:xai/text/core:4.20",
    detail: "Reasoning toggle exposed as a separate model ID.",
    evidence: "https://models.dev",
  };
  validateIncompatible(baseDoc([opaque, split]), registry);

  assert.throws(() => validateIncompatible(baseDoc([{ ...opaque, reason: "bad-reason" }]), registry), /invalid reason/);
  assert.throws(() => validateIncompatible(baseDoc([{ ...split, conflicts_with: undefined }]), registry), /missing conflicts_with/);
  assert.throws(() => validateIncompatible(baseDoc([{ ...opaque, reason: "slot-collision" }]), registry), /missing conflicts_with/);
  assert.throws(() => validateIncompatible(baseDoc([{ ...split, conflicts_with: "not-a-uri" }]), registry), /invalid conflicts_with URI/);
  assert.throws(() => validateIncompatible(baseDoc([opaque, opaque]), registry), /duplicate id/);
  assert.throws(() => validateIncompatible(baseDoc([{ ...opaque, id: "anthropic/claude-sonnet-5-5", publisher: "anthropic" }]), registry), /overlap with registry\.json/);
});

test("license normalization and strict OSI boundary (-open vs -weights)", () => {
  assert.equal(normalizeLicense("Apache 2.0"), "Apache-2.0");
  assert.equal(normalizeLicense("apache-2.0"), "Apache-2.0");
  assert.equal(normalizeLicense("MIT License"), "MIT");
  assert.equal(normalizeLicense("AGPL-3.0"), "AGPL-3.0-only");
  assert.equal(normalizeLicense("mrl"), "Mistral Research License");
  assert.equal(normalizeLicense("mnpl"), "Mistral AI Non-Production License");
  assert.equal(normalizeLicense("llama4"), "Llama 4 Community License");
  assert.equal(normalizeLicense("llama3.2"), "Llama 3.2 Community License");
  assert.equal(normalizeLicense("llama3.1"), "Llama 3.1 Community License");
  assert.equal(normalizeLicense("llama3.3"), "Llama 3.3 Community License");
  assert.equal(normalizeLicense("modified-mit"), "Modified MIT");
  for (const osi of ["Apache 2.0", "apache-2.0", "MIT License", "AGPL-3.0"]) {
    assert.equal(weightsSuffixFor(osi), "open", osi);
  }
  for (const hfShort of ["mrl", "mnpl", "llama4", "llama3.2", "llama3.1", "llama3.3", "modified-mit"]) {
    assert.equal(weightsSuffixFor(hfShort), "weights", hfShort);
  }

  for (const nonOsi of [
    "Modified MIT",
    "OpenMDW-1.1",
    "CC-BY-NC-4.0",
    "CC-BY-4.0",
    "Gemma",
    "Gemma Terms of Use",
    "Llama 4 Community License",
    "Nace.AI Open RAIL-M",
    "DeepSeek Model License",
    "nvidia-open-model-license",
    "LFM Open License v1.0",
    "Muse Model License",
    "qwen-research",
    "qwen3.8-max",
    "MiniMax H3 Community License Agreement",
  ]) {
    assert.equal(weightsSuffixFor(nonOsi), "weights", nonOsi);
  }

  assert.equal(weightsSuffixFor("proprietary"), undefined);
  for (const missing of ["", "  ", null, undefined, "other", "Unknown", "none", "unspecified"]) {
    assert.equal(weightsSuffixFor(missing), null, String(missing));
  }

  assert.equal(checkLicenseConsistency("open", "Apache-2.0").ok, true);
  assert.equal(normalizeLicense("mit-and-apache-2.0"), "MIT AND Apache-2.0");
  assert.equal(weightsSuffixFor("MIT AND Apache-2.0"), "open");
  assert.equal(weightsSuffixFor("MIT AND CC-BY-NC-4.0"), "weights");
  assert.equal(checkLicenseConsistency("open", "MIT AND Apache-2.0").ok, true);
  assert.equal(checkLicenseConsistency("weights", "MIT AND Apache-2.0").ok, false);
  assert.equal(checkLicenseConsistency("weights", "Modified MIT").ok, true);
  assert.equal(checkLicenseConsistency("weights", "OpenMDW-1.1").ok, true);
  assert.equal(checkLicenseConsistency(undefined, "proprietary").ok, true);

  assert.equal(checkLicenseConsistency("open", "Modified MIT").ok, false);
  assert.equal(checkLicenseConsistency("open", "OpenMDW-1.1").ok, false);
  assert.equal(checkLicenseConsistency("open", "Apache 2.0").ok, false);
  assert.equal(checkLicenseConsistency("weights", "Apache-2.0").ok, false);
  assert.equal(checkLicenseConsistency("weights", "proprietary").ok, false);
  assert.equal(checkLicenseConsistency(undefined, "MIT").ok, false);

  assert.equal(normalizeLicense("glm-5.4"), "GLM-5.4 License");
  assert.equal(normalizeLicense("mistral ecosystem open weight license"), "Mistral Ecosystem Open-Weight License");
  assert.equal(normalizeLicense("tencent-hy-license"), "Tencent Hy License, Version 1.0");
  assert.equal(checkLicenseConsistency(undefined, "proprietary", true).ok, false);
  assert.equal(checkLicenseConsistency("open", "MIT", false).ok, false);
  assert.equal(checkLicenseConsistency("weights", "GLM-5.4 License", true).ok, true);
  assert.equal(checkLicenseConsistency(undefined, "proprietary", false).ok, true);
});

test("--fetch carries over classified models that went v2-only, and refuses ones that left v2 too", () => {
  const lab = { name: "X", release_date: "2026-01-01" };
  const previous = {
    models: { "x/tts": lab, "x/gone": lab },
    providers: { "x-plan": { name: "X plan", models: { tts: { canonical_model_id: "x/tts" }, gone: { canonical_model_id: "x/gone" } } } },
  };
  const v2 = { x: { models: { tts: { canonical_id: "x/tts" } } } };
  const fresh = { models: {}, providers: {} };
  assert.deepEqual(carryOverV2Only(fresh, previous, ["x/tts"], v2), ["x/tts"]);
  assert.equal(fresh.models["x/tts"], lab);
  assert.deepEqual(Object.keys(fresh.providers["x-plan"].models), ["tts"]);
  assert.throws(() => carryOverV2Only({ models: {}, providers: {} }, previous, ["x/gone"], v2), /not in the v2 API/);
  const freshWithdrawn = { models: {}, providers: {} };
  assert.deepEqual(carryOverV2Only(freshWithdrawn, previous, ["x/gone"], v2, new Set(["x/gone"])), ["x/gone"]);
  assert.equal(freshWithdrawn.models["x/gone"], lab);
  assert.deepEqual(freshWithdrawn.providers, {});
  const v2Late = { x: { name: "X", models: { rt: { name: "RT", canonical_id: "x/rt", release_date: "2026-07-06", open_weights: false } } } };
  const fresh2 = { models: {}, providers: {} };
  assert.deepEqual(carryOverV2Only(fresh2, previous, ["x/rt"], v2Late), ["x/rt"]);
  assert.equal(fresh2.models["x/rt"].release_date, "2026-07-06");
  assert.equal(fresh2.providers.x.models.rt.canonical_model_id, "x/rt");
});

test("mergeV2Hosts recovers v2-only provider hosts for hostless v1 models without clobbering existing v1 entries", () => {
  const existing = { id: "x/other", name: "Other", canonical_model_id: "x/other" };
  const fresh = {
    models: { "google/veo-3.1": {}, "x/absent": {} },
    providers: { openrouter: { id: "openrouter", name: "OpenRouter", models: { "x/other": existing } } },
  };
  const v2 = {
    openrouter: {
      name: "OpenRouter",
      models: {
        "google/veo-3.1": { name: "Veo 3.1", canonical_id: "google/veo-3.1" },
        "x/other": { name: "Ignored", canonical_id: "x/other" },
      },
    },
  };
  assert.deepEqual(mergeV2Hosts(fresh, ["google/veo-3.1", "x/absent"], v2), ["google/veo-3.1"]);
  assert.equal(fresh.providers.openrouter.models["x/other"], existing);
  assert.deepEqual(fresh.providers.openrouter.models["google/veo-3.1"], {
    id: "google/veo-3.1",
    name: "Veo 3.1",
    canonical_model_id: "google/veo-3.1",
  });
});

test("the host fallback never picks a publisher ID that is classified incompatible", () => {
  const catalog = { models: {}, providers: { unbiased: { models: { pareto: { canonical_model_id: "unbiased/pareto-26.10" } } } } };
  const byCanonical = indexProvidersByCanonical(catalog);
  assert.deepEqual(resolveNativeHosts(catalog, byCanonical, "unbiased/pareto-26.10", "unbiased", new Set(["unbiased/pareto"])), {});
  assert.deepEqual(resolveNativeHosts(catalog, byCanonical, "unbiased/pareto-26.10", "unbiased"), { unbiased: "pareto" });
});

test("first-party lookup prefers an unlinked direct slug over a non-exact canonical hit", () => {
  const catalog = {
    models: {},
    providers: {
      google: {
        models: {
          "gemini-pro-latest": { canonical_model_id: "google/gemini-3.1-pro-preview" },
          "gemini-3.1-pro-preview": {},
        },
      },
    },
  };
  assert.deepEqual(
    resolveNativeHosts(catalog, indexProvidersByCanonical(catalog), "google/gemini-3.1-pro-preview", "google"),
    { google: "gemini-3.1-pro-preview" },
  );

  // If the direct slug is mapped to a different canonical model, keep the canonical hit.
  catalog.providers.google.models["gemini-3.1-pro-preview"].canonical_model_id = "google/other-model";
  assert.deepEqual(
    resolveNativeHosts(catalog, indexProvidersByCanonical(catalog), "google/gemini-3.1-pro-preview", "google"),
    { google: "gemini-pro-latest" },
  );
});

test("first-party lookup prefers pinned IDs over shorter -latest rolling aliases", () => {
  const catalog = {
    models: {},
    providers: {
      acme: {
        models: {
          "foo-latest": { canonical_model_id: "acme/foo-v1" },
          "foo-2026-01-01": { canonical_model_id: "acme/foo-v1" },
        },
      },
    },
  };
  assert.deepEqual(
    resolveNativeHosts(catalog, indexProvidersByCanonical(catalog), "acme/foo-v1", "acme"),
    { acme: "foo-2026-01-01" },
  );

  delete catalog.providers.acme.models["foo-2026-01-01"];
  assert.deepEqual(
    resolveNativeHosts(catalog, indexProvidersByCanonical(catalog), "acme/foo-v1", "acme"),
    { acme: "foo-latest" },
  );
});

test("first-party lookup prefers active IDs over shorter deprecated aliases", () => {
  const catalog = {
    models: {},
    providers: {
      acme: {
        models: {
          "foo-old": { canonical_model_id: "acme/foo-v2", status: "deprecated" },
          "foo-current": { canonical_model_id: "acme/foo-v2" },
        },
      },
    },
  };
  assert.deepEqual(
    resolveNativeHosts(catalog, indexProvidersByCanonical(catalog), "acme/foo-v2", "acme"),
    { acme: "foo-current" },
  );
});

test("first-party lookup prefers the pinned ID and drops an alias moved to another registered model", () => {
  const catalog = {
    models: {},
    providers: {
      acme: {
        models: {
          "foo-max": { canonical_model_id: "acme/foo-max-v2" },
          "foo-max-v2.0": { canonical_model_id: "acme/foo-max-v2" },
        },
      },
    },
  };
  const byCanonical = indexProvidersByCanonical(catalog);
  assert.deepEqual(resolveNativeHosts(catalog, byCanonical, "acme/foo-max-v2", "acme"), { acme: "foo-max-v2.0" });
  const registered = new Set(["acme/foo-max", "acme/foo-max-v2"]);
  assert.deepEqual(resolveNativeHosts(catalog, byCanonical, "acme/foo-max", "acme", null, registered), {});
  // a moved alias whose new owner is only a skipped snapshot duplicate stays with the old model
  assert.deepEqual(resolveNativeHosts(catalog, byCanonical, "acme/foo-max", "acme", null, new Set(["acme/foo-max"])), { acme: "foo-max" });
});

test("mergeSupplement adds local models without mutating upstream and rejects upstream duplicates", () => {
  const upstream = { models: { "a/m1": { id: "a/m1" } }, providers: {} };
  const merged = mergeSupplement(upstream, { models: { "b/m2": { id: "b/m2" } }, providers: {} });
  assert.deepEqual(Object.keys(upstream.models), ["a/m1"]);
  assert.deepEqual(Object.keys(merged.models).sort(), ["a/m1", "b/m2"]);
  assert.throws(() => mergeSupplement(upstream, { models: { "a/m1": { id: "a/m1" } }, providers: {} }), /now in the upstream catalogue/);
});
