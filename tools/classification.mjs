// SPDX-License-Identifier: CC0-1.0
// Classification table mapping models.dev canonical IDs to Model URIs, incompatible entries, or skipped out-of-scope records.
// Tiers are assigned under SPEC.md section 3.2 and frozen at release; rebuilt deterministically by tools/build-registry.mjs.

// Controlled vocabulary of registered `special` suffixes (SPEC.md sections 3.3 and 5).
// A value is added only when at least one real published model needs it to avoid colliding with the general lineup.
export const SPECIALS = {
  code: "Published as specialised for code.",
  rt: "Real-time streaming or duplex interaction (such as live voice on omni or streaming speech-to-text on transcribe).",
  base: "Pre-trained weights without instruction tuning.",
  guard: "Safety, content moderation or prompt-injection guardrails.",
  ocr: "Document optical character recognition and layout extraction.",
  translate: "Dedicated machine translation.",
  research: "Autonomous multi-step deep research and report synthesis.",
  gui: "Graphical user interface grounding and control (desktop computer use, browser automation and mobile device agents).",
  robotics: "Embodied robotics reasoning and physical-world control.",
  roleplay: "Character-driven dialogue and interactive roleplay.",
  medical: "Clinical, healthcare and biomedical specialisation.",
  finance: "Financial analysis, markets and accounting specialisation.",
  legal: "Legal reasoning, statutory analysis and compliance specialisation.",
  voiceclone: "Voice cloning from a reference speaker sample (on tts).",
  voicedesign: "Generating a synthetic voice from a text description (on tts).",
};

export const CLASSIFICATION = [
  {
    "id": "ai21/jamba-mini",
    "uri": "model:ai21/text/light-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ai21labs/AI21-Jamba2-Mini",
    "current": true
  },
  {
    "id": "ai21/jamba-large",
    "uri": "model:ai21/text/ultra-weights:1.7",
    "license": "Jamba Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ai21labs/AI21-Jamba-Large-1.7",
    "current": true
  },
  {
    "id": "aion-labs/aion-2.0",
    "uri": "model:aion-labs/text/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/aion-labs/aion-2.0.toml",
    "current": false
  },
  {
    "id": "aion-labs/aion-3.0",
    "uri": "model:aion-labs/text/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/aion-labs/aion-3.0.toml",
    "current": true
  },
  {
    "id": "aion-labs/aion-3.0-mini",
    "uri": "model:aion-labs/text/light:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/aion-labs/aion-3.0-mini.toml",
    "current": true
  },
  {
    "id": "aleph-alpha/bienenelfe-1.1",
    "uri": "model:aleph-alpha/text/core-open/75b-a3.44b:1.1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Aleph-Alpha/Bienenelfe-1.1",
    "current": true
  },
  {
    "id": "aleph-alpha/bienenelfe-1",
    "uri": "model:aleph-alpha/text/core-open/78b-a3.46b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Aleph-Alpha/Bienenelfe-1",
    "current": false
  },
  {
    "id": "alibaba/qwen3-embedding-8b",
    "uri": "model:alibaba/embed/core-open/8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Embedding-8B",
    "current": true
  },
  {
    "id": "alibaba/qwen-image-2.1",
    "uri": "model:alibaba/image/core-weights:2.1",
    "license": "Qwen Research License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen-Image-2.1",
    "current": true
  },
  {
    "id": "alibaba/qwen-omni-turbo",
    "uri": "model:alibaba/omni/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-omni-turbo.toml",
    "current": false,
    "former_native": { "alibaba": "qwen-omni-turbo" }
  },
  {
    "id": "alibaba/qwen3.5-omni-plus",
    "uri": "model:alibaba/omni/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ab07b625f13090b0f9c77d846d073b86796082d9/models/alibaba/qwen3.5-omni-plus.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-omni-flash",
    "uri": "model:alibaba/omni/light:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ab07b625f13090b0f9c77d846d073b86796082d9/models/alibaba/qwen3.5-omni-flash.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen3-reranker-8b",
    "uri": "model:alibaba/rerank/core-open/8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Reranker-8B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-35b-a3b-base",
    "uri": "model:alibaba/text/core-base-open/35b-a3b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-35B-A3B-Base",
    "current": true
  },
  {
    "id": "alibaba/qwen3-coder-next",
    "uri": "model:alibaba/text/core-code-open:3.next",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Coder-Next",
    "current": true
  },
  {
    "id": "alibaba/qwen2.5-coder-32b-instruct",
    "uri": "model:alibaba/text/core-code-open/32b:2.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct",
    "current": true
  },
  {
    "id": "alibaba/qwen3-coder-plus",
    "uri": "model:alibaba/text/core-code:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3-coder-plus.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.5-27b",
    "uri": "model:alibaba/text/core-open/27b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-27B",
    "current": false
  },
  {
    "id": "alibaba/qwen3.6-27b",
    "uri": "model:alibaba/text/core-open/27b:3.6",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.6-27B",
    "current": false
  },
  {
    "id": "alibaba/qwen3.8-27b",
    "uri": "model:alibaba/text/core-open/27b:3.8",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.8-27B",
    "current": true
  },
  {
    "id": "alibaba/qwen3-32b",
    "uri": "model:alibaba/text/core-open/32b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-32B",
    "current": false
  },
  {
    "id": "alibaba/qwen3.5-35b-a3b",
    "uri": "model:alibaba/text/core-open/35b-a3b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-35B-A3B",
    "current": false
  },
  {
    "id": "alibaba/qwen3.6-35b-a3b",
    "uri": "model:alibaba/text/core-open/35b-a3b:3.6",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.6-35B-A3B",
    "current": false
  },
  {
    "id": "alibaba/qwen4-35b-a3b",
    "uri": "model:alibaba/text/core-open/35b-a3b:4",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
    "current": true
  },
  {
    "id": "alibaba/qwen-mt-plus",
    "uri": "model:alibaba/text/core-translate:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-mt-plus.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen3-vl-plus",
    "uri": "model:alibaba/text/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3-vl-plus.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.5-plus",
    "uri": "model:alibaba/text/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.5-plus.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.6-plus",
    "uri": "model:alibaba/text/core:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.6-plus.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.7-plus",
    "uri": "model:alibaba/text/core:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.7-plus.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-122b-a10b",
    "uri": "model:alibaba/text/high-open/122b-a10b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-122B-A10B",
    "current": false
  },
  {
    "id": "alibaba/qwen3-next-80b-a3b-instruct",
    "uri": "model:alibaba/text/high-open/80b-a3b:3.next",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct",
    "current": false
  },
  {
    "id": "alibaba/qwen2-5-vl-72b-instruct",
    "uri": "model:alibaba/text/high-weights/72b:2.5",
    "license": "Qwen License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-9b-base",
    "uri": "model:alibaba/text/light-base-open/9b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-9B-Base",
    "current": true
  },
  {
    "id": "alibaba/qwen3-coder-30b-a3b-instruct",
    "uri": "model:alibaba/text/light-code-open/30b-a3b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct",
    "current": false
  },
  {
    "id": "alibaba/qwen3-coder-flash",
    "uri": "model:alibaba/text/light-code:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3-coder-flash.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3-30b-a3b",
    "uri": "model:alibaba/text/light-open/30b-a3b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-30B-A3B",
    "current": false
  },
  {
    "id": "alibaba/qwen3-30b-a3b-instruct-2507",
    "uri": "model:alibaba/text/light-open/30b-a3b:3.2507",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507",
    "current": true
  },
  {
    "id": "alibaba/qwen2.5-7b-instruct",
    "uri": "model:alibaba/text/light-open/7b:2.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct",
    "current": true
  },
  {
    "id": "alibaba/qwen3-8b",
    "uri": "model:alibaba/text/light-open/8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-8B",
    "current": false
  },
  {
    "id": "alibaba/qwen3-14b",
    "uri": "model:alibaba/text/light-open/14b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-14B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-9b",
    "uri": "model:alibaba/text/light-open/9b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-9B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.8-flash-next",
    "uri": "model:alibaba/text/light-weights/125b-a6b:3.8",
    "license": "Qwen Community License 1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.8-Flash-Next",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-flash",
    "uri": "model:alibaba/text/light:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.5-flash.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.6-flash",
    "uri": "model:alibaba/text/light:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.6-flash.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.7-flash",
    "uri": "model:alibaba/text/light:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.7-flash.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.8-flash",
    "uri": "model:alibaba/text/light:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.8-flash.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen3-coder-480b-a35b-instruct",
    "uri": "model:alibaba/text/ultra-code-open/480b-a35b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct",
    "current": false
  },
  {
    "id": "alibaba/qwen3-235b-a22b",
    "uri": "model:alibaba/text/ultra-open/235b-a22b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-235B-A22B",
    "current": false
  },
  {
    "id": "alibaba/qwen3-235b-a22b-instruct-2507",
    "uri": "model:alibaba/text/ultra-open/235b-a22b:3.2507",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-397b-a17b",
    "uri": "model:alibaba/text/ultra-open/397b-a17b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-397B-A17B",
    "current": false
  },
  {
    "id": "alibaba/qwen3.8-2.4t-a95b",
    "uri": "model:alibaba/text/ultra-weights/2.4t-a95b:3.8",
    "license": "Qwen3.8-Max License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B",
    "current": true
  },
  {
    "id": "alibaba/qwen3-max",
    "uri": "model:alibaba/text/ultra:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3-max.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.6-max-preview",
    "uri": "model:alibaba/text/ultra:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.6-max-preview.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.7-max",
    "uri": "model:alibaba/text/ultra:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.7-max.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen3.8-max",
    "uri": "model:alibaba/text/ultra:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.8-max.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen4-max",
    "uri": "model:alibaba/text/ultra:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen4-max.toml",
    "current": true
  },
  {
    "id": "alibaba/qwen2.5-coder-0.5b",
    "uri": "model:alibaba/text/nano-code-open/0.5b:2.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-0.8b",
    "uri": "model:alibaba/text/nano-open/0.8b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-0.8B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-2b",
    "uri": "model:alibaba/text/nano-open/2b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-2B",
    "current": true
  },
  {
    "id": "alibaba/qwen3.5-4b",
    "uri": "model:alibaba/text/nano-open/4b:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3.5-4B",
    "current": true
  },
  {
    "id": "amazon/nova-pro",
    "uri": "model:amazon/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/amazon/nova-pro.toml",
    "current": true
  },
  {
    "id": "amazon/nova-lite",
    "uri": "model:amazon/text/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/amazon/nova-lite.toml",
    "current": false
  },
  {
    "id": "amazon/nova-2-lite",
    "uri": "model:amazon/text/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/amazon/nova-2-lite.toml",
    "current": true
  },
  {
    "id": "amazon/nova-premier",
    "uri": "model:amazon/text/ultra:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/amazon/nova-premier.toml",
    "current": false,
    "former_native": { "openrouter": "amazon/nova-premier-v1" }
  },
  {
    "id": "amazon/nova-micro",
    "uri": "model:amazon/text/nano:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/amazon/nova-micro.toml",
    "current": true
  },
  {
    "id": "amazon/ergo-1.0",
    "uri": "model:amazon/text/ultra-weights:1.0",
    "license": "Amazon Ergo Open-Weights License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Amazon-FMR/Ergo",
    "current": true
  },
  {
    "id": "anthropic/claude-3-5-sonnet-20241022",
    "uri": "model:anthropic/text/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-3-5-sonnet-20241022.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-3-7-sonnet-20250219",
    "uri": "model:anthropic/text/core:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-3-7-sonnet-20250219.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-4-0",
    "uri": "model:anthropic/text/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-sonnet-4-0.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-4-5",
    "uri": "model:anthropic/text/core:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-sonnet-4-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-4-6",
    "uri": "model:anthropic/text/core:4.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/128615ddd7b1a39812fc7d17cf731307dacf1bec/providers/anthropic/models/claude-sonnet-4-6.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-5",
    "uri": "model:anthropic/text/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/486f75b371490ec33adbb60c532c1007221d40af/providers/anthropic/models/claude-sonnet-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-5-5",
    "uri": "model:anthropic/text/core:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/3a3d83e481d959331605c5c8374a1fe7cc803cb4/providers/anthropic/models/claude-sonnet-5-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-sonnet-5-6",
    "uri": "model:anthropic/text/core:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/8290d39942e758910f0b13eb3336bbcb9cefeffb/providers/anthropic/models/claude-sonnet-5-6.toml",
    "current": true
  },
  {
    "id": "anthropic/claude-opus-5",
    "uri": "model:anthropic/text/high:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-5-5",
    "uri": "model:anthropic/text/high:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/1ba7a9dff9a2be54e824d7211475b8d9d3b4c5de/providers/anthropic/models/claude-opus-5-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-5-6",
    "uri": "model:anthropic/text/high:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/8290d39942e758910f0b13eb3336bbcb9cefeffb/providers/anthropic/models/claude-opus-5-6.toml",
    "current": true
  },
  {
    "id": "anthropic/claude-3-haiku-20240307",
    "uri": "model:anthropic/text/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-3-haiku-20240307.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-3-5-haiku-20241022",
    "uri": "model:anthropic/text/light:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-3-5-haiku-20241022.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-haiku-4-5",
    "uri": "model:anthropic/text/light:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-haiku-4-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-haiku-5-5",
    "uri": "model:anthropic/text/light:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/bde18f10ee3da7d5eb4cc07bfd3d374a93a8f025/providers/anthropic/models/claude-haiku-5-5.toml",
    "current": true
  },
  {
    "id": "anthropic/claude-opus-4-0",
    "uri": "model:anthropic/text/ultra:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-opus-4-0.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-4-1",
    "uri": "model:anthropic/text/ultra:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-opus-4-1.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-4-5",
    "uri": "model:anthropic/text/ultra:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/anthropic/claude-opus-4-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-4-6",
    "uri": "model:anthropic/text/ultra:4.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/61c8d50df21422b2d84990c2e61ddce1d2bd58b2/providers/anthropic/models/claude-opus-4-6.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-4-7",
    "uri": "model:anthropic/text/ultra:4.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2f954fc83804884368081cfb6820804eab620a1e/providers/anthropic/models/claude-opus-4-7.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-opus-4-8",
    "uri": "model:anthropic/text/ultra:4.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/1c71b1bf177f16268b4f728ad4cfbe57e0c57c77/providers/anthropic/models/claude-opus-4-8.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-fable-5",
    "uri": "model:anthropic/text/ultra:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/259aff58eb67f6b5f2ef3841c887cd8d8ffb2120/providers/anthropic/models/claude-fable-5.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-fable-5-1",
    "uri": "model:anthropic/text/ultra:5.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/bf06cd2a3ae2922acd435ddc441ca5874f93ee8a/providers/anthropic/models/claude-fable-5-1.toml",
    "current": false
  },
  {
    "id": "anthropic/claude-fable-5-2",
    "uri": "model:anthropic/text/ultra:5.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/20cc6a0bfceda65d7532dbe46986dee119573a8f/providers/anthropic/models/claude-fable-5-2.toml",
    "current": true
  },
  {
    "id": "arcee-ai/trinity-mini",
    "uri": "model:arcee-ai/text/core-weights/26b-a3b:1",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/arcee-ai/Trinity-Mini",
    "current": true
  },
  {
    "id": "arcee-ai/trinity-large-thinking",
    "uri": "model:arcee-ai/text/ultra-weights:1",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/arcee-ai/Trinity-Large-Thinking",
    "current": true
  },
  {
    "id": "arcee-ai/trinity-large-preview",
    "uri": "model:arcee-ai/text/ultra-weights:1preview",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/arcee-ai/Trinity-Large-Preview",
    "current": false
  },
  {
    "id": "arcee-ai/trinity-nano-preview",
    "uri": "model:arcee-ai/text/nano-weights/6b-a1b:1preview",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/arcee-ai/Trinity-Nano-Preview",
    "current": true
  },
  {
    "id": "ath-maas/ovisocr3",
    "uri": "model:ath-maas/text/core-ocr-open:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ATH-MaaS/OvisOCR3",
    "current": true
  },
  {
    "id": "baai/bge-m3",
    "uri": "model:baai/embed/core-open:m3",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-m3",
    "current": true
  },
  {
    "id": "baai/bge-multilingual-gemma2",
    "uri": "model:baai/embed/high-weights:gemma2",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-multilingual-gemma2",
    "current": true
  },
  {
    "id": "baai/bge-reranker-v2-m3",
    "uri": "model:baai/rerank/core-open:2.m3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-reranker-v2-m3",
    "current": true
  },
  {
    "id": "baidu/cobuddy",
    "uri": "model:baidu/text/core-code:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/baidu/cobuddy.toml",
    "current": true
  },
  {
    "id": "baidu/ernie-4.5-21b-a3b",
    "uri": "model:baidu/text/core-open/21b-a3b:4.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baidu/ERNIE-4.5-21B-A3B-PT",
    "current": true
  },
  {
    "id": "baidu/ernie-4.5-300b-a47b",
    "uri": "model:baidu/text/ultra-open/300b-a47b:4.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baidu/ERNIE-4.5-300B-A47B-Paddle",
    "current": true
  },
  {
    "id": "baidu/ernie-4.5-vl-424b-a47b",
    "uri": "model:baidu/text/ultra-open/424b-a47b:4.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baidu/ERNIE-4.5-VL-424B-A47B-PT",
    "current": true
  },
  {
    "id": "baidu/ernie-5.5-flash-preview",
    "uri": "model:baidu/text/light-open:5.5preview",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-1-dev",
    "uri": "model:black-forest-labs/image/core-weights:1",
    "license": "FLUX.1 [dev] Non-Commercial License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.1-dev",
    "current": false
  },
  {
    "id": "black-forest-labs/flux-1-schnell",
    "uri": "model:black-forest-labs/image/light-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.1-schnell",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.0-code",
    "uri": "model:bytedance-seed/text/core-code:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.0-code.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-oss-36b-instruct",
    "uri": "model:bytedance-seed/text/core-open/36b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ByteDance-Seed/Seed-OSS-36B-Instruct",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-character",
    "uri": "model:bytedance-seed/text/core-roleplay:26.06",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-character.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-character-251128",
    "uri": "model:bytedance-seed/text/core-roleplay:25.11",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/e3c9e7e10f477e01ca431ecf37a4f1c5c5d45942/models/bytedance-seed/seed-character-251128.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-translation",
    "uri": "model:bytedance-seed/text/core-translate:25.09",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/90fb4ba8344fe2d623e8e18cbc68aa9efcc4b769/models/bytedance-seed/seed-translation.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-1-6",
    "uri": "model:bytedance-seed/text/core:1.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-1-6.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-1-8",
    "uri": "model:bytedance-seed/text/core:1.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-1-8.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.1-turbo",
    "uri": "model:bytedance-seed/text/core:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.1-turbo.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.2-turbo",
    "uri": "model:bytedance-seed/text/core:2.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/740aa69ddc7111f5f3db95abc68c1424bb7b384b/models/bytedance-seed/seed-2.2-turbo.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-1-6-flash",
    "uri": "model:bytedance-seed/text/light:1.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-1-6-flash.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.0-lite",
    "uri": "model:bytedance-seed/text/light:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.0-lite.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.1-lite",
    "uri": "model:bytedance-seed/text/light:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.1-lite.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-2.0-pro",
    "uri": "model:bytedance-seed/text/ultra:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.0-pro.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-2.1-pro",
    "uri": "model:bytedance-seed/text/ultra:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.1-pro.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seed-2.0-mini",
    "uri": "model:bytedance-seed/text/nano:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-2.0-mini.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seedance-2.0",
    "uri": "model:bytedance-seed/video/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/seedance-2-0-official-launch",
    "current": false
  },
  {
    "id": "bytedance-seed/seedance-2.5",
    "uri": "model:bytedance-seed/video/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5",
    "current": false
  },
  {
    "id": "canopylabs/orpheus-v1-english",
    "uri": "model:canopylabs/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/canopylabs/orpheus-v1-english.toml",
    "current": true
  },
  {
    "id": "cloudflare/clef",
    "uri": "model:cloudflare/decision/core-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Cloudflare/clef",
    "current": false
  },
  {
    "id": "cloudflare/clef-2",
    "uri": "model:cloudflare/decision/core-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/",
    "current": true
  },
  {
    "id": "cloudflare/clef-flash",
    "uri": "model:cloudflare/decision/light-open/9b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Cloudflare/clef-flash",
    "current": true
  },
  {
    "id": "cohere/command-r-08-2024",
    "uri": "model:cohere/text/core-weights:2408",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-r-08-2024",
    "current": true
  },
  {
    "id": "cohere/c4ai-aya-expanse-32b",
    "uri": "model:cohere/text/high-weights/32b:1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/aya-expanse-32b",
    "current": true
  },
  {
    "id": "cohere/north-small-translate-1-0",
    "uri": "model:cohere/text/light-translate-weights:1.0",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/North-Small-Translate-1.0",
    "current": true
  },
  {
    "id": "cohere/tiny-aya-global",
    "uri": "model:cohere/text/light-weights:1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/tiny-aya-global",
    "current": true
  },
  {
    "id": "cohere/c4ai-aya-expanse-8b",
    "uri": "model:cohere/text/light-weights/8b:1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/aya-expanse-8b",
    "current": true
  },
  {
    "id": "cohere/command-r-plus-08-2024",
    "uri": "model:cohere/text/ultra-weights:2408",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-r-plus-08-2024",
    "current": false
  },
  {
    "id": "cohere/command-a-03-2025",
    "uri": "model:cohere/text/ultra-weights:2503",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-a-03-2025",
    "current": true
  },
  {
    "id": "cohere/command-r7b-12-2024",
    "uri": "model:cohere/text/nano-weights/7b:2412",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-r7b-12-2024",
    "current": true
  },
  {
    "id": "cohere/command-a-plus-05-2026",
    "uri": "model:cohere/text/ultra-open:2605",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/command-a-plus-05-2026-bf16",
    "current": true
  },
  {
    "id": "cohere/north-mini-code-1-0",
    "uri": "model:cohere/text/light-code-open:1.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/North-Mini-Code-1.0",
    "current": true
  },
  {
    "id": "deepreinforce/ornith-1.5-35b-a3b",
    "uri": "model:deepreinforce/text/core-code-open/35b-a3b:1.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ornith-ai/Ornith-1.5-35B-A3B",
    "current": true
  },
  {
    "id": "deepreinforce/ornith-1.0-35b",
    "uri": "model:deepreinforce/text/high-code-open/35b:1.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepreinforce-ai/Ornith-1.0-35B",
    "current": true
  },
  {
    "id": "deepreinforce/ornith-1.0-9b",
    "uri": "model:deepreinforce/text/light-code-open/9b:1.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepreinforce-ai/Ornith-1.0-9B",
    "current": true
  },
  {
    "id": "deepreinforce/ornith-1.5-122b",
    "uri": "model:deepreinforce/text/ultra-code-open:1.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/deepreinforce/ornith-1.5-122b.toml",
    "current": true
  },
  {
    "id": "deepreinforce/ornith-1.0-397b",
    "uri": "model:deepreinforce/text/ultra-code-open/397b:1.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepreinforce-ai/Ornith-1.0-397B",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v3-0324",
    "uri": "model:deepseek/text/core-open:3.0324",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3-0324",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v3.1",
    "uri": "model:deepseek/text/core-open:3.1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.1",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v3.2",
    "uri": "model:deepseek/text/core-open:3.2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2",
    "current": true
  },
  {
    "id": "deepseek/deepseek-v3.1-terminus",
    "uri": "model:deepseek/text/core-open:3.1.terminus",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v3.2-exp",
    "uri": "model:deepseek/text/core-open:3.2.exp",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v3",
    "uri": "model:deepseek/text/core-weights:3",
    "license": "DeepSeek Model License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3",
    "current": true
  },
  {
    "id": "deepseek/deepseek-v4-flash",
    "uri": "model:deepseek/text/light-open:4",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v4.1-flash",
    "uri": "model:deepseek/text/light-open:4.1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash",
    "current": false
  },
  {
    "id": "deepseek/deepseek-v4.1-flash-1214",
    "uri": "model:deepseek/text/light-open:4.1.1214",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
    "current": true
  },
  {
    "id": "deepseek/deepseek-v4-pro",
    "uri": "model:deepseek/text/ultra-open:4",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro",
    "current": true
  },
  {
    "id": "deepseek/deepseek-r1",
    "uri": "model:deepseek/text/ultra-open:r1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-R1",
    "current": false
  },
  {
    "id": "deepseek/deepseek-r1-0528",
    "uri": "model:deepseek/text/ultra-open:r1.0528",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-R1-0528",
    "current": false
  },
  {
    "id": "deepseek/deepseek-ocr-2",
    "uri": "model:deepseek/text/core-ocr-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-OCR-2",
    "current": true
  },
  {
    "id": "essentialai/rnj-1-instruct",
    "uri": "model:essentialai/text/core-open/8b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/EssentialAI/rnj-1-instruct",
    "current": true
  },
  {
    "id": "gnani/evon-v3.5",
    "uri": "model:gnani/text/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/23acc8174731ec0e55ba4265c92b58819efa0aff/models/gnani/evon-v3.5.toml",
    "current": true
  },
  {
    "id": "google/lyria-3-pro-preview",
    "uri": "model:google/audio/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/lyria-3-pro-preview.toml",
    "current": false
  },
  {
    "id": "google/lyria-3-clip-preview",
    "uri": "model:google/audio/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/lyria-3-clip-preview.toml",
    "current": true
  },
  {
    "id": "google/gemini-embedding-001",
    "uri": "model:google/embed/core:001",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-embedding-001.toml",
    "current": false
  },
  {
    "id": "google/gemini-embedding-2",
    "uri": "model:google/embed/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-embedding-2.toml",
    "current": true
  },
  {
    "id": "google/gemini-2.5-flash-image",
    "uri": "model:google/image/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-flash-image.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.1-flash-image",
    "uri": "model:google/image/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-flash-image.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.1-flash-lite-image",
    "uri": "model:google/image/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-flash-lite-image.toml",
    "current": true
  },
  {
    "id": "google/gemini-3-pro-image",
    "uri": "model:google/image/ultra:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3-pro-image.toml",
    "current": true
  },
  {
    "id": "google/gemini-4-live",
    "uri": "model:google/omni/core-rt:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-4-live",
    "current": false
  },
  {
    "id": "google/gemini-3.8-live",
    "uri": "model:google/omni/core-rt:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-3.8-live",
    "current": false
  },
  {
    "id": "google/gemini-4-live-translate",
    "uri": "model:google/omni/core-translate:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-4-live-translate",
    "current": true
  },
  {
    "id": "google/lyria-3.5",
    "uri": "model:google/audio/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/lyria-3.5",
    "current": false
  },
  {
    "id": "google/genie-4",
    "uri": "model:google/video/core-rt:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/genie-4",
    "current": true
  },
  {
    "id": "google/gemini-robotics-er-2-preview",
    "uri": "model:google/text/core-robotics:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/robotics-overview",
    "current": true
  },
  {
    "id": "google/gemini-3.8-flash-tts",
    "uri": "model:google/tts/core:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-3.8-flash-tts",
    "current": true
  },
  {
    "id": "google/gemini-3.8-flash-lite-tts",
    "uri": "model:google/tts/light:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-3.8-flash-lite-tts",
    "current": true
  },
  {
    "id": "google/gemini-3.5-transcribe",
    "uri": "model:google/transcribe/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-3.5-transcribe",
    "current": false
  },
  {
    "id": "google/gemini-decision-1",
    "uri": "model:google/decision/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-decision-1",
    "current": false
  },
  {
    "id": "google/embeddinggemma-2",
    "uri": "model:google/embed/core-open/744m:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/embeddinggemma-2",
    "current": true
  },
  {
    "id": "google/gemini-3.1-flash-live-preview",
    "uri": "model:google/omni/core-rt:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-flash-live-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.5-live-translate-preview",
    "uri": "model:google/omni/core-translate:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.5-live-translate-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.5-computer-use-preview-10-2025",
    "uri": "model:google/text/core-gui:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-computer-use-preview-10-2025.toml",
    "current": true
  },
  {
    "id": "google/gemma-4-26b-a4b-it",
    "uri": "model:google/text/core-open/26b-a4b:4",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-4-26B-A4B-it",
    "current": true
  },
  {
    "id": "google/deep-research-preview-04-2026",
    "uri": "model:google/text/core-research:2026.04",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/deep-research-preview-04-2026.toml",
    "current": true
  },
  {
    "id": "google/gemini-robotics-er-1.6-preview",
    "uri": "model:google/text/core-robotics:1.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-robotics-er-1.6-preview.toml",
    "current": false
  },
  {
    "id": "google/gemma-3-12b-it",
    "uri": "model:google/text/core-weights/12b:3",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-3-12b-it",
    "current": false
  },
  {
    "id": "google/gemini-2.0-flash",
    "uri": "model:google/text/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.0-flash.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.5-flash",
    "uri": "model:google/text/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-flash.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.5-flash",
    "uri": "model:google/text/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/462c7877d9a701d03165c36043e536410eded886/providers/google/models/gemini-3.5-flash.toml",
    "current": false
  },
  {
    "id": "google/gemini-4-hydrogen",
    "uri": "model:google/text/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/736acb896c605c1fbafb31f17d40c9dae8c93ebf/providers/google/models/gemini-4-hydrogen.toml",
    "current": false
  },
  {
    "id": "google/gemini-helium",
    "uri": "model:google/text/core:helium",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-helium",
    "current": true
  },
  {
    "id": "google/gemini-4-neon",
    "uri": "model:google/text/high:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/af07617a53ad7356cb355ce5a4fcc7e30efffb92/providers/google/models/gemini-4-neon.toml",
    "current": true
  },
  {
    "id": "google/gemma-4-12b-it",
    "uri": "model:google/text/light-open/12b:4",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-4-12B-it",
    "current": true
  },
  {
    "id": "google/gemma-3-4b-it",
    "uri": "model:google/text/light-weights/4b:3",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-3-4b-it",
    "current": false
  },
  {
    "id": "google/gemini-3-flash-preview",
    "uri": "model:google/text/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3-flash-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.6-flash",
    "uri": "model:google/text/light:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7a344d915594369b0cea32cc64c61699cdf20095/providers/google/models/gemini-3.6-flash.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.7-flash",
    "uri": "model:google/text/light:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/0012011936a24dcd24b0d4242ed9be27e2b77495/providers/google/models/gemini-3.7-flash.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.8-flash",
    "uri": "model:google/text/light:3.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/552d456df7a35929cff2c1a9595ed7b48fe0f0e5/providers/google/models/gemini-3.8-flash.toml",
    "current": true
  },
  {
    "id": "google/gemma-4-31b-it",
    "uri": "model:google/text/ultra-open/31b:4",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-4-31B-it",
    "current": true
  },
  {
    "id": "google/deep-research-max-preview-04-2026",
    "uri": "model:google/text/ultra-research:2026.04",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/deep-research-max-preview-04-2026.toml",
    "current": true
  },
  {
    "id": "google/gemma-3-27b-it",
    "uri": "model:google/text/ultra-weights/27b:3",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-3-27b-it",
    "current": false
  },
  {
    "id": "google/gemini-2.5-pro",
    "uri": "model:google/text/ultra:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-pro.toml",
    "current": false
  },
  {
    "id": "google/gemini-3-pro-preview",
    "uri": "model:google/text/ultra:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3-pro-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.1-pro-preview",
    "uri": "model:google/text/ultra:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-pro-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-4-carbon",
    "uri": "model:google/text/ultra:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ca0dc2a7341b733fc30aa21831333632e615ea65/providers/google/models/gemini-4-carbon.toml",
    "current": true
  },
  {
    "id": "google/gemma-2-2b-it",
    "uri": "model:google/text/nano-weights/2b:2",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemma-2-2b-it.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.0-flash-lite",
    "uri": "model:google/text/nano:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.0-flash-lite.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.5-flash-lite",
    "uri": "model:google/text/nano:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-flash-lite.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.1-flash-lite",
    "uri": "model:google/text/nano:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/92e19432d3611dbbcb9f73a3011786d35e597a3d/providers/google/models/gemini-3.1-flash-lite.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.5-flash-lite",
    "uri": "model:google/text/nano:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7a344d915594369b0cea32cc64c61699cdf20095/providers/google/models/gemini-3.5-flash-lite.toml",
    "current": false
  },
  {
    "id": "google/gemini-4-argon",
    "uri": "model:google/text/max:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/0da444719383739ca9d06adbcd429b508eac80d3/providers/google/models/gemini-4-argon.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.5-transcribe-live",
    "uri": "model:google/transcribe/core-rt:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.5-transcribe-live.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.5-flash-tts",
    "uri": "model:google/tts/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-flash-tts.toml",
    "current": false
  },
  {
    "id": "google/gemini-3.1-flash-tts-preview",
    "uri": "model:google/tts/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-flash-tts-preview.toml",
    "current": false
  },
  {
    "id": "google/gemini-2.5-pro-tts",
    "uri": "model:google/tts/high:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-2.5-pro-tts.toml",
    "current": false
  },
  {
    "id": "google/veo-3.1-generate-001",
    "uri": "model:google/video/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions.md.txt",
    "current": true
  },
  {
    "id": "google/veo-3.1-lite-generate-001",
    "uri": "model:google/video/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions.md.txt",
    "current": true
  },
  {
    "id": "google/gemma-2-27b-it",
    "uri": "model:google/text/ultra-weights/27b:2",
    "license": "Gemma Terms of Use",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/gemma-2-27b-it",
    "current": false
  },
  {
    "id": "ibm/granite-4-h-small",
    "uri": "model:ibm/text/core-open:4.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ibm-granite/granite-4.0-h-small",
    "current": true
  },
  {
    "id": "ibm/granite-4-h-micro",
    "uri": "model:ibm/text/light-open:4.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ibm-granite/granite-4.0-h-micro",
    "current": false
  },
  {
    "id": "ibm/granite-4.2-8b",
    "uri": "model:ibm/text/light-open:4.2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/ibm-granite/granite-4.2-8b",
    "current": true
  },
  {
    "id": "inception/mercury-edit-2",
    "uri": "model:inception/text/core-code:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inception/mercury-edit-2.toml",
    "current": true
  },
  {
    "id": "inception/mercury-2",
    "uri": "model:inception/text/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inception/mercury-2.toml",
    "current": false
  },
  {
    "id": "inception/mercury-2.5",
    "uri": "model:inception/text/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inception/mercury-2.5.toml",
    "current": false
  },
  {
    "id": "inception/mercury-3",
    "uri": "model:inception/text/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inception/mercury-3.toml",
    "current": true
  },
  {
    "id": "inclusionai/ling-3.0-flash-fin",
    "uri": "model:inclusionai/text/core-finance-open:3.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.0-flash-Fin",
    "current": true
  },
  {
    "id": "inclusionai/ling-3.0-flash-sante",
    "uri": "model:inclusionai/text/core-medical:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inclusionai/ling-3.0-flash-sante.toml",
    "current": true
  },
  {
    "id": "inclusionai/ling-3.0-flash",
    "uri": "model:inclusionai/text/core-open:3.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.0-flash",
    "current": false
  },
  {
    "id": "inclusionai/ling-3.2-flash",
    "uri": "model:inclusionai/text/core-open:3.2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.2-flash",
    "current": false
  },
  {
    "id": "inclusionai/ling-3.3-flash",
    "uri": "model:inclusionai/text/core-open:3.3",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.3-flash",
    "current": true
  },
  {
    "id": "inclusionai/ling-3.0-tiny",
    "uri": "model:inclusionai/text/nano-open:3.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.0-tiny",
    "current": true
  },
  {
    "id": "inclusionai/ling-3.1-flash",
    "uri": "model:inclusionai/text/core-open:3.1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.1-flash",
    "current": false
  },
  {
    "id": "inclusionai/ling-3.1-flash-1019",
    "uri": "model:inclusionai/text/core-open:3.1.1019",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.1-flash-1019",
    "current": false
  },
  {
    "id": "inclusionai/lingsante-3.1-air-vl",
    "uri": "model:inclusionai/text/core-medical-open:3.1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/LingSante-3.1-air-VL",
    "current": true
  },
  {
    "id": "inclusionai/ling-2.6-flash",
    "uri": "model:inclusionai/text/core-open:2.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-2.6-flash",
    "current": false
  },
  {
    "id": "inclusionai/ling-3.2-air",
    "uri": "model:inclusionai/text/light-open:3.2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.2-air",
    "current": true
  },
  {
    "id": "inclusionai/ring-2.6-1t",
    "uri": "model:inclusionai/text/ultra-open:2.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/inclusionAI/Ring-2.6-1T",
    "current": true
  },
  {
    "id": "inference-net/schematron-v2-small",
    "uri": "model:inference-net/text/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inference-net/schematron-v2-small.toml",
    "current": true
  },
  {
    "id": "inference-net/schematron-v2-turbo",
    "uri": "model:inference-net/text/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/inference-net/schematron-v2-turbo.toml",
    "current": true
  },
  {
    "id": "lightonai/lightonocr-3-0.8b",
    "uri": "model:lightonai/text/core-ocr-open/0.8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/lightonai/LightOnOCR-3-0.8B",
    "current": true
  },
  {
    "id": "lightonai/lightonocr-2-1b",
    "uri": "model:lightonai/text/core-ocr-open/1b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/lightonai/LightOnOCR-2-1B",
    "current": false
  },
  {
    "id": "liquid/d1",
    "uri": "model:liquid/decision/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/liquid/d1.toml",
    "current": false,
    "former_native": { "vercel": "liquid/d1" }
  },
  {
    "id": "liquid/lfm2-24b-a2b",
    "uri": "model:liquid/text/core-weights/24b-a2b:2",
    "license": "LFM Open License v1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/LiquidAI/LFM2-24B-A2B",
    "current": false
  },
  {
    "id": "liquid/lfm2.5-24b-a2b",
    "uri": "model:liquid/text/core-weights/24b-a2b:2.5",
    "license": "LFM Open License v1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/LiquidAI/LFM2.5-24B-A2B",
    "current": true
  },
  {
    "id": "liquid/lfm3-1.7b",
    "uri": "model:liquid/text/nano-weights/1.7b:3",
    "license": "LFM Open License v1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/LiquidAI/LFM3-1.7B",
    "current": true
  },
  {
    "id": "magicpath/juice-1",
    "uri": "model:magicpath/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/31ae65c3032e54d9378ddd7dcaa13c6a62bed1de/models/magicpath/juice-1.toml",
    "current": true
  },
  {
    "id": "meituan/longcat-2.5",
    "uri": "model:meituan/text/core-open:2.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meituan-longcat/LongCat-2.5",
    "current": true
  },
  {
    "id": "meituan/longcat-2.5-preview",
    "uri": "model:meituan/text/core:2.5preview",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/meituan/longcat-2.5-preview.toml",
    "current": false
  },
  {
    "id": "meituan/longcat-2.6-flash-preview",
    "uri": "model:meituan/text/core:2.6preview",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://longcat.ai/platform/docs/change-log",
    "current": false
  },
  {
    "id": "meituan/longcat-2.0",
    "uri": "model:meituan/text/core-open:2.0",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meituan-longcat/LongCat-2.0",
    "current": false
  },
  {
    "id": "meragpt/restyler-1",
    "uri": "model:meragpt/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/meragpt/restyler-1.toml",
    "current": true
  },
  {
    "id": "meta/llama-guard-4-12b",
    "uri": "model:meta/text/core-guard-weights/12b:4",
    "license": "Llama 4 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-Guard-4-12B",
    "current": true
  },
  {
    "id": "meta/llama-guard-3-8b",
    "uri": "model:meta/text/core-guard-weights/8b:3",
    "license": "Llama 3.1 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-Guard-3-8B",
    "current": true
  },
  {
    "id": "meta/llama-4-maverick-17b-instruct",
    "uri": "model:meta/text/core-weights:4",
    "license": "Llama 4 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct",
    "current": true
  },
  {
    "id": "meta/muse-spark-open",
    "uri": "model:meta/text/core-weights/816b-a42b:1.0",
    "license": "Muse Model License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B",
    "current": true
  },
  {
    "id": "meta/muse-spark-1.1",
    "uri": "model:meta/text/core:1.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/meta/muse-spark-1.1.toml",
    "current": false
  },
  {
    "id": "meta/muse-spark-1.2",
    "uri": "model:meta/text/core:1.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/meta/muse-spark-1.2.toml",
    "current": false
  },
  {
    "id": "meta/muse-spark-1.3",
    "uri": "model:meta/text/core:1.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/meta/muse-spark-1.3.toml",
    "current": true
  },
  {
    "id": "meta/llama-3.1-70b-instruct",
    "uri": "model:meta/text/high-weights/70b:3.1",
    "license": "Llama 3.1 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct",
    "current": false
  },
  {
    "id": "meta/llama-3.3-70b-instruct",
    "uri": "model:meta/text/high-weights/70b:3.3",
    "license": "Llama 3.3 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct",
    "current": true
  },
  {
    "id": "meta/llama-3.2-90b-vision-instruct",
    "uri": "model:meta/text/high-weights/90b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-90B-Vision-Instruct",
    "current": true
  },
  {
    "id": "meta/muse-glimmer-30b",
    "uri": "model:meta/text/light-open/30b:1.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-models/Muse-Glimmer-30B",
    "current": false
  },
  {
    "id": "meta/muse-glimmer-1.5",
    "uri": "model:meta/text/light-open/30b:1.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B",
    "current": true
  },
  {
    "id": "meta/llama-4-scout-17b-instruct",
    "uri": "model:meta/text/light-weights:4",
    "license": "Llama 4 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct",
    "current": true
  },
  {
    "id": "meta/llama-3.2-11b-vision-instruct",
    "uri": "model:meta/text/light-weights/11b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-11B-Vision-Instruct",
    "current": true
  },
  {
    "id": "meta/llama-3.1-8b-instruct",
    "uri": "model:meta/text/light-weights/8b:3.1",
    "license": "Llama 3.1 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct",
    "current": true
  },
  {
    "id": "meta/muse-ember-1.0",
    "uri": "model:meta/text/light:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://research.meta.ai/blog/muse-ember",
    "current": false
  },
  {
    "id": "meta/muse-ember-1.1",
    "uri": "model:meta/text/light:1.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/3472c6cf78acd35e94b7af2654441cff51ba82ee/models/meta/muse-ember-1.1.toml",
    "current": true
  },
  {
    "id": "meta/muse-wonder-1.0",
    "uri": "model:meta/text/ultra:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://research.meta.ai/blog/muse-wonder",
    "current": true
  },
  {
    "id": "meta/llama-3.2-1b",
    "uri": "model:meta/text/nano-base-weights/1b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-1B",
    "current": true
  },
  {
    "id": "meta/llama-3.2-3b",
    "uri": "model:meta/text/nano-base-weights/3b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-3B",
    "current": true
  },
  {
    "id": "meta/llama-prompt-guard-2-22m",
    "uri": "model:meta/text/nano-guard-weights/22m:2",
    "license": "Llama 4 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-22M",
    "current": true
  },
  {
    "id": "meta/llama-prompt-guard-2-86m",
    "uri": "model:meta/text/nano-guard-weights/86m:2",
    "license": "Llama 4 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M",
    "current": true
  },
  {
    "id": "meta/llama-3.2-1b-instruct",
    "uri": "model:meta/text/nano-weights/1b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct",
    "current": true
  },
  {
    "id": "meta/llama-3.2-3b-instruct",
    "uri": "model:meta/text/nano-weights/3b:3.2",
    "license": "Llama 3.2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct",
    "current": true
  },
  {
    "id": "microsoft/mai-code-2",
    "uri": "model:microsoft/text/core-code:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/",
    "current": true
  },
  {
    "id": "microsoft/phi-4-multimodal-instruct",
    "uri": "model:microsoft/text/core-open:4",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/microsoft/Phi-4-multimodal-instruct",
    "current": true
  },
  {
    "id": "microsoft/phi-4",
    "uri": "model:microsoft/text/ultra-open:4",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/microsoft/phi-4",
    "current": true
  },
  {
    "id": "microsoft/mai-code-1.1-flash",
    "uri": "model:microsoft/text/light-code:1.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/mai-code-1-1-flash-br-better-faster-at-a-quarter-of-the-cost/",
    "current": false,
    "former_native": { "githubcopilot": "mai-code-1.1-flash" }
  },
  {
    "id": "microsoft/mai-code-2-flash",
    "uri": "model:microsoft/text/light-code:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/",
    "current": true
  },
  {
    "id": "microsoft/phi-4-mini",
    "uri": "model:microsoft/text/light-open:4",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/microsoft/Phi-4-mini-instruct",
    "current": true
  },
  {
    "id": "minimax/minimax-m1-80k",
    "uri": "model:minimax/text/core-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M1-80k",
    "current": true
  },
  {
    "id": "minimax/MiniMax-M2-Her",
    "uri": "model:minimax/text/core-roleplay:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/minimax/MiniMax-M2-Her.toml",
    "current": false,
    "former_native": { "ofox": "minimax/m2-her" }
  },
  {
    "id": "minimax/MiniMax-M2",
    "uri": "model:minimax/text/core-weights:2",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M2",
    "current": false
  },
  {
    "id": "minimax/MiniMax-M2.1",
    "uri": "model:minimax/text/core-weights:2.1",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M2.1",
    "current": false
  },
  {
    "id": "minimax/MiniMax-M2.5",
    "uri": "model:minimax/text/core-weights:2.5",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M2.5",
    "current": false
  },
  {
    "id": "minimax/MiniMax-M3",
    "uri": "model:minimax/text/core-weights:3",
    "license": "MiniMax Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M3",
    "current": true
  },
  {
    "id": "minimax/MiniMax-M3.1-Flash",
    "uri": "model:minimax/text/light-weights:3.1",
    "license": "MiniMax Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash",
    "current": true
  },
  {
    "id": "minimax/MiniMax-H3",
    "uri": "model:minimax/video/core-weights:3",
    "license": "MiniMax H3 Community License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-H3",
    "current": true
  },
  {
    "id": "minimax/MiniMax-M4",
    "uri": "model:minimax/text/ultra:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/f6e348b4f00caa59e589e99655edab456864851d/models/minimax/MiniMax-M4.toml",
    "current": true
  },
  {
    "id": "mistral/mistral-embed",
    "uri": "model:mistral/embed/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-embed.toml",
    "current": true
  },
  {
    "id": "mistral/codestral-22b-v0.1",
    "uri": "model:mistral/text/core-code-weights/22b:0.1",
    "license": "Mistral AI Non-Production License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Codestral-22B-v0.1",
    "current": true
  },
  {
    "id": "mistral/codestral-2508",
    "uri": "model:mistral/text/core-code:25.08",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/codestral-2508.toml",
    "current": false
  },
  {
    "id": "mistral/mistral-small-2603",
    "uri": "model:mistral/text/core-open:4",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Small-4-119B-2603",
    "current": true
  },
  {
    "id": "mistral/mistral-5-flash",
    "uri": "model:mistral/text/core-weights:5preview",
    "license": "Mistral 5 Ecosystem Open-Weight License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview",
    "current": true
  },
  {
    "id": "mistral/mistral-small-3-1-24b-instruct-2503",
    "uri": "model:mistral/text/core-open/24b:3.1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503",
    "current": false
  },
  {
    "id": "mistral/mistral-small-2506",
    "uri": "model:mistral/text/core-open/24b:3.2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506",
    "current": false
  },
  {
    "id": "mistral/mistral-saba",
    "uri": "model:mistral/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-saba.toml",
    "current": false,
    "former_native": { "nanogpt": "mistralai/mistral-saba" }
  },
  {
    "id": "mistral/magistral-small-2506",
    "uri": "model:mistral/text/high-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Magistral-Small-2506",
    "current": false
  },
  {
    "id": "mistral/magistral-small-2509",
    "uri": "model:mistral/text/high-open:1.2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Magistral-Small-2509",
    "current": true
  },
  {
    "id": "mistral/mistral-medium-3",
    "uri": "model:mistral/text/high:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-medium-3.toml",
    "current": false
  },
  {
    "id": "mistral/mistral-medium-3.1",
    "uri": "model:mistral/text/high:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-medium-3.1.toml",
    "current": false,
    "former_native": { "concentrate": "mistral-medium-3.1" }
  },
  {
    "id": "mistral/mistral-medium-3-5",
    "uri": "model:mistral/text/high-weights:3.5",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Medium-3.5-128B",
    "current": true
  },
  {
    "id": "mistral/devstral-small-2",
    "uri": "model:mistral/text/light-code-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512",
    "current": true
  },
  {
    "id": "mistral/devstral-small-2507",
    "uri": "model:mistral/text/light-code-open:2507",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Devstral-Small-2507",
    "current": false
  },
  {
    "id": "mistral/mistral-nemo",
    "uri": "model:mistral/text/light-open:2407",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Nemo-Instruct-2407",
    "current": false
  },
  {
    "id": "mistral/pixtral-12b",
    "uri": "model:mistral/text/light-open/12b:2409",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Pixtral-12B-2409",
    "current": false
  },
  {
    "id": "mistral/ministral-3-14b-instruct-2512",
    "uri": "model:mistral/text/light-open/14b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512",
    "current": true
  },
  {
    "id": "mistral/mistral-7b-instruct-v0.3",
    "uri": "model:mistral/text/light-open/7b:0.3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.3",
    "current": false
  },
  {
    "id": "mistral/ministral-3-8b-instruct-2512",
    "uri": "model:mistral/text/light-open/8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Ministral-3-8B-Instruct-2512",
    "current": true
  },
  {
    "id": "mistral/mistral-5-nano",
    "uri": "model:mistral/text/light-weights:5preview",
    "license": "Mistral 5 Ecosystem Open-Weight License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview",
    "current": true
  },
  {
    "id": "mistral/ministral-8b-instruct-2410",
    "uri": "model:mistral/text/light-weights/8b:2410",
    "license": "Mistral Research License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Ministral-8B-Instruct-2410",
    "current": false
  },
  {
    "id": "mistral/mistral-large-2512",
    "uri": "model:mistral/text/ultra-open:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512",
    "current": false
  },
  {
    "id": "mistral/mistral-large-2407",
    "uri": "model:mistral/text/ultra-weights:2",
    "license": "Mistral Research License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Large-Instruct-2407",
    "current": false
  },
  {
    "id": "mistral/mistral-large-2411",
    "uri": "model:mistral/text/ultra-weights:2.1",
    "license": "Mistral Research License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Large-Instruct-2411",
    "current": false
  },
  {
    "id": "mistral/mistral-large",
    "uri": "model:mistral/text/ultra:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-large.toml",
    "current": false,
    "former_native": { "aimlapi": "mistralai/mistral-large" }
  },
  {
    "id": "mistral/mistral-large-4",
    "uri": "model:mistral/text/ultra-weights:4",
    "license": "Mistral Ecosystem Open-Weight License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B",
    "current": true
  },
  {
    "id": "mistral/ministral-3-3b-instruct-2512",
    "uri": "model:mistral/text/nano-open/3b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512",
    "current": true
  },
  {
    "id": "mistral/mistral-small-24b-instruct-2501",
    "uri": "model:mistral/text/core-open/24b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501",
    "current": false
  },
  {
    "id": "mixedbread/toast-1",
    "uri": "model:mixedbread/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mixedbread/toast-1.toml",
    "current": true
  },
  {
    "id": "moondream/moondream3.1-9b-a2b",
    "uri": "model:moondream/text/core-weights/9b-a2b:3.1",
    "license": "Moondream Model License 1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moondream/moondream3.1-9B-A2B",
    "current": true
  },
  {
    "id": "moonshotai/kimi-k2.7-code",
    "uri": "model:moonshotai/text/core-code-weights:2.7",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2.7-Code",
    "current": false
  },
  {
    "id": "moonshotai/kimi-k2.8-preview",
    "uri": "model:moonshotai/text/core-code:2.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/moonshotai/kimi-k2.8-preview.toml",
    "current": true
  },
  {
    "id": "moonshotai/kimi-k2-instruct",
    "uri": "model:moonshotai/text/core-weights:2",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2-Instruct",
    "current": false
  },
  {
    "id": "moonshotai/kimi-k2-0905",
    "uri": "model:moonshotai/text/core-weights:2.0905",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905",
    "current": false
  },
  {
    "id": "moonshotai/kimi-k2.5",
    "uri": "model:moonshotai/text/core-weights:2.5",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2.5",
    "current": false
  },
  {
    "id": "moonshotai/kimi-k2.6",
    "uri": "model:moonshotai/text/core-weights:2.6",
    "license": "Modified MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2.6",
    "current": false
  },
  {
    "id": "moonshotai/kimi-k3.1-pro",
    "uri": "model:moonshotai/text/ultra-weights:3.1",
    "license": "Kimi K3.1-Pro License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
    "current": true
  },
  {
    "id": "moonshotai/kimi-k3",
    "uri": "model:moonshotai/text/ultra-weights:3",
    "license": "Kimi K3 License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K3",
    "current": false
  },
  {
    "id": "morph/morph-v3-fast",
    "uri": "model:morph/text/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/morph/morph-v3-fast.toml",
    "current": true
  },
  {
    "id": "morph/morph-v3-large",
    "uri": "model:morph/text/ultra:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/morph/morph-v3-large.toml",
    "current": true
  },
  {
    "id": "motif-technologies/motif-3",
    "uri": "model:motif-technologies/text/core-open/314b-a13.2b:3",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Motif-Technologies/Motif-3",
    "current": true
  },
  {
    "id": "nace-ai/drex-v1.5",
    "uri": "model:nace-ai/decision/core-weights:1.5",
    "license": "Nace.AI Open RAIL-M",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nace-ai/drex-v1.5",
    "current": false
  },
  {
    "id": "nace-ai/drex-v2.0",
    "uri": "model:nace-ai/decision/core-weights/35b-a3b:2.0",
    "license": "Nace.AI Open RAIL-M",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nace-ai/drex-v2.0",
    "current": false
  },
  {
    "id": "nex-agi/nex-n2-pro",
    "uri": "model:nex-agi/text/core-open/397b-a17b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nex-agi/Nex-N2-Pro",
    "current": true
  },
  {
    "id": "nvidia/llama-nemotron-embed-1b-v2",
    "uri": "model:nvidia/embed/core-weights/1b:2",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/llama-nemotron-embed-1b-v2",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3-ultra-550b-a55b",
    "uri": "model:nvidia/text/ultra-weights:3",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3-super-120b-a12b",
    "uri": "model:nvidia/text/core-weights:3",
    "license": "NVIDIA Nemotron Open Model License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-BF16",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3.5-super-vl-120b-a12b",
    "uri": "model:nvidia/text/core-weights:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3-nano-30b-a3b",
    "uri": "model:nvidia/text/light-weights:3",
    "license": "NVIDIA Nemotron Open Model License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3.5-lightning",
    "uri": "model:nvidia/text/light-weights:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-nano-9b-v2",
    "uri": "model:nvidia/text/light-weights/9b:2",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-9B-v2",
    "current": true
  },
  {
    "id": "nvidia/nemotron-nano-12b-v2-vl",
    "uri": "model:nvidia/text/light-weights/12b:2",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-12B-v2-VL-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-mini-4b-instruct",
    "uri": "model:nvidia/text/nano-weights:1",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-Mini-4B-Instruct",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-content-safety",
    "uri": "model:nvidia/text/core-guard-weights:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3.5-Content-Safety",
    "current": true
  },
  {
    "id": "nvidia/llama-nemotron-rerank-vl-1b-v2",
    "uri": "model:nvidia/rerank/core-weights:2",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/llama-nemotron-rerank-vl-1b-v2",
    "current": false
  },
  {
    "id": "nvidia/riva-translate-4b-instruct-v2",
    "uri": "model:nvidia/text/core-translate-weights:2",
    "license": "NVIDIA Open Model License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Riva-Translate-4B-Instruct-v2",
    "current": true
  },
  {
    "id": "openai/gpt-image-1",
    "uri": "model:openai/image/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-image-1.toml",
    "current": false
  },
  {
    "id": "openai/gpt-image-1.5",
    "uri": "model:openai/image/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-image-1.5.toml",
    "current": false
  },
  {
    "id": "openai/gpt-image-2",
    "uri": "model:openai/image/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-image-2.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5-image",
    "uri": "model:openai/image/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-image.toml",
    "current": false,
    "former_native": { "openrouter": "openai/gpt-5-image" }
  },
  {
    "id": "openai/gpt-5-image-mini",
    "uri": "model:openai/image/light:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-image-mini.toml",
    "current": false,
    "former_native": { "openrouter": "openai/gpt-5-image-mini" }
  },
  {
    "id": "openai/gpt-realtime-2.1",
    "uri": "model:openai/omni/core-rt:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-realtime-2.1.toml",
    "current": true
  },
  {
    "id": "openai/gpt-realtime-1.5",
    "uri": "model:openai/omni/core-rt:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-realtime-1.5",
    "current": false
  },
  {
    "id": "openai/gpt-realtime-2.1-mini",
    "uri": "model:openai/omni/light-rt:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini",
    "current": true
  },
  {
    "id": "openai/gpt-realtime-translate",
    "uri": "model:openai/omni/core-translate:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-realtime-translate",
    "current": true
  },
  {
    "id": "openai/gpt-audio-1.5",
    "uri": "model:openai/omni/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-audio-1.5",
    "current": true
  },
  {
    "id": "openai/gpt-transcribe",
    "uri": "model:openai/transcribe/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-transcribe",
    "current": true
  },
  {
    "id": "openai/whisper-tiny",
    "uri": "model:openai/transcribe/core-open/39m:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/whisper-tiny",
    "current": true
  },
  {
    "id": "openai/gpt-image-2.6-flare",
    "uri": "model:openai/image/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-image-2.6-flare",
    "current": true
  },
  {
    "id": "openai/gpt-image-2.6-sunburst",
    "uri": "model:openai/image/high:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst",
    "current": true
  },
  {
    "id": "openai/text-embedding-3-large",
    "uri": "model:openai/embed/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/text-embedding-3-large",
    "current": true
  },
  {
    "id": "openai/text-embedding-3-small",
    "uri": "model:openai/embed/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/text-embedding-3-small",
    "current": true
  },
  {
    "id": "openai/text-embedding-ada-002",
    "uri": "model:openai/embed/core:002",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/models/text-embedding-ada-002",
    "current": false
  },
  {
    "id": "openai/gpt-5-codex",
    "uri": "model:openai/text/core-code:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-codex.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.1-codex",
    "uri": "model:openai/text/core-code:5.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.1-codex.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.2-codex",
    "uri": "model:openai/text/core-code:5.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.2-codex.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.3-codex",
    "uri": "model:openai/text/core-code:5.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/4faf622d1efc54d6dc8e3eba5d3c082029d6b3b5/providers/openai/models/gpt-5.3-codex.toml",
    "current": false
  },
  {
    "id": "openai/gpt-oss-safeguard-120b",
    "uri": "model:openai/text/core-guard-open/120b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/gpt-oss-safeguard-120b",
    "current": true
  },
  {
    "id": "openai/gpt-oss-120b",
    "uri": "model:openai/text/core-open/120b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/gpt-oss-120b",
    "current": true
  },
  {
    "id": "openai/o3-deep-research",
    "uri": "model:openai/text/core-research:o3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o3-deep-research.toml",
    "current": false
  },
  {
    "id": "openai/gpt-3.5-turbo",
    "uri": "model:openai/text/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-3.5-turbo.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4",
    "uri": "model:openai/text/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4.1",
    "uri": "model:openai/text/core:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4.1.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4o",
    "uri": "model:openai/text/core:4o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4o.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5",
    "uri": "model:openai/text/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.1",
    "uri": "model:openai/text/core:5.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.1.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.2",
    "uri": "model:openai/text/core:5.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.2.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.4",
    "uri": "model:openai/text/core:5.4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/e11ad7c01a9ed6989222bc30b0c062b595f60838/providers/openai/models/gpt-5.4.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.5",
    "uri": "model:openai/text/core:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/3e0fe362f296489da0781df7f62531e05bcf7dc9/providers/openai/models/gpt-5.5.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.6-terra",
    "uri": "model:openai/text/core:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6dfc39c81b6cd57a91c155aa7b4f68ed1b360da0/providers/openai/models/gpt-5.6-terra.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6-sol",
    "uri": "model:openai/text/core:6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-sol.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6.1-sol",
    "uri": "model:openai/text/core:6.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ae762dbd8d0e185e831d37a696199ac28c979aa6/providers/openai/models/gpt-6.1-sol.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6.2-sol",
    "uri": "model:openai/text/core:6.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-sol.toml",
    "current": true
  },
  {
    "id": "openai/o1",
    "uri": "model:openai/text/core:o1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o1.toml",
    "current": false
  },
  {
    "id": "openai/o3",
    "uri": "model:openai/text/core:o3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o3.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.1-codex-mini",
    "uri": "model:openai/text/light-code:5.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.1-codex-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-oss-safeguard-20b",
    "uri": "model:openai/text/light-guard-open/20b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/gpt-oss-safeguard-20b",
    "current": true
  },
  {
    "id": "openai/gpt-oss-20b",
    "uri": "model:openai/text/light-open/20b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/gpt-oss-20b",
    "current": true
  },
  {
    "id": "openai/o4-mini-deep-research",
    "uri": "model:openai/text/light-research:o4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o4-mini-deep-research.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4-turbo",
    "uri": "model:openai/text/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4-turbo.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4.1-mini",
    "uri": "model:openai/text/light:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4.1-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4o-mini",
    "uri": "model:openai/text/light:4o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4o-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5-mini",
    "uri": "model:openai/text/light:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.4-mini",
    "uri": "model:openai/text/light:5.4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d839cd37d4fa79a0fb59180a15070e921eda6880/providers/openai/models/gpt-5.4-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.6-luna",
    "uri": "model:openai/text/light:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6dfc39c81b6cd57a91c155aa7b4f68ed1b360da0/providers/openai/models/gpt-5.6-luna.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6.1-terra",
    "uri": "model:openai/text/light:6.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/f290f5f68cd5592b3f77d7a359fc20ce4148e5e4/providers/openai/models/gpt-6.1-terra.toml",
    "current": true
  },
  {
    "id": "openai/o3-mini",
    "uri": "model:openai/text/light:o3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o3-mini.toml",
    "current": false
  },
  {
    "id": "openai/o4-mini",
    "uri": "model:openai/text/light:o4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o4-mini.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.1-codex-max",
    "uri": "model:openai/text/ultra-code:5.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.1-codex-max.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.6-cyber",
    "uri": "model:openai/text/ultra-restricted:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.6-cyber.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5-pro",
    "uri": "model:openai/text/ultra:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-pro.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.2-pro",
    "uri": "model:openai/text/ultra:5.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.2-pro.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.4-pro",
    "uri": "model:openai/text/ultra:5.4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/e11ad7c01a9ed6989222bc30b0c062b595f60838/providers/openai/models/gpt-5.4-pro.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.5-pro",
    "uri": "model:openai/text/ultra:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/f1cad8fdc08f08eacbdee195b0a87908cd088943/providers/openai/models/gpt-5.5-pro.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.6-sol",
    "uri": "model:openai/text/ultra:5.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6dfc39c81b6cd57a91c155aa7b4f68ed1b360da0/providers/openai/models/gpt-5.6-sol.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6-astra",
    "uri": "model:openai/text/ultra:6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/fe5b09c6ea3ffd4f82e72b3d4bb6a8b670688b56/providers/openai/models/gpt-6-astra.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6.2-astra",
    "uri": "model:openai/text/ultra:6.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-astra.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6.3-astra",
    "uri": "model:openai/text/ultra:6.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/684c6c62f511b68b4af3f65ce3f0d37503f84a64/providers/openai/models/gpt-6.3-astra.toml",
    "current": true
  },
  {
    "id": "openai/o1-pro",
    "uri": "model:openai/text/ultra:o1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o1-pro.toml",
    "current": false
  },
  {
    "id": "openai/o3-pro",
    "uri": "model:openai/text/ultra:o3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/o3-pro.toml",
    "current": false
  },
  {
    "id": "openai/gpt-4.1-nano",
    "uri": "model:openai/text/nano:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-4.1-nano.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5-nano",
    "uri": "model:openai/text/nano:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-nano.toml",
    "current": false
  },
  {
    "id": "openai/gpt-5.4-nano",
    "uri": "model:openai/text/nano:5.4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d839cd37d4fa79a0fb59180a15070e921eda6880/providers/openai/models/gpt-5.4-nano.toml",
    "current": false
  },
  {
    "id": "openai/gpt-6-luna",
    "uri": "model:openai/text/nano:6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-luna.toml",
    "current": true
  },
  {
    "id": "openai/gpt-realtime-whisper",
    "uri": "model:openai/transcribe/core-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-realtime-whisper.toml",
    "current": true
  },
  {
    "id": "openai/whisper-large-v3",
    "uri": "model:openai/transcribe/core-open/1.55b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/whisper-large-v3",
    "current": true
  },
  {
    "id": "openai/whisper-large-v3-turbo",
    "uri": "model:openai/transcribe/core-open/809m:3",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openai/whisper-large-v3-turbo",
    "current": true
  },
  {
    "id": "openbmb/minicpm-v-4.7-35b-a3b",
    "uri": "model:openbmb/text/core-open/35b-a3b:4.7",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B",
    "current": true
  },
  {
    "id": "openbmb/minicpm5-2b",
    "uri": "model:openbmb/text/light-open/2b:5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openbmb/MiniCPM5-2B",
    "current": true
  },
  {
    "id": "openbmb/minicpm5-1b",
    "uri": "model:openbmb/text/nano-open/1b:5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/openbmb/MiniCPM5-1B",
    "current": true
  },
  {
    "id": "opendatalab/mineru2.5-2509-1.2b",
    "uri": "model:opendatalab/text/core-ocr-open/1.2b:2.5",
    "license": "AGPL-3.0-only",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/opendatalab/MinerU2.5-2509-1.2B",
    "current": true
  },
  {
    "id": "ovh/olala-mini-7a1b",
    "uri": "model:ovh/text/light-open/6.8b-a1b:1.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/OVHaiLLM/Olala-v1.0-mini-7A1B",
    "current": true
  },
  {
    "id": "paddlepaddle/paddleocr-vl",
    "uri": "model:paddlepaddle/text/core-ocr-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/PaddlePaddle/PaddleOCR-VL",
    "current": false
  },
  {
    "id": "paddlepaddle/paddleocr-vl-1.6",
    "uri": "model:paddlepaddle/text/core-ocr-open:1.6",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.6",
    "current": true
  },
  {
    "id": "perceptron/perceptron-mk1",
    "uri": "model:perceptron/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perceptron/perceptron-mk1.toml",
    "current": false
  },
  {
    "id": "perceptron/perceptron-mk1.5",
    "uri": "model:perceptron/text/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perceptron/perceptron-mk1.5.toml",
    "current": true
  },
  {
    "id": "perplexity/sonar-deep-research",
    "uri": "model:perplexity/text/core-research:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perplexity/sonar-deep-research.toml",
    "current": false
  },
  {
    "id": "perplexity/sonar",
    "uri": "model:perplexity/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perplexity/sonar.toml",
    "current": false
  },
  {
    "id": "perplexity/sonar-pro",
    "uri": "model:perplexity/text/high:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perplexity/sonar-pro.toml",
    "current": false
  },
  {
    "id": "phocinae/phocinae-largha-150m-v1",
    "uri": "model:phocinae/decision/core-open/150m:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Phocinae/Phocinae-Largha-150M-v1",
    "current": true
  },
  {
    "id": "poolside/laguna-m.1",
    "uri": "model:poolside/text/ultra-code-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/poolside/Laguna-M.1",
    "current": true
  },
  {
    "id": "poolside/laguna-s-2.1",
    "uri": "model:poolside/text/core-code-weights:2.1",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/poolside/Laguna-S-2.1",
    "current": true
  },
  {
    "id": "poolside/laguna-xs.2",
    "uri": "model:poolside/text/light-code-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/poolside/Laguna-XS.2",
    "current": true
  },
  {
    "id": "poolside/laguna-xs-2.1",
    "uri": "model:poolside/text/light-code-weights:2.1",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/poolside/Laguna-XS-2.1",
    "current": true
  },
  {
    "id": "quiverai/arrow-2",
    "uri": "model:quiverai/image/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/quiverai/arrow-2.toml",
    "current": true
  },
  {
    "id": "quiverai/arrow-2-telos",
    "uri": "model:quiverai/image/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/quiverai/arrow-2-telos.toml",
    "current": true
  },
  {
    "id": "recursive/flint",
    "uri": "model:recursive/text/core-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/RecursiveSI/flint",
    "current": false
  },
  {
    "id": "recursive/flint-v1.1",
    "uri": "model:recursive/text/core-open:1.1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/RecursiveSI/flint-v1.1",
    "current": true
  },
  {
    "id": "reflection/beam-1.0-501b-a23b",
    "uri": "model:reflection/text/core-open/501b-a23b:1.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/reflection/Beam-1.0-501B-A23B",
    "current": true
  },
  {
    "id": "rekaai/reka-flash-3",
    "uri": "model:rekaai/text/core-open:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/RekaAI/reka-flash-3",
    "current": true
  },
  {
    "id": "rekaai/reka-edge",
    "uri": "model:rekaai/text/light-weights:2603",
    "license": "BUSL-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/RekaAI/reka-edge-2603",
    "current": true
  },
  {
    "id": "relace/relace-apply-3",
    "uri": "model:relace/text/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/relace/relace-apply-3.toml",
    "current": true
  },
  {
    "id": "relace/relace-search",
    "uri": "model:relace/text/high:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/relace/relace-search.toml",
    "current": true
  },
  {
    "id": "respan/span-02",
    "uri": "model:respan/decision/core-open:02",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/respanai/span-02",
    "current": true
  },
  {
    "id": "respan/span-01",
    "uri": "model:respan/decision/core:01",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/respan/span-01.toml",
    "current": true
  },
  {
    "id": "sakana/fugu",
    "uri": "model:sakana/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://raw.githubusercontent.com/SakanaAI/fugu/refs/heads/main/configs/files/fugu.json",
    "current": true
  },
  {
    "id": "sakana/fugu-max",
    "uri": "model:sakana/text/high:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/sakana/fugu-max.toml",
    "current": false
  },
  {
    "id": "sakana/fugu-max-v2",
    "uri": "model:sakana/text/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://sakana.ai/sakana-code-release/",
    "current": true
  },
  {
    "id": "sakana/sakana-namazu",
    "uri": "model:sakana/text/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://sakana.ai/namazu/",
    "current": true
  },
  {
    "id": "sakana/fugu-ultra",
    "uri": "model:sakana/text/ultra:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://raw.githubusercontent.com/SakanaAI/fugu/refs/heads/main/configs/files/fugu.json",
    "current": false
  },
  {
    "id": "sakana/fugu-ultra-v2",
    "uri": "model:sakana/text/ultra:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/sakana/fugu-ultra-v2.toml",
    "current": true
  },
  {
    "id": "sarvam/sarvam-105b",
    "uri": "model:sarvam/text/ultra-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/sarvamai/sarvam-105b",
    "current": true
  },
  {
    "id": "sensenova/sensenova-6.9-flash",
    "uri": "model:sensenova/text/core:6.9",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.sensetime.com/en/news/sensenova-6-9-flash-20261216-1725",
    "current": true
  },
  {
    "id": "stepfun/step-3.5-flash",
    "uri": "model:stepfun/text/light-open:3.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/stepfun-ai/Step-3.5-Flash",
    "current": false
  },
  {
    "id": "stepfun/step-3.7-flash",
    "uri": "model:stepfun/text/light-open:3.7",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/stepfun-ai/Step-3.7-Flash",
    "current": true
  },
  {
    "id": "stepfun/step-5",
    "uri": "model:stepfun/text/ultra:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/742075b01647b23f6d732abbf74f9800f296ab9b/models/stepfun/step-5.toml",
    "current": true
  },
  {
    "id": "subquadratic/subq-savant-1.5",
    "uri": "model:subquadratic/text/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.subq.ai/using-the-api/models/#subq-savant-15",
    "current": false
  },
  {
    "id": "subquadratic/subq-savant-1.4",
    "uri": "model:subquadratic/text/core:1.4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.subq.ai/using-the-api/models/#subq-savant-14",
    "current": true
  },
  {
    "id": "swiss-ai/apertus-8b",
    "uri": "model:swiss-ai/text/core-open/8b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/swiss-ai/Apertus-8B-Instruct-2509",
    "current": false
  },
  {
    "id": "swiss-ai/apertus-v1.5-8b",
    "uri": "model:swiss-ai/text/core-open/8b:1.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/swiss-ai/Apertus-v1.5-8B",
    "current": true
  },
  {
    "id": "swiss-ai/apertus-70b",
    "uri": "model:swiss-ai/text/ultra-open/70b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/swiss-ai/Apertus-70B-Instruct-2509",
    "current": false
  },
  {
    "id": "swiss-ai/apertus-v1.5-70b",
    "uri": "model:swiss-ai/text/ultra-open/70b:1.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/swiss-ai/Apertus-v1.5-70B",
    "current": true
  },
  {
    "id": "tencent/hy3",
    "uri": "model:tencent/text/core-open:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy3",
    "current": true
  },
  {
    "id": "tencent/hy4",
    "uri": "model:tencent/text/core-weights:4",
    "license": "Tencent Hy License, Version 1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy4",
    "current": true
  },
  {
    "id": "tencent/hy4-flash",
    "uri": "model:tencent/text/light-weights:4",
    "license": "Tencent Hy License, Version 1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy4-flash",
    "current": false
  },
  {
    "id": "tencent/hy4.1-flash",
    "uri": "model:tencent/text/light-weights:4.1",
    "license": "Tencent Hy License, Version 1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy4.1-flash",
    "current": true
  },
  {
    "id": "tencent/hy-decision-v0.1-flash",
    "uri": "model:tencent/decision/light:0.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://cloud.tencent.com/document/product/1823/143067",
    "current": true
  },
  {
    "id": "tencent/hy4-preview",
    "uri": "model:tencent/text/core-open:4preview",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy4-preview",
    "current": false
  },
  {
    "id": "tencent/hy-mt2-30b-a3b",
    "uri": "model:tencent/text/core-translate-open/30b-a3b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT2-30B-A3B",
    "current": false
  },
  {
    "id": "tencent/hy-mt2-7b",
    "uri": "model:tencent/text/core-translate-open/7b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT2-7B",
    "current": false
  },
  {
    "id": "tencent/hy-mt2-1.8b",
    "uri": "model:tencent/text/core-translate-open/1.8b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT2-1.8B",
    "current": false
  },
  {
    "id": "tencent/hy-mt3-30b-a3b",
    "uri": "model:tencent/text/core-translate-open/30b-a3b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT3-30B-A3B",
    "current": true
  },
  {
    "id": "tencent/hy-mt3-7b",
    "uri": "model:tencent/text/core-translate-open/7b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT3-7B",
    "current": true
  },
  {
    "id": "tencent/hy-mt3-1.8b",
    "uri": "model:tencent/text/core-translate-open/1.8b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/tencent/Hy-MT3-1.8B",
    "current": true
  },
  {
    "id": "thinkingmachines/inkling-small",
    "uri": "model:thinkingmachines/text/core-open/276b-a12b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/thinkingmachines/Inkling-Small",
    "current": false
  },
  {
    "id": "thinkingmachines/inkling-2-small",
    "uri": "model:thinkingmachines/text/core-open/594b-a17b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://thinkingmachines.ai/model-card/inkling-2-small/",
    "current": true
  },
  {
    "id": "thinkingmachines/inkling-2-mini",
    "uri": "model:thinkingmachines/text/light-open/26.4b-a3.4b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://thinkingmachines.ai/model-card/inkling-2-mini/",
    "current": true
  },
  {
    "id": "thinkingmachines/inkling-2-mini-base",
    "uri": "model:thinkingmachines/text/light-base-open/26.4b-a3.4b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base",
    "current": true
  },
  {
    "id": "thinkingmachines/inkling",
    "uri": "model:thinkingmachines/text/ultra-open/975b-a41b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/thinkingmachines/Inkling",
    "current": false
  },
  {
    "id": "typesafe/jev-1.13.0",
    "uri": "model:typesafe/decision/core:1.13.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/typesafe/jev-1.13.0.toml",
    "current": false
  },
  {
    "id": "typesafe/jev-1.14.0",
    "uri": "model:typesafe/decision/core:1.14.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/typesafe/jev-1.14.0.toml",
    "current": false
  },
  {
    "id": "typesafe/jev-1.16.0",
    "uri": "model:typesafe/decision/core:1.16.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.typesafe.ai/models.md",
    "current": true
  },
  {
    "id": "unbiased/pareto-26.10",
    "uri": "model:unbiased/text/core:26.10",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/unbiased/pareto-26.10.toml",
    "current": false,
    "former_native": { "nanogpt": "unbiased/pareto-26.10" }
  },
  {
    "id": "upstage/solar-10.7b-instruct-v1.0",
    "uri": "model:upstage/text/core-weights/10.7b:1.0",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/upstage/SOLAR-10.7B-Instruct-v1.0",
    "current": true
  },
  {
    "id": "upstage/solar-mini4",
    "uri": "model:upstage/text/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/upstage/solar-mini4.toml",
    "current": false
  },
  {
    "id": "upstage/solar-mini-4-5",
    "uri": "model:upstage/text/light:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/c6395158bcdbe620e27731ac362e46bfbd1cb4d7/models/upstage/solar-mini-4-5.toml",
    "current": true
  },
  {
    "id": "upstage/solar-pro2",
    "uri": "model:upstage/text/ultra:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/upstage/solar-pro2.toml",
    "current": false,
    "former_native": { "upstage": "solar-pro2" }
  },
  {
    "id": "upstage/solar-pro3",
    "uri": "model:upstage/text/ultra:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/upstage/solar-pro3.toml",
    "current": false,
    "former_native": { "upstage": "solar-pro3" }
  },
  {
    "id": "upstage/solar-pro4",
    "uri": "model:upstage/text/ultra:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/upstage/solar-pro4.toml",
    "current": true
  },
  {
    "id": "vispark/vision-medium",
    "uri": "model:vispark/text/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/vispark/vision-medium.toml",
    "current": true
  },
  {
    "id": "vispark/vision-small",
    "uri": "model:vispark/text/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/vispark/vision-small.toml",
    "current": true
  },
  {
    "id": "vispark/vision-large",
    "uri": "model:vispark/text/ultra:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/vispark/vision-large.toml",
    "current": true
  },
  {
    "id": "vivgrid/viv-fast",
    "uri": "model:vivgrid/text/light-code:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/vivgrid/viv-fast.toml",
    "current": true
  },
  {
    "id": "writer/palmyra-x4",
    "uri": "model:writer/text/core:x4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/writer/palmyra-x4.toml",
    "current": false
  },
  {
    "id": "writer/palmyra-x5",
    "uri": "model:writer/text/core:x5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/writer/palmyra-x5.toml",
    "current": true
  },
  {
    "id": "writer/palmyra-vision-7b",
    "uri": "model:writer/text/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2548b4583cce12f2bb3ec91f008472680310ff2e/models/writer/palmyra-vision-7b.toml",
    "current": true
  },
  {
    "id": "xai/grok-imagine-image",
    "uri": "model:xai/image/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-imagine-image.toml",
    "current": false
  },
  {
    "id": "xai/grok-imagine-image-2.0",
    "uri": "model:xai/image/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-imagine-image-2.0.toml",
    "current": true
  },
  {
    "id": "xai/grok-imagine-image-quality",
    "uri": "model:xai/image/high:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-imagine-image-quality.toml",
    "current": true
  },
  {
    "id": "xai/grok-build-0.1",
    "uri": "model:xai/text/core-code:0.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-build-0.1.toml",
    "current": true
  },
  {
    "id": "xai/grok-4.20-0309-reasoning",
    "uri": "model:xai/text/core:4.20",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ad34d7948c9b214995006e1cf33fccff20c60c3a/providers/xai/models/grok-4.20-0309-reasoning.toml",
    "current": false
  },
  {
    "id": "xai/grok-4.3",
    "uri": "model:xai/text/core:4.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ca380a136e365d8abb776010e07ef992fcf65072/providers/xai/models/grok-4.3.toml",
    "current": true
  },
  {
    "id": "xai/grok-code-fast-1",
    "uri": "model:xai/text/light-code:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-code-fast-1.toml",
    "current": false
  },
  {
    "id": "xai/grok-4-fast-reasoning",
    "uri": "model:xai/text/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-4-fast-reasoning.toml",
    "current": false
  },
  {
    "id": "xai/grok-4.1-fast-reasoning",
    "uri": "model:xai/text/light:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-4.1-fast-reasoning.toml",
    "current": false
  },
  {
    "id": "xai/grok-4.5",
    "uri": "model:xai/text/ultra:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/4e4161773e2e0e7ff02b4b4a89e6e7b3be81de98/providers/xai/models/grok-4.5.toml",
    "current": false
  },
  {
    "id": "xai/grok-4.6",
    "uri": "model:xai/text/ultra:4.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2f038556752cc5c05febea83789e266903738491/providers/xai/models/grok-4.6.toml",
    "current": false
  },
  {
    "id": "xai/grok-4.7",
    "uri": "model:xai/text/ultra:4.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml",
    "current": true
  },
  {
    "id": "xai/grok-voice-transcribe-2.0",
    "uri": "model:xai/transcribe/core-rt:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-voice-transcribe-2.0.toml",
    "current": true
  },
  {
    "id": "xai/grok-tts",
    "uri": "model:xai/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-tts.toml",
    "current": true
  },
  {
    "id": "xai/grok-imagine-video-1.5",
    "uri": "model:xai/video/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-imagine-video-1.5.toml",
    "current": true
  },
  {
    "id": "xai/grok-imagine-video-1.5-lite",
    "uri": "model:xai/video/light:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-imagine-video-1.5-lite.toml",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2-flash",
    "uri": "model:xiaomi/text/core-open:2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash",
    "current": false
  },
  {
    "id": "xiaomi/mimo-v2.5",
    "uri": "model:xiaomi/text/core-open:2.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.5",
    "current": false
  },
  {
    "id": "xiaomi/mimo-v2.6-flash",
    "uri": "model:xiaomi/text/core-open:2.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2-omni",
    "uri": "model:xiaomi/text/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2-omni.toml",
    "current": false
  },
  {
    "id": "xiaomi/mimo-v2.5-pro",
    "uri": "model:xiaomi/text/high-open:2.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.5-Pro",
    "current": false
  },
  {
    "id": "xiaomi/mimo-v2.6-pro",
    "uri": "model:xiaomi/text/high-open:2.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2-pro",
    "uri": "model:xiaomi/text/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2-pro.toml",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2.5-tts-voiceclone",
    "uri": "model:xiaomi/tts/core-voiceclone:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2.5-tts-voiceclone.toml",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2.5-tts-voicedesign",
    "uri": "model:xiaomi/tts/core-voicedesign:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2.5-tts-voicedesign.toml",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2.5-tts",
    "uri": "model:xiaomi/tts/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2.5-tts.toml",
    "current": true
  },
  {
    "id": "zhipuai/glm-image",
    "uri": "model:zhipuai/image/core-open:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-Image",
    "current": true
  },
  {
    "id": "zhipuai/autoglm-phone-9b-multilingual",
    "uri": "model:zhipuai/text/core-gui-open/9b:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/AutoGLM-Phone-9B-Multilingual",
    "current": true
  },
  {
    "id": "zhipuai/glm-4.5",
    "uri": "model:zhipuai/text/core-open:4.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.5",
    "current": false
  },
  {
    "id": "zhipuai/glm-4.6",
    "uri": "model:zhipuai/text/core-open:4.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.6",
    "current": false
  },
  {
    "id": "zhipuai/glm-4.7",
    "uri": "model:zhipuai/text/core-open:4.7",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.7",
    "current": true
  },
  {
    "id": "zhipuai/glm-5-turbo",
    "uri": "model:zhipuai/text/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/zhipuai/glm-5-turbo.toml",
    "current": true
  },
  {
    "id": "zhipuai/glm-4.5-air",
    "uri": "model:zhipuai/text/light-open:4.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.5-Air",
    "current": false
  },
  {
    "id": "zhipuai/glm-4.7-flashx",
    "uri": "model:zhipuai/text/light-open:4.7",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.7-Flash",
    "current": false
  },
  {
    "id": "zhipuai/glm-5.3-flash",
    "uri": "model:zhipuai/text/light-open:5.3",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5.3-Flash",
    "current": true
  },
  {
    "id": "zhipuai/glm-4.5-flash",
    "uri": "model:zhipuai/text/light:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/zhipuai/glm-4.5-flash.toml",
    "current": false
  },
  {
    "id": "zhipuai/glm-5",
    "uri": "model:zhipuai/text/ultra-open:5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5",
    "current": false
  },
  {
    "id": "zhipuai/glm-5.1",
    "uri": "model:zhipuai/text/ultra-open:5.1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5.1",
    "current": false
  },
  {
    "id": "zhipuai/glm-5.2",
    "uri": "model:zhipuai/text/ultra-open:5.2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5.2",
    "current": true
  },
  {
    "id": "zhipuai/glm-5.3",
    "uri": "model:zhipuai/text/ultra-weights:5.3",
    "license": "GLM-5.3 License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5.3",
    "current": false
  },
  {
    "id": "zhipuai/glm-5.4",
    "uri": "model:zhipuai/text/ultra-weights:5.4",
    "license": "GLM-5.4 License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-5.4",
    "current": true
  },
  {
    "id": "zhipuai/glm-4.6v-flash",
    "uri": "model:zhipuai/text/nano-open:4.6",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.6V-Flash",
    "current": false
  },
  {
    "id": "zhipuai/glm-4.7-flash",
    "uri": "model:zhipuai/text/nano-open:4.7",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/zai-org/GLM-4.7-Flash",
    "current": true
  },
  {
    "id": "zhipuai/glm-5.3-flashx-legal",
    "uri": "model:zhipuai/text/light-legal:5.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/zhipuai/glm-5.3-flashx-legal.toml",
    "current": true
  },
  {
    "id": "zhipuai/glm-4-32b-0414-128k",
    "uri": "model:zhipuai/text/core-open/32b:4.0414",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/zhipuai/glm-4-32b-0414-128k.toml",
    "current": true
  },
  {
    "id": "stepfun/stepaudio-2.5-chat",
    "uri": "model:stepfun/text/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/stepfun/stepaudio-2.5-chat.toml",
    "current": false
  },
  {
    "id": "stepfun/stepaudio-3-chat",
    "uri": "model:stepfun/text/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/e3c9e7e10f477e01ca431ecf37a4f1c5c5d45942/models/stepfun/stepaudio-3-chat.toml",
    "current": true
  },
  {
    "id": "stepfun/step-1o-turbo-vision",
    "uri": "model:stepfun/text/light:1o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/stepfun/step-1o-turbo-vision.toml",
    "current": true
  },
  {
    "id": "ricursiveai/ripple-65b-preview",
    "uri": "model:ricursiveai/text/core-code-open/65b:1preview",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/ricursiveai/ripple-65b-preview.toml",
    "current": true
  },
  {
    "id": "neoquasar/kronos-base",
    "uri": "model:neoquasar/timeseries/core-finance-open:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/NeoQuasar/Kronos-base",
    "current": true
  },
  {
    "id": "neoquasar/kronos-small",
    "uri": "model:neoquasar/timeseries/light-finance-open:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/NeoQuasar/Kronos-small",
    "current": true
  },
  {
    "id": "neoquasar/kronos-mini",
    "uri": "model:neoquasar/timeseries/nano-finance-open:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/NeoQuasar/Kronos-mini",
    "current": true
  },
  {
    "id": "amazon/chronos-2",
    "uri": "model:amazon/timeseries/core-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/amazon/chronos-2",
    "current": true
  },
  {
    "id": "amazon/chronos-t5-large",
    "uri": "model:amazon/timeseries/ultra-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/amazon/chronos-t5-large",
    "current": false
  },
  {
    "id": "google/timesfm-3.0-pytorch",
    "uri": "model:google/timeseries/core-weights:3.0",
    "license": "TimesFM Non-Commercial License v1.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/timesfm-3.0-pytorch",
    "current": true
  },
  {
    "id": "google/timesfm-2.5-200m-pytorch",
    "uri": "model:google/timeseries/core-open:2.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/timesfm-2.5-200m-pytorch",
    "current": true
  },
  {
    "id": "google/timesfm-2.0-500m-pytorch",
    "uri": "model:google/timeseries/core-open:2.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/google/timesfm-2.0-500m-pytorch",
    "current": false
  },
  {
    "id": "salesforce/moirai-2.0-r-small",
    "uri": "model:salesforce/timeseries/light-weights:2.0",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Salesforce/moirai-2.0-R-small",
    "current": true
  },
  {
    "id": "salesforce/moirai-1.1-r-large",
    "uri": "model:salesforce/timeseries/high-weights:1.1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Salesforce/moirai-1.1-R-large",
    "current": true
  },
  {
    "id": "salesforce/moirai-1.1-r-base",
    "uri": "model:salesforce/timeseries/core-weights:1.1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Salesforce/moirai-1.1-R-base",
    "current": true
  },
  {
    "id": "salesforce/moirai-1.1-r-small",
    "uri": "model:salesforce/timeseries/light-weights:1.1",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Salesforce/moirai-1.1-R-small",
    "current": false
  },
  {
    "id": "alibaba/qwen-image-2.1-pro",
    "uri": "model:alibaba/image/high:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    "current": true
  },
  {
    "id": "alibaba/qwen-image-2.1-turbo",
    "uri": "model:alibaba/image/light-weights:2.1",
    "license": "Qwen Research License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo",
    "current": true
  },
  {
    "id": "alibaba/qwen3-rerank",
    "uri": "model:alibaba/rerank/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/text-rerank-api",
    "current": true
  },
  {
    "id": "alibaba/qwen3.7-text-embedding",
    "uri": "model:alibaba/embed/core:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/embedding",
    "current": true
  },
  {
    "id": "alibaba/qwen3.7-text-embedding-flash",
    "uri": "model:alibaba/embed/light:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/embedding",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-3.1-image",
    "uri": "model:black-forest-labs/image/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bfl.ml/flux_3_1/flux31_image_overview",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-3-image",
    "uri": "model:black-forest-labs/image/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bfl.ml/release-notes",
    "current": false
  },
  {
    "id": "black-forest-labs/flux-3-image-klein",
    "uri": "model:black-forest-labs/image/light-weights:3",
    "license": "FLUX Kommunity License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/flux-3-image-klein",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-2-pro",
    "uri": "model:black-forest-labs/image/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://bfl.ai/blog/flux-2",
    "current": false
  },
  {
    "id": "black-forest-labs/flux-2-flex",
    "uri": "model:black-forest-labs/image/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://bfl.ai/blog/flux-2",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-2-max",
    "uri": "model:black-forest-labs/image/ultra:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bfl.ml/release-notes",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-2-dev",
    "uri": "model:black-forest-labs/image/core-weights:2",
    "license": "FLUX Non-Commercial License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.2-dev",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-2-klein-9b",
    "uri": "model:black-forest-labs/image/light-weights:2",
    "license": "FLUX Non-Commercial License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.2-klein-9B",
    "current": false
  },
  {
    "id": "black-forest-labs/flux-2-klein-4b",
    "uri": "model:black-forest-labs/image/light-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.2-klein-4B",
    "current": true
  },
  {
    "id": "bytedance-seed/seedance-2.6-flash",
    "uri": "model:bytedance-seed/video/light:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/c0d38ed7038117b16c32ee8bba660c4ee6d68306/models/bytedance-seed/seedance-2.6-flash.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seedance-2.5-flash",
    "uri": "model:bytedance-seed/video/light:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://ark.volcengine.com/region:cn-beijing/docs/model-release-announcement.md",
    "current": false
  },
  {
    "id": "minimax/MiniMax-H3-Max",
    "uri": "model:minimax/video/high:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/guides/video-generation",
    "current": true
  },
  {
    "id": "mistral/codestral-embed-2505",
    "uri": "model:mistral/embed/core-code:25.05",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/models/codestral-embed-25-05",
    "current": true
  },
  {
    "id": "nace-ai/drex-max",
    "uri": "model:nace-ai/decision/high-weights/27b:1",
    "license": "Nace.AI Open RAIL-M",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nace-ai/drex-max-v1",
    "current": false
  },
  {
    "id": "nace-ai/drex-max-finance",
    "uri": "model:nace-ai/decision/high-finance:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://console.nace.ai/docs/drex/reference/models",
    "current": false,
    "former_native": { "openrouter": "nace-ai/drex-max-finance", "deepinfra": "nace-ai/drex-max-finance" }
  },
  {
    "id": "nace-ai/drex-max-v2",
    "uri": "model:nace-ai/decision/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://console.nace.ai/docs/drex/reference/models",
    "current": false
  },
  {
    "id": "nace-ai/drex-max-v2.5",
    "uri": "model:nace-ai/decision/high:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://console.nace.ai/docs/drex/reference/models",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-embed-1b",
    "uri": "model:nvidia/embed/core-weights/1b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3.5-Embed-1B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-embed-8b",
    "uri": "model:nvidia/embed/core-weights/8b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3.5-Embed-8B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3-embed-1b",
    "uri": "model:nvidia/embed/core-weights/1b:3",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3-Embed-1B-BF16",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3-embed-8b",
    "uri": "model:nvidia/embed/core-weights/8b:3",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3-Embed-8B-BF16",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3.5-rerank-1b",
    "uri": "model:nvidia/rerank/core-weights/1b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3.5-Rerank-1B-BF16",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-rerank-8b",
    "uri": "model:nvidia/rerank/core-weights/8b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3.5-Rerank-8B-BF16",
    "current": true
  },
  {
    "id": "cohere/embed-v5.0-pro",
    "uri": "model:cohere/embed/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/cohere-embed",
    "current": true
  },
  {
    "id": "cohere/embed-v5.0-fast",
    "uri": "model:cohere/embed/light:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/cohere-embed",
    "current": true
  },
  {
    "id": "cohere/embed-v4.0",
    "uri": "model:cohere/embed/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/cohere-embed",
    "current": false
  },
  {
    "id": "cohere/embed-multilingual-v3.0",
    "uri": "model:cohere/embed/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/cohere-embed",
    "current": false
  },
  {
    "id": "cohere/embed-multilingual-light-v3.0",
    "uri": "model:cohere/embed/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/cohere-embed",
    "current": false
  },
  {
    "id": "cohere/rerank-v5.0-pro",
    "uri": "model:cohere/rerank/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": true
  },
  {
    "id": "cohere/rerank-v5.0-fast",
    "uri": "model:cohere/rerank/light:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": true
  },
  {
    "id": "cohere/rerank-v4.0-pro",
    "uri": "model:cohere/rerank/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": false
  },
  {
    "id": "cohere/rerank-v4.0-fast",
    "uri": "model:cohere/rerank/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": false
  },
  {
    "id": "cohere/rerank-v3.5",
    "uri": "model:cohere/rerank/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": false
  },
  {
    "id": "cohere/rerank-multilingual-v3.0",
    "uri": "model:cohere/rerank/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cohere.com/docs/rerank",
    "current": false
  },
  {
    "id": "cohere/cohere-transcribe-03-2026",
    "uri": "model:cohere/transcribe/core-open:2603",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/cohere-transcribe-03-2026",
    "current": false
  },
  {
    "id": "microsoft/microsoft-decision-1.1",
    "uri": "model:microsoft/decision/core:1.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://commandline.microsoft.com/microsoft-decision-model-ga/",
    "current": true
  },
  {
    "id": "microsoft/microsoft-decision-1",
    "uri": "model:microsoft/decision/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://commandline.microsoft.com/microsoft-decision-model-ga/",
    "current": false
  },
  {
    "id": "microsoft/mai-image-2.7",
    "uri": "model:microsoft/image/core:2.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image",
    "current": true
  },
  {
    "id": "microsoft/mai-image-2.7-flash",
    "uri": "model:microsoft/image/light:2.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image",
    "current": true
  },
  {
    "id": "microsoft/mai-image-2.6",
    "uri": "model:microsoft/image/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image",
    "current": false
  },
  {
    "id": "microsoft/mai-image-2.6-flash",
    "uri": "model:microsoft/image/light:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-image",
    "current": false
  },
  {
    "id": "microsoft/mai-voice-2.1",
    "uri": "model:microsoft/tts/core:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/our-first-streaming-transcription-model/",
    "current": true
  },
  {
    "id": "microsoft/mai-voice-2.1-flash",
    "uri": "model:microsoft/tts/light:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/our-first-streaming-transcription-model/",
    "current": true
  },
  {
    "id": "microsoft/mai-voice-2",
    "uri": "model:microsoft/tts/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/mai-voice-2/",
    "current": false
  },
  {
    "id": "microsoft/mai-voice-2-flash",
    "uri": "model:microsoft/tts/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/introducing-mai-image-2-5-pro-and-mai-voice-2-flash/",
    "current": false
  },
  {
    "id": "microsoft/mai-transcribe-2.5",
    "uri": "model:microsoft/transcribe/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/mai-transcribe-2-5/",
    "current": true
  },
  {
    "id": "microsoft/mai-transcribe-2",
    "uri": "model:microsoft/transcribe/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/mai-transcribe-2-5/",
    "current": false
  },
  {
    "id": "microsoft/mai-transcribe-1.5",
    "uri": "model:microsoft/transcribe/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://microsoft.ai/news/mai-transcribe-1-5more-accurate-context-aware-and-built-for-production/",
    "current": false,
    "former_native": { "openrouter": "microsoft/mai-transcribe-1.5" }
  },
  {
    "id": "mistral/voxtral-small-transcribe-3-0",
    "uri": "model:mistral/transcribe/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-10-20-voxtral-3-audio-family-release",
    "current": false
  },
  {
    "id": "mistral/voxtral-small-transcribe-3-1",
    "uri": "model:mistral/transcribe/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
    "current": true
  },
  {
    "id": "mistral/voxtral-mini-transcribe-3-0",
    "uri": "model:mistral/transcribe/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-10-20-voxtral-3-audio-family-release",
    "current": false
  },
  {
    "id": "mistral/voxtral-mini-transcribe-3-1",
    "uri": "model:mistral/transcribe/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
    "current": true
  },
  {
    "id": "mistral/voxtral-mini-2602",
    "uri": "model:mistral/transcribe/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/models/voxtral-mini-transcribe-26-02",
    "current": false
  },
  {
    "id": "mistral/voxtral-mini-transcribe-realtime-3-0",
    "uri": "model:mistral/transcribe/light-rt:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-10-20-voxtral-3-audio-family-release",
    "current": false
  },
  {
    "id": "mistral/voxtral-mini-transcribe-realtime-3-1",
    "uri": "model:mistral/transcribe/light-rt:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
    "current": true
  },
  {
    "id": "mistral/voxtral-mini-transcribe-realtime-2602",
    "uri": "model:mistral/transcribe/light-rt-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602",
    "current": true
  },
  {
    "id": "mistral/voxtral-mini-tts-3-0",
    "uri": "model:mistral/tts/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-10-20-voxtral-3-audio-family-release",
    "current": false
  },
  {
    "id": "mistral/voxtral-mini-tts-3-1",
    "uri": "model:mistral/tts/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family",
    "current": true
  },
  {
    "id": "mistral/voxtral-mini-tts-2603",
    "uri": "model:mistral/tts/light-weights:26.03",
    "license": "CC-BY-NC-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603",
    "current": true
  },
  {
    "id": "alibaba/wan3.0-video",
    "uri": "model:alibaba/video/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    "current": true
  },
  {
    "id": "alibaba/wan3.0-video-prime",
    "uri": "model:alibaba/video/high:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    "current": true
  },
  {
    "id": "alibaba/wan2.7",
    "uri": "model:alibaba/video/core:2.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    "current": false
  },
  {
    "id": "alibaba/wan2.6",
    "uri": "model:alibaba/video/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
    "current": false
  },
  {
    "id": "alibaba/qwen-audio-4-tts",
    "uri": "model:alibaba/tts/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-audio-4-tts.md",
    "current": true
  },
  {
    "id": "alibaba/qwen-audio-3.1-tts-plus",
    "uri": "model:alibaba/tts/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-audio-3-1-tts-plus",
    "current": false
  },
  {
    "id": "alibaba/qwen-audio-3.1-tts-flash",
    "uri": "model:alibaba/tts/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-audio-3-1-tts-flash",
    "current": true
  },
  {
    "id": "alibaba/qwen-audio-3.0-tts-plus",
    "uri": "model:alibaba/tts/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://help.aliyun.com/en/model-studio/qwen-audio-tts-voice-list",
    "current": false
  },
  {
    "id": "alibaba/qwen-audio-3.0-tts-flash",
    "uri": "model:alibaba/tts/light:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://help.aliyun.com/en/model-studio/qwen-audio-tts-voice-list",
    "current": false
  },
  {
    "id": "alibaba/qwen-audio-4-asr",
    "uri": "model:alibaba/transcribe/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-audio-4-asr.md",
    "current": true
  },
  {
    "id": "alibaba/qwen-audio-3.1-asr-flash",
    "uri": "model:alibaba/transcribe/light:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-audio-3-1-asr-flash.md",
    "current": true
  },
  {
    "id": "alibaba/qwen-audio-3.0-asr-flash",
    "uri": "model:alibaba/transcribe/light:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/developer-guides/speech/speech-to-text-models",
    "current": false
  },
  {
    "id": "alibaba/qwen3-asr-1.7b",
    "uri": "model:alibaba/transcribe/core-open/1.7b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-ASR-1.7B",
    "current": true
  },
  {
    "id": "alibaba/qwen3-asr-0.6b",
    "uri": "model:alibaba/transcribe/core-open/0.6b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-ASR-0.6B",
    "current": true
  },
  {
    "id": "amazon/nova-2-5-sonic",
    "uri": "model:amazon/omni/core-rt:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-2-5-sonic.html",
    "current": true
  },
  {
    "id": "amazon/nova-2-sonic",
    "uri": "model:amazon/omni/core-rt:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-2-sonic.html",
    "current": false
  },
  {
    "id": "amazon/nova-2-multimodal-embeddings",
    "uri": "model:amazon/embed/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-amazon-nova-multimodal-embeddings.html",
    "current": true
  },
  {
    "id": "bytedance-seed/seedream-5.5",
    "uri": "model:bytedance-seed/image/core:5.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.byteplus.com/docs/en/modelark/seedream-5-5.md",
    "current": true
  },
  {
    "id": "bytedance-seed/seedream-5.0-pro",
    "uri": "model:bytedance-seed/image/high:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/seedream5_0_pro",
    "current": true
  },
  {
    "id": "bytedance-seed/seedream-5.0-flash",
    "uri": "model:bytedance-seed/image/light:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://ai.byteplus.com/resources/seedream-5-0-overview-what-we-know-about-this-version",
    "current": true
  },
  {
    "id": "bytedance-seed/seedream-5.0-lite",
    "uri": "model:bytedance-seed/image/core:5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/deeper-thinking-more-accurate-generation-introducing-seedream-5-0-lite",
    "current": false
  },
  {
    "id": "bytedance-seed/seedream-4.5",
    "uri": "model:bytedance-seed/image/core:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.byteplus.com/en/blog/seedream4-5",
    "current": false
  },
  {
    "id": "bytedance-seed/seedream-4.0",
    "uri": "model:bytedance-seed/image/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/seedream-4-0-officially-released-beyond-drawing-into-imagination",
    "current": false
  },
  {
    "id": "bytedance-seed/seed-audio-1.0",
    "uri": "model:bytedance-seed/audio/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/from-speech-to-audio-creation-introducing-the-seed-audio-1-0-audio-creation-model",
    "current": true
  },
  {
    "id": "bytedance-seed/doubao-embedding-vision",
    "uri": "model:bytedance-seed/embed/core:1.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://ark.volcengine.com/models/doubao-embedding-vision.md",
    "current": true
  },
  {
    "id": "minimax/MiniMax-H3-Image",
    "uri": "model:minimax/image/core-weights:3",
    "license": "MiniMax H3 Image Community License Agreement",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image",
    "current": true
  },
  {
    "id": "minimax/image-01-live",
    "uri": "model:minimax/image/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/faq/models",
    "current": true
  },
  {
    "id": "minimax/speech-2.8-hd",
    "uri": "model:minimax/tts/core:2.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.minimax.io/news/minimax-speech-28",
    "current": true
  },
  {
    "id": "minimax/speech-2.8-turbo",
    "uri": "model:minimax/tts/light:2.8",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.minimax.io/news/minimax-speech-28",
    "current": true
  },
  {
    "id": "minimax/speech-2.6-hd",
    "uri": "model:minimax/tts/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/release-notes/models",
    "current": false
  },
  {
    "id": "minimax/speech-2.6-turbo",
    "uri": "model:minimax/tts/light:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/release-notes/models",
    "current": false
  },
  {
    "id": "minimax/speech-02-hd",
    "uri": "model:minimax/tts/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/release-notes/models",
    "current": false
  },
  {
    "id": "minimax/speech-02-turbo",
    "uri": "model:minimax/tts/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/release-notes/models",
    "current": false
  },
  {
    "id": "minimax/asr-1.0",
    "uri": "model:minimax/transcribe/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://platform.minimax.io/docs/guides/speech-to-text",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-3-video",
    "uri": "model:black-forest-labs/video/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bfl.ml/release-notes",
    "current": false
  },
  {
    "id": "canopylabs/orpheus-3b-0.1-ft",
    "uri": "model:canopylabs/tts/core-open/3b:0.1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/canopylabs/orpheus-3b-0.1-ft",
    "current": true
  },
  {
    "id": "inclusionai/ming-image-0.1-design",
    "uri": "model:inclusionai/image/core:0.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/",
    "current": true
  },
  {
    "id": "meragpt/decider-1",
    "uri": "model:meragpt/decision/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://meragpt.com/docs/decider",
    "current": true
  },
  {
    "id": "meta/muse-image-1.0",
    "uri": "model:meta/image/core:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developer.meta.com/ai/resources/blog/build-with-muse-Image/",
    "current": false
  },
  {
    "id": "meta/muse-voice-transcribe-1.0",
    "uri": "model:meta/transcribe/core:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://research.meta.ai/blog/introducing-muse-voice-transcribe",
    "current": true
  },
  {
    "id": "mixedbread/mxbai-embed-large-v1",
    "uri": "model:mixedbread/embed/core-open:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/mixedbread-ai/mxbai-embed-large-v1",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-transcribe-30b-a4b",
    "uri": "model:nvidia/transcribe/core-weights/30b-a4b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B",
    "current": true
  },
  {
    "id": "nvidia/nemotron-3.5-asr-streaming-multilingual-0.6b",
    "uri": "model:nvidia/transcribe/light-rt-weights/0.6b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b",
    "current": true
  },
  {
    "id": "nvidia/parakeet-tdt-0.6b-v3",
    "uri": "model:nvidia/transcribe/light-weights/0.6b:3",
    "license": "CC-BY-4.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3",
    "current": true
  },
  {
    "id": "perplexity/pplx-decider-v1.2",
    "uri": "model:perplexity/decision/core-open/27b:1.2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/perplexity-ai/pplx-decider-v1.2",
    "current": false
  },
  {
    "id": "perplexity/pplx-decider-flash-v1.2",
    "uri": "model:perplexity/decision/light-open/4b:1.2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.2",
    "current": true
  },
  {
    "id": "perplexity/pplx-embed-v1-4b",
    "uri": "model:perplexity/embed/core-open/4b:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/perplexity-ai/pplx-embed-v1-4b",
    "current": true
  },
  {
    "id": "perplexity/pplx-embed-v1-0.6b",
    "uri": "model:perplexity/embed/core-open/0.6b:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/perplexity-ai/pplx-embed-v1-0.6b",
    "current": true
  },
  {
    "id": "subquadratic/subq-snap-1.2",
    "uri": "model:subquadratic/decision/core:1.2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.subq.ai/using-the-api/models/#subq-snap-12",
    "current": false,
    "former_native": { "vercel": "subquadratic/subq-snap-1.2" }
  },
  {
    "id": "subquadratic/subq-snap-1.3",
    "uri": "model:subquadratic/decision/core:1.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://subq.ai/subq-snap-1-3",
    "current": true
  },
  {
    "id": "tencent/hy-image-v3.5-preview",
    "uri": "model:tencent/image/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://stock.10jqka.com.cn/20260922/c680158069.shtml",
    "current": true
  },
  {
    "id": "xai/grok-voice-3.0",
    "uri": "model:xai/omni/core-rt:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.x.ai/developers/models/grok-voice-3.0",
    "current": true
  },
  {
    "id": "xiaomi/mimo-v2.5-asr",
    "uri": "model:xiaomi/transcribe/core-open:2.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.5-ASR",
    "current": true
  },
  {
    "id": "zhipuai/cogvideox-3",
    "uri": "model:zhipuai/video/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.z.ai/guides/video/cogvideox-3",
    "current": true
  },
  {
    "id": "zhipuai/embedding-3",
    "uri": "model:zhipuai/embed/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bigmodel.cn/cn/guide/models/embedding/embedding-3",
    "current": true
  },
  {
    "id": "zhipuai/embedding-2",
    "uri": "model:zhipuai/embed/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.bigmodel.cn/cn/guide/models/embedding/embedding-2",
    "current": false
  },
  {
    "id": "zhipuai/glm-asr-2512",
    "uri": "model:zhipuai/transcribe/core:2512",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.z.ai/guides/audio/glm-asr-2512",
    "current": true
  },
  {
    "id": "alibaba/gte-large-en-v1.5",
    "uri": "model:alibaba/embed/core-open/0.4b:1.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Alibaba-NLP/gte-large-en-v1.5",
    "current": true
  },
  {
    "id": "alibaba/qwen3-embedding-4b",
    "uri": "model:alibaba/embed/core-open/4b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Embedding-4B",
    "current": true
  },
  {
    "id": "alibaba/qwen3-embedding-0.6b",
    "uri": "model:alibaba/embed/core-open/0.6b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Embedding-0.6B",
    "current": true
  },
  {
    "id": "alibaba/qwen3-reranker-0.6b",
    "uri": "model:alibaba/rerank/core-open/0.6b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Reranker-0.6B",
    "current": true
  },
  {
    "id": "alibaba/qwen-image",
    "uri": "model:alibaba/image/core-open/20b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/Qwen/Qwen-Image",
    "current": true
  },
  {
    "id": "alibaba/qwen-image-3.5",
    "uri": "model:alibaba/image/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.qwencloud.com/models/qwen-image-3-5.md",
    "current": true
  },
  {
    "id": "alibaba/qwen-image-3.0",
    "uri": "model:alibaba/image/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/alibaba/qwen-image-3.0.toml",
    "current": false
  },
  {
    "id": "alibaba/qwen-image-3.0-pro",
    "uri": "model:alibaba/image/high:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/alibaba/qwen-image-3.0-pro.toml",
    "current": false
  },
  {
    "id": "baai/bge-large-en-v1.5",
    "uri": "model:baai/embed/core-open/0.3b:1.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-large-en-v1.5",
    "current": true
  },
  {
    "id": "baai/bge-base-en-v1.5",
    "uri": "model:baai/embed/core-open/0.1b:1.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-base-en-v1.5",
    "current": true
  },
  {
    "id": "baai/bge-small-en-v1.5",
    "uri": "model:baai/embed/core-open/0.03b:1.5",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-small-en-v1.5",
    "current": true
  },
  {
    "id": "baai/bge-en-icl",
    "uri": "model:baai/embed/core-open/7b:icl",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/BAAI/bge-en-icl",
    "current": true
  },
  {
    "id": "bytedance-seed/seedance-1.0-pro",
    "uri": "model:bytedance-seed/video/core:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/tech-report-of-seedance-1-0-is-now-publicly-available",
    "current": false
  },
  {
    "id": "bytedance-seed/seedance-1.0-pro-fast",
    "uri": "model:bytedance-seed/video/light:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/bytedance-seed/seedance-1.0-pro-fast.toml",
    "current": false
  },
  {
    "id": "bytedance-seed/seedance-1.5-pro",
    "uri": "model:bytedance-seed/video/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/sound-and-vision-all-in-one-take-the-official-release-of-seedance-1-5-pro",
    "current": false
  },
  {
    "id": "bytedance-seed/seedance-2.0-fast",
    "uri": "model:bytedance-seed/video/light:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://seed.bytedance.com/en/blog/seedance-2-0-official-launch",
    "current": false
  },
  {
    "id": "bytedance-seed/seedance-2.0-mini",
    "uri": "model:bytedance-seed/video/nano:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/bytedance-seed/seedance-2.0-mini.toml",
    "current": true
  },
  {
    "id": "minimax/MiniMax-H3-Highspeed",
    "uri": "model:minimax/video/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/minimax/MiniMax-H3-Highspeed.toml",
    "current": true
  },
  {
    "id": "minimax/MiniMax-H3-Lite",
    "uri": "model:minimax/video/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/minimax/MiniMax-H3-Lite.toml",
    "current": true
  },
  {
    "id": "minimax/MiniMax-Hailuo-2.3",
    "uri": "model:minimax/video/core:2.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/minimax/MiniMax-Hailuo-2.3.toml",
    "current": false
  },
  {
    "id": "minimax/MiniMax-Hailuo-2.3-Fast",
    "uri": "model:minimax/video/light:2.3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/minimax/MiniMax-Hailuo-2.3-Fast.toml",
    "current": false
  },
  {
    "id": "minimax/MiniMax-Hailuo-02",
    "uri": "model:minimax/video/core:02",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/minimax/MiniMax-Hailuo-02.toml",
    "current": false
  },
  {
    "id": "mistral/mistral-moderation-2603",
    "uri": "model:mistral/text/core-guard:26.03",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/mistral/mistral-moderation-2603.toml",
    "current": true
  },
  {
    "id": "mistral/mistral-ocr-4-1",
    "uri": "model:mistral/text/core-ocr:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/mistral/mistral-ocr-4-1.toml",
    "current": true
  },
  {
    "id": "mistral/mistral-ocr-2512",
    "uri": "model:mistral/text/core-ocr:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/mistral/mistral-ocr-2512.toml",
    "current": false
  },
  {
    "id": "xai/grok-imagine-video",
    "uri": "model:xai/video/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/xai/grok-imagine-video.toml",
    "current": false
  },
  {
    "id": "recraft/recraft-v4.1",
    "uri": "model:recraft/image/core:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1.toml",
    "current": true
  },
  {
    "id": "recraft/recraft-v4.1-flash",
    "uri": "model:recraft/image/light:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-flash.toml",
    "current": true
  },
  {
    "id": "recraft/recraft-v4.1-pro",
    "uri": "model:recraft/image/high:4.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-pro.toml",
    "current": true
  },
  {
    "id": "recraft/recraft-v4",
    "uri": "model:recraft/image/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.toml",
    "current": false
  },
  {
    "id": "recraft/recraft-v4-pro",
    "uri": "model:recraft/image/high:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-pro.toml",
    "current": false
  },
  {
    "id": "recraft/recraft-v3",
    "uri": "model:recraft/image/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v3.toml",
    "current": false
  },
  {
    "id": "recraft/recraft-v2",
    "uri": "model:recraft/image/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v2.toml",
    "current": false,
    "former_native": { "openrouter": "recraft/recraft-v2" }
  },
  {
    "id": "kuaishou/kling-image-v4.0",
    "uri": "model:kuaishou/image/core:4.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-image-v4.0.toml",
    "current": true
  },
  {
    "id": "kuaishou/kling-image-v3.0",
    "uri": "model:kuaishou/image/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-image-v3.0.toml",
    "current": false
  },
  {
    "id": "kuaishou/kling-image-v2.1",
    "uri": "model:kuaishou/image/core:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-image-v2.1.toml",
    "current": false
  },
  {
    "id": "kuaishou/kling-v4.0",
    "uri": "model:kuaishou/video/core:4.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v4.0.toml",
    "current": true
  },
  {
    "id": "kuaishou/kling-v4.0-flash",
    "uri": "model:kuaishou/video/light:4.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v4.0-flash.toml",
    "current": true
  },
  {
    "id": "kuaishou/kling-v3.0-pro",
    "uri": "model:kuaishou/video/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v3.0-pro.toml",
    "current": false
  },
  {
    "id": "kuaishou/kling-v3.0-turbo",
    "uri": "model:kuaishou/video/light:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v3.0-turbo.toml",
    "current": false
  },
  {
    "id": "kuaishou/kling-v2.6",
    "uri": "model:kuaishou/video/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v2.6.toml",
    "current": false
  },
  {
    "id": "kuaishou/kling-v2.5-turbo",
    "uri": "model:kuaishou/video/light:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v2.5-turbo.toml",
    "current": false
  },
  {
    "id": "elevenlabs/eleven_v4",
    "uri": "model:elevenlabs/tts/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_v4.toml",
    "current": true
  },
  {
    "id": "elevenlabs/eleven_v4_turbo",
    "uri": "model:elevenlabs/tts/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_v4_turbo.toml",
    "current": true
  },
  {
    "id": "elevenlabs/eleven_v3",
    "uri": "model:elevenlabs/tts/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_v3.toml",
    "current": false
  },
  {
    "id": "elevenlabs/eleven_multilingual_v2",
    "uri": "model:elevenlabs/tts/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_multilingual_v2.toml",
    "current": false
  },
  {
    "id": "elevenlabs/eleven_flash_v2_5",
    "uri": "model:elevenlabs/tts/light:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_flash_v2_5.toml",
    "current": false
  },
  {
    "id": "elevenlabs/eleven_flash_v2",
    "uri": "model:elevenlabs/tts/light:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_flash_v2.toml",
    "current": false
  },
  {
    "id": "elevenlabs/scribe_v3",
    "uri": "model:elevenlabs/transcribe/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/scribe_v3.toml",
    "current": true
  },
  {
    "id": "elevenlabs/scribe_v3_live",
    "uri": "model:elevenlabs/transcribe/core-rt:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://elevenlabs.io/docs/overview/models#scribe-v3-live",
    "current": true
  },
  {
    "id": "elevenlabs/scribe_v2",
    "uri": "model:elevenlabs/transcribe/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/scribe_v2.toml",
    "current": false
  },
  {
    "id": "elevenlabs/scribe_v2_medical",
    "uri": "model:elevenlabs/transcribe/core-medical:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/scribe_v2_medical.toml",
    "current": true
  },
  {
    "id": "voyageai/rerank-3",
    "uri": "model:voyageai/rerank/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/rerank-3.toml",
    "current": true
  },
  {
    "id": "voyageai/rerank-3-lite",
    "uri": "model:voyageai/rerank/light:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/rerank-3-lite.toml",
    "current": true
  },
  {
    "id": "voyageai/rerank-2.5",
    "uri": "model:voyageai/rerank/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/rerank-2.5.toml",
    "current": false
  },
  {
    "id": "voyageai/rerank-2.5-lite",
    "uri": "model:voyageai/rerank/light:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/rerank-2.5-lite.toml",
    "current": false
  },
  {
    "id": "voyageai/voyage-4",
    "uri": "model:voyageai/embed/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/voyage-4.toml",
    "current": true
  },
  {
    "id": "voyageai/voyage-4-large",
    "uri": "model:voyageai/embed/high:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/voyage-4-large.toml",
    "current": true
  },
  {
    "id": "voyageai/voyage-4-lite",
    "uri": "model:voyageai/embed/light:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/voyage-4-lite.toml",
    "current": true
  },
  {
    "id": "voyageai/voyage-code-4",
    "uri": "model:voyageai/embed/core-code:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/voyage-code-4.toml",
    "current": true
  },
  {
    "id": "assemblyai/assemblyai-stt-3-7",
    "uri": "model:assemblyai/transcribe/core:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.assemblyai.com/blog/introducing-assemblyai-stt-3-7",
    "current": true
  },
  {
    "id": "assemblyai/assemblyai-stt-3-7-realtime",
    "uri": "model:assemblyai/transcribe/core-rt:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.assemblyai.com/docs/streaming/select-the-speech-model",
    "current": true
  },
  {
    "id": "assemblyai/assemblyai-stt-3-7-realtime-agent",
    "uri": "model:assemblyai/transcribe/high-rt:3.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.assemblyai.com/docs/streaming/select-the-speech-model",
    "current": true
  },
  {
    "id": "assemblyai/universal-3-6-pro",
    "uri": "model:assemblyai/transcribe/core:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/assemblyai/universal-3-6-pro.toml",
    "current": false
  },
  {
    "id": "assemblyai/universal-3-5-pro",
    "uri": "model:assemblyai/transcribe/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/assemblyai/universal-3-5-pro.toml",
    "current": false
  },
  {
    "id": "assemblyai/universal-3-pro",
    "uri": "model:assemblyai/transcribe/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.assemblyai.com/blog/introducing-universal-3-pro",
    "current": false
  },
  {
    "id": "assemblyai/universal-2",
    "uri": "model:assemblyai/transcribe/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.assemblyai.com/research/universal-2",
    "current": false
  },
  {
    "id": "baseten/bison-1",
    "uri": "model:baseten/decision/core-open/31b:1",
    "license": "MIT AND Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baselabs/bison-1",
    "current": true
  },
  {
    "id": "baseten/mammoth-1",
    "uri": "model:baseten/decision/core-open/27b:1",
    "license": "MIT AND Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baselabs/mammoth-1",
    "current": true
  },
  {
    "id": "baseten/groundhog-1",
    "uri": "model:baseten/decision/core-open/26b-a4b:1",
    "license": "MIT AND Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baselabs/groundhog-1",
    "current": true
  },
  {
    "id": "baseten/elephant-1",
    "uri": "model:baseten/decision/core-open/9b:1",
    "license": "MIT AND Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baselabs/elephant-1",
    "current": true
  },
  {
    "id": "baseten/joey-1",
    "uri": "model:baseten/decision/core-open/2b:1",
    "license": "MIT AND Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/baselabs/joey-1",
    "current": true
  },
  {
    "id": "deepgram/aura-2",
    "uri": "model:deepgram/tts/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://deepgram.com/learn/introducing-aura-2-enterprise-text-to-speech",
    "current": true
  },
  {
    "id": "deepgram/nova-3",
    "uri": "model:deepgram/transcribe/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://deepgram.com/learn/introducing-nova-3-speech-to-text-api",
    "current": true
  },
  {
    "id": "deepgram/nova-2",
    "uri": "model:deepgram/transcribe/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.deepgram.com/changelog/2023/11/14",
    "current": false
  },
  {
    "id": "deepgram/nova-3-medical",
    "uri": "model:deepgram/transcribe/core-medical:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.deepgram.com/docs/models-languages-overview",
    "current": true
  },
  {
    "id": "fish-audio/s2.1-pro",
    "uri": "model:fish-audio/tts/core:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/fish-audio/s2.1-pro.toml",
    "current": false
  },
  {
    "id": "fish-audio/s2-pro",
    "uri": "model:fish-audio/tts/core-weights/4.6b:2",
    "license": "Fish Audio Research License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/fishaudio/s2-pro",
    "current": true
  },
  {
    "id": "fish-audio/s1",
    "uri": "model:fish-audio/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/fish-audio/s1.toml",
    "current": false,
    "former_native": { "openrouter": "fish-audio/s1" }
  },
  {
    "id": "fish-audio/transcribe-1-pro",
    "uri": "model:fish-audio/transcribe/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/fish-audio/transcribe-1-pro.toml",
    "current": false
  },
  {
    "id": "fish-audio/transcribe-1",
    "uri": "model:fish-audio/transcribe/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/fish-audio/transcribe-1.toml",
    "current": false,
    "former_native": { "openrouter": "fish-audio/transcribe-1" }
  },
  {
    "id": "heygen/heygen-voice-1",
    "uri": "model:heygen/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/heygen/heygen-voice-1.toml",
    "current": true
  },
  {
    "id": "heygen/heygen-voice-1-turbo",
    "uri": "model:heygen/tts/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/heygen/heygen-voice-1-turbo.toml",
    "current": true
  },
  {
    "id": "heygen/heygen-video-1",
    "uri": "model:heygen/video/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.heygen.com/heygen-video-1.0-catalog",
    "current": true
  },
  {
    "id": "intfloat/e5-large-v2",
    "uri": "model:intfloat/embed/core-open/0.3b:2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/intfloat/e5-large-v2",
    "current": true
  },
  {
    "id": "intfloat/e5-base-v2",
    "uri": "model:intfloat/embed/core-open/0.1b:2",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/intfloat/e5-base-v2",
    "current": true
  },
  {
    "id": "inworld/inworld-tts-2-flash",
    "uri": "model:inworld/tts/light-rt:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.inworld.ai/release-notes/tts",
    "current": true
  },
  {
    "id": "inworld/inworld-stt-1.5",
    "uri": "model:inworld/transcribe/core-rt:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.inworld.ai/release-notes/stt",
    "current": true
  },
  {
    "id": "inworld/inworld-tts-2",
    "uri": "model:inworld/tts/core-rt:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.inworld.ai/release-notes/tts",
    "current": true
  },
  {
    "id": "inworld/inworld-tts-1.5-max",
    "uri": "model:inworld/tts/max-rt:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.inworld.ai/release-notes/tts",
    "current": false
  },
  {
    "id": "inworld/inworld-tts-1.5-mini",
    "uri": "model:inworld/tts/light-rt:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.inworld.ai/release-notes/tts",
    "current": false
  },
  {
    "id": "krea/krea-3",
    "uri": "model:krea/image/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.krea.ai/blog/introducing-krea-3",
    "current": true
  },
  {
    "id": "krea/krea-2-large",
    "uri": "model:krea/image/high:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.krea.ai/krea-2",
    "current": true
  },
  {
    "id": "krea/krea-2-medium",
    "uri": "model:krea/image/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.krea.ai/krea-2",
    "current": false
  },
  {
    "id": "krea/krea-2-medium-turbo",
    "uri": "model:krea/image/light-weights/13b:2",
    "license": "Krea 2 Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/krea/Krea-2-Turbo",
    "current": true
  },
  {
    "id": "leonardo/phoenix-1.0",
    "uri": "model:leonardo/image/core:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/leonardo/phoenix-1.0.toml",
    "current": false
  },
  {
    "id": "levanto/levanto-sage-2",
    "uri": "model:levanto/decision/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://levanto.ai/blog/introducing-sage2",
    "current": true
  },
  {
    "id": "lightricks/ltx-2.3-pro",
    "uri": "model:lightricks/video/core-weights:2.3",
    "license": "LTX-2 Community License Agreement",
    "tier_source": "registry",
    "evidence": "https://docs.ltx.io/changelog/2026/3/5",
    "current": true
  },
  {
    "id": "luma/ray-2",
    "uri": "model:luma/video/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://lumalabs.ai/changelog/introducing-ray2",
    "current": true
  },
  {
    "id": "nomic-ai/nomic-embed-text-v1.5",
    "uri": "model:nomic-ai/embed/core-open/0.1b:1.5",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nomic-ai/nomic-embed-text-v1.5",
    "current": true
  },
  {
    "id": "nomic-ai/nomic-embed-text-v1",
    "uri": "model:nomic-ai/embed/core-open/0.1b:1",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nomic-ai/nomic-embed-text-v1",
    "current": false
  },
  {
    "id": "pixilabai/blink-v0.3-26b-a4b",
    "uri": "model:pixilabai/decision/core-open/26b-a4b:0.3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/PixilabAI/Blink-v0.3-26B-A4B-NVFP4",
    "current": true
  },
  {
    "id": "runway/gen-4.5",
    "uri": "model:runway/video/core:4.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://runway.com/research/introducing-runway-gen-4.5",
    "current": true
  },
  {
    "id": "sentence-transformers/all-mpnet-base-v2",
    "uri": "model:sentence-transformers/embed/core-open/0.1b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/sentence-transformers/all-mpnet-base-v2",
    "current": true
  },
  {
    "id": "sentence-transformers/all-minilm-l12-v2",
    "uri": "model:sentence-transformers/embed/core-open/0.03b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2",
    "current": true
  },
  {
    "id": "sentence-transformers/all-minilm-l6-v2",
    "uri": "model:sentence-transformers/embed/core-open/0.02b:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2",
    "current": true
  },
  {
    "id": "sourceful/riverflow-v2.5-pro",
    "uri": "model:sourceful/image/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.riverflow.ai/research/introducing-riverflow-2-5",
    "current": false
  },
  {
    "id": "sourceful/riverflow-v2.5-fast",
    "uri": "model:sourceful/image/light:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.riverflow.ai/research/introducing-riverflow-2-5",
    "current": true
  },
  {
    "id": "sourceful/riverflow-v2-pro",
    "uri": "model:sourceful/image/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.riverflow.ai/research/introducing-riverflow-2-0",
    "current": false
  },
  {
    "id": "sourceful/riverflow-v2-fast",
    "uri": "model:sourceful/image/light:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://www.riverflow.ai/research/introducing-riverflow-2-0",
    "current": false
  },
  {
    "id": "twelvelabs/marengo3.0",
    "uri": "model:twelvelabs/embed/core:3.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.twelvelabs.io/api-reference/create-embeddings-v2/create-embeddings",
    "current": true
  },
  {
    "id": "whereisai/uae-large-v1",
    "uri": "model:whereisai/embed/core-open/0.3b:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/WhereIsAI/UAE-Large-V1",
    "current": true
  },
  {
    "id": "hexgrad/kokoro-82m",
    "uri": "model:hexgrad/tts/core-open/0.08b:1.0",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/hexgrad/Kokoro-82M",
    "current": true
  },
  {
    "id": "alibaba/qwen-audio-3.1-tts-next",
    "uri": "model:alibaba/audio/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/qwen-audio-3.1-tts-next.toml",
    "current": true
  },
  {
    "id": "assemblyai/assemblyai-tts-1",
    "uri": "model:assemblyai/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/assemblyai/assemblyai-tts-1.toml",
    "current": false
  },
  {
    "id": "assemblyai/assemblyai-tts-1-1",
    "uri": "model:assemblyai/tts/core:1.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/assemblyai/assemblyai-tts-1-1.toml",
    "current": true
  },
  {
    "id": "black-forest-labs/flux-3.1-video",
    "uri": "model:black-forest-labs/video/core:3.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/black-forest-labs/flux-3.1-video.toml",
    "current": true
  },
  {
    "id": "bytedance-seed/seedance-2.6",
    "uri": "model:bytedance-seed/video/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/bytedance-seed/seedance-2.6.toml",
    "current": true
  },
  {
    "id": "cartesia/sonic-3.6",
    "uri": "model:cartesia/tts/core:3.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cartesia.ai/build-with-cartesia/tts-models/latest.md",
    "current": true
  },
  {
    "id": "cartesia/sonic-3.5",
    "uri": "model:cartesia/tts/core:3.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cartesia.ai/build-with-cartesia/tts-models/sonic-3-5.md",
    "current": false
  },
  {
    "id": "cartesia/ink-2",
    "uri": "model:cartesia/transcribe/core-rt:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cartesia.ai/build-with-cartesia/stt/latest.md",
    "current": true
  },
  {
    "id": "cartesia/ink-whisper",
    "uri": "model:cartesia/transcribe/core:2025.06.04",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cartesia.ai/build-with-cartesia/stt/older-models.md",
    "current": true
  },
  {
    "id": "cartesia/sonic-3",
    "uri": "model:cartesia/tts/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.cartesia.ai/build-with-cartesia/tts-models/older-models",
    "current": false
  },
  {
    "id": "cohere/cohere-transcribe-2.0",
    "uri": "model:cohere/transcribe/core-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/cohere-transcribe-2.0",
    "current": true
  },
  {
    "id": "cohere/cohere-transcribe-2.0-nano",
    "uri": "model:cohere/transcribe/nano-open:2",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano",
    "current": true
  },
  {
    "id": "deepgram/aura-1",
    "uri": "model:deepgram/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/deepgram/aura-1.toml",
    "current": false
  },
  {
    "id": "fish-audio/s3-pro",
    "uri": "model:fish-audio/tts/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.fish.audio/developer-guide/models-pricing/models/s3-pro",
    "current": true
  },
  {
    "id": "fish-audio/transcribe-2-pro",
    "uri": "model:fish-audio/transcribe/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://docs.fish.audio/developer-guide/models-pricing/models/transcribe-2",
    "current": true
  },
  {
    "id": "google/gemini-2.5-flash-native-audio-preview-12-2025",
    "uri": "model:google/omni/core-rt:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/google/gemini-2.5-flash-native-audio-preview-12-2025.toml",
    "current": false
  },
  {
    "id": "google/gemini-decision-2",
    "uri": "model:google/decision/core:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-decision-2",
    "current": true
  },
  {
    "id": "google/gemini-live-1",
    "uri": "model:google/omni/core-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-live-1",
    "current": true
  },
  {
    "id": "google/gemini-live-duplex-1",
    "uri": "model:google/omni/high-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-live-duplex-1",
    "current": true
  },
  {
    "id": "google/gemini-nano-banana-3",
    "uri": "model:google/image/core:3",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-nano-banana-3",
    "current": true
  },
  {
    "id": "google/gemini-nano-banana-2.1",
    "uri": "model:google/image/core:2.1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-nano-banana-2.1.toml",
    "current": false
  },
  {
    "id": "google/gemini-transcribe-1",
    "uri": "model:google/transcribe/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-transcribe-1",
    "current": true
  },
  {
    "id": "google/gemini-transcribe-live-1",
    "uri": "model:google/transcribe/core-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/gemini-transcribe-live-1",
    "current": true
  },
  {
    "id": "google/lyria-4",
    "uri": "model:google/audio/core:4",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://aistudio.google.com/docs/models/lyria-4",
    "current": true
  },
  {
    "id": "kuaishou/kling-v4.5-preview",
    "uri": "model:kuaishou/video/core:4.5preview",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/kuaishou/kling-v4.5-preview.toml",
    "current": false
  },
  {
    "id": "langchain/raven-1",
    "uri": "model:langchain/decision/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/langchain/raven-1.toml",
    "current": true
  },
  {
    "id": "lightonai/lightonocr-3-4b",
    "uri": "model:lightonai/text/core-ocr-open/4b:3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/lightonai/LightOnOCR-3-4B",
    "current": true
  },
  {
    "id": "meta/muse-image-2.0",
    "uri": "model:meta/image/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/meta/muse-image-2.0.toml",
    "current": true
  },
  {
    "id": "meta/muse-realtime-voice-1.0",
    "uri": "model:meta/omni/core-rt:1.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/meta/muse-realtime-voice-1.0.toml",
    "current": true
  },
  {
    "id": "meta/muse-video-2.0",
    "uri": "model:meta/video/core:2.0",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/meta/muse-video-2.0.toml",
    "current": true
  },
  {
    "id": "microsoft/harrier-oss-v1-0.6b",
    "uri": "model:microsoft/embed/core-open/0.6b:1",
    "license": "MIT",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/microsoft/harrier-oss-v1-0.6b",
    "current": true
  },
  {
    "id": "microsoft/mai-image-2.5",
    "uri": "model:microsoft/image/core:2.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/microsoft/mai-image-2.5.toml",
    "current": false
  },
  {
    "id": "mistral/mistral-ocr-2505",
    "uri": "model:mistral/text/core-ocr:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/mistral/mistral-ocr-2505.toml",
    "current": false
  },
  {
    "id": "nvidia/nemotron-3.5-decision-8b",
    "uri": "model:nvidia/decision/core-weights/8b:3.5",
    "license": "OpenMDW-1.1",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
    "current": true
  },
  {
    "id": "openai/gpt-4o-transcribe",
    "uri": "model:openai/transcribe/core:4o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-4o-mini-transcribe",
    "uri": "model:openai/transcribe/light:4o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-4o-mini-tts",
    "uri": "model:openai/tts/light:4o",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-realtime-2",
    "uri": "model:openai/omni/core-rt:2",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/tts-1",
    "uri": "model:openai/tts/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/tts-1-hd",
    "uri": "model:openai/tts/high:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-image-1-mini",
    "uri": "model:openai/image/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-realtime",
    "uri": "model:openai/omni/core-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-realtime-mini",
    "uri": "model:openai/omni/light-rt:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-audio",
    "uri": "model:openai/omni/core:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "openai/gpt-audio-mini",
    "uri": "model:openai/omni/light:1",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://developers.openai.com/api/docs/deprecations",
    "current": false
  },
  {
    "id": "perplexity/pplx-decider-v1.3",
    "uri": "model:perplexity/decision/core-open/27b:1.3",
    "license": "Apache-2.0",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/perplexity-ai/pplx-decider-v1.3",
    "current": true
  },
  {
    "id": "pixverse/pixverse-v7",
    "uri": "model:pixverse/video/core:7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://pixverse.ai/en/blog/pixverse-unveils-v7",
    "current": true
  },
  {
    "id": "pixverse/pixverse-v6",
    "uri": "model:pixverse/video/core:6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://pixverse.ai/en/blog/pixverse-launches-v6-advancing-ai-video-generation",
    "current": false
  },
  {
    "id": "sourceful/riverflow-v2.7-pro",
    "uri": "model:sourceful/image/core:2.7",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/c0d38ed7038117b16c32ee8bba660c4ee6d68306/models/sourceful/riverflow-v2.7-pro.toml",
    "current": true
  },
  {
    "id": "sourceful/riverflow-v2.6-pro",
    "uri": "model:sourceful/image/core:2.6",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/sourceful/riverflow-v2.6-pro.toml",
    "current": false
  },
  {
    "id": "stabilityai/stable-diffusion-3.5-large",
    "uri": "model:stabilityai/image/core-weights/8b:3.5",
    "license": "Stability AI Community License",
    "tier_source": "registry",
    "evidence": "https://huggingface.co/stabilityai/stable-diffusion-3.5-large",
    "current": true
  },
  {
    "id": "twelvelabs/pegasus1.5",
    "uri": "model:twelvelabs/text/core:1.5",
    "license": "proprietary",
    "tier_source": "registry",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/twelvelabs/pegasus1.5.toml",
    "current": true
  },
];

export const INCOMPATIBLE = [
  {
    "id": "alibaba/qwen-flash",
    "publisher": "alibaba",
    "name": "Qwen Flash",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias on Alibaba Cloud whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-flash.toml"
  },
  {
    "id": "alibaba/qwen-max",
    "publisher": "alibaba",
    "name": "Qwen Max",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias on Alibaba Cloud whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-max.toml"
  },
  {
    "id": "alibaba/qwen-plus",
    "publisher": "alibaba",
    "name": "Qwen Plus",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias on Alibaba Cloud whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-plus.toml"
  },
  {
    "id": "alibaba/qwen-turbo",
    "publisher": "alibaba",
    "name": "Qwen Turbo",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias on Alibaba Cloud whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-turbo.toml"
  },
  {
    "id": "alibaba/qwen-vl-max",
    "publisher": "alibaba",
    "name": "Qwen-VL Max",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias for Qwen-VL Max whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-vl-max.toml"
  },
  {
    "id": "alibaba/qwen-vl-plus",
    "publisher": "alibaba",
    "name": "Qwen-VL Plus",
    "reason": "rolling-alias",
    "detail": "Unversioned rolling alias for Qwen-VL Plus whose underlying checkpoint updates silently over time.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen-vl-plus.toml"
  },
  {
    "id": "alibaba/qwen3-235b-a22b-thinking-2507",
    "publisher": "alibaba",
    "name": "Qwen3 235B-A22B Thinking 2507",
    "reason": "parameter-split",
    "conflicts_with": "model:alibaba/text/ultra-open/235b-a22b:3.2507",
    "detail": "Thinking/reasoning mode split of Qwen3 235B-A22B 2507 alongside the instruct release.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Thinking-2507"
  },
  {
    "id": "alibaba/qwen3-next-80b-a3b-thinking",
    "publisher": "alibaba",
    "name": "Qwen3-Next 80B-A3B (Thinking)",
    "reason": "parameter-split",
    "conflicts_with": "model:alibaba/text/high-open/80b-a3b:3.next",
    "detail": "Thinking/reasoning mode split of Qwen3-Next 80B-A3B alongside the instruct release.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Thinking"
  },
  {
    "id": "alibaba/qwen3-omni-30b-a3b-thinking",
    "publisher": "alibaba",
    "name": "Qwen3 Omni 30B A3B Thinking",
    "reason": "parameter-split",
    "conflicts_with": "model:alibaba/text/light-open/30b-a3b:3.2507",
    "detail": "Thinking/reasoning mode variant with text-only output colliding on the alibaba/text/light-open/30b-a3b slot.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Thinking"
  },
  {
    "id": "alibaba/qwen3-vl-235b-a22b-instruct",
    "publisher": "alibaba",
    "name": "Qwen3 VL 235B A22B Instruct",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/ultra-open/235b-a22b:3.2507",
    "detail": "Parallel qwen3-vl vision-language family colliding on the alibaba/text/ultra-open/235b-a22b slot with Qwen3 235B-A22B.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Instruct"
  },
  {
    "id": "alibaba/qwen3-vl-235b-a22b-thinking",
    "publisher": "alibaba",
    "name": "Qwen3 VL 235B A22B Thinking",
    "reason": "parameter-split",
    "conflicts_with": "model:alibaba/text/ultra-open/235b-a22b:3.2507",
    "detail": "Thinking/reasoning mode split of Qwen3-VL 235B-A22B alongside the instruct release.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Thinking"
  },
  {
    "id": "alibaba/qwen3-vl-30b-a3b-instruct",
    "publisher": "alibaba",
    "name": "Qwen3 VL 30B A3B Instruct",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/light-open/30b-a3b:3.2507",
    "detail": "Parallel qwen3-vl vision-language family colliding on the alibaba/text/light-open/30b-a3b slot with Qwen3 30B-A3B.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct"
  },
  {
    "id": "alibaba/qwen3-vl-flash",
    "publisher": "alibaba",
    "name": "Qwen3 VL Flash (Alibaba Cloud)",
    "reason": "missing-evidence",
    "detail": "Closed vision-language variant with no pricing or first-party/major-host listing in models.dev to establish a verifiable tier.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3-vl-flash.toml"
  },
  {
    "id": "alibaba/qwen3.8-max-prime",
    "publisher": "alibaba",
    "name": "Qwen 3.8 Max Prime",
    "reason": "parameter-split",
    "conflicts_with": "model:alibaba/text/ultra:3.8",
    "detail": "High-throughput serving edition of Qwen3.8 Max; deployment/throughput variant rather than a distinct model tier.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.8-max-prime.toml"
  },
  {
    "id": "alibaba/qwen3.8-omni-flash",
    "publisher": "alibaba",
    "name": "Qwen3.8 Omni Flash",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/light:3.8",
    "detail": "Text-output omni-input variant whose primary output is text, colliding on the alibaba/text/light:3.8 slot with Qwen3.8 Flash.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwen3.8-omni-flash.toml"
  },
  {
    "id": "alibaba/qwen-audio-3.1-understanding",
    "publisher": "alibaba",
    "name": "Qwen Audio 3.1 Understanding",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/core",
    "detail": "Parallel audio-input family with text output (speaker-labelled transcription and question answering over speech, music and sounds) colliding with the general Qwen line on model:alibaba/text/core; audio input is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/8290d39942e758910f0b13eb3336bbcb9cefeffb/models/alibaba/qwen-audio-3.1-understanding.toml"
  },
  {
    "id": "alibaba/qwq-32b",
    "publisher": "alibaba",
    "name": "QwQ 32B",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/core-open/32b:3",
    "detail": "Parallel QwQ reasoning family colliding on the alibaba/text/core-open/32b slot with Qwen3 32B.",
    "evidence": "https://huggingface.co/Qwen/QwQ-32B"
  },
  {
    "id": "alibaba/qwq-plus",
    "publisher": "alibaba",
    "name": "QwQ Plus",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/core",
    "detail": "Parallel QwQ reasoning family colliding on the closed alibaba/text/core slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/alibaba/qwq-plus.toml"
  },
  {
    "id": "black-forest-labs/flux-1-kontext-dev",
    "publisher": "black-forest-labs",
    "name": "FLUX.1 Kontext [dev]",
    "reason": "slot-collision",
    "conflicts_with": "model:black-forest-labs/image/core-weights:1",
    "detail": "Parallel instruction-editing family (flux-kontext-dev) under FLUX.1 [dev] Non-Commercial License collides on the black-forest-labs/image/core-weights:1 slot held by primary flux-1-dev.",
    "evidence": "https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev"
  },
  {
    "id": "bytedance-seed/coze-2.2-turbo",
    "publisher": "bytedance-seed",
    "name": "Coze 2.2 Turbo",
    "reason": "slot-collision",
    "conflicts_with": "model:bytedance-seed/text/core:2.2",
    "detail": "Parallel Coze enterprise family released alongside Seed 2.2 Turbo at the same version (2.2), context and pricing (~$0.45/$2.23), colliding with primary `bytedance-seed/seed-2.2-turbo` on `model:bytedance-seed/text/core:2.2`.",
    "evidence": "https://ark.volcengine.com/models/coze-2-2-turbo.md"
  },
  {
    "id": "bytedance-seed/seed-1-6-vision",
    "publisher": "bytedance-seed",
    "name": "Seed 1.6 Vision",
    "reason": "slot-collision",
    "conflicts_with": "model:bytedance-seed/text/core:1.6",
    "detail": "Separate vision checkpoint of the Seed 1.6 release at identical pricing ($0.11875/$1.18747), colliding with primary `bytedance-seed/seed-1-6` on `model:bytedance-seed/text/core:1.6`.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-1-6-vision.toml"
  },
  {
    "id": "bytedance-seed/seed-evolving",
    "publisher": "bytedance-seed",
    "name": "Seed Evolving",
    "reason": "rolling-alias",
    "detail": "Explicitly described as a rolling unpinned model (`doubao-seed-evolving`) whose underlying release updates silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/bytedance-seed/seed-evolving.toml"
  },
  {
    "id": "canopylabs/orpheus-arabic-saudi",
    "publisher": "canopylabs",
    "name": "Orpheus Arabic Saudi",
    "reason": "slot-collision",
    "conflicts_with": "model:canopylabs/tts/core:1",
    "detail": "Saudi Arabic language-specific TTS edition colliding on model:canopylabs/tts/core with primary English Orpheus V1 because the URI grammar has no language component.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/canopylabs/orpheus-arabic-saudi.toml"
  },
  {
    "id": "cohere/c4ai-aya-vision-32b",
    "publisher": "cohere",
    "name": "Aya Vision 32B",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/high-weights/32b:1",
    "detail": "Parallel vision-language 32B Aya family colliding on the same model:cohere/text/high-weights/32b slot as c4ai-aya-expanse-32b.",
    "evidence": "https://huggingface.co/CohereLabs/aya-vision-32b"
  },
  {
    "id": "cohere/c4ai-aya-vision-8b",
    "publisher": "cohere",
    "name": "Aya Vision 8B",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/light-weights/8b:1",
    "detail": "Parallel vision-language 8B Aya family colliding on the same model:cohere/text/light-weights/8b slot as c4ai-aya-expanse-8b.",
    "evidence": "https://huggingface.co/CohereLabs/aya-vision-8b"
  },
  {
    "id": "cohere/command-a-reasoning-08-2025",
    "publisher": "cohere",
    "name": "Command A Reasoning",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but the Hugging Face repository returned HTTP 401 and raw_license is null, leaving normalized_license unverifiable.",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-a-reasoning-08-2025"
  },
  {
    "id": "cohere/command-a-translate-08-2025",
    "publisher": "cohere",
    "name": "Command A Translate",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but the Hugging Face repository returned HTTP 401 and raw_license is null, leaving normalized_license unverifiable.",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-a-translate-08-2025"
  },
  {
    "id": "cohere/command-a-vision-07-2025",
    "publisher": "cohere",
    "name": "Command A Vision",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but the Hugging Face repository returned HTTP 401 and raw_license is null, leaving normalized_license unverifiable.",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-a-vision-07-2025"
  },
  {
    "id": "cohere/command-r7b-arabic-02-2025",
    "publisher": "cohere",
    "name": "Command R7B Arabic",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/nano-weights/7b:2412",
    "detail": "Regional Arabic-specialized Command R7B edition colliding on the same model:cohere/text/nano-weights/7b slot as command-r7b-12-2024.",
    "evidence": "https://huggingface.co/CohereLabs/c4ai-command-r7b-arabic-02-2025"
  },
  {
    "id": "cohere/tiny-aya-earth",
    "publisher": "cohere",
    "name": "Tiny Aya Earth",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/light-weights:1",
    "detail": "Regional variant (West Asian and African languages) colliding on the same model:cohere/text/light-weights slot as tiny-aya-global.",
    "evidence": "https://huggingface.co/CohereLabs/tiny-aya-earth"
  },
  {
    "id": "cohere/tiny-aya-fire",
    "publisher": "cohere",
    "name": "Tiny Aya Fire",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/light-weights:1",
    "detail": "Regional variant (South Asian languages) colliding on the same model:cohere/text/light-weights slot as tiny-aya-global.",
    "evidence": "https://huggingface.co/CohereLabs/tiny-aya-fire"
  },
  {
    "id": "cohere/tiny-aya-water",
    "publisher": "cohere",
    "name": "Tiny Aya Water",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/text/light-weights:1",
    "detail": "Regional variant (European and Asia-Pacific languages) colliding on the same model:cohere/text/light-weights slot as tiny-aya-global.",
    "evidence": "https://huggingface.co/CohereLabs/tiny-aya-water"
  },
  {
    "id": "deepreinforce/ornith-1.0-31b",
    "publisher": "deepreinforce",
    "name": "Ornith 1.0 31B",
    "reason": "missing-evidence",
    "detail": "Open-weights model has no downloadable weights URL and zero provider listings in models.dev, so no native identifier can be verified.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/deepreinforce/ornith-1.0-31b.toml"
  },
  {
    "id": "deepseek/deepseek-chat",
    "publisher": "deepseek",
    "name": "DeepSeek Chat",
    "reason": "rolling-alias",
    "detail": "Unpinned rolling API alias whose underlying DeepSeek checkpoint changes silently without a version bump.",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
  },
  {
    "id": "deepseek/deepseek-reasoner",
    "publisher": "deepseek",
    "name": "DeepSeek Reasoner",
    "reason": "rolling-alias",
    "detail": "Unpinned rolling API alias whose underlying DeepSeek reasoning checkpoint changes silently without a version bump.",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V3.2"
  },
  {
    "id": "deepseek/deepseek-v4-flash-vision-exp",
    "publisher": "deepseek",
    "name": "DeepSeek V4 Flash Vision Exp",
    "reason": "slot-collision",
    "conflicts_with": "model:deepseek/text/light-open:4",
    "detail": "Experimental vision-input split of DeepSeek V4 Flash with text output; vision input has no separate scope and collides on model:deepseek/text/light-open:4.",
    "evidence": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp"
  },
  {
    "id": "google/diffusiongemma-26b-a4b-it",
    "publisher": "google",
    "name": "DiffusionGemma 26B A4B IT",
    "reason": "slot-collision",
    "conflicts_with": "model:google/text/core-open/26b-a4b:4",
    "detail": "Parallel discrete-diffusion family (`diffusiongemma`) collides on the same `google/text/*-open/26b-a4b` slot as Gemma 4 26B A4B.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/diffusiongemma-26b-a4b-it.toml"
  },
  {
    "id": "google/gemini-3.1-pro-preview-customtools",
    "publisher": "google",
    "name": "Gemini 3.1 Pro Preview Custom Tools",
    "reason": "parameter-split",
    "conflicts_with": "model:google/text/ultra:3.1",
    "detail": "Tool-use parameter/behaviour variant of Gemini 3.1 Pro Preview rather than a separate tier or release.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-3.1-pro-preview-customtools.toml"
  },
  {
    "id": "google/gemini-flash-latest",
    "publisher": "google",
    "name": "Gemini Flash Latest",
    "reason": "rolling-alias",
    "detail": "Unpinned rolling pointer (`-latest`) whose underlying model changes silently without a version bump.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-flash-latest.toml"
  },
  {
    "id": "google/gemini-flash-lite-latest",
    "publisher": "google",
    "name": "Gemini Flash-Lite Latest",
    "reason": "rolling-alias",
    "detail": "Unpinned rolling pointer (`-latest`) whose underlying model changes silently without a version bump.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-flash-lite-latest.toml"
  },
  {
    "id": "google/gemini-3.8-live-extended-thinking",
    "publisher": "google",
    "name": "Gemini 3.8 Live Extended Thinking",
    "reason": "parameter-split",
    "conflicts_with": "model:google/omni/core-rt:3.8",
    "detail": "Reasoning-mode variant of Gemini 3.8 Live exposed as a separate ID; Gemini 4 Live replaces both through thinking_level.",
    "evidence": "https://aistudio.google.com/docs/models/gemini-3.8-live-extended-thinking"
  },
  {
    "id": "google/gemini-robotics-er-2-streaming-preview",
    "publisher": "google",
    "name": "Gemini Robotics-ER 2 Streaming Preview",
    "reason": "parameter-split",
    "conflicts_with": "model:google/text/core-robotics:2",
    "detail": "Live API streaming endpoint of Gemini Robotics-ER 2 (a serving mode), not a separate release.",
    "evidence": "https://aistudio.google.com/docs/robotics-overview"
  },
  {
    "id": "google/veo-3.1-fast-generate-001",
    "publisher": "google",
    "name": "Veo 3.1 Fast Generate",
    "reason": "parameter-split",
    "conflicts_with": "model:google/video/core:3.1",
    "detail": "Fast serving-latency variant of Veo 3.1 rather than a separate tier or release.",
    "evidence": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions.md.txt"
  },
  {
    "id": "google/gemini-omni-1.2-flash",
    "publisher": "google",
    "name": "Gemini Omni 1.2 Flash",
    "reason": "slot-collision",
    "conflicts_with": "model:google/video/core",
    "detail": "Parallel `gemini-omni` video family collides on Google's `video` lineup held by primary `veo`, which stays GA on Vertex AI.",
    "evidence": "https://aistudio.google.com/docs/models/gemini-omni-1.2-flash"
  },
  {
    "id": "google/text-embedding-005",
    "publisher": "google",
    "name": "Text Embedding 005",
    "reason": "slot-collision",
    "conflicts_with": "model:google/embed/core",
    "detail": "Parallel Vertex AI Gecko embedding family collides on Google's `embed` lineup held by `gemini-embedding`.",
    "evidence": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions.md.txt"
  },
  {
    "id": "google/text-multilingual-embedding-002",
    "publisher": "google",
    "name": "Text Multilingual Embedding 002",
    "reason": "slot-collision",
    "conflicts_with": "model:google/embed/core",
    "detail": "Parallel Vertex AI Gecko embedding family collides on Google's `embed` lineup held by `gemini-embedding`.",
    "evidence": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-versions.md.txt"
  },
  {
    "id": "google/chirp-3",
    "publisher": "google",
    "name": "Chirp 3",
    "reason": "slot-collision",
    "conflicts_with": "model:google/transcribe/core",
    "detail": "Parallel Cloud Speech-to-Text ASR family collides on Google's `transcribe` lineup held by `gemini-transcribe`.",
    "evidence": "https://docs.cloud.google.com/speech-to-text/v2/docs/chirp_3-model"
  },
  {
    "id": "google/gemini-omni-1.1-flash",
    "publisher": "google",
    "name": "Gemini Omni 1.1 Flash",
    "reason": "slot-collision",
    "conflicts_with": "model:google/video/light",
    "detail": "Parallel `gemini-omni` video family collides on Google's `video` lineup held by primary `veo`.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-omni-1.1-flash.toml"
  },
  {
    "id": "google/gemini-omni-flash-preview",
    "publisher": "google",
    "name": "Gemini Omni Flash Preview",
    "reason": "slot-collision",
    "conflicts_with": "model:google/video/light",
    "detail": "Parallel `gemini-omni` video family collides on Google's `video` lineup held by primary `veo`.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemini-omni-flash-preview.toml"
  },
  {
    "id": "google/gemma-3n-e2b-it",
    "publisher": "google",
    "name": "Gemma 3n E2B IT",
    "reason": "opaque-size",
    "detail": "Published with proprietary effective-parameter label (`E2B`) without verifiable total/active physical parameter counts.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemma-3n-e2b-it.toml"
  },
  {
    "id": "google/gemma-3n-e4b-it",
    "publisher": "google",
    "name": "Gemma 3n E4B IT",
    "reason": "opaque-size",
    "detail": "Published with proprietary effective-parameter label (`E4B`) without verifiable total/active physical parameter counts.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/gemma-3n-e4b-it.toml"
  },
  {
    "id": "google/gemma-4-E2B-it",
    "publisher": "google",
    "name": "Gemma 4 E2B IT",
    "reason": "opaque-size",
    "detail": "Published with proprietary effective-parameter label (`E2B`) without verifiable total/active physical parameter counts.",
    "evidence": "https://huggingface.co/google/gemma-4-E2B-it"
  },
  {
    "id": "google/gemma-4-E4B-it",
    "publisher": "google",
    "name": "Gemma 4 E4B IT",
    "reason": "opaque-size",
    "detail": "Published with proprietary effective-parameter label (`E4B`) without verifiable total/active physical parameter counts.",
    "evidence": "https://huggingface.co/google/gemma-4-E4B-it"
  },
  {
    "id": "google/veo-3.1-fast-generate-preview",
    "publisher": "google",
    "name": "Veo 3.1 Fast Preview",
    "reason": "parameter-split",
    "conflicts_with": "model:google/video/core:3.1",
    "detail": "Fast serving-latency variant of Veo 3.1 rather than a separate tier or release.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/google/veo-3.1-fast-generate-preview.toml"
  },
  {
    "id": "huawei/openpangu-2.0-flash",
    "publisher": "huawei",
    "name": "openPangu 2.0 Flash",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but normalized_license is null (Hugging Face returned no machine-readable SPDX licence identifier).",
    "evidence": "https://huggingface.co/openpangu/openPangu-2.0-Flash"
  },
  {
    "id": "huawei/openpangu-2.0-pro",
    "publisher": "huawei",
    "name": "openPangu 2.0 Pro",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but normalized_license is null (Hugging Face returned no machine-readable SPDX licence identifier).",
    "evidence": "https://huggingface.co/openpangu/openPangu-2.0-Pro"
  },
  {
    "id": "inclusionai/ling-3.0-flash-vl",
    "publisher": "inclusionai",
    "name": "Ling 3.0 Flash VL",
    "reason": "slot-collision",
    "conflicts_with": "model:inclusionai/text/core-open:3.0",
    "detail": "Separate multimodal vision-language checkpoint of Ling 3.0 Flash under MIT at identical pricing ($0.075/$0.224), colliding with `inclusionai/ling-3.0-flash` on `model:inclusionai/text/core-open:3.0`.",
    "evidence": "https://huggingface.co/inclusionAI/Ling-3.0-flash-VL"
  },
  {
    "id": "minimax/MiniMax-M2.5-highspeed",
    "publisher": "minimax",
    "name": "MiniMax-M2.5-highspeed",
    "reason": "parameter-split",
    "conflicts_with": "model:minimax/text/core-weights:2.5",
    "detail": "High-speed serving latency tier of MiniMax-M2.5 exposed as a separate model ID rather than a deployment/request parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/minimax/MiniMax-M2.5-highspeed.toml"
  },
  {
    "id": "minimax/MiniMax-M2.7",
    "publisher": "minimax",
    "name": "MiniMax-M2.7",
    "reason": "missing-evidence",
    "detail": "Marked `open_weights: true`, but Hugging Face reported `license: \"other\"` with placeholder `license_name: \"other\"`, leaving `normalized_license: null`.",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M2.7"
  },
  {
    "id": "minimax/MiniMax-M2.7-highspeed",
    "publisher": "minimax",
    "name": "MiniMax-M2.7-highspeed",
    "reason": "missing-evidence",
    "detail": "Marked `open_weights: true` without a verifiable licence (`normalized_license: null`), and also splits a high-speed serving latency mode as a separate model ID.",
    "evidence": "https://huggingface.co/MiniMaxAI/MiniMax-M2.7"
  },
  {
    "id": "minimax/MiniMax-M4-Highspeed",
    "publisher": "minimax",
    "name": "MiniMax-M4-Highspeed",
    "reason": "parameter-split",
    "conflicts_with": "model:minimax/text/ultra:4",
    "detail": "High-speed serving latency tier of MiniMax-M4 (~2-3x output speed, same performance) exposed as a separate model ID rather than a deployment/request parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/46ef18039979e402ed156e767cd9e7c8bcd415b3/models/minimax/MiniMax-M4-Highspeed.toml"
  },
  {
    "id": "minimax/MiniMax-H3-Image-Highspeed",
    "publisher": "minimax",
    "name": "MiniMax H3 Image Highspeed",
    "reason": "parameter-split",
    "conflicts_with": "model:minimax/image/core-weights:3",
    "detail": "Faster serving mode of MiniMax H3 Image sharing the same published checkpoint and weights, exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://www.minimax.io/blog/minimax-h3-image"
  },
  {
    "id": "mistral/codestral-latest",
    "publisher": "mistral",
    "name": "Codestral (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/codestral-latest.toml"
  },
  {
    "id": "mistral/devstral-2512",
    "publisher": "mistral",
    "name": "Devstral 2",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but Hugging Face returned license=\"other\" with no license_name, leaving normalized_license null.",
    "evidence": "https://huggingface.co/mistralai/Devstral-2-123B-Instruct-2512"
  },
  {
    "id": "mistral/devstral-medium-2507",
    "publisher": "mistral",
    "name": "Devstral Medium",
    "reason": "slot-collision",
    "conflicts_with": "model:mistral/text/core-code:25.08",
    "detail": "Closed coding model family (devstral-medium) colliding with primary codestral on model:mistral/text/core-code (and has no active native host).",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/devstral-medium-2507.toml"
  },
  {
    "id": "mistral/devstral-medium-latest",
    "publisher": "mistral",
    "name": "Devstral 2 (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/devstral-medium-latest.toml"
  },
  {
    "id": "mistral/magistral-medium-latest",
    "publisher": "mistral",
    "name": "Magistral Medium (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/magistral-medium-latest.toml"
  },
  {
    "id": "mistral/ministral-3b",
    "publisher": "mistral",
    "name": "Ministral 3B",
    "reason": "missing-evidence",
    "detail": "Closed in models.dev (open_weights=false) with no first-party listing: only one third-party gateway (kilo) lists it, so no price list or model card supports a tier.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d43f0a24289c13545a2f71ecd47d39027d5f6e30/models/mistral/ministral-3b.toml"
  },
  {
    "id": "mistral/mistral-large-latest",
    "publisher": "mistral",
    "name": "Mistral Large (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-large-latest.toml"
  },
  {
    "id": "mistral/mistral-medium-2604",
    "publisher": "mistral",
    "name": "Mistral Medium 3.5",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but Hugging Face returned license=\"other\" with no license_name, leaving normalized_license null.",
    "evidence": "https://huggingface.co/mistralai/Mistral-Medium-3.5-128B"
  },
  {
    "id": "mistral/mistral-medium-latest",
    "publisher": "mistral",
    "name": "Mistral Medium (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-medium-latest.toml"
  },
  {
    "id": "mistral/mistral-small-latest",
    "publisher": "mistral",
    "name": "Mistral Small (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/mistral-small-latest.toml"
  },
  {
    "id": "mistral/mixtral-8x22b-instruct",
    "publisher": "mistral",
    "name": "Mixtral 8x22B Instruct",
    "reason": "opaque-size",
    "detail": "Published with expert-count shorthand (8x22B) rather than verifiable total and active physical parameter counts in the catalogue record.",
    "evidence": "https://huggingface.co/mistralai/Mixtral-8x22B-Instruct-v0.1"
  },
  {
    "id": "mistral/mixtral-8x7b-instruct-v0.1",
    "publisher": "mistral",
    "name": "Mixtral 8x7B Instruct v0.1",
    "reason": "opaque-size",
    "detail": "Published with expert-count shorthand (8x7B) rather than verifiable total and active physical parameter counts in the catalogue record.",
    "evidence": "https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1"
  },
  {
    "id": "mistral/pixtral-large-2502",
    "publisher": "mistral",
    "name": "Pixtral Large (25.02)",
    "reason": "slot-collision",
    "conflicts_with": "model:mistral/text/ultra",
    "detail": "Parallel closed vision-language flagship family (pixtral-large) occupying the same model:mistral/text/ultra slot as mistral-large.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/pixtral-large-2502.toml"
  },
  {
    "id": "mistral/pixtral-large-latest",
    "publisher": "mistral",
    "name": "Pixtral Large (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/pixtral-large-latest.toml"
  },
  {
    "id": "mistral/voxtral-mini-3b-2507",
    "publisher": "mistral",
    "name": "Voxtral Mini 3B 2507",
    "reason": "slot-collision",
    "conflicts_with": "model:mistral/text/nano-open/3b:3",
    "detail": "Parallel audio-input 3B Apache-2.0 text family (voxtral-mini) colliding with ministral-3-3b on model:mistral/text/nano-open/3b.",
    "evidence": "https://huggingface.co/mistralai/Voxtral-Mini-3B-2507"
  },
  {
    "id": "mistral/voxtral-small-24b-2507",
    "publisher": "mistral",
    "name": "Voxtral Small 24B 2507",
    "reason": "slot-collision",
    "conflicts_with": "model:mistral/text/core-open/24b:3.2",
    "detail": "Parallel audio-input 24B Apache-2.0 text family (voxtral-small) colliding with mistral-small 24B on model:mistral/text/core-open/24b.",
    "evidence": "https://huggingface.co/mistralai/Voxtral-Small-24B-2507"
  },
  {
    "id": "mistral/voxtral-small-latest",
    "publisher": "mistral",
    "name": "Voxtral Small (latest)",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/mistral/voxtral-small-latest.toml"
  },
  {
    "id": "moonshotai/kimi-k2-thinking",
    "publisher": "moonshotai",
    "name": "Kimi K2 Thinking",
    "reason": "parameter-split",
    "conflicts_with": "model:moonshotai/text/core-weights:2",
    "detail": "Extended-reasoning mode of Kimi K2 exposed as a separate model ID rather than a reasoning effort parameter.",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2-Thinking"
  },
  {
    "id": "moonshotai/kimi-k2-thinking-turbo",
    "publisher": "moonshotai",
    "name": "Kimi K2 Thinking Turbo",
    "reason": "parameter-split",
    "conflicts_with": "model:moonshotai/text/core-weights:2",
    "detail": "Extended-reasoning and turbo latency mode of Kimi K2 exposed as a separate model ID.",
    "evidence": "https://huggingface.co/moonshotai/Kimi-K2-Thinking"
  },
  {
    "id": "moonshotai/kimi-k2.7-code-highspeed",
    "publisher": "moonshotai",
    "name": "Kimi K2.7 Code Highspeed",
    "reason": "parameter-split",
    "conflicts_with": "model:moonshotai/text/core-code-weights:2.7",
    "detail": "Low-latency serving tier of Kimi K2.7 Code exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/moonshotai/kimi-k2.7-code-highspeed.toml"
  },
  {
    "id": "nvidia/llama-nemotron-embed-vl-1b-v2",
    "publisher": "nvidia",
    "name": "Llama Nemotron Embed VL 1B v2",
    "reason": "slot-collision",
    "conflicts_with": "model:nvidia/embed/core-weights/1b:2",
    "detail": "Vision-language sibling of llama-nemotron-embed-1b-v2 with the same size and version on the model:nvidia/embed/core-weights/1b slot.",
    "evidence": "https://huggingface.co/nvidia/llama-nemotron-embed-vl-1b-v2"
  },
  {
    "id": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
    "publisher": "nvidia",
    "name": "Nemotron 3 Nano Omni 30B A3B Reasoning",
    "reason": "slot-collision",
    "conflicts_with": "model:nvidia/text/light-weights:3",
    "detail": "Parallel omni-input Nemotron 3 Nano variant colliding on the same model:nvidia/text/light-weights slot and version as nemotron-3-nano-30b-a3b.",
    "evidence": "https://huggingface.co/nvidia/Nemotron-3-Nano-Omni-30B-A3B-Reasoning-BF16"
  },
  {
    "id": "nvidia/nemotron-3.5-super-120b-a12b",
    "publisher": "nvidia",
    "name": "Nemotron 3.5 Super 120B A12B",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true with no verifiable licence in raw_license or hf_license and no Hugging Face weights URL.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/nvidia/nemotron-3.5-super-120b-a12b.toml"
  },
  {
    "id": "nvidia/nemotron-cascade-2-30b-a3b",
    "publisher": "nvidia",
    "name": "Nemotron Cascade 2 30B A3B",
    "reason": "slot-collision",
    "conflicts_with": "model:nvidia/text/light-weights",
    "detail": "Parallel Nemotron Cascade family whose number (2) is not a release of the Nano lineup holding the model:nvidia/text/light-weights slot.",
    "evidence": "https://huggingface.co/nvidia/Nemotron-Cascade-2-30B-A3B"
  },
  {
    "id": "nvidia/nemotron-voicechat",
    "publisher": "nvidia",
    "name": "Nemotron VoiceChat",
    "reason": "missing-evidence",
    "detail": "The Hugging Face link points to an 11B checkpoint released in 2026-08, not the 12B NIM release of 2026-03 this record describes, so its licence cannot be verified.",
    "evidence": "https://huggingface.co/nvidia/NVIDIA-NemotronLabs-VoiceChat-11B"
  },
  {
    "id": "openai/gpt-5-chat-latest",
    "publisher": "openai",
    "name": "GPT-5 Chat (latest)",
    "reason": "rolling-alias",
    "detail": "Unpinned *-chat-latest rolling alias whose underlying checkpoint changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5-chat-latest.toml"
  },
  {
    "id": "openai/gpt-5.1-chat-latest",
    "publisher": "openai",
    "name": "GPT-5.1 Chat",
    "reason": "rolling-alias",
    "detail": "Unpinned *-chat-latest rolling alias whose underlying checkpoint changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.1-chat-latest.toml"
  },
  {
    "id": "openai/gpt-5.2-chat-latest",
    "publisher": "openai",
    "name": "GPT-5.2 Chat",
    "reason": "rolling-alias",
    "detail": "Unpinned *-chat-latest rolling alias whose underlying checkpoint changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.2-chat-latest.toml"
  },
  {
    "id": "openai/gpt-5.3-chat-latest",
    "publisher": "openai",
    "name": "GPT-5.3 Chat (latest)",
    "reason": "rolling-alias",
    "detail": "Unpinned *-chat-latest rolling alias whose underlying checkpoint changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.3-chat-latest.toml"
  },
  {
    "id": "openai/gpt-5.3-codex-spark",
    "publisher": "openai",
    "name": "GPT-5.3 Codex Spark",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/text/core-code:5.3",
    "detail": "Parallel Codex Spark release on 2026-02-05 with identical pricing ($1.75/$14) and description, colliding on model:openai/text/core-code:5.3.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.3-codex-spark.toml"
  },
  {
    "id": "openai/gpt-5.4-image-2",
    "publisher": "openai",
    "name": "GPT-5.4 Image 2",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/image/core:2",
    "detail": "Parallel image model released on 2026-04-21 colliding on the openai/image/core:2 slot held by first-party openai/gpt-image-2.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.4-image-2.toml"
  },
  {
    "id": "openai/gpt-5.5-instant",
    "publisher": "openai",
    "name": "GPT-5.5 Instant",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/core:5.5",
    "detail": "Low-latency serving variant of GPT-5.5 at identical pricing ($5/$30) exposed as a separate model ID (SPEC.md section 3.3 / 5.1).",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-5.5-instant.toml"
  },
  {
    "id": "openai/gpt-6-astra-fast",
    "publisher": "openai",
    "name": "GPT-6 Astra (Fast)",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/ultra:6",
    "detail": "Low-latency serving variant of GPT-6 Astra exposed as a separate model ID (SPEC.md section 3.3 / 5.1).",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-6-astra-fast.toml"
  },
  {
    "id": "openai/gpt-image-2.5-flare",
    "publisher": "openai",
    "name": "GPT Image 2.5 Flare",
    "reason": "missing-evidence",
    "detail": "Published alongside gpt-image-2.5-sunburst with identical description, zero pricing data, and no parameter count; tier cannot be assigned without guessing.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-image-2.5-flare.toml"
  },
  {
    "id": "openai/gpt-image-2.5-sunburst",
    "publisher": "openai",
    "name": "GPT Image 2.5 Sunburst",
    "reason": "missing-evidence",
    "detail": "Published alongside gpt-image-2.5-flare with identical description, zero pricing data, and no parameter count; tier cannot be assigned without guessing.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/openai/gpt-image-2.5-sunburst.toml"
  },
  {
    "id": "openai/gpt-live-1.1",
    "publisher": "openai",
    "name": "GPT-Live 1.1",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/omni/core-rt:2.1",
    "detail": "Parallel GPT-Live full-duplex voice family (v1/live endpoint) colliding on the openai/omni/core-rt slot with GPT-Realtime-2.1; neither is deprecated or presented as the other's successor.",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-live-1.1"
  },
  {
    "id": "openai/gpt-live-transcribe",
    "publisher": "openai",
    "name": "GPT-Live-Transcribe",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/transcribe/core-rt:1",
    "detail": "Streaming speech-to-text at the same price as gpt-realtime-whisper, colliding on the openai/transcribe/core-rt slot; neither is deprecated or presented as the other's successor.",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-live-transcribe"
  },
  {
    "id": "openai/omni-moderation-latest",
    "publisher": "openai",
    "name": "omni-moderation",
    "reason": "rolling-alias",
    "detail": "Unpinned -latest ID whose default snapshot is omni-moderation-2024-09-26; the pinned snapshot is not listed in models.dev.",
    "evidence": "https://developers.openai.com/api/docs/models/omni-moderation-latest"
  },
  {
    "id": "openai/gpt-5-search-api",
    "publisher": "openai",
    "name": "GPT-5 Search API",
    "reason": "missing-evidence",
    "detail": "The publisher's model page returns 404 and the models index does not list it, so availability and tier cannot be verified.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/openai/gpt-5-search-api.toml"
  },
  {
    "id": "openbmb/minicpm-v-4.7-1b",
    "publisher": "openbmb",
    "name": "MiniCPM-V 4.7 1B",
    "reason": "slot-collision",
    "conflicts_with": "model:openbmb/text/nano-open/1b:5",
    "detail": "Parallel 1B vision-language family (minicpm-v) with text output collides on the openbmb/text/nano-open/1b slot held by primary minicpm5-1b.",
    "evidence": "https://huggingface.co/openbmb/MiniCPM-V-4.7-1B"
  },
  {
    "id": "perplexity/sonar-reasoning-pro",
    "publisher": "perplexity",
    "name": "Sonar Reasoning Pro",
    "reason": "parameter-split",
    "conflicts_with": "model:perplexity/text/high:1",
    "detail": "Reasoning-mode variant of Sonar Pro exposed as a separate model ID rather than a request parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/perplexity/sonar-reasoning-pro.toml"
  },
  {
    "id": "sdaia/allam-2-7b",
    "publisher": "sdaia",
    "name": "ALLaM-2-7b",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but the Hugging Face weights repository returned HTTP 401 and raw_license is null, leaving normalized_license unverifiable.",
    "evidence": "https://huggingface.co/ALLaM-AI/ALLaM-2.0-7B-Instruct"
  },
  {
    "id": "stepfun/step-5-preview",
    "publisher": "stepfun",
    "name": "Step 5 Preview",
    "reason": "missing-evidence",
    "detail": "Marked open_weights=true, but Hugging Face returned license=\"other\" with a custom LICENSE.txt and normalized_license is null.",
    "evidence": "https://huggingface.co/stepfun-ai/Step-5-Preview"
  },
  {
    "id": "substrate-ai/orion-plus",
    "publisher": "substrate-ai",
    "name": "Orion Plus",
    "reason": "rolling-alias",
    "detail": "Unpinned ID (pinned: false in the Serenity Edge model list) that follows the Orion family to its next version; since 18 December 2026 it resolves to the pinned release orion-plus-27.1.",
    "evidence": "https://docs.serenityedge.ai/docs/models/"
  },
  {
    "id": "substrate-ai/orion-plus-27.1",
    "publisher": "substrate-ai",
    "name": "Orion Plus 27.1",
    "reason": "missing-evidence",
    "detail": "The provider documents each Orion ID as the configuration it recommends for a kind of workload (sampling defaults, prompt handling, serving) and its own fine-tuned Orion models as still in preparation, without naming the underlying weights, so the publisher cannot be verified.",
    "evidence": "https://docs.serenityedge.ai/docs/models/"
  },
  {
    "id": "substrate-ai/orion-pro",
    "publisher": "substrate-ai",
    "name": "Orion Pro",
    "reason": "rolling-alias",
    "detail": "Unpinned ID (pinned: false in the Serenity Edge model list) that follows the Orion family to its next version; the pinned release orion-pro-26.2 is not listed in models.dev.",
    "evidence": "https://docs.serenityedge.ai/docs/models/"
  },
  {
    "id": "tencent/hy3-preview",
    "publisher": "tencent",
    "name": "Hy3 preview",
    "reason": "missing-evidence",
    "detail": "Marked `open_weights: true`, but Hugging Face returned `license: \"other\"` with no `license_name`, leaving `normalized_license: null`.",
    "evidence": "https://huggingface.co/tencent/Hy3-preview"
  },
  {
    "id": "typesafe/jev-latest",
    "publisher": "typesafe",
    "name": "Jev",
    "reason": "rolling-alias",
    "detail": "Rolling `-latest` alias whose underlying release changes silently.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/typesafe/jev-latest.toml"
  },
  {
    "id": "unbiased/pareto",
    "publisher": "unbiased",
    "name": "Pareto",
    "reason": "rolling-alias",
    "detail": "Unpinned rolling pointer sharing first_party_id `pareto` with the versioned `unbiased/pareto-26.10` release.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/unbiased/pareto.toml"
  },
  {
    "id": "xai/grok-4-fast-non-reasoning",
    "publisher": "xai",
    "name": "X-Ai/Grok-4-Fast-Non-Reasoning",
    "reason": "parameter-split",
    "conflicts_with": "model:xai/text/light:4",
    "detail": "Fast latency and non-reasoning parameter variant of Grok 4 rather than a distinct model release.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-4-fast-non-reasoning.toml"
  },
  {
    "id": "xai/grok-4.1-fast",
    "publisher": "xai",
    "name": "Grok 4.1 Fast",
    "reason": "parameter-split",
    "conflicts_with": "model:xai/text/light:4.1",
    "detail": "Non-reasoning variant of Grok 4.1 Fast; reasoning mode is a request parameter rather than a separate model URI.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-4.1-fast.toml"
  },
  {
    "id": "xai/grok-4.20-0309-non-reasoning",
    "publisher": "xai",
    "name": "Grok 4.20 (Non-Reasoning)",
    "reason": "parameter-split",
    "conflicts_with": "model:xai/text/core:4.20",
    "detail": "Non-reasoning toggle variant of Grok 4.20 (`0309`), which is a request parameter rather than a separate model URI.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xai/grok-4.20-0309-non-reasoning.toml"
  },
  {
    "id": "xai/grok-4.20-multi-agent-0309",
    "publisher": "xai",
    "name": "Grok 4.20 Multi-Agent",
    "reason": "parameter-split",
    "conflicts_with": "model:xai/text/core:4.20",
    "detail": "Multi-agent parallel execution variant of Grok 4.20 (0309) at identical pricing ($1.25/$2.50), exposed as a separate model ID rather than a request/orchestration mode.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/2548b4583cce12f2bb3ec91f008472680310ff2e/models/xai/grok-4.20-multi-agent-0309.toml"
  },
  {
    "id": "xiaomi/mimo-v2.5-pro-ultraspeed",
    "publisher": "xiaomi",
    "name": "MiMo-V2.5-Pro-UltraSpeed",
    "reason": "parameter-split",
    "conflicts_with": "model:xiaomi/text/high-open:2.5",
    "detail": "Ultra-low-latency serving tier of MiMo-V2.5-Pro exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2.5-pro-ultraspeed.toml"
  },
  {
    "id": "xiaomi/mimo-v2.6-pro-ultraspeed",
    "publisher": "xiaomi",
    "name": "MiMo-V2.6-Pro-UltraSpeed",
    "reason": "parameter-split",
    "conflicts_with": "model:xiaomi/text/high-open:2.6",
    "detail": "Ultra-low-latency serving tier of MiMo-V2.6-Pro exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/xiaomi/mimo-v2.6-pro-ultraspeed.toml"
  },
  {
    "id": "xiaomi/mimo-v2.6-flash-mopd",
    "publisher": "xiaomi",
    "name": "MiMo-V2.6-Flash-MOPD",
    "reason": "slot-collision",
    "conflicts_with": "model:xiaomi/text/core-open:2.6",
    "detail": "Separate MIT checkpoint of MiMo-V2.6-Flash distilled from domain teachers to cut repeated tool calls, with no registered special to tell it apart, colliding with `xiaomi/mimo-v2.6-flash` on `model:xiaomi/text/core-open:2.6`.",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD"
  },
  {
    "id": "xiaomi/mimo-v2.6-pro-mopd",
    "publisher": "xiaomi",
    "name": "MiMo-V2.6-Pro-MOPD",
    "reason": "slot-collision",
    "conflicts_with": "model:xiaomi/text/high-open:2.6",
    "detail": "Separate MIT checkpoint of MiMo-V2.6-Pro distilled from domain teachers to cut repeated tool calls, with no registered special to tell it apart, colliding with `xiaomi/mimo-v2.6-pro` on `model:xiaomi/text/high-open:2.6`.",
    "evidence": "https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD"
  },
  {
    "id": "zhipuai/glm-4.5v",
    "publisher": "zhipuai",
    "name": "GLM-4.5V",
    "reason": "slot-collision",
    "conflicts_with": "model:zhipuai/text/core-open:4.5",
    "detail": "Vision-input GLM-4.5V release with text output colliding on the model:zhipuai/text/core-open:4.5 slot held by glm-4.5.",
    "evidence": "https://huggingface.co/zai-org/GLM-4.5V"
  },
  {
    "id": "zhipuai/glm-4.6v",
    "publisher": "zhipuai",
    "name": "GLM-4.6V",
    "reason": "slot-collision",
    "conflicts_with": "model:zhipuai/text/core-open:4.6",
    "detail": "Vision-input GLM-4.6V release with text output colliding on the model:zhipuai/text/core-open:4.6 slot held by glm-4.6.",
    "evidence": "https://huggingface.co/zai-org/GLM-4.6V"
  },
  {
    "id": "zhipuai/glm-5v-turbo",
    "publisher": "zhipuai",
    "name": "GLM-5V-Turbo",
    "reason": "slot-collision",
    "conflicts_with": "model:zhipuai/text/core:5",
    "detail": "Closed vision-input GLM-5V-Turbo variant with text output colliding on the model:zhipuai/text/core:5 slot held by glm-5-turbo.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/d204e701c4446a0d60885696b6b4664a0e55b3ec/models/zhipuai/glm-5v-turbo.toml"
  },
  {
    "id": "zhipuai/glm-5.3-flashx",
    "publisher": "zhipuai",
    "name": "GLM-5.3-FlashX",
    "reason": "parameter-split",
    "conflicts_with": "model:zhipuai/text/light-open:5.3",
    "detail": "High-speed serving tier of GLM-5.3-Flash (same zai-org/GLM-5.3-Flash weights) exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/ab07b625f13090b0f9c77d846d073b86796082d9/models/zhipuai/glm-5.3-flashx.toml"
  },
  {
    "id": "moonshotai/kimi-k3.1-pro-highspeed",
    "publisher": "moonshotai",
    "name": "Kimi K3.1 Pro Highspeed",
    "reason": "parameter-split",
    "conflicts_with": "model:moonshotai/text/ultra-weights:3.1",
    "detail": "Faster serving tier of Kimi K3.1 Pro exposed as a separate model ID rather than a deployment parameter.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/moonshotai/kimi-k3.1-pro-highspeed.toml"
  },
  {
    "id": "moonshotai/kimi-k3.2-flash",
    "publisher": "moonshotai",
    "name": "Kimi K3.2 Flash",
    "reason": "missing-evidence",
    "detail": "Open weights are announced but neither published nor licensed yet, so the `open`/`weights` suffix cannot be assigned; API access is also still to come (Kimi apps and coding plans only).",
    "evidence": "https://www.kimi.com/blog/kimi-k3-2-flash"
  },
  {
    "id": "openai/gpt-6-astra-healthcare",
    "publisher": "openai",
    "name": "GPT-6 Astra Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/ultra:6",
    "detail": "GPT-6 Astra with a clinical harness and a medical search index, at the same price as GPT-6 Astra: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/openai/gpt-6-astra-healthcare.toml"
  },
  {
    "id": "openai/gpt-6.2-astra-healthcare",
    "publisher": "openai",
    "name": "GPT-6.2 Astra Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/ultra:6.2",
    "detail": "GPT-6.2 Astra with a clinical harness and a medical search index, at the same price as GPT-6.2 Astra: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/openai/gpt-6.2-astra-healthcare.toml"
  },
  {
    "id": "openai/gpt-6.1-sol-healthcare",
    "publisher": "openai",
    "name": "GPT-6.1 Sol Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/core:6.1",
    "detail": "GPT-6.1 Sol with a clinical harness and a medical search index, at the same price as GPT-6.1 Sol: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/openai/gpt-6.1-sol-healthcare.toml"
  },
  {
    "id": "openai/gpt-6.2-sol-healthcare",
    "publisher": "openai",
    "name": "GPT-6.2 Sol Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/core:6.2",
    "detail": "GPT-6.2 Sol with a clinical harness and a medical search index, at the same price as GPT-6.2 Sol: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/5267124fbd7665693c3375422215717210078d34/models/openai/gpt-6.2-sol-healthcare.toml"
  },
  {
    "id": "openai/gpt-6.3-astra-healthcare",
    "publisher": "openai",
    "name": "GPT-6.3 Astra Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/ultra:6.3",
    "detail": "GPT-6.3 Astra with a clinical harness and a medical search index, at the same price as GPT-6.3 Astra: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6844fe3e2066f5402010e808dd5398a5d82bddc4/models/openai/gpt-6.3-astra-healthcare.toml"
  },
  {
    "id": "openai/gpt-6.1-terra-healthcare",
    "publisher": "openai",
    "name": "GPT-6.1 Terra Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/light:6.1",
    "detail": "GPT-6.1 Terra with a clinical harness and a medical search index, at the same price as GPT-6.1 Terra: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6844fe3e2066f5402010e808dd5398a5d82bddc4/models/openai/gpt-6.1-terra-healthcare.toml"
  },
  {
    "id": "openai/gpt-6-luna-healthcare",
    "publisher": "openai",
    "name": "GPT-6 Luna Healthcare",
    "reason": "parameter-split",
    "conflicts_with": "model:openai/text/nano:6",
    "detail": "GPT-6 Luna with a clinical harness and a medical search index, at the same price as GPT-6 Luna: a harness exposed as a separate model ID, not separate weights.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/6844fe3e2066f5402010e808dd5398a5d82bddc4/models/openai/gpt-6-luna-healthcare.toml"
  },
  {
    "id": "alibaba/qwen2.5-72b-instruct",
    "publisher": "alibaba",
    "name": "Qwen2.5 72B Instruct",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/high-weights/72b:2.5",
    "detail": "Text-only 72B Qwen2.5 checkpoint under the Qwen License Agreement colliding on the model:alibaba/text/high-weights/72b:2.5 slot already held by alibaba/qwen2-5-vl-72b-instruct.",
    "evidence": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct"
  },
  {
    "id": "alibaba/qwen3-vl-8b-instruct",
    "publisher": "alibaba",
    "name": "Qwen3 VL 8B Instruct",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/text/light-open/8b:3",
    "detail": "Parallel qwen3-vl vision-language family colliding on the alibaba/text/light-open/8b slot with Qwen3 8B.",
    "evidence": "https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct"
  },
  {
    "id": "microsoft/phi-4-mini-reasoning",
    "publisher": "microsoft",
    "name": "Phi-4-mini-reasoning",
    "reason": "parameter-split",
    "conflicts_with": "model:microsoft/text/light-open:4",
    "detail": "Reasoning-mode fine-tune of Phi-4-mini (3.8B) at identical Azure pricing ($0.075/$0.30), exposed as a separate model ID rather than a reasoning request parameter.",
    "evidence": "https://huggingface.co/microsoft/Phi-4-mini-reasoning"
  },
  {
    "id": "microsoft/phi-4-reasoning",
    "publisher": "microsoft",
    "name": "Phi-4-reasoning",
    "reason": "parameter-split",
    "conflicts_with": "model:microsoft/text/ultra-open:4",
    "detail": "Reasoning-mode fine-tune of Phi-4 (14B) at identical Azure pricing ($0.125/$0.50), exposed as a separate model ID rather than a reasoning request parameter.",
    "evidence": "https://huggingface.co/microsoft/Phi-4-reasoning"
  },
  {
    "id": "alibaba/tongyi-embedding-vision-plus",
    "publisher": "alibaba",
    "name": "Tongyi Embedding-Vision-Plus",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/embed/core",
    "detail": "Unversioned parallel multimodal embedding family collides on Alibaba's closed `embed` lineup held by Qwen3.7 Text Embedding.",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
    "id": "alibaba/tongyi-embedding-vision-flash",
    "publisher": "alibaba",
    "name": "Tongyi Embedding-Vision-Flash",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/embed/core",
    "detail": "Unversioned parallel multimodal embedding family collides on Alibaba's closed `embed` lineup held by Qwen3.7 Text Embedding.",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
    "id": "black-forest-labs/flux-kontext-pro",
    "publisher": "black-forest-labs",
    "name": "FLUX.1 Kontext [pro]",
    "reason": "slot-collision",
    "conflicts_with": "model:black-forest-labs/image/core",
    "detail": "Parallel FLUX.1 Kontext in-context editing family collides on Black Forest Labs' closed `image` lineup held by FLUX.2 and FLUX 3.",
    "evidence": "https://bfl.ai/announcements/flux-1-kontext"
  },
  {
    "id": "black-forest-labs/flux-kontext-max",
    "publisher": "black-forest-labs",
    "name": "FLUX.1 Kontext [max]",
    "reason": "slot-collision",
    "conflicts_with": "model:black-forest-labs/image/core",
    "detail": "Parallel FLUX.1 Kontext in-context editing family collides on Black Forest Labs' closed `image` lineup held by FLUX.2 and FLUX 3.",
    "evidence": "https://bfl.ai/announcements/flux-1-kontext"
  },
  {
    "id": "cohere/embed-english-v3.0",
    "publisher": "cohere",
    "name": "Embed English 3",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/embed/core",
    "detail": "English-only sibling of the multilingual v3.0 release collides on the same Cohere `embed/core` slot; the language split is not a URI axis.",
    "evidence": "https://docs.cohere.com/docs/cohere-embed"
  },
  {
    "id": "cohere/embed-english-light-v3.0",
    "publisher": "cohere",
    "name": "Embed English Light 3",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/embed/light",
    "detail": "English-only sibling of the multilingual v3.0 release collides on the same Cohere `embed/light` slot; the language split is not a URI axis.",
    "evidence": "https://docs.cohere.com/docs/cohere-embed"
  },
  {
    "id": "cohere/rerank-english-v3.0",
    "publisher": "cohere",
    "name": "Rerank English 3",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/rerank/core",
    "detail": "English-only sibling of the multilingual v3.0 release collides on the same Cohere `rerank/core` slot; the language split is not a URI axis.",
    "evidence": "https://docs.cohere.com/docs/rerank"
  },
  {
    "id": "cohere/cohere-transcribe-arabic-07-2026",
    "publisher": "cohere",
    "name": "Cohere Transcribe Arabic",
    "reason": "slot-collision",
    "conflicts_with": "model:cohere/transcribe/core-open",
    "detail": "Arabic-dialect fine-tune of Cohere Transcribe collides on the general model's open `transcribe/core` slot; language is not a URI axis.",
    "evidence": "https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026"
  },
  {
    "id": "alibaba/happyhorse-1.1",
    "publisher": "alibaba",
    "name": "HappyHorse-1.1",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/video/core",
    "detail": "Parallel HappyHorse video family, versioned 1.x, collides on Alibaba's closed `video/core` slot held by Wan3.0.",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
    "id": "alibaba/happyhorse-1.0",
    "publisher": "alibaba",
    "name": "HappyHorse-1.0",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/video/core",
    "detail": "Parallel HappyHorse video family, versioned 1.x, collides on Alibaba's closed `video/core` slot held by Wan3.0.",
    "evidence": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
  },
  {
    "id": "amazon/titan-embed-text-v2",
    "publisher": "amazon",
    "name": "Titan Text Embeddings V2",
    "reason": "slot-collision",
    "conflicts_with": "model:amazon/embed/core",
    "detail": "Legacy Titan embedding family collides on Amazon's closed `embed/core` slot held by Nova Multimodal Embeddings; its own version numbers overlap Nova's.",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-titan-text-embeddings-v2.html"
  },
  {
    "id": "amazon/titan-embed-text-v1",
    "publisher": "amazon",
    "name": "Titan Embeddings G1 - Text",
    "reason": "slot-collision",
    "conflicts_with": "model:amazon/embed/core",
    "detail": "Legacy Titan embedding family collides on Amazon's closed `embed/core` slot held by Nova Multimodal Embeddings; its own version numbers overlap Nova's.",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-titan-embeddings-g1---text.html"
  },
  {
    "id": "amazon/titan-embed-image-v1",
    "publisher": "amazon",
    "name": "Titan Multimodal Embeddings G1",
    "reason": "slot-collision",
    "conflicts_with": "model:amazon/embed/core",
    "detail": "Legacy Titan embedding family collides on Amazon's closed `embed/core` slot held by Nova Multimodal Embeddings; its own version numbers overlap Nova's.",
    "evidence": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-titan-multimodal-embeddings-g1.html"
  },
  {
    "id": "black-forest-labs/flux-video-edit",
    "publisher": "black-forest-labs",
    "name": "FLUX Video Edit [fast]",
    "reason": "slot-collision",
    "conflicts_with": "model:black-forest-labs/video/core",
    "detail": "Video-editing utility of the FLUX 3 video line collides on Black Forest Labs' closed `video/core` slot held by FLUX 3 Video; the task is not a URI axis.",
    "evidence": "https://bfl.ai/video-edit"
  },
  {
    "id": "black-forest-labs/flux-video-upscale",
    "publisher": "black-forest-labs",
    "name": "FLUX Video Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:black-forest-labs/video/core",
    "detail": "Super-resolution utility of the FLUX 3 video line collides on Black Forest Labs' closed `video/core` slot held by FLUX 3 Video; the task is not a URI axis.",
    "evidence": "https://docs.bfl.ml/release-notes"
  },
  {
    "id": "inclusionai/ming-image-0.1-design-layer",
    "publisher": "inclusionai",
    "name": "Ming Image 0.1 Design Layer",
    "reason": "slot-collision",
    "conflicts_with": "model:inclusionai/image/core",
    "detail": "Layer-decomposition sibling of Ming Image 0.1 Design collides on the same closed `image/core:0.1` slot; the task is not a URI axis.",
    "evidence": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/"
  },
  {
    "id": "perplexity/pplx-embed-context-v1-4b",
    "publisher": "perplexity",
    "name": "pplx-embed-context-v1-4b",
    "reason": "slot-collision",
    "conflicts_with": "model:perplexity/embed/core-open",
    "detail": "Contextual-chunk sibling of pplx-embed-v1 collides on the same open `embed/core/4b:1` slot; the embedding mode is not a URI axis.",
    "evidence": "https://www.perplexity.ai/hub/blog/pplx-embed-state-of-the-art-embedding-models-for-web-scale-retrieval"
  },
  {
    "id": "perplexity/pplx-embed-context-v1-0.6b",
    "publisher": "perplexity",
    "name": "pplx-embed-context-v1-0.6b",
    "reason": "slot-collision",
    "conflicts_with": "model:perplexity/embed/core-open",
    "detail": "Contextual-chunk sibling of pplx-embed-v1 collides on the same open `embed/core/0.6b:1` slot; the embedding mode is not a URI axis.",
    "evidence": "https://www.perplexity.ai/hub/blog/pplx-embed-state-of-the-art-embedding-models-for-web-scale-retrieval"
  },
  {
    "id": "inception/mercury-decide",
    "publisher": "inception",
    "name": "Mercury Decide",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://docs.inceptionlabs.ai/capabilities/decisions"
  },
  {
    "id": "morph/reflex",
    "publisher": "morph",
    "name": "Reflex",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://docs.morphllm.com/models/reflex"
  },
  {
    "id": "sarvam/sarvam-prism",
    "publisher": "sarvam",
    "name": "Sarvam Prism",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://www.sarvam.ai/blogs/sarvam-prism"
  },
  {
    "id": "tencent/kinfra-text-embedding-4b",
    "publisher": "tencent",
    "name": "Kinfra Text Embedding 4B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://cloud.tencent.com/document/product/1823/133515"
  },
  {
    "id": "tencent/kinfra-text-embedding-0.6b",
    "publisher": "tencent",
    "name": "Kinfra Text Embedding 0.6B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://cloud.tencent.com/document/product/1823/133515"
  },
  {
    "id": "alibaba/text-embedding-v4",
    "publisher": "alibaba",
    "name": "text-embedding-v4",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/embed/core",
    "detail": "Model Studio's text-embedding-vN API line runs in parallel to the Qwen3.x text embeddings that hold the closed `embed/core` slot; its version numbers overlap theirs.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/alibaba/text-embedding-v4.toml"
  },
  {
    "id": "alibaba/text-embedding-v3",
    "publisher": "alibaba",
    "name": "text-embedding-v3",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/embed/core",
    "detail": "Model Studio's text-embedding-vN API line runs in parallel to the Qwen3.x text embeddings that hold the closed `embed/core` slot; its version numbers overlap theirs.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/alibaba/text-embedding-v3.toml"
  },
  {
    "id": "zhipuai/cogview-4",
    "publisher": "zhipuai",
    "name": "CogView-4",
    "reason": "slot-collision",
    "conflicts_with": "model:zhipuai/image/core-open",
    "detail": "Predecessor CogView family of Zhipu's open image line, now held by GLM-Image; CogView's version 4 would overlap GLM-Image's numbering.",
    "evidence": "https://huggingface.co/zai-org/CogView4-6B"
  },
  {
    "id": "alibaba/z-image-turbo",
    "publisher": "alibaba",
    "name": "Z-Image-Turbo",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/Tongyi-MAI/Z-Image-Turbo"
  },
  {
    "id": "zhipuai/glm-ocr",
    "publisher": "zhipuai",
    "name": "GLM-OCR",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/zai-org/GLM-OCR"
  },
  {
    "id": "recraft/recraft-v4.1-vector",
    "publisher": "recraft",
    "name": "Recraft V4.1 Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG edition of the Recraft V4.1 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-vector.toml"
  },
  {
    "id": "recraft/recraft-v4.1-pro-vector",
    "publisher": "recraft",
    "name": "Recraft V4.1 Pro Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "SVG edition of the Recraft V4.1 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-pro-vector.toml"
  },
  {
    "id": "recraft/recraft-v4.1-utility",
    "publisher": "recraft",
    "name": "Recraft V4.1 Utility",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "Flat-lighting mockup preset of the Recraft V4.1 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-utility.toml"
  },
  {
    "id": "recraft/recraft-v4.1-utility-pro",
    "publisher": "recraft",
    "name": "Recraft V4.1 Utility Pro",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "Flat-lighting mockup preset of the Recraft V4.1 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-utility-pro.toml"
  },
  {
    "id": "recraft/recraft-v4.1-utility-vector",
    "publisher": "recraft",
    "name": "Recraft V4.1 Utility Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG mockup preset of the Recraft V4.1 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-utility-vector.toml"
  },
  {
    "id": "recraft/recraft-v4.1-utility-pro-vector",
    "publisher": "recraft",
    "name": "Recraft V4.1 Utility Pro Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "SVG mockup preset of the Recraft V4.1 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4.1-utility-pro-vector.toml"
  },
  {
    "id": "recraft/recraft-v4-vector",
    "publisher": "recraft",
    "name": "Recraft V4 Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG edition of the Recraft V4 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-vector.toml"
  },
  {
    "id": "recraft/recraft-v4-pro-vector",
    "publisher": "recraft",
    "name": "Recraft V4 Pro Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "SVG edition of the Recraft V4 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-pro-vector.toml"
  },
  {
    "id": "recraft/recraft-v4-styles",
    "publisher": "recraft",
    "name": "Recraft V4 Styles",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "Reference-style preset of the Recraft V4 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-styles.toml"
  },
  {
    "id": "recraft/recraft-v4-styles-pro",
    "publisher": "recraft",
    "name": "Recraft V4 Styles Pro",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "Reference-style preset of the Recraft V4 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-styles-pro.toml"
  },
  {
    "id": "recraft/recraft-v4-styles-vector",
    "publisher": "recraft",
    "name": "Recraft V4 Styles Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG reference-style preset of the Recraft V4 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-styles-vector.toml"
  },
  {
    "id": "recraft/recraft-v4-styles-pro-vector",
    "publisher": "recraft",
    "name": "Recraft V4 Styles Pro Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/high",
    "detail": "SVG reference-style preset of the Recraft V4 line collides on the closed `image/high` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v4-styles-pro-vector.toml"
  },
  {
    "id": "recraft/recraft-v3-vector",
    "publisher": "recraft",
    "name": "Recraft V3 Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG edition of the Recraft V3 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v3-vector.toml"
  },
  {
    "id": "recraft/recraft-v2-vector",
    "publisher": "recraft",
    "name": "Recraft V2 Vector",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "SVG edition of the Recraft V2 line collides on the closed `image/core` slot of its raster sibling; the output format or style preset is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-v2-vector.toml"
  },
  {
    "id": "recraft/recraft-creative-upscale",
    "publisher": "recraft",
    "name": "Recraft Creative Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "Upscaling utility collides on Recraft's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-creative-upscale.toml"
  },
  {
    "id": "recraft/recraft-crisp-upscale",
    "publisher": "recraft",
    "name": "Recraft Crisp Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "Upscaling utility collides on Recraft's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/recraft/recraft-crisp-upscale.toml"
  },
  {
    "id": "kuaishou/kling-image-v3.0-omni",
    "publisher": "kuaishou",
    "name": "Kling IMAGE 3.0 Omni",
    "reason": "slot-collision",
    "conflicts_with": "model:kuaishou/image/core",
    "detail": "Multimodal generate-and-edit edition of Kling IMAGE 3.0 collides on the same closed `image/core:3.0` slot; the input modality is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-image-v3.0-omni.toml"
  },
  {
    "id": "kuaishou/kling-image-o1",
    "publisher": "kuaishou",
    "name": "Kling IMAGE O1",
    "reason": "slot-collision",
    "conflicts_with": "model:kuaishou/image/core",
    "detail": "Parallel O-series unified image line runs beside the numbered Kling IMAGE releases that hold the closed `image/core` slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-image-o1.toml"
  },
  {
    "id": "kuaishou/kling-v3.0-omni",
    "publisher": "kuaishou",
    "name": "Kling VIDEO 3.0 Omni",
    "reason": "slot-collision",
    "conflicts_with": "model:kuaishou/video/core",
    "detail": "Reference-and-edit edition of Kling VIDEO 3.0 collides on the same closed `video/core:3.0` slot; the input modality is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-v3.0-omni.toml"
  },
  {
    "id": "kuaishou/kling-video-o1",
    "publisher": "kuaishou",
    "name": "Kling VIDEO O1",
    "reason": "slot-collision",
    "conflicts_with": "model:kuaishou/video/core",
    "detail": "Parallel O-series unified video line runs beside the numbered Kling VIDEO releases that hold the closed `video/core` slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/kuaishou/kling-video-o1.toml"
  },
  {
    "id": "elevenlabs/eleven_v3_conversational",
    "publisher": "elevenlabs",
    "name": "Eleven v3 Conversational",
    "reason": "slot-collision",
    "conflicts_with": "model:elevenlabs/tts/core",
    "detail": "Agent-tuned edition of Eleven v3 collides on the same closed `tts/core:3` slot; the use case is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_v3_conversational.toml"
  },
  {
    "id": "elevenlabs/eleven_turbo_v2_5",
    "publisher": "elevenlabs",
    "name": "Eleven Turbo v2.5",
    "reason": "slot-collision",
    "conflicts_with": "model:elevenlabs/tts/light",
    "detail": "Deprecated Turbo v2.5 collides with Eleven Flash v2.5 on the closed `tts/light:2.5` slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_turbo_v2_5.toml"
  },
  {
    "id": "elevenlabs/eleven_turbo_v2",
    "publisher": "elevenlabs",
    "name": "Eleven Turbo v2",
    "reason": "slot-collision",
    "conflicts_with": "model:elevenlabs/tts/light",
    "detail": "Deprecated Turbo v2 collides with Eleven Flash v2 on the closed `tts/light:2` slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/elevenlabs/eleven_turbo_v2.toml"
  },
  {
    "id": "voyageai/voyage-multimodal-3.5",
    "publisher": "voyageai",
    "name": "voyage-multimodal-3.5",
    "reason": "slot-collision",
    "conflicts_with": "model:voyageai/embed/core",
    "detail": "Multimodal embedding line runs beside the voyage-4 text embeddings that hold the closed `embed/core` slot; the input modality is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/voyageai/voyage-multimodal-3.5.toml"
  },
  {
    "id": "fastino/gliner2-pii",
    "publisher": "fastino",
    "name": "GLiNER2 PII",
    "reason": "unmapped-scope",
    "detail": "Returns PII entity spans with confidence scores, an output contract outside the closed scope set.",
    "evidence": "https://huggingface.co/fastino/gliner2-privacy-filter-PII-multi"
  },
  {
    "id": "fish-audio/drama-3",
    "publisher": "fish-audio",
    "name": "Drama 3",
    "reason": "slot-collision",
    "conflicts_with": "model:fish-audio/tts/core",
    "detail": "Parallel Drama TTS line runs beside the numbered S-series that holds Fish Audio's closed `tts/core` slot.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/fish-audio/drama-3.toml"
  },
  {
    "id": "heygen/avatar-iv",
    "publisher": "heygen",
    "name": "Avatar IV",
    "reason": "slot-collision",
    "conflicts_with": "model:heygen/video/core",
    "detail": "Parallel Avatar line (photo-to-avatar video) runs beside HeyGen Video, which holds the closed `video/core` slot; its version IV would overlap HeyGen Video's numbering.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/heygen/avatar-iv.toml"
  },
  {
    "id": "runway/aleph-2",
    "publisher": "runway",
    "name": "Aleph 2.0",
    "reason": "slot-collision",
    "conflicts_with": "model:runway/video/core",
    "detail": "Parallel Aleph video-editing line runs beside the Gen series that holds Runway's closed `video/core` slot; the task is not a URI axis.",
    "evidence": "https://www.youtube.com/watch?v=mO5PAxbE5Cs"
  },
  {
    "id": "sentence-transformers/paraphrase-minilm-l6-v2",
    "publisher": "sentence-transformers",
    "name": "paraphrase-MiniLM-L6-v2",
    "reason": "slot-collision",
    "conflicts_with": "model:sentence-transformers/embed/core-open",
    "detail": "Paraphrase-trained sibling of all-MiniLM-L6-v2 collides on the same open `embed/core/0.02b:2` slot; the training objective is not a URI axis.",
    "evidence": "https://huggingface.co/sentence-transformers/paraphrase-MiniLM-L6-v2"
  },
  {
    "id": "sentence-transformers/clip-vit-b-32-multilingual-v1",
    "publisher": "sentence-transformers",
    "name": "CLIP ViT-B-32 Multilingual v1",
    "reason": "slot-collision",
    "conflicts_with": "model:sentence-transformers/embed/core-open",
    "detail": "Multilingual CLIP text encoder collides on the open `embed/core/0.1b` slot held by all-mpnet-base-v2; the embedding space is not a URI axis.",
    "evidence": "https://huggingface.co/sentence-transformers/clip-ViT-B-32-multilingual-v1"
  },
  {
    "id": "sentence-transformers/clip-vit-b-32",
    "publisher": "sentence-transformers",
    "name": "CLIP ViT-B-32",
    "reason": "missing-evidence",
    "detail": "No licence is declared on the Hugging Face model card, so the `weights` or `open` suffix cannot be assigned.",
    "evidence": "https://huggingface.co/sentence-transformers/clip-ViT-B-32"
  },
  {
    "id": "sentence-transformers/multi-qa-mpnet-base-dot-v1",
    "publisher": "sentence-transformers",
    "name": "multi-qa-mpnet-base-dot-v1",
    "reason": "missing-evidence",
    "detail": "No licence is declared on the Hugging Face model card, so the `weights` or `open` suffix cannot be assigned.",
    "evidence": "https://huggingface.co/sentence-transformers/multi-qa-mpnet-base-dot-v1"
  },
  {
    "id": "butler/cicero",
    "publisher": "butler",
    "name": "Cicero",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://butlercompute.com/models/"
  },
  {
    "id": "deepgram/flux-tts",
    "publisher": "deepgram",
    "name": "Flux TTS",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/deepgram/flux-tts.toml"
  },
  {
    "id": "baidu/unlimited-svg",
    "publisher": "baidu",
    "name": "Unlimited SVG",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/baidu/Unlimited-SVG"
  },
  {
    "id": "deepgram/flux-general-en",
    "publisher": "deepgram",
    "name": "Flux General (English)",
    "reason": "rolling-alias",
    "detail": "Alias that follows Deepgram's default Flux STT version (v1.0 today, with a switch announced); the pinned releases flux-general-en-v1.0 and flux-general-en-v1.5 are not listed in models.dev.",
    "evidence": "https://developers.deepgram.com/docs/flux/model-versions"
  },
  {
    "id": "deepgram/flux-general-multi",
    "publisher": "deepgram",
    "name": "Flux General (Multilingual)",
    "reason": "rolling-alias",
    "detail": "Alias that follows Deepgram's default Flux STT version (v1.0 today, with a switch announced); the pinned releases flux-general-multi-v1.0 and flux-general-multi-v1.5 are not listed in models.dev.",
    "evidence": "https://developers.deepgram.com/docs/flux/model-versions"
  },
  {
    "id": "intfloat/multilingual-e5-large",
    "publisher": "intfloat",
    "name": "Multilingual E5 Large",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/intfloat/multilingual-e5-large"
  },
  {
    "id": "intfloat/multilingual-e5-large-instruct",
    "publisher": "intfloat",
    "name": "Multilingual E5 Large Instruct",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/intfloat/multilingual-e5-large-instruct"
  },
  {
    "id": "jaredpalmer/kev-4b",
    "publisher": "jaredpalmer",
    "name": "Kev 4B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/jaredpalmer/kev-4b"
  },
  {
    "id": "leonardo/lucid-origin",
    "publisher": "leonardo",
    "name": "Lucid Origin",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://leonardo.ai/news/lucid-origin-ai-image-model"
  },
  {
    "id": "pfnet/plamo-embedding-1b",
    "publisher": "pfnet",
    "name": "PLaMo Embedding 1B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/pfnet/plamo-embedding-1b"
  },
  {
    "id": "pruna/p-image-edit",
    "publisher": "pruna",
    "name": "P-Image-Edit",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/96e6812f5219280f1f2b70b982a2af4bfda631c7/models/pruna/p-image-edit.toml"
  },
  {
    "id": "pruna/p-image-edit-lora",
    "publisher": "pruna",
    "name": "P-Image-Edit-LoRA",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://docs.api.pruna.ai/guides/models/p-image-edit-lora"
  },
  {
    "id": "pruna/p-image-ideogram",
    "publisher": "pruna",
    "name": "P-Image-Ideogram",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://docs.api.pruna.ai/guides/models/p-image-ideogram"
  },
  {
    "id": "resemble-ai/chatterbox-nano",
    "publisher": "resemble-ai",
    "name": "Chatterbox Nano",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/ResembleAI/chatterbox-nano"
  },
  {
    "id": "resemble-ai/chatterbox-turbo",
    "publisher": "resemble-ai",
    "name": "Chatterbox Turbo",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/ResembleAI/chatterbox-turbo"
  },
  {
    "id": "resemble-ai/chatterbox-multilingual",
    "publisher": "resemble-ai",
    "name": "Chatterbox Multilingual",
    "reason": "rolling-alias",
    "detail": "Unversioned name for several checkpoints: the model card recommends V3, the package loads V2 by default, and hosts do not say which one they serve.",
    "evidence": "https://huggingface.co/ResembleAI/chatterbox"
  },
  {
    "id": "sesame/csm-1b",
    "publisher": "sesame",
    "name": "CSM 1B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/sesame/csm-1b"
  },
  {
    "id": "shibing624/text2vec-base-chinese",
    "publisher": "shibing624",
    "name": "text2vec-base-chinese",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/shibing624/text2vec-base-chinese"
  },
  {
    "id": "surogate/rune-26b-a4b",
    "publisher": "surogate",
    "name": "Rune 26B-A4B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/surogate/rune-26b-a4b-GGUF"
  },
  {
    "id": "thenlper/gte-large",
    "publisher": "thenlper",
    "name": "GTE Large",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/thenlper/gte-large"
  },
  {
    "id": "thenlper/gte-base",
    "publisher": "thenlper",
    "name": "GTE Base",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/thenlper/gte-base"
  },
  {
    "id": "turion/turion-jev-31b",
    "publisher": "turion",
    "name": "Turion JEV 31B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://turion.ai/docs/guides/decision-models/#turion-jev-31b"
  },
  {
    "id": "vllm-sr/d3",
    "publisher": "vllm-sr",
    "name": "d3",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/vllm-sr/d3"
  },
  {
    "id": "vllm-sr/d3-flash",
    "publisher": "vllm-sr",
    "name": "d3-flash",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/vllm-sr/d3-flash"
  },
  {
    "id": "vllm-sr/d3-mini",
    "publisher": "vllm-sr",
    "name": "d3-mini",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/vllm-sr/d3-mini"
  },
  {
    "id": "alibaba/decision-model",
    "publisher": "alibaba",
    "name": "Decision Model",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/decision-model.toml"
  },
  {
    "id": "alibaba/happywan",
    "publisher": "alibaba",
    "name": "HappyWan",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/happywan.toml"
  },
  {
    "id": "alibaba/happywan-prime",
    "publisher": "alibaba",
    "name": "HappyWan Prime",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/happywan-prime.toml"
  },
  {
    "id": "baai/bge-reranker-base",
    "publisher": "baai",
    "name": "BGE Reranker Base",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/BAAI/bge-reranker-base"
  },
  {
    "id": "ibm/granite-embedding-278m-multilingual",
    "publisher": "ibm",
    "name": "Granite Embedding 278M Multilingual",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/ibm-granite/granite-embedding-278m-multilingual"
  },
  {
    "id": "morph/prism-text",
    "publisher": "morph",
    "name": "Prism",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/morph/prism-text.toml"
  },
  {
    "id": "tencent/kinfra-vl-embedding-2b",
    "publisher": "tencent",
    "name": "Kinfra VL Embedding 2B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/tencent/kinfra-vl-embedding-2b.toml"
  },
  {
    "id": "tencent/kinfra-vl-embedding-8b",
    "publisher": "tencent",
    "name": "Kinfra VL Embedding 8B",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/tencent/kinfra-vl-embedding-8b.toml"
  },
  {
    "id": "zhipuai/glm-tts",
    "publisher": "zhipuai",
    "name": "GLM-TTS",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://huggingface.co/zai-org/GLM-TTS"
  },
  {
    "id": "stabilityai/stable-image-core",
    "publisher": "stabilityai",
    "name": "Stable Image Core",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-core.toml"
  },
  {
    "id": "stabilityai/stable-image-ultra",
    "publisher": "stabilityai",
    "name": "Stable Image Ultra",
    "reason": "missing-evidence",
    "detail": "Publishes no version number, so no `:<version>` can be derived without inventing one.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-ultra.toml"
  },
  {
    "id": "alibaba/qwen-audio-3.0-asr-flash-filetrans",
    "publisher": "alibaba",
    "name": "Qwen-Audio-3.0-ASR Flash Filetrans",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/transcribe/light:3.0",
    "detail": "Asynchronous long-recording edition of Qwen-Audio-3.0-ASR Flash collides on the same `transcribe/light:3.0` slot; batch file transcription is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/qwen-audio-3.0-asr-flash-filetrans.toml"
  },
  {
    "id": "alibaba/qwen-audio-3.1-asr-flash-filetrans",
    "publisher": "alibaba",
    "name": "Qwen-Audio-3.1-ASR Flash Filetrans",
    "reason": "slot-collision",
    "conflicts_with": "model:alibaba/transcribe/light:3.1",
    "detail": "Asynchronous long-recording edition of Qwen-Audio-3.1-ASR Flash collides on the same `transcribe/light:3.1` slot; batch file transcription is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/alibaba/qwen-audio-3.1-asr-flash-filetrans.toml"
  },
  {
    "id": "recraft/remove-background",
    "publisher": "recraft",
    "name": "Recraft Remove Background",
    "reason": "slot-collision",
    "conflicts_with": "model:recraft/image/core",
    "detail": "Background-removal utility collides on Recraft's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/recraft/remove-background.toml"
  },
  {
    "id": "stabilityai/stable-image-conservative-upscale",
    "publisher": "stabilityai",
    "name": "Stable Image Conservative Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Upscaling utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-conservative-upscale.toml"
  },
  {
    "id": "stabilityai/stable-image-creative-upscale",
    "publisher": "stabilityai",
    "name": "Stable Image Creative Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Upscaling utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-creative-upscale.toml"
  },
  {
    "id": "stabilityai/stable-image-fast-upscale",
    "publisher": "stabilityai",
    "name": "Stable Image Fast Upscale",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Upscaling utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-fast-upscale.toml"
  },
  {
    "id": "stabilityai/stable-image-control-sketch",
    "publisher": "stabilityai",
    "name": "Stable Image Control Sketch",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Sketch-control utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-control-sketch.toml"
  },
  {
    "id": "stabilityai/stable-image-control-structure",
    "publisher": "stabilityai",
    "name": "Stable Image Control Structure",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Structure-control utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-control-structure.toml"
  },
  {
    "id": "stabilityai/stable-image-erase-object",
    "publisher": "stabilityai",
    "name": "Stable Image Erase Object",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Object-removal utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-erase-object.toml"
  },
  {
    "id": "stabilityai/stable-image-inpaint",
    "publisher": "stabilityai",
    "name": "Stable Image Inpaint",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Inpainting utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-inpaint.toml"
  },
  {
    "id": "stabilityai/stable-image-outpaint",
    "publisher": "stabilityai",
    "name": "Stable Image Outpaint",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Outpainting utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-outpaint.toml"
  },
  {
    "id": "stabilityai/stable-image-remove-background",
    "publisher": "stabilityai",
    "name": "Stable Image Remove Background",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Background-removal utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-remove-background.toml"
  },
  {
    "id": "stabilityai/stable-image-search-and-recolor",
    "publisher": "stabilityai",
    "name": "Stable Image Search and Recolor",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Recoloring utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-search-and-recolor.toml"
  },
  {
    "id": "stabilityai/stable-image-search-and-replace",
    "publisher": "stabilityai",
    "name": "Stable Image Search and Replace",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Object-replacement utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-search-and-replace.toml"
  },
  {
    "id": "stabilityai/stable-image-style-guide",
    "publisher": "stabilityai",
    "name": "Stable Image Style Guide",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Style-guide utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-style-guide.toml"
  },
  {
    "id": "stabilityai/stable-image-style-transfer",
    "publisher": "stabilityai",
    "name": "Stable Image Style Transfer",
    "reason": "slot-collision",
    "conflicts_with": "model:stabilityai/image/core",
    "detail": "Style-transfer utility collides on Stability AI's closed `image/core` slot; the task is not a URI axis.",
    "evidence": "https://github.com/anomalyco/models.dev/blob/7918c86376b10ac9e82b8b15380de9b455d27314/models/stabilityai/stable-image-style-transfer.toml"
  },
  {
    "id": "openai/gpt-4o-transcribe-diarize",
    "publisher": "openai",
    "name": "GPT-4o Transcribe Diarize",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/transcribe/core:4o",
    "detail": "Speaker-diarization edition of GPT-4o Transcribe collides on the same `transcribe/core:4o` slot; diarization is not a URI axis.",
    "evidence": "https://developers.openai.com/api/docs/deprecations"
  },
  {
    "id": "openai/whisper-1",
    "publisher": "openai",
    "name": "Whisper",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/transcribe/core:1",
    "detail": "Closed API edition of Whisper, numbered 1, collides with GPT-Transcribe on the `transcribe/core:1` slot; deprecated by OpenAI in favour of gpt-live-transcribe or gpt-transcribe.",
    "evidence": "https://developers.openai.com/api/docs/deprecations"
  },
  {
    "id": "openai/gpt-live-1",
    "publisher": "openai",
    "name": "GPT-Live 1",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/omni/core-rt:2.1",
    "detail": "Parallel GPT-Live full-duplex voice family (v1/live endpoint) colliding on the openai/omni/core-rt slot with GPT-Realtime-2.1; deprecated by OpenAI in favour of gpt-live-1.1.",
    "evidence": "https://developers.openai.com/api/docs/deprecations"
  },
  {
    "id": "openai/gpt-live-1.2",
    "publisher": "openai",
    "name": "GPT-Live 1.2",
    "reason": "slot-collision",
    "conflicts_with": "model:openai/omni/core-rt:2.1",
    "detail": "Parallel GPT-Live full-duplex voice family (v1/live endpoint) colliding on the openai/omni/core-rt slot with GPT-Realtime-2.1; neither is deprecated or presented as the other's successor.",
    "evidence": "https://developers.openai.com/api/docs/models/gpt-live-1.2"
  },
  {
    "id": "minimax/MiniMax-H3-Max-Turbo",
    "publisher": "minimax",
    "name": "MiniMax H3 Max Turbo",
    "reason": "slot-collision",
    "conflicts_with": "model:minimax/video/light:3",
    "detail": "Faster, lower-cost edition of MiniMax-H3-Max at MiniMax-H3-Lite's output price ($0.04 per second at 768P), colliding on the `video/light:3` slot; the closed core, light and high rungs are all taken.",
    "evidence": "https://platform.minimax.io/docs/guides/pricing-paygo"
  },
];

export const SKIPPED = [
  {
    "id": "abacusai/dracarys-llama-3.1-70b-instruct",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party coding fine-tune of Meta's Llama 3.1 70B Instruct."
  },
  {
    "id": "aion-labs/aion-rp-llama-3.1-8b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune of Meta Llama 3.1 8B (\"Open Llama instruction model\")."
  },
  {
    "id": "aisingapore/gemma-sea-lion-v4-27b-it",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Southeast Asian language fine-tune of Google's Gemma 3 27B."
  },
  {
    "id": "aleph-alpha/kolibri-1",
    "skip_reason": "snapshot-duplicate",
    "detail": "Former name of Aleph Alpha Bienenelfe 1 (renamed from Kolibri-1, alias until 2027-02-16); already registered via aleph-alpha/bienenelfe-1 as model:aleph-alpha/text/core-open/78b-a3.46b:1."
  },
  {
    "id": "alibaba/qwen3-max-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Superseded pre-release preview snapshot of Qwen3 Max (model:alibaba/text/ultra:3) with no first-party or extended-host listing."
  },
  {
    "id": "alibaba/qwen3.8-max-0902",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot (0902) of Qwen3.8 Max already registered as model:alibaba/text/ultra:3.8."
  },
  {
    "id": "alibaba/qwen3.8-max-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Superseded pre-release preview snapshot of Qwen3.8 Max (model:alibaba/text/ultra:3.8) with no first-party or extended-host listing."
  },
  {
    "id": "allenai/olmocr-2-7b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party OCR fine-tune by Ai2 of Alibaba's Qwen2.5-VL 7B Instruct (SPEC section 3.7)."
  },
  {
    "id": "amazon/nova-2-lite-v1",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-versioned `-v1` duplicate of the 2025-12-02 Nova 2 Lite release already registered via `amazon/nova-2-lite` (`model:amazon/text/light:2`)."
  },
  {
    "id": "amazon/nova-lite-v1",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-versioned `-v1` duplicate of the Nova Lite 1.0 release already registered via `amazon/nova-lite` (`model:amazon/text/light:1`)."
  },
  {
    "id": "amazon/nova-micro-v1",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-versioned `-v1` duplicate of the Nova Micro 1.0 release already registered via `amazon/nova-micro` (`model:amazon/text/nano:1`)."
  },
  {
    "id": "amazon/nova-pro-v1",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-versioned `-v1` duplicate of the Nova Pro 1.0 release already registered via `amazon/nova-pro` (`model:amazon/text/core:1`)."
  },
  {
    "id": "anthracite-org/magnum-v4-72b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party community fine-tune (Magnum v4 72B) of another publisher's base weights."
  },
  {
    "id": "anthropic/claude-haiku-4-5-20251001",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-haiku-4-5."
  },
  {
    "id": "anthropic/claude-mythos-5",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Restricted Claude Mythos 5 model granted to selected operators only; not publicly on sale for registry inclusion (SPEC.md section 5.1 / 8)."
  },
  {
    "id": "anthropic/claude-mythos-5-1",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Restricted Claude Mythos 5.1 model with zero providers on sale (provider_count: 0)."
  },
  {
    "id": "anthropic/claude-opus-4-1-20250805",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-opus-4-1."
  },
  {
    "id": "anthropic/claude-opus-4-20250514",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-opus-4-0."
  },
  {
    "id": "anthropic/claude-opus-4-5-20251101",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-opus-4-5."
  },
  {
    "id": "anthropic/claude-sonnet-4-20250514",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-sonnet-4-0."
  },
  {
    "id": "anthropic/claude-sonnet-4-5-20250929",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of anthropic/claude-sonnet-4-5."
  },
  {
    "id": "apodex/apodex-1.1-mini",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune of Alibaba's Qwen3.5-35B-A3B (SPEC section 3.7)."
  },
  {
    "id": "baichuan/baichuan-m2-32b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party medical fine-tune by Baichuan of Alibaba's Qwen2.5 32B (SPEC section 3.7)."
  },
  {
    "id": "cognitivecomputations/dolphin-mistral-24b-venice-edition",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party uncensored derivation of Mistral Small 24B."
  },
  {
    "id": "cohere/command-a",
    "skip_reason": "snapshot-duplicate",
    "detail": "Undated OpenRouter/Vercel duplicate of the 2025-03-13 Command A release already registered via cohere/command-a-03-2025."
  },
  {
    "id": "deepseek/deepseek-chat-v3-0324",
    "skip_reason": "snapshot-duplicate",
    "detail": "OpenRouter slug duplicate of the 2025-03-24 DeepSeek V3 0324 release already registered via deepseek/deepseek-v3-0324."
  },
  {
    "id": "deepseek/deepseek-chat-v3.1",
    "skip_reason": "snapshot-duplicate",
    "detail": "OpenRouter slug duplicate of the 2025-08-21 DeepSeek-V3.1 release already registered via deepseek/deepseek-v3.1."
  },
  {
    "id": "deepseek/deepseek-r1-0528-qwen3-8b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party distillation by DeepSeek onto Alibaba Qwen3 8B base weights (SPEC section 3.7 and 5.1)."
  },
  {
    "id": "deepseek/deepseek-r1-distill-qwen-32b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party distillation by DeepSeek onto Alibaba Qwen 2.5 32B base weights (SPEC section 3.7 and 5.1)."
  },
  {
    "id": "deepseek/deepseek-v4-flash-0423",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated initial snapshot (0423) duplicating the undated deepseek/deepseek-v4-flash release (model:deepseek/text/light-open:4)."
  },
  {
    "id": "deepseek/deepseek-v4-flash-0731",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot (0731) duplicating the undated deepseek/deepseek-v4-flash release (model:deepseek/text/light-open:4)."
  },
  {
    "id": "deepseek/deepseek-v4-pro-0423",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated initial snapshot (0423) duplicating the undated deepseek/deepseek-v4-pro release (model:deepseek/text/ultra-open:4)."
  },
  {
    "id": "deepseek/deepseek-v4-pro-0813",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot (0813) duplicating the undated deepseek/deepseek-v4-pro release (model:deepseek/text/ultra-open:4)."
  },
  {
    "id": "deepseek/deepseek-v4.1-flash-1017",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot (1017) duplicating the undated deepseek/deepseek-v4.1-flash release (model:deepseek/text/light-open:4.1)."
  },
  {
    "id": "fireworks/ember-1",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party specialization built on Moonshot AI's Kimi K3 base model."
  },
  {
    "id": "google/gemini-2.5-flash-lite-preview-06-17",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated preview snapshot (`06-17`) of `google/gemini-2.5-flash-lite` (`model:google/text/nano:2.5`)."
  },
  {
    "id": "google/gemini-2.5-flash-lite-preview-09-2025",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated preview snapshot (`09-2025`) of `google/gemini-2.5-flash-lite` (`model:google/text/nano:2.5`)."
  },
  {
    "id": "google/gemini-2.5-flash-preview-05-20",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated preview snapshot (`05-20`) of `google/gemini-2.5-flash` (`model:google/text/core:2.5`)."
  },
  {
    "id": "google/gemini-2.5-pro-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated preview snapshot (`06-05`) of `google/gemini-2.5-pro` (`model:google/text/ultra:2.5`)."
  },
  {
    "id": "google/gemini-3-pro-image-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Pre-GA preview snapshot superseded by `google/gemini-3-pro-image` (`model:google/image/ultra:3`)."
  },
  {
    "id": "google/gemini-embedding-2-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Deprecated pre-GA preview: requests route to `google/gemini-embedding-2` (`model:google/embed/core:2`)."
  },
  {
    "id": "google/veo-3.1-generate-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Deprecated pre-GA preview superseded by `google/veo-3.1-generate-001` (`model:google/video/core:3.1`)."
  },
  {
    "id": "google/veo-3.1-lite-generate-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Deprecated pre-GA preview superseded by `google/veo-3.1-lite-generate-001` (`model:google/video/light:3.1`)."
  },
  {
    "id": "google/gemini-3.1-flash-image-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Pre-GA preview snapshot superseded by `google/gemini-3.1-flash-image` (`model:google/image/core:3.1`)."
  },
  {
    "id": "google/gemini-3.1-flash-lite-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Deprecated pre-GA preview snapshot superseded by `google/gemini-3.1-flash-lite` (`model:google/text/nano:3.1`)."
  },
  {
    "id": "gryphe/mythomax-l2-13b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Llama 2 merge combining MythoLogic and Huginn."
  },
  {
    "id": "levanto/levanto-sage-v1.4",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed proprietary decision model with zero listed providers (provider_count=0, native_preview={})."
  },
  {
    "id": "mancer/weaver",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party community derivation hosted on OpenRouter."
  },
  {
    "id": "meta/muse-wonder-full",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Announced in the Muse Wonder model card but not publicly on sale (zero providers and no pricing in models.dev)."
  },
  {
    "id": "microsoft/mai-thinking-1",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed model with zero providers in both the models.dev v1 catalogue and the v2 API (not publicly served)."
  },
  {
    "id": "microsoft/mai-code-1-flash",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed model with native_preview={} and provider_count=0 (not publicly served on any host in models.dev)."
  },
  {
    "id": "microsoft/wizardlm-2-8x22b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party instruction fine-tune of Mistral's Mixtral 8x22B weights (also uses opaque 8x22b expert-count shorthand)."
  },
  {
    "id": "mindlab/macaron-v1-tall",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Mixture-of-LoRA fine-tune based on Alibaba's Qwen3.6 weights."
  },
  {
    "id": "mindlab/macaron-v1-venti",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Mixture-of-LoRA fine-tune based on Zhipu's GLM-5.2 weights."
  },
  {
    "id": "mindlab/macaron-v1.1-venti",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Mixture-of-LoRA fine-tune based on Zhipu's GLM-5.3 weights."
  },
  {
    "id": "minimax/image-01",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed proprietary model with zero active providers (`provider_count: 0`, `native_preview: {}`)."
  },
  {
    "id": "minimax/MiniMax-M3.1-Flash-Preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Deprecated pre-GA preview snapshot (2026-09-27) superseded by `minimax/MiniMax-M3.1-Flash` (`model:minimax/text/light-weights:3.1`)."
  },
  {
    "id": "minimax/MiniMax-Text-01",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed proprietary model with zero active providers (`provider_count: 0`, `native_preview: {}`)."
  },
  {
    "id": "mistral/ministral-14b",
    "skip_reason": "snapshot-duplicate",
    "detail": "Duplicate catalogue record for the 2025-12-02 Ministral 3 14B release already registered via mistral/ministral-3-14b-instruct-2512."
  },
  {
    "id": "mistral/ministral-14b-2512",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-slug duplicate for the 2025-12-02 Ministral 3 14B release (first_party_id ministral-14b-2512) already registered via mistral/ministral-3-14b-instruct-2512."
  },
  {
    "id": "mistral/ministral-3b-2512",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-slug duplicate for the 2025-12-02 Ministral 3 3B release (first_party_id ministral-3b-2512) already registered via mistral/ministral-3-3b-instruct-2512."
  },
  {
    "id": "mistral/ministral-8b-2512",
    "skip_reason": "snapshot-duplicate",
    "detail": "API-slug duplicate for the 2025-12-02 Ministral 3 8B release (first_party_id ministral-8b-2512) already registered via mistral/ministral-3-8b-instruct-2512."
  },
  {
    "id": "mistral/mistral-medium-2505",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate (2505) for the 2025-05-07 Mistral Medium 3 release already registered via mistral/mistral-medium-3."
  },
  {
    "id": "mistral/mistral-small-3.1-24b-instruct",
    "skip_reason": "snapshot-duplicate",
    "detail": "Undated OpenRouter duplicate for the 2025-03-17 Mistral Small 3.1 24B release already registered via mistral/mistral-small-3-1-24b-instruct-2503."
  },
  {
    "id": "mistral/mistral-small-3.2-24b-instruct",
    "skip_reason": "snapshot-duplicate",
    "detail": "Undated OpenRouter duplicate for the 2025-06-20 Mistral Small 3.2 24B release already registered via mistral/mistral-small-2506."
  },
  {
    "id": "moonshotai/kimi-k2",
    "skip_reason": "snapshot-duplicate",
    "detail": "Duplicate of the 2025-07-11 Kimi K2 Instruct release already registered via moonshotai/kimi-k2-instruct (same Hugging Face repository)."
  },
  {
    "id": "nousresearch/hermes-2-pro-llama-3-8b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune of Meta Llama 3 8B weights under Llama 3 Community License."
  },
  {
    "id": "nousresearch/hermes-3-llama-3.1-405b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune of Meta Llama 3.1 405B weights."
  },
  {
    "id": "nousresearch/hermes-3-llama-3.1-70b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune of Meta Llama 3.1 70B weights."
  },
  {
    "id": "nousresearch/hermes-4-405b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Hermes 4 fine-tune built on Meta Llama 3.1 405B weights."
  },
  {
    "id": "nvidia/llama-3.1-nemotron-70b-instruct",
    "skip_reason": "third-party-derivation",
    "detail": "NVIDIA fine-tune of Meta's Llama 3.1 70B Instruct, under the Llama 3.1 Community License."
  },
  {
    "id": "nvidia/llama-3.1-nemotron-safety-guard-8b-v3",
    "skip_reason": "third-party-derivation",
    "detail": "NVIDIA safety fine-tune of Meta's Llama 3.1 8B Instruct."
  },
  {
    "id": "nvidia/llama-3.1-nemotron-ultra-253b",
    "skip_reason": "third-party-derivation",
    "detail": "NVIDIA pruned and post-trained derivation of Meta's Llama 3.1 405B Instruct."
  },
  {
    "id": "nvidia/llama-3.3-nemotron-super-49b-v1",
    "skip_reason": "third-party-derivation",
    "detail": "NVIDIA pruned and post-trained derivation of Meta's Llama 3.3 70B Instruct."
  },
  {
    "id": "nvidia/llama-3.3-nemotron-super-49b-v1.5",
    "skip_reason": "third-party-derivation",
    "detail": "NVIDIA pruned and post-trained derivation of Meta's Llama 3.3 70B Instruct."
  },
  {
    "id": "nvidia/mistral-nemotron",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Closed model with zero native hosts (native_preview: {}) and provider_count === 0 in models.dev."
  },
  {
    "id": "nvidia/nemotron-3-content-safety",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party safety fine-tune by NVIDIA of Google's Gemma 3 4B IT (SPEC section 3.7)."
  },
  {
    "id": "nvidia/nemotron-content-safety-reasoning-4b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party safety fine-tune by NVIDIA of Google's Gemma 3 4B IT (SPEC section 3.7)."
  },
  {
    "id": "openai/gpt-4o-2024-05-13",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of openai/gpt-4o."
  },
  {
    "id": "openai/gpt-4o-2024-08-06",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of openai/gpt-4o."
  },
  {
    "id": "openai/gpt-4o-2024-11-20",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate of openai/gpt-4o."
  },
  {
    "id": "paperinstruments/ultramarine-1-flash",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party RL fine-tune by Paper Instruments built on Zhipu AI's GLM-5.3 Flash weights."
  },
  {
    "id": "openai/gpt-6-cyber",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Restricted GPT-6 Cyber model with zero providers on sale (provider_count: 0)."
  },
  {
    "id": "particle-ai/particle-1",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party agentic coding post-train of DeepSeek V4.1 Flash."
  },
  {
    "id": "sao10k/l3-lunaris-8b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune/merge of Meta's Llama 3 8B."
  },
  {
    "id": "sao10k/l3.1-euryale-70b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune/merge of Meta's Llama 3.1 70B."
  },
  {
    "id": "sao10k/l3.3-euryale-70b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party fine-tune/merge of Meta's Llama 3.3 70B."
  },
  {
    "id": "stepfun/step-3.5-flash-2603",
    "skip_reason": "snapshot-duplicate",
    "detail": "Dated snapshot duplicate (2603) pointing to the same Hugging Face weights and pricing as stepfun/step-3.5-flash."
  },
  {
    "id": "thedrummer/cydonia-24b-v4.1",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party community fine-tune (Cydonia 24B V4.1) of Mistral weights."
  },
  {
    "id": "thedrummer/skyfall-36b-v2",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party community fine-tune (Skyfall 36B V2) of another publisher's base weights."
  },
  {
    "id": "thedrummer/unslopnemo-12b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party community fine-tune (UnslopNemo 12B) of Mistral Nemo 12B weights."
  },
  {
    "id": "trendyol/asure-12b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Turkish multimodal fine-tune built on Google's Gemma 3 12B."
  },
  {
    "id": "undi95/remm-slerp-l2-13b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party SLERP merge of Llama 2 13B models."
  },
  {
    "id": "pipecat-ai/phonellm-mini-alpha-2",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party phone-agent fine-tune of NVIDIA Nemotron 3 Nano 30B-A3B (Hugging Face `base_model: nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16`)."
  },
  {
    "id": "prism-ml/ternary-bonsai-27b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party ternary-weight build of Alibaba's Qwen3.6 27B (Hugging Face `base_model: Qwen/Qwen3.6-27B`)."
  },
  {
    "id": "elorian-labs/glimpse-1.0",
    "skip_reason": "third-party-derivation",
    "detail": "Closed visual-reasoning post-train of an undisclosed open-weights base; same text scope as the base (SPEC.md section 3.7)."
  },
  {
    "id": "bytedance-seed/ui-tars-1.5-7b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party GUI fine-tune by ByteDance Seed of Alibaba's Qwen2.5-VL 7B (config.json model_type: qwen2_5_vl; SPEC section 3.7)."
  },
  {
    "id": "tngtech/deepseek-tng-r1t2-chimera",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party Assembly-of-Experts merge by TNG of DeepSeek R1-0528, R1 and V3-0324 (Hugging Face base_model: deepseek-ai/DeepSeek-R1-0528, deepseek-ai/DeepSeek-R1, deepseek-ai/DeepSeek-V3-0324; SPEC section 3.7)."
  },
  {
    "id": "radixark/daisyrose-27b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party RL post-train by RadixArk of Alibaba's Qwen3.8-27B (Hugging Face base_model: Qwen/Qwen3.8-27B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "deepseek/deepseek-r1-distill-llama-70b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party distillation by DeepSeek onto Meta Llama 3.3 70B Instruct base weights (SPEC section 3.7 and 5.1)."
  },
  {
    "id": "nvidia/cosmos-reason2-8b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party physical-reasoning fine-tune by NVIDIA of Alibaba's Qwen3-VL-8B-Instruct (Hugging Face base_model: Qwen/Qwen3-VL-8B-Instruct; same text scope; SPEC section 3.7)."
  },
  {
    "id": "nvidia/ising-calibration-1.5-31b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party vision-language fine-tune by NVIDIA of Google's Gemma 4 31B (Hugging Face base_model: google/gemma-4-31b; same text scope; SPEC section 3.7)."
  },
  {
    "id": "nvidia/nemotron-3.5-bolt-e4b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party post-train by NVIDIA of Google's Gemma 4 E4B IT (Hugging Face base_model: google/gemma-4-E4B-it; same text scope; SPEC section 3.7)."
  },
  {
    "id": "alibaba/qwen4-max-preview",
    "skip_reason": "snapshot-duplicate",
    "detail": "Superseded and deprecated pre-release preview snapshot of Qwen4 Max (model:alibaba/text/ultra:4)."
  },
  {
    "id": "literal-labs/whittle-9b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party ternary fine-tune by Literal Labs of Alibaba's Qwen3.5 9B (Hugging Face base_model: Qwen/Qwen3.5-9B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "tether/visionpsy2-850m",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party vision-language fine-tune by Tether QVAC of Alibaba's Qwen3.5 0.8B (Hugging Face base_model: Qwen/Qwen3.5-0.8B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "abacusai/smaug-flash",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party agentic-coding fine-tune by Abacus.AI of DeepSeek's DeepSeek V4 Flash 0731 (Hugging Face base_model: deepseek-ai/DeepSeek-V4-Flash-0731; same text scope; SPEC section 3.7)."
  },
  {
    "id": "anthropic/claude-mythos-5-2",
    "skip_reason": "restricted-not-on-sale",
    "detail": "Restricted Claude Mythos 5.2 model granted through Anthropic's Cyber and Life Sciences Verification Programs; not publicly on sale for registry inclusion (SPEC.md section 5.1 / 8)."
  },
  {
    "id": "xiaomi/xiaomi-ocr-0",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party OCR fine-tune by Xiaomi of Alibaba's Qwen3.5 0.8B Base (Hugging Face base_model: Qwen/Qwen3.5-0.8B-Base; same text scope; SPEC section 3.7)."
  },
  {
    "id": "affine/affine-i-9b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party agentic-coding fine-tune by Affine (Bittensor Subnet 120) of Xiaomi's MiMo-V2.6-Distill-Qwen-9B, itself derived from Alibaba's Qwen3.5 9B (Hugging Face base_model: XiaomiMiMo/MiMo-V2.6-Distill-Qwen-9B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "allenai/molmo3-4b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party vision-language fine-tune by Ai2 of Alibaba's Qwen3 4B Instruct 2507 with Google's SigLIP 2 vision encoder (Hugging Face base_model: Qwen/Qwen3-4B-Instruct-2507; same text scope; SPEC section 3.7)."
  },
  {
    "id": "prime-intellect/intellect-4",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party agentic post-train by Prime Intellect of DeepSeek's DeepSeek V4 Flash Base (Hugging Face base_model: deepseek-ai/DeepSeek-V4-Flash-Base; same text scope; SPEC section 3.7)."
  },
  {
    "id": "xiaofengalg/mechvl-4b-rl",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party mechanical-drawing fine-tune by XiaofengAlg of its own MechVL-4B-SFT, itself derived from Alibaba's Qwen3-VL 4B Instruct (Hugging Face base_model: XiaofengAlg/MechVL-4B-SFT; same text scope; SPEC section 3.7)."
  },
  {
    "id": "kwaipilot/kat-coder-v2.5-dev",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party agentic-coding post-train by Kwaipilot of Alibaba's Qwen3.6 35B-A3B (Hugging Face base_model: Qwen3.6-35B-A3B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "prism-ml/ternary-bonsai-2.5-27b",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party ternary-weight build of Alibaba's Qwen3.8 27B (Hugging Face base_model: Qwen/Qwen3.8-27B; same text scope; SPEC section 3.7)."
  },
  {
    "id": "baidu/ernie-light-dt-1.0",
    "skip_reason": "third-party-derivation",
    "detail": "Model by Baidu based on Zhipu AI's open GLM weights, per its OpenRouter description (https://openrouter.ai/baidu/ernie-light-dt-1.0-intl); same text scope; SPEC section 3.7."
  },
  {
    "id": "tbc/mischief-2",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party variant by TBC of MiniMax's MiniMax H3 with an added adapter, per its OpenRouter description (https://openrouter.ai/tbc/mischief-2); same video scope; SPEC section 3.7."
  },
  {
    "id": "paperinstruments/ultramarine-1.5-flash",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party LoRA RL post-train by Paper Instruments of Thinking Machines' Inkling 2 Small (Hugging Face base_model: thinkingmachines/Inkling-2-Small; same text scope; SPEC section 3.7)."
  },
  {
    "id": "salesforce/sov-omni-1-mini",
    "skip_reason": "third-party-derivation",
    "detail": "Third-party audio-input language model by Salesforce built on Google's Gemma 4 31B IT with OpenAI's Whisper large-v3-turbo audio encoder (Hugging Face base_model: google/gemma-4-31B-it, openai/whisper-large-v3-turbo; same text scope; SPEC section 3.7)."
  }
];
