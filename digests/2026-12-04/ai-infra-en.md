# AI Infrastructure Digest 2026-12-04

> Generated: 2026-12-03 21:45 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-04**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is defined by a sharp bifurcation between high-performance, low-level inference engines and developer-centric, agentic gateways. vLLM and SGLang lead in kernel-level optimization and speculative decoding innovation, targeting datacenter-scale deployments with support for emerging architectures like AMD’s gfx950/gfx942 and NVIDIA SM121. Meanwhile, llama.cpp and Ollama dominate edge and local inference, prioritizing cross-platform portability and ease of use—especially on Apple Silicon, Intel Arc, and embedded devices. LiteLLM and Unsloth serve as critical enablers at the application layer, with LiteLLM unifying multi-provider routing and agent orchestration, while Unsloth focuses on simplifying fine-tuning workflows. The convergence of RL-native pipelines, multimodal models, and quantized inference has elevated stability, memory efficiency, and hardware abstraction to core competitive differentiators.

---

### **2. Activity Comparison**

| Project        | Issues Open (↑) | PRs Merged (↑) | Releases (Last 24h) | Stability Focus |
|----------------|------------------|------------------|------------------------|-----------------|
| **vLLM**       | 137              | 48               | None                   | High            |
| **SGLang**     | 152              | 32               | None                   | Critical        |
| **llama.cpp**  | 121              | 29               | **b12969**, b12957     | High            |
| **Ollama**     | 164              | 18               | None                   | Critical        |
| **LiteLLM**    | 115              | 15               | **v1.108.24 (LTS)**    | Medium          |
| **Unsloth**    | 109              | 14               | None                   | High            |

> ✅ *Insight:* vLLM leads in active development velocity; Ollama and SGLang show highest instability risk despite moderate activity. LiteLLM stands out with a stable LTS release amid ongoing security and routing fixes.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4**                | ✅   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Amazon-FMR/Ergo (1.1T MoE)** | ✅   | ❌     | ❌        | ❌     | ❌      | ❌      |
| **Kimi K2.5 / GLM-V / Qwen3.5** | ✅   | ✅     | ❌        | ❌     | ❌      | ❌      |
| **Granite Docling V2 2B** | ❌   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Ascend 310P NPU**      | ❌   | ✅     | ❌        | ❌     | ❌      | ❌      |
| **AMD MI35x / gfx950/gfx942** | ✅   | ✅     | ✅        | ❌     | ❌      | ⚠️ (Win-only issues) |
| **Intel XPU (OpenVINO/SSD offload)** | ❌   | ✅     | ✅        | ✅     | ❌      | ⚠️ (silent exit code 8) |
| **Apple MLX (M-series)** | ❌   | ❌     | ❌        | ✅     | ❌      | ❌      |

> 🏆 **Leader:** **vLLM** maintains the broadest model and hardware footprint, especially in enterprise-grade multimodal and ROCm support.  
> 🔥 **Emerging Edge:** **SGLang** is rapidly expanding into niche accelerators (Ascend, Intel XPU), positioning itself as a future-proof runtime for heterogeneous environments.

---

### **4. Performance Frontier**

| Optimization Area           | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache Efficiency**     | ✅✅✅ (FP8, sparse, quantized) | ✅✅ (AOT pinned, RadixAttention) | ✅✅ (Intel xe_fa, co-location) | ✅ (context caching) | ❌ | ✅ (Qwen3.8-Flash indexer estimate) |
| **Speculative Decoding**    | ✅✅✅ (SoloSpec, LiLiCorr, TreeFlash) | ✅✅ (EAGLE, DFlash2) | ✅ (dflash2, draft) | ⚠️ (crashes w/ inkling-2-mini) | ❌ | ⚠️ (auto-DSpark causes slowdown) |
| **Quantization & Weighting**| ✅✅✅ (Humming replacing Marlin, direct reload) | ✅ (GGUF on ROCm) | ✅ (internal ops, quantized KV cache) | ❌ (memory bloat) | ❌ | ⚠️ (EXL3 validation gaps) |
| **Kernel-Level Tuning**     | ✅✅✅ (ROCm HiSparse, RoPE fusion) | ✅✅ (small-M FP8 GEMM, AutoRound) | ✅✅ (Vulkan Flash Attention, Metal bf16) | ❌ (OOM crashes) | ❌ | ⚠️ (heap corruption on Win ROCm) |
| **Memory & VRAM Management**| ✅✅ (fault tolerance, dynamic reload) | ✅ (MoE reuse, SSD offload RFC) | ✅✅ (MoE scratch reuse, prefill alignment) | ⚠️ (unbounded prefix-cache) | ❌ | ⚠️ (context UI hidden until load) |

> 💡 **Dominant Trend:** All projects are converging on **quantized KV cache**, **MoE-aware memory reuse**, and **speculative decoding via self-drafting or tree-based methods**. vLLM and SGLang lead in kernel specialization; llama.cpp excels in cross-backend efficiency.

---

### **5. Layer Positioning**

| Project        | Primary Layer                     | Key Differentiator |
|----------------|-----------------------------------|--------------------|
| **vLLM**       | **Inference Engine (Core)**       | Highest performance, full Rust frontend parity, production-grade RL support |
| **SGLang**     | **Inference Engine + Runtime**    | Unified API.v1, experimental NPU support, strong focus on CI/CD reliability |
| **llama.cpp**  | **Local Runtime (Edge/On-Prem)**  | Maximum portability (Vulkan, Metal, Hexagon), lightweight, minimal dependencies |
| **Ollama**     | **Local Gateway + UX Layer**      | Developer-first CLI/UI, rapid model loading, but unstable under load |
| **LiteLLM**    | **Gateway / MCP Orchestrator**    | Multi-provider routing, agent identity (Okta), guardrails, cost tracking |
| **Unsloth**    | **Fine-Tuning + Studio Runtime**  | Simplified LoRA training, async checkpointing, but fragile on mixed backends |

> 📌 **Strategic Insight:** vLLM and SGLang are becoming foundational engines for cloud-scale LLM serving. LiteLLM and Ollama act as the "last mile" for developers, while Unsloth targets researchers and fine-tuners. llama.cpp remains the go-to for offline, resource-constrained environments.

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends Extracted:**
1. **Hardware Democratization**: AMD ROCm and Intel XPU are no longer niche—they’re central to new feature rollouts (e.g., SGLang’s Ascend/ROCm/GGUF, Ollama’s OpenVINO proposal). This signals a shift toward **multi-vendor inference stacks**.
2. **Self-Speculation is the Future**: vLLM’s SoloSpec and SGLang’s EAGLE demonstrate that **models can draft their own outputs** using trained LoRAs or tree structures—reducing dependency on external drafter models and improving coherence.
3. **Stability Over Features**: Despite aggressive feature growth, **critical regressions dominate issue trackers** (e.g., Ollama system freezes, Unsloth heap corruption). This suggests maturity is lagging behind innovation—developers must prioritize **resilience testing**.
4. **Quantization Unification**: The move from Marlin → Humming across NVIDIA platforms indicates a push toward **standardized, efficient quantization**—a prerequisite for scalable deployment.
5. **Agent-Centric Design**: LiteLLM’s Okta integration, vLLM’s `Render` gRPC, and SGLang’s streaming KV events all point to **structured, traceable agent workflows** as the next frontier.

#### 🛠 **What Developers Should Watch:**
- **Monitor vLLM’s `SoloSpec` and `Humming` adoption** — it enables high-consistency, low-latency agents without external infrastructure.
- **Avoid upgrading Ollama to `0.40.19`** if running large-context or Apple Silicon workloads—known crashes and memory leaks persist.
- **Use LiteLLM’s `lts` tag** for production gateways; avoid `latest` due to CVEs and breaking changes.
- **For AMD/ROCm users:** Expect instability on Windows—pin to known-stable builds and disable auto-speculative decoding in Unsloth.
- **Prepare for hybrid backends**: As SGLang and vLLM expand to Intel XPU and Ascend, expect **cross-accelerator routing logic** to become essential in future applications.

---

> ✅ **Final Takeaway:** The ecosystem is maturing rapidly—but **stability, memory safety, and unified tooling remain the biggest hurdles**. For production systems, **vLLM + LiteLLM + llama.cpp (for edge)** form a robust stack. For agents and research, **SGLang + Unsloth + vLLM** offer cutting-edge capabilities, but require careful validation.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-04

---

### **1. Today's Highlights**

The vLLM project continues its aggressive push toward full Rust frontend parity and production-grade support for multimodal and RL workloads, with key progress in speculative decoding (SoloSpec), ROCm performance optimization for Qwen3.8-Flash and Muse Spark on gfx950/gfx942, and foundational improvements to fault tolerance and model reloading for reinforcement learning pipelines.

Notably, the community is converging on a unified quantization strategy—Marlin is being phased out in favor of Humming across NVIDIA architectures—and new PRs are enabling direct weight reloads by default, reducing overhead in dynamic training scenarios.

---

### **2. Releases & Breaking Changes**

- **None**  
  No new releases were published in the last 24 hours. The latest stable version remains `v0.29.0`, though nightly builds include recent changes to speculative decoding (`SoloSpec`), ROCm kernels, and `vllm.Render` gRPC services.

> 🔗 [GitHub Releases](https://github.com/vllm-project/vllm/releases)

---

### **3. New Model & Hardware Support**

#### ✅ **New Models**
- **Amazon-FMR/Ergo**: Added support for the 1.1T-parameter MoE model with up to 1M context length and dedicated DSpark draft checkpoint ([PR #71117](https://github.com/vllm-project/vllm/pull/71117)).
- **Kimi K2.5 / GLM-V / Qwen3.5**: Continued integration efforts for vision-language models via ViT encoder optimizations ([Issue #38175](https://github.com/vllm-project/vllm/issues/38175)).

#### ✅ **Hardware & Backends**
- **ROCm (AMD)**:  
  - Full performance tracking and optimization for `gfx950` (MI355X) and `gfx942` (Muse Spark) targeting Qwen3.8-Flash and Muse Spark Open PTPC-FP8 models ([Issues #59575](https://github.com/vllm-project/vllm/issues/59575), [#64018](https://github.com/vllm-project/vllm/issues/64018)).  
  - HiSparse enabled on ROCm ([PR #60358](https://github.com/vllm-project/vllm/pull/60358)), improving sparse attention efficiency.
- **NVIDIA SM121 (DGX Spark GB10)**:  
  - Performance regression in `Nemotron-3.5-Lightning-NVFP4` (~16% slower decode since `v0.29.0`) reported but not yet fixed ([Issue #59770](https://github.com/vllm-project/vllm/issues/59770)).

#### ✅ **Quantization Formats**
- **MXFP4, MXFP8, NVFP4, FP8, INT4/INT8 GPTQ/AWQ**: Humming now covers all Marlin-targeted formats, with ongoing effort to replace Marlin entirely across NVIDIA architectures ([Issue #65560](https://github.com/vllm-project/vllm/issues/65560)).

---

### **4. Performance & Optimization**

- **Speculative Decoding (SoloSpec)**:  
  Three major PRs landed introducing **self-speculative decoding** using trained LoRA adapters ([PR #71379](https://github.com/vllm-project/vllm/pull/71379)), **LiLiCorr correlator drafts** ([PR #71382](https://github.com/vllm-project/vllm/pull/71382)), and **tree-based drafting** with TreeFlash head ([PR #71391](https://github.com/vllm-project/vllm/pull/71391)). These enable more accurate, coherent generation paths without external drafter models.

- **ROCm Optimizations**:
  - `gfx950` performance uplift for `Qwen3.8-Flash-Next-Quark-MXFP4` tracked in [#59575](https://github.com/vllm-project/vllm/issues/59575).
  - `gfx942` optimization plan for `Muse-Spark-Open-816B-A42B-Quark-PTPC-FP8` underway ([Issue #64018](https://github.com/vllm-project/vllm/issues/64018)).

- **Kernel-Level Improvements**:
  - Fixed incorrect `num_warps` in kpool decode tail-ring update for ROCm ([PR #66822](https://github.com/vllm-project/vllm/pull/66822)).
  - Enabled FP8 KV cache for Sparse MLA in mono kernel on gfx950 ([PR #67560](https://github.com/vllm-project/vllm/pull/67560)).
  - Improved RoPE + KV-cache fusion for Transformers backend on ROCm ([PR #71456](https://github.com/vllm-project/vllm/pull/71456)).

---

### **5. Stability & Regressions**

| Severity | Issue | Summary | Fix Status |
|--------|------|--------|-----------|
| ⚠️ High | [#59770](https://github.com/vllm-project/vllm/issues/59770) | ~16% decode slowdown on DGX Spark (GB10/SM121) for `Nemotron-3.5-Lightning-NVFP4` post-v0.29.0 | ❌ Not yet resolved |
| ⚠️ High | [#71394](https://github.com/vllm-project/vllm/issues/71394) | `gemma4_unified w4a16` checkpoint fails to load due to hidden_size mismatch (expected 3840, found 256) | ❌ Unresolved |
| ⚠️ Medium | [#66960](https://github.com/vllm-project/vllm/issues/66960) | SM80/Ampere DSA models hard-fail at engine init due to Triton fallback removal | ❌ Regression; no fix PR yet |
| ⚠️ Medium | [#66460](https://github.com/vllm-project/vllm/issues/66460) | paged FlexAttention outputs differ from contiguous variant by 1 BF16 ULP on gfx950 | ❌ Known precision divergence |

> 💡 *Note:* Several stability issues involve quantized models (GLM, Gemma) and ROCm-specific kernel behavior—critical for production deployments.

---

### **6. What This Means for Application Developers**

- **Build robust gateways with `vllm.Render`**: Use `vllm.Render` (via gRPC or HTTP) for tokenizing, rendering, and derendering requests locally—ideal for prefix-aware routing and agent orchestration ([Issue #65503](https://github.com/vllm-project/vllm/issues/65503), [#67652](https://github.com/vllm-project/vllm/issues/67652)). Future versions will support structured output and SSE envelopes.

- **Leverage SoloSpec for self-drafting agents**: With `SoloSpec`, your model can act as its own drafter using a small LoRA adapter—perfect for low-latency, high-consistency agent workflows ([PR #71379](https://github.com/vllm-project/vllm/pull/71379)).

- **Expect fewer config surprises**: The move to deprecate envvars in favor of structured configs ([Issue #25700](https://github.com/vllm-project/vllm/issues/25700)) will improve clarity and reduce debugging overhead in CI/CD pipelines.

- **Prepare for RL-native workflows**: With direct weight reloads now default ([PR #71471](https://github.com/vllm-project/vllm/pull/71471)) and fault tolerance RFCs progressing ([Issue #69590](https://github.com/vllm-project/vllm/issues/69590)), vLLM is becoming a first-class platform for reinforcement learning inference and training loops.

> 📌 **Actionable Tip**: If you're using AMD GPUs or RL training, monitor [#59575](https://github.com/vllm-project/vllm/issues/59575) and [#69590](https://github.com/vllm-project/vllm/issues/69590)—performance and reliability improvements are imminent.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang Digest — 2026-12-04

---

### **1. Today's Highlights**  
The SGLang ecosystem continues its momentum toward **SGLang 1.0**, with critical work on stability, CI reliability, and hardware expansion. Key developments include the **first experimental support for Ascend 310P NPUs**, new **ROCm/GGUF quantization capabilities**, and ongoing efforts to **unify API.v1 across routing and processing layers**. A major focus remains on resolving flaky CI pipelines and long-standing CUDA/ROCm crashes.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
However, **SGLang 1.0 is actively being prepared** (tracked in [#50045](https://github.com/sgl-project/sglang/issues/50045)), with an emphasis on:  
- Replacing silent config changes with explicit errors  
- Defining a stable compatibility policy for the 1.x series  
- Breaking changes expected from 0.5.x → 1.0 upgrade; see [upgrade notes](#upgrade-notes)  

---

### **3. New Model & Hardware Support**  
- **Ascend 310P NPU**: Experimental backend support added via PR [#54960](https://github.com/sgl-project/sglang/pull/54960), targeting Atlas 300I Duo devices.  
- **ROCm + GGUF**: Full GGUF quantization now enabled on ROCm (PR [#54526](https://github.com/sgl-project/sglang/pull/54526))—supports dense and MoE models across AMD platforms.  
- **Ming-Image-0.2-Design-Layer**: Added support for this multimodal image generation model (PR [#54998](https://github.com/sgl-project/sglang/pull/54998)).  
- **T-Head PPU**: Roadmap tracking for upstreaming first-class support for Zhenwu 810/810e/M890P (Issue [#37519](https://github.com/sgl-project/sglang/issues/37519)).  
- **Intel XPU**: RFC proposal for paged experts with SSD-tier offload and Lookahead Expert Scheduling (LES) (Issue [#46520](https://github.com/sgl-project/sglang/issues/46520)).

---

### **4. Performance & Optimization**  
- **AMD ROCm**:  
  - Added small-M FP8 GEMM kernels for MiniMax-M3.1 TP4 on gfx950 (PR [#54983](https://github.com/sgl-project/sglang/pull/54983)).  
  - Fixed AutoRound remapping and ROCm diffusion checks (PR [#55124](https://github.com/sgl-project/sglang/pull/55124)).  
- **NVIDIA Hopper (SM90)**:  
  - Ongoing optimization of GLM-5.3-Flash performance (tracked in [#45373](https://github.com/sgl-project/sglang/issues/45373)).  
- **Speculative Decoding**:  
  - EAGLE draft tree support for GLM-5.3-Flash on ROCm (PR [#54755](https://github.com/sgl-project/sglang/pull/54755)).  
  - DFlash2 candidate selection optimized on SM100 (PR [#50621](https://github.com/sgl-project/sglang/pull/50621)).  
- **Memory & Kernel Efficiency**:  
  - AOT pinned prefix caching via KV-Cartridges in RadixAttention (Issue [#53151](https://github.com/sgl-project/sglang/issues/53151)).  
  - GPU-delta weight updates and in-place weight sync (PR [#42210](https://github.com/sgl-project/sglang/pull/42210)).

---

### **5. Stability & Regressions**  
- **Critical Crash (CUDA)**:  
  - `CUDA coredump tracker` (#26340) has 411 comments—ongoing auto-collection of coredumps from `pr-test.yml`. High priority; likely impacting CI reliability.  
- **ROCm / AMD**:  
  - `--enable-deterministic-inference` fails on RDNA GPUs due to LDS memory overflow (Issue [#48968](https://github.com/sgl-project/sglang/issues/48968)).  
  - `test_tree_attention.py` fails due to missing `device_capability` attribute in FlashAttentionBackend (PR [#55026](https://github.com/sgl-project/sglang/pull/55026)).  
- **Model-Specific Crashes**:  
  - EAGLE speculative decoding crashes on OPT models (`'OPTModel' object has no attribute 'embed_tokens'`) (Issue [#54854](https://github.com/sgl-project/sglang/issues/54854)).  
  - `--attention-backend flashmla` crashes on non-MLA models (`'ModelConfig' object has no attribute 'kv_lora_rank'`) (Issue [#54851](https://github.com/sgl-project/sglang/issues/54851)).  
- **CI Infrastructure**:  
  - Nightly Docker images halted since Nov 22 due to runner failures (Issue [#53341](https://github.com/sgl-project/sglang/issues/53341)).  

> ✅ **Fixes in progress**: Several PRs address test infrastructure and regression issues (e.g., #55124, #55026).

---

### **6. What This Means for Application Developers**  
- **Expect instability during development**: Flaky tests (#42752) and CI failures remain high—use `/sglang-pr-babysit` workflow for validation.  
- **New hardware = new deployment options**: You can now serve **Ascend 310P**, **AMD MI35x**, and **Intel XPU** models with full MoE and speculative decoding support.  
- **Better control over inference behavior**: Use `api.v1` APIs (via PRs like #54472) for streaming KV cache events and dynamic context management (`use_remaining_context`).  
- **Optimize for multi-modal workflows**: Fixes to Qwen/Kimi image geometry preservation (#55100) ensure consistent VLM outputs across EPD (Encoder-Processor-Decoder) paths.  
- **Avoid known crash patterns**: Do not use `--speculative-eagle-topk > 1` on ROCm unless using `flashinfer`, `fa3`, or `triton`; avoid `flashmla` on non-MLA models.  

👉 **Actionable advice**: Monitor #50045 (SGLang 1.0) for breaking changes before upgrading from 0.5.x. Test on AMD/ROCm with GGUF models using recent CI fixes.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-04**

---

### **1. Today's Highlights**  
The latest development cycle centers on **Vulkan and Metal backend improvements**, particularly around Flash Attention and quantized KV cache support, enabling better performance on Intel and Apple GPUs. A key PR adds **quantized KV cache support in Intel’s xe_fa kernels**, resolving a long-standing fallback to scalar paths. Meanwhile, new model support for **Qwen4** and **Granite Docling V2 2B** expands the ecosystem for multimodal and high-capacity inference.

---

### **2. Releases & Breaking Changes**  
- **Release b12969**: Adds full support for **Qwen4** model (via #33626), with co-authors from Hugging Face and Serveurperso.  
  🔗 [GitHub Release b12969](https://github.com/ggml-org/llama.cpp/releases/tag/b12969)  
- **Release b12957**: Introduces **internal ops** via `ggml` (via #33000), allowing backends to implement custom operations without exposing them in the public API. This enables future extensibility but may require updates if apps rely on internal op behavior.  
  🔗 [GitHub Release b12957](https://github.com/ggml-org/llama.cpp/releases/tag/b12957)

---

### **3. New Model & Hardware Support**  
- **Models Added**:  
  - **Qwen4** (via #33626): Full inference and draft support now available.  
  - **Granite Docling V2 2B** (via #33607): Supports vision connector, deepstack features, and document tiling via `mtmd`.  
    🔗 [PR #33607](https://github.com/ggml-org/llama.cpp/pull/33607)  
- **Hardware Backends**:  
  - **Hexagon (Qualcomm)**: Improved 5x5 depthwise conv kernel with double-buffered DMA (via #32979).  
  - **Metal (Apple M-series)**: Now supports **bf16 K/V tensors** and fixes partial chunk handling in `kv_rows` path (via #33608).  
  - **OpenVINO**: Updated to **OV 2026.5**, with improved integrated GPU USM usage and recurrent cache replay support (via #33505).  

---

### **4. Performance & Optimization**  
- **Vulkan**:  
  - Added **quantized KV cache support in Intel’s xe_fa flash attention kernels** (#33636), eliminating fallback to scalar paths.  
  - Optimized **Flash Attention rows** via row index storage in shared memory and separate shader instances (via #33172).  
  - Reduced prefill regression and fixed RDNA4 prefill issues (via #33172).  
- **CUDA**:  
  - Increased staging buffer size (`nbatch_K`) from 64 to 128 for D256 two-column tiles, halving K/V staging passes (via #31761).  
  - Avoids register spills in Q8_0 MMQ kernels on RDNA3 at `J=32` via selective unrolling (via #31751).  
- **Metal**:  
  - Fixed **~3% prompt processing slowdown** introduced by `--spec-type draft-dflash2` (via #33399); fix pending.  
- **Memory Efficiency**:  
  - **MoE optimization**: Reuse large prefill scratch space as MoE cache during decode (via #33473), reducing VRAM pressure.  
  - **KV cache co-location**: Dynamically aligns KV cache device with attention tensor device (via #33450).

---

### **5. Stability & Regressions**  
- **Critical**:  
  - **Vulkan Flash Attention fallback to SCALAR path** causes O(N²) prefill degradation and device loss (Issue #27638, 22 comments).  
    🔗 [Issue #27638](https://github.com/ggml-org/llama.cpp/issues/27638)  
  - **Metal `kv_rows` partial chunks** mishandled due to incorrect padding (via #33608; fix PR merged).  
- **High Severity**:  
  - **Windows deadlock in `ggml-hrx` cleanup path** affecting all binaries (Issue #33580, 2 comments).  
    🔗 [Issue #33580](https://github.com/ggml-org/llama.cpp/issues/33580)  
  - **ROCm machines lock up with large models when VRAM > system RAM** (Issue #33491, 2 comments).  
    🔗 [Issue #33491](https://github.com/ggml-org/llama.cpp/issues/33491)  
- **Other**:  
  - **SYCL hangs on Xe3 unless `GGML_SYCL_USE_ASYNC_MEM_OP=0`** (Issue #31547).  
  - **DeepSeek-V2/V3 conversion ignores `topk_method`, `rope_interleave`, and applies YaRN scale twice** (Issue #33501).

---

### **6. What This Means for Application Developers**  
- **For LLM Gateways & Agents**:  
  - Use `--spec-type draft-dflash2` cautiously—expect ~3% latency increase on Metal until #33399 is patched.  
  - Leverage **new Qwen4 and Granite Docling V2 2B support** for advanced reasoning and multimodal workflows.  
- **For Edge & On-Prem Deployments**:  
  - **Intel Arc and AMD GPUs** benefit from updated Vulkan Flash Attention kernels—ensure you’re on `b12969+` for best performance.  
  - **Use `-cmoe` + `--split-mode auto`** to manage MoE memory efficiently; consider reusing prefill scratch space via #33473.  
- **For CI/Offline Builds**:  
  - Avoid `llama serve -hf` in air-gapped environments—#23156 highlights dependency on Hugging Face assets.  
- **For Custom Backend Integration**:  
  - Internal ops (via #33000) open the door for plugin-style extensions—monitor for breaking changes in future releases.

> ✅ **Recommendation**: Upgrade to **b12969 or later** for Qwen4 support and Vulkan/Metal stability. Monitor #33636 for Intel GPU users requiring quantized KV cache.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-04**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to expand hardware and model support, with critical improvements for Apple Silicon (MLX), Intel (OpenVINO), and AMD Ryzen NPU platforms. Multiple high-severity stability issues have emerged around memory management and GPU scheduling—particularly on dual-GPU systems and models like *inkling-2-mini* and *qwen3.8-flash-next*—indicating growing strain under complex workloads. A surge in PRs focused on MLX runner lifecycle handling and context persistence signals deeper investment in local inference reliability.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
However, ongoing changes in `0.40.19` and earlier versions are causing regressions:
- `ollama ps` now under-reports model size and misreports GPU utilization ([#19996](https://github.com/ollama/ollama/issues/19996)).
- The `embeddinggemma:latest` model fails to load due to tensor count mismatch ([#20129](https://github.com/ollama/ollama/issues/20129)).

> ⚠️ **Migration Note**: Users upgrading from `0.40.13` to `0.40.19` should expect model loading failures for `embeddinggemma`, and may need to downgrade or re-pull models.

---

### **3. New Model & Hardware Support**  
- **AMD Ryzen NPU**: Feature request [#5186](https://github.com/ollama/ollama/issues/5186) calls for native Linux/Windows support, driven by availability of open-source drivers.
- **Intel OpenVINO**: Proposal [#2169](https://github.com/ollama/ollama/issues/2169) seeks automatic use of OpenVINO on Intel CPUs/GPUs for efficient inference (e.g., LLAVA).
- **Apple Silicon (MLX)**: PRs [#20127](https://github.com/ollama/ollama/pull/20127) and [#20130](https://github.com/ollama/ollama/issues/20130) focus on speedups and process cleanup for MLX runners; new support for `molmo3` added via PR [#20126](https://github.com/ollama/ollama/pull/20126).
- **RTX Pro 6000 Blackwell**: PR [#20138](https://github.com/ollama/ollama/pull/20138) adds CUDA WOA preset support for next-gen NVIDIA GPUs.

---

### **4. Performance & Optimization**  
- **Memory Efficiency Fix**: PR [#20116](https://github.com/ollama/ollama/pull/20116) addresses over-allocation on small GPUs (e.g., 4GB VRAM), where fixed 1024 MiB free space caused unnecessary CPU offloading. Now scales free-memory target dynamically.
- **Inference Speedup**: PR [#20127](https://github.com/ollama/ollama/pull/20127) optimizes *Inkling 2 Mini* on Metal by folding convolutions into attention, reducing kernel launches and improving throughput.
- **Context Caching**: PR [#19745](https://github.com/ollama/ollama/pull/19745) introduces asynchronous checkpointing for inactive conversation states, enabling faster recovery after memory reclaim.
- **JSON Rendering**: PR [#20136](https://github.com/ollama/ollama/pull/20136) removes HTML escaping in JSON output, improving tool compatibility and reducing parsing overhead.

---

### **5. Stability & Regressions**  
High-severity issues dominate today’s report:

| Issue | Severity | Impact | Status |
|------|----------|--------|--------|
| [#19879](https://github.com/ollama/ollama/issues/19879) – *inkling-2-mini* crashes DGX Spark (OOM + CPU spike) | Critical | System freeze, hard reboot required | Closed |
| [#19927](https://github.com/ollama/ollama/issues/19927) – Upgrade from 0.34.4 → 0.40.18 causes system-wide instability | Critical | Freezes entire DGX Spark system | Open |
| [#20130](https://github.com/ollama/ollama/issues/20130) – MLX runner subprocess never exits after scheduler restart | High | Memory leak up to 145 GB on Mac Studio | Open |
| [#19891](https://github.com/ollama/ollama/issues/19891) – Prefix-cache snapshots grow unbounded (~0.6 GiB per prompt) | High | Memory exhaustion on large-context prompts | Open |
| [#19833](https://github.com/ollama/ollama/issues/19833) – Model RAM usage jumps from 51G → 127G post-upgrade | Medium | Unexplained memory bloat | Closed |

> ✅ **Fixes in Progress**: No direct PRs linked to these critical bugs yet. Prioritize investigation into memory allocation logic and GPU driver initialization.

---

### **6. What This Means for Application Developers**  
- **Avoid `0.40.19` if running `embeddinggemma` or large-context models on Apple Silicon** — expect immediate failures or memory leaks.
- **Use `--fit` with caution on low-VRAM devices**: The default 1024 MiB free space is suboptimal for 4GB GPUs. Consider overriding via `OLLAMA_MAX_VRAM=...` or using PR [#20116](https://github.com/ollama/ollama/pull/20116)’s fix.
- **Expect instability when upgrading on multi-GPU systems** — especially RTX 4090 + 5090. Ensure `CUDA_VISIBLE_DEVICES` is correctly set and monitor for CPU-only fallbacks ([#19921](https://github.com/ollama/ollama/issues/19921)).
- **Design tools with robust error handling**: Many recent issues stem from silent failures in `/api/embed`, `/api/chat`, or embedded model loaders. Validate responses and implement retry logic.
- **Leverage community integrations** like [Desearch Web Search](https://github.com/Desearch-ai/desearch-py-examples/tree/main/ollama-web-search) and [Ollama Voice Input](https://github.com/jackche8/voice-input) for agent extensibility.

> 🔗 **Recommendation**: Monitor PRs [#20127](https://github.com/ollama/ollama/pull/20127), [#20130](https://github.com/ollama/ollama/issues/20130), and [#20136](https://github.com/ollama/ollama/pull/20136) for upcoming fixes affecting performance and reliability.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-04**

---

### **1. Today's Highlights**  
The latest LTS release, **v1.108.24**, stabilizes critical proxy and MCP gateway functionality, with key fixes for guardrails, budget enforcement, and tool routing. Major developments include enhanced agent identity management via Okta integration, improved cost tracking in completed interactions, and security hardening around protobuf and TLS configuration.

---

### **2. Releases & Breaking Changes**  
- **`v1.108.24` (LTS)**: The newest Long-Term Support release is now available. Use `ghcr.io/berriai/litellm:lts` to stay updated.  
  🔗 [GitHub Release v1.108.24](https://github.com/BerriAI/litellm/releases/tag/v1.108.24)  
- **Security Fix**: CVE-2025-4565 affects published images due to outdated `protobuf=5.29.6`. Upgrading to `protobuf>=6.31.1` is required — current releases are blocked by pinned dependencies (`grpcio-status`, `google-generativeai`).  
  🔗 [Issue #55854](https://github.com/BerriAI/litellm/issues/55854)  
- **Breaking Behavior Change**: `require_approval: "never"` in MCP tools now auto-executes server-side, which may interfere with agentic clients like Claude Code that send client-side tool_use events.  
  🔗 [Issue #37031](https://github.com/BerriAI/litellm/issues/37031)

---

### **3. New Model & Hardware Support**  
- **Cloudflare Workers AI Image Generation**: Added support for Flux and Leonardo image generation via `/v1/images/generations`.  
  🔗 [PR #55828](https://github.com/BerriAI/litellm/pull/55828)  
- **Okta Agent Integration**: Full admin dashboard support for creating and managing Okta-bound agents, including delegation chains and verified actor attribution.  
  🔗 [PR #55555–#55558](https://github.com/BerriAI/litellm/pulls?utf8=%E2%9C%93&q=is%3Aopen+author%3A%22shrey-berri%22+label%3Afeat%3Aagents)  
- **Azure Content Safety via Entra ID**: Azure Content Safety guardrails now support keyless auth using Microsoft Entra ID.  
  🔗 [PR #55538](https://github.com/BerriAI/litellm/pull/55538)

---

### **4. Performance & Optimization**  
- **Router Efficiency**: Fixed incorrect least-busy routing accounting when using model aliases or wildcards. Now counts calls under the deployment group, preventing overloading.  
  🔗 [PR #54171](https://github.com/BerriAI/litellm/pull/54171)  
- **Token Counting**: Custom tokenizer counting now accepts Hugging Face repo IDs or partial mappings, reducing 500 errors during cold start.  
  🔗 [PR #55362](https://github.com/BerriAI/litellm/pull/55362)  
- **OTel Metric Export**: Hardcoded 5s interval in OTel v2 metric reader prevents dynamic tuning via `OTEL_METRIC_EXPORT_INTERVAL`. Operators must manually override.  
  🔗 [Issue #38052](https://github.com/BerriAI/litellm/issues/38052)

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|-------|------|
| ⚠️ High | `opted_out_global_guardrails` ignored on team-owned keys | Open | N/A |
| ⚠️ High | `ssl_verify` silently moved to `extra_body`, disabling custom CA certs | Open | N/A |
| ⚠️ High | `vertex_ai/deepseek-v4.1-flash-maas` caps output tokens at 1M → returns 400 on capped requests | Closed | [PR #55999](https://github.com/BerriAI/litellm/pull/55999) |
| ⚠️ Medium | Native `/messages` stream ends without `message_stop` logged as success | Open | N/A |
| ⚠️ Medium | DB guardrails inactive after proxy restart if `store_model_in_db=false` | Open | N/A |
| ⚠️ Low | `DecisionsResponse` replaced with dict during message redaction | Open | N/A |

> Note: Several high-severity issues impact security, billing accuracy, and stability of enterprise deployments.

---

### **6. What This Means for Application Developers**  
- **Use `lts` tag** for production systems to ensure you’re on a stable, tested release. Avoid `latest` unless testing new features.  
- **Guardrail & Budget Logic**: If using team-based keys or DB-backed guardrails, be aware of opt-out and restart bugs — validate behavior post-restart.  
- **Agentic Clients**: Be cautious with `MCP.auto_execute(require_approval="never")` — it can break tool use from clients like Claude Code. Consider client-side tool handling instead.  
- **Cost Accuracy**: Ensure `custom_cost_per_token` configurations don’t double-count cache reads (e.g., Anthropic). Verify spending logs match expected token usage.  
- **Agent Workflows**: Leverage new Okta agent support for secure, auditable delegation chains in enterprise environments.  
- **Security**: Upgrade your runtime environment to avoid `CVE-2025-4565` — pinning `protobuf` to `6.31.1+` is essential.  

👉 **Recommended Actions**:  
- Audit all virtual keys for project binding (`require_project_for_virtual_key`) — enabled in latest PRs.  
- Review cost maps for models like `deepseek-v4.1-flash-maas` to prevent 400 errors.  
- Monitor `/v1/models` responses for wildcard mismatches (`gemini-*` not appearing).  
- Update OpenTelemetry exporters to respect `OTEL_METRIC_EXPORT_INTERVAL`.

🔗 [LiteLLM GitHub](https://github.com/BerriAI/litellm) | 🔗 [Changelog v1.108.24](https://github.com/BerriAI/litellm/releases/tag/v1.108.24)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-04**

---

### **1. Today's Highlights**  
AMD ROCm users on Windows continue to face critical stability issues, with `llama-server` crashing due to heap corruption (exit code `0xC0000374`) and intermittent failures with `0xC0000409` during inference—particularly affecting GGUF models like Inkling-2-Mini. Meanwhile, a key regression in the Studio UI causes context length settings to be hidden until model load, blocking OOM recovery workflows. On the positive side, several edge-case fixes for async training, checkpointing, and quantization have been merged.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the last 24 hours.*  
The latest beta (`v0.1.926-beta`, package `2026.11.13`) remains unchanged, with no migration notes or API updates reported.

---

### **3. New Model & Hardware Support**  
- **ROCm (AMD) on Windows**: Persistent support challenges remain for AMD Radeon 890M (gfx1150) and 8060S (gfx1151), with crashes occurring under `HIP 7.14.60850`. These are not new but ongoing regressions.
- **Intel XPU (LTS drivers)**: A silent failure (`exit code 8`) is reported when using `bf16` fine-tuning with the RoPE kernel in training workflows ([#21244](https://github.com/unslothai/unsloth/issues/21244)).
- **EXL3 Checkpoints**: Studio now recognizes EXL3 formats but fails post-unload when switching engines (vLLM/SGLang) — a known gap in validation logic ([#21263](https://github.com/unslothai/unsloth/issues/21263)).

---

### **4. Performance & Optimization**  
- **Speculative Decoding Overhead**: Auto-selected DSpark on RTX 4070 leads to measurable decode slowdowns (~10–20% degradation) compared to disabling speculative decoding ([#21204](https://github.com/unslothai/unsloth/issues/21204)).
- **FP8 Per-Row Quantization**: Optimizations in the Studio backend aim to reduce compile overhead by ensuring background compilation doesn’t block fast-path rendering ([#21270](https://github.com/unslothai/unsloth/pull/21270)).
- **KV Cache Estimation Fix**: Studio now includes Qwen3.8-Flash-Next’s indexer KV cache in VRAM estimates, improving accuracy by ~20% at 262k context lengths ([#21269](https://github.com/unslothai/unsloth/pull/21269)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Affected Platforms | Status | PR / Fix |
|---------|------|-------------------|--------|---------|
| Critical | `llama-server` crashes with `0xC0000374` (heap corruption) on ROCm + Windows | AMD Radeon 890M (gfx1150), 8060S (gfx1151) | Open | [PR #20451](https://github.com/unslothai/unsloth/pull/20451) (fixes retry loop) |
| Critical | `0xC0000409` crash after ~100 tokens on Inkling-2-Mini-GGUF | Windows + ROCm | Open | No fix yet |
| High | Context length UI hidden until model load → blocks OOM recovery | All platforms | Open | [Issue #21171](https://github.com/unslothai/unsloth/issues/21171) |
| High | Silent `exit code 8` during bf16 fine-tune on Intel XPU | Intel LTS drivers | Open | [Issue #21244](https://github.com/unslothai/unsloth/issues/21244) |
| Medium | LoRA adapter reloads base GGUF unnecessarily | GGUF-only LoRAs (e.g., Qwen3.8-Flash-Next) | Open | [PR #21256](https://github.com/unslothai/unsloth/pull/21256) |

---

### **6. What This Means for Application Developers**  
- **Avoid Auto Speculative Decoding on AMD**: If using ROCm on Windows, explicitly disable speculative decoding (set to `None`) to prevent unexpected performance drops ([#21204](https://github.com/unslothai/unsloth/issues/21204)).
- **Handle Context Length Proactively**: Do not rely on the UI to adjust context length during OOM scenarios—pre-load validation or fallback mechanisms should be implemented client-side.
- **Beware of Mixed Backend Environments**: On systems with both NVIDIA and AMD GPUs, ensure `UNSLOTH_FORCE_ROCM_TORCH=1` is preserved across updates via config persistence ([PR #20461](https://github.com/unslothai/unsloth/pull/20461)).
- **Check Quantization Compatibility**: When using `bitsandbytes`, `FP8`, or `compressed-tensors` checkpoints, avoid engine switches post-load—validation is incomplete ([#21262](https://github.com/unslothai/unsloth/issues/21262)).
- **Use Explicit Error Handling**: Since error toasts auto-dismiss when unfocused and lack copy/pause, implement logging hooks or diagnostics export for robust debugging ([#21169](https://github.com/unslothai/unsloth/issues/21169)).

> ✅ *Recommendation*: For production use on AMD/Intel hardware, pin to stable builds and monitor `UNSLOTH_ZOO_DISABLE_GPU_INIT` and `UNSLOTH_PARALLEL=auto` behavior carefully.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*