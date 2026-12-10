# 1. An explicit `preview` field on every registry entry

- Status: proposed
- Date: 2026-12-10
- Discussion: [modeluri/spec#3](https://github.com/modeluri/spec/issues/3)

## Context

Clients that follow unversioned model URIs need to know whether a release is a preview, so they can choose between GA-only and preview-allowed tracking. Today the registry does not record it. Clients guess from markers such as `preview`, `exp` or `beta` in the version or the native ID, and the guess fails both ways:

- Some previews carry no marker. SubQ Savant 1.4 (`model:subquadratic/text/core:1.4`, native `subq-savant-1.4`) is labelled "Preview" in Subquadratic's documentation, so in GA-only mode a marker check lets it through as GA.
- Some markers only exist in the version string, such as `1preview` or `3.2.exp`, and the version is the publisher's own release number (`SPEC.md` 3.6), not a status field.

A client that caches registry snapshots also has to tell "not a preview" apart from "this snapshot predates the field".

`SPEC.md` §10 asks whether research previews should have their own access value.

## Decision

1. Every entry in `registry.json` has a required boolean field `preview`: `true` when the publisher labels the release a preview, experimental, alpha or beta (`-exp` releases included), `false` otherwise. Leaving the field out is never a way of saying `false`, so if `preview` is missing, the client is reading a snapshot from before this decision.
2. Preview status is registry data, not part of the identifier. It gets no access value and no URI suffix. A publisher can move the same release from preview to GA without changing its native ID, and a pinned URI never changes (rule 2). The field can do that, a suffix cannot. This answers the access question in `SPEC.md` §10 with "no".
3. `preview` does not change what `current` means. A preview can hold its slot, as 8 previews already do (for example `model:google/text/core-research:2026.04`), and the resolver does not filter it out. Excluding previews is up to the client, which now does it with the field instead of a heuristic. A GA-only client may then find no GA model on a rung whose current model is a preview.
4. The field comes from the classification table: each item in `tools/classification.mjs` has its own `preview` value, and `tools/supplement.json` entries go through the same table. The publisher's own label decides. `evidence` must show it when `preview` is `true` and the version or native ID carries no marker.
5. The build in `tools/build-registry.mjs` rejects an item without `preview`. It also rejects `preview: false` on an item whose version or native ID contains `preview`, `exp`, `experimental`, `alpha` or `beta` as a separate token: delimited by `-`, `_`, `.`, a digit or the start or end of the string (as in `1preview` or `v3.2-exp`), and matched in a native ID only after the organisation prefix before `/` is removed. Plain substring matching is not enough, because it flags `aya-expanse` and the Hugging Face organisation `Aleph-Alpha`.

## Backfill

The existing items get the field in one pull request:

1. Mark as candidates every item whose version or native IDs carry one of the markers above (21 of 738 entries at the time of writing), and every item a models.dev provider lists with `status: "alpha"` or `"beta"`. That status belongs to the host's listing, not to the publisher's label, so it only suggests where to look: it does catch SubQ Savant 1.4.
2. Check each candidate against the publisher's documentation and set the final value.
3. Set `preview: false` on everything else.
4. In the same pull request, add the field to the entry list and the example in `SPEC.md` §5, and remove the access question from §10.

## Consequences

- Clients can drop their marker heuristics, and GA-only tracking no longer lets unmarked previews through.
- Classifying a model takes one more judgement, and the field goes stale when a publisher promotes a preview to GA without a new release. Keeping it up to date belongs with the snapshot refreshes, like `current`.
- Older snapshots stay readable: clients treat a missing field as "unknown", not as GA.
