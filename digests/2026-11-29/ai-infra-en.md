# AI Infrastructure Digest 2026-11-29

> Generated: 2026-11-29 03:12 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-11-29**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is defined by a convergence of high-performance inference engines, agent-native workflows, and deep hardware-specific optimization. Projects are rapidly diverging along functional lines: vLLM and SGLang push the envelope in production-grade serving with MoE and hybrid model support; llama.cpp remains the dominant local runtime for edge and heterogeneous deployment; Ollama continues to consolidate as a user-friendly gateway with growing instability concerns at scale; LiteLLM evolves into an enterprise-grade proxy layer with enhanced security and observability; while Unsloth specializes in fine-tuning and agent tooling with strong focus on QAT-LoRA and multi-user governance. The ecosystem is increasingly bifurcated between **optimized inference backends** and **application-layer orchestration**, with Rust adoption and zero-copy gRPC emerging as key enablers of low-latency systems.

---

### **2. Activity Comparison**

| Project        | Open Issues (High/Crit) | PRs (Last 7 Days) | Release Status       |
|----------------|--------------------------|--------------------|------------------------|
| **vLLM**       | 5 (3 Critical)           | 8                  | No new release         |
| **SGLang**     | 5 (2 Critical)           | 6                  | RC for v1.0 (1.0 roadmap) |
| **llama.cpp**  | 6 (3 Critical)           | 6                  | Patch release (b12843+) |
| **Ollama**     | 5 (3 Critical)           | 4                  | v0.40.20-rc0 (RC)      |
| **LiteLLM**    | 5 (2 Critical)           | 5                  | v1.113.0-dev.2 (dev)   |
| **Unsloth**    | 5 (1 Critical)           | 5                  | No new release         |

> *Note: High severity = ≥3 open critical issues. PR count reflects active development velocity. Release status indicates maturity and stability readiness.*

---

### **3. Model Support Race**

| New Model / Architecture     | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **OpenELM**                   | ✅   | ❌     | ❌        | ❌     | ❌      | ❌      |
| **DeepSeek-V4.1 / HY4 Flash** | ✅ (ROCm AITER) | ✅ (H200 FP8 MoE) | ❌ | ❌ | ❌ | ❌ |
| **MiniCPM5 MoE**              | ❌   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Qwen3.8-Flash-Next (qwen4_exp)** | ✅ | ❌     | ❌        | ❌     | ❌      | ❌      |
| **GMI Cloud `hy4-flash`**     | ❌   | ❌     | ❌        | ❌     | ✅      | ❌      |
| **Apple Neural Accelerators** | ❌   | ❌     | ✅ (dynamic detection) | ❌ | ❌ | ❌ |

> ✅ **Winner: vLLM** — leads in **MoE model support across ROCm and CUDA**, especially with DeepSeek-V4.1 and HY4 Flash optimizations.  
> 🏆 **Runner-up: SGLang** — excels in **Hopper (SM90) and H200 performance** for FP8 MoE inference, enabling faster prefill than FA2.  
> ⚠️ **Lagging**: Ollama and LiteLLM lack native support for cutting-edge MoE models despite growing demand.

---

### **4. Performance Frontier**

| Optimization Focus          | vLLM                     | SGLang                    | llama.cpp               | Ollama                 | LiteLLM                | Unsloth               |
|------------------------------|--------------------------|---------------------------|--------------------------|------------------------|------------------------|------------------------|
| **KV Cache & Memory**       | FP8 corruption fix (SM89), MFU metrics | Sliding-window attention bug | Vulkan output corruption | VRAM misreporting (macOS) | Redis redaction | Unified memory load failure |
| **Batching & Batching Efficiency** | AITER FlyDSL router (batch ≤768) | Multi-item scoring (MIS) | DDP/TP scalability | Parallelism visibility | Streaming cost accuracy | Decode batch pruning |
| **Quantization**            | W4A8 corruption fix, FP8 emu | Tiny BF16 GEMV alignment | MMQ re-enabled (SYCL) | N/A | Cost map updates | QAT-LoRA merging (MoE) |
| **Distributed Serving**     | ROCm staged execution, Intel SP RFC | Mooncake disaggregation | DDP/TP (HIP) | N/A | Proxy-level routing | N/A |
| **Kernel-Level Optimization** | Triton Split-K (64 seg), SM120 MXFP4 | DSA dense prefill, Inkling2Attention | Vulkan coopmat, Hexagon HMX | N/A | Rust-based gateway | CUDA graph re-recording |

> 🔥 **Key Insight**: vLLM and SGLang are leading in **hardware-aware kernel fusion** (AITER, FlyDSL, DSA, GEMV).  
> 💡 **Emerging Focus**: MoE-specific optimizations (fused expert scatter, routing, all-reduce reuse) dominate in vLLM and SGLang.

---

### **5. Layer Positioning**

| Project        | Primary Layer             | Core Functionality                                 | Differentiator                                  |
|----------------|----------------------------|-----------------------------------------------------|--------------------------------------------------|
| **vLLM**       | **Inference Engine**       | Production-grade, multi-backend serving (CUDA/ROCm) | Full MoE + FP8 + Rust frontend parity            |
| **SGLang**     | **Inference Engine + Gateway** | Unified memory, agent workflow, Hopper/H200 tuning | Precompiled CUDA graphs, Mooncake disaggregation |
| **llama.cpp**  | **Local Runtime / Embedded** | Cross-platform GGUF inference (CPU/GPU/Vulkan/Metal) | Best-in-class CPU/Metal/Intel GPU support        |
| **Ollama**     | **Gateway / CLI Tool**     | Simplified model serving, UI/CLI experience         | User-centric, but unstable on high-end hardware  |
| **LiteLLM**    | **LLM Gateway / Proxy**    | Multi-provider routing, cost tracking, security     | Enterprise-grade auth, audit trails, i18n-ready  |
| **Unsloth**    | **Fine-Tuning + Agent Tooling** | QAT-LoRA, MLX/SFT, Studio UX                        | MoE-aware training, per-account permissions      |

> 📊 **Strategic Divide**:  
> - **Engineers**: vLLM, SGLang, llama.cpp (low-level control)  
> - **Developers**: Ollama, LiteLLM (rapid prototyping)  
> - **Researchers**: Unsloth (fine-tuning, agent pipelines)

---

### **6. Trend Signals**

#### **Industry Trends Extracted from Today’s Activity**
1. **MoE is the New Frontier**: vLLM and SGLang are investing heavily in **MoE-specific kernels** (fused routing, expert scatter, reduced TP all-reduce), signaling that MoE models will define next-gen inference efficiency.
2. **Rust is Becoming Default**: vLLM’s upcoming Rust frontend (`vllm-rs`) and LiteLLM’s Rust core indicate a shift toward **zero-copy, low-latency gRPC interfaces** for production systems.
3. **Hardware-Specific Optimization Dominates**: ROCm gains (vLLM), Hopper BF16 (SGLang), and Apple MPS (Unsloth) show that **performance differentiation now hinges on backend-specific tuning**.
4. **Security & Compliance Are Non-Negotiable**: LiteLLM’s signed releases, session token fixes, and `LITELLM_ENFORCE_SAFETY_IDENTIFIER` reflect rising pressure for **auditability and identity enforcement** in enterprise deployments.
5. **Agent Workflows Are Driving API Evolution**: vLLM’s `Render` API and Unsloth’s RBAC system signal that **agent orchestration is reshaping how we design inference layers**.

#### **What Application Developers Should Watch**
- ✅ **Adopt vLLM’s Rust frontend** if latency is critical — expect it to become default soon.
- ✅ **Use `vllm.Render`** for deterministic local rendering in gateways (e.g., structured outputs, tool calling).
- ✅ **Avoid `v0.40.18+` on DGX Spark/M2 Pro** — Ollama has systemic stability issues.
- ✅ **Pin to `b12843+` in llama.cpp** for long-context inference stability.
- ✅ **Monitor LiteLLM v1.113.0 release** — expect hardened auth and streaming cost accounting.
- ✅ **Prepare for MoE-aware QAT-LoRA exports** via Unsloth — ideal for efficient agent distillation.

> 🔮 **Bottom Line**: The future belongs to **specialized, secure, and agent-ready infrastructures**. Choose based on your stack:  
> - **Performance-critical production?** → vLLM or SGLang  
> - **Edge/local inference?** → llama.cpp  
> - **Rapid prototyping?** → Ollama (with caution)  
> - **Enterprise gateway?** → LiteLLM  
> - **Fine-tuning agents?** → Unsloth  

*Report generated: 2026-11-29 | Source: GitHub project digests*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-11-29**

---

#### **1. Today's Highlights**  
The vLLM project continues its rapid evolution toward a production-ready, multi-backend inference engine with strong focus on **Rust frontend parity**, **RL/agent workflow integration**, and **ROCm-specific performance gains** for MoE models. Key momentum includes the launch of `vllm.Render` for local rendering in gateways, new support for OpenELM, and major optimizations for DeepSeek-V4.1 and HY4 Flash on ROCm. The community is actively closing gaps in RL post-training tooling and preparing the Rust frontend for default use.

---

#### **2. Releases & Breaking Changes**  
None reported in the last 24 hours.  
*Note: No new releases were published; ongoing work centers on feature completeness (e.g., Rust frontend) and internal refactoring (e.g., retiring legacy Llama/Qwen2 native models).*

---

#### **3. New Model & Hardware Support**  
- ✅ **OpenELM**: Native support added via PR #69908 — enables serving Apple’s OpenELM series directly in vLLM without external conversion. [PR #69908](https://github.com/vllm-project/vllm/pull/69908)  
- 🔧 **ROCm Optimization for DeepSeek-V4.1 & HY4 Flash**: Multiple PRs introduce AITER-based fused MoE kernels, FlyDSL routing, and staged execution paths for small decode batches on gfx942/gfx950. [PR #70567](https://github.com/vllm-project/vllm/pull/70567), [PR #68997](https://github.com/vllm-project/vllm/pull/68997), [PR #68998](https://github.com/vllm-project/vllm/pull/68998)  
- 📦 **Qwen3.8-Flash-Next (qwen4_exp)**: Now supported with DFlash/DSpark drafters after five blockers resolved. [Issue #56088](https://github.com/vllm-project/vllm/issues/56088)  
- ⚙️ **Intel GPU / Eager SP**: RFC #61626 proposes eager-mode sequence parallelism with fused GEMM-collective ops to improve scalability.  

---

#### **4. Performance & Optimization**  
- **SM120 MXFP4 MoE Decode**: Fused input quantization + expert scatter reduces latency by up to **~15%** in low-concurrency scenarios. [PR #70567](https://github.com/vllm-project/vllm/pull/70567)  
- **ROCm HY4 Flash**: Reusing `LatentUpProjection` skips redundant TP all-reduce, improving throughput on multi-GPU setups. [PR #70565](https://github.com/vllm-project/vllm/pull/70565)  
- **DeepSeek-V4.1-Flash**: Opt-in AITER FlyDSL router improves decode efficiency for batch sizes ≤768. [PR #68997](https://github.com/vllm-project/vllm/pull/68997)  
- **Triton Split-K Attention**: Test coverage extended to 64 segments for long-context workloads (up from 16), improving confidence in SM12x stability. [PR #70486](https://github.com/vllm-project/vllm/pull/70486)  
- **MFU Metrics**: Quantization configs now report weight bytes for accurate MFU estimation across custom formats. [PR #65143](https://github.com/vllm-project/vllm/pull/65143)

---

#### **5. Stability & Regressions**  
- ❌ **FP8 KV Cache Corruption on SM89**: Triton FP32→FP8 (e4m3) casts round twice, causing values to be off by one e4m3 step. Impacts NVFP4 emulation and FP8 KV cache. [Issue #69199](https://github.com/vllm-project/vllm/issues/69199)  
- ❌ **DFlash2 Tree Verification Failure**: Qwen3.5/GDN model runner V2 fails to verify best-first tree due to missing opt-in flag. [Issue #70057](https://github.com/vllm-project/vllm/issues/70057)  
- ❌ **Extensible KV Cache Memory Leak**: ~2.7 GiB free on 8GB GPU prevents 4B model startup at max_model_len=4096. [Issue #68184](https://github.com/vllm-project/vllm/issues/68184)  
- ⚠️ **Marlin W4A8 Corruption**: Negative group scales cause corruption in int8-activation (W4A8) path. [Issue #48905](https://github.com/vllm-project/vllm/issues/48905)  
- ⚠️ **Tool Parser Crashes**: Step3 tool parser returns HTTP 500 when `tool.properties` is not a dict. [Issue #70542](https://github.com/vllm-project/vllm/issues/70542)  
- 🔥 **DSA Sparse Attention Hard-Fail on SM80**: Triton fallback removal breaks DSA models on A100 (sm_80); no selectable backend available. [Issue #66960](https://github.com/vllm-project/vllm/issues/66960)  

> *Fixes are in progress or under review in related PRs (e.g., #65058 addresses FP8 crashes on SM12x).*

---

#### **6. What This Means for Application Developers**  
- **Rust Frontend is Maturing**: Expect the Rust API (`vllm-rs`) to become the default soon. Start migrating from Python APIs to leverage lower-latency, zero-copy gRPC interfaces. [Issue #44280](https://github.com/vllm-project/vllm/issues/44280), [Issue #68784](https://github.com/vllm-project/vllm/issues/68784)  
- **Build Local Renderers**: Use `vllm.Render` for local, deterministic token generation in gateways — ideal for structured output, tool calling, and Anthropic-style message routing. [Issue #65503](https://github.com/vllm-project/vllm/issues/65503)  
- **Prepare for RL Workflows**: If using RL frameworks like prime-rl or verl, expect upcoming public APIs for LoRA reloading and fault tolerance. Patching vLLM internals will soon be unnecessary. [Issue #70525](https://github.com/vllm-project/vllm/issues/70525), [Issue #69590](https://github.com/vllm-project/vllm/issues/69590)  
- **Watch for ROCm Gains**: If deploying MoE models (DeepSeek-V4.1, HY4 Flash) on AMD GPUs, enable `VLLM_ROCM_USE_AITER_FLYDSL_ROUTER=1` and `--moe-backend aiter_mega_moe` for up to **30% TTFT reduction**.  
- **Avoid Known Pitfalls**: Avoid `--quantization fp8_per_block` on SM12x until #65058 lands; do not assume `kv_load_failure_policy="recompute"` works reliably in V2 runners.  

> ✅ **Actionable Tip**: Audit your deployment for `VLLM_MARLIN_INPUT_DTYPE=int8` usage — if you’re using W4A16 checkpoints, avoid it unless you’ve validated negative scale handling.  

---  
*Data source: [vllm-project/vllm GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-11-29**

---

### **1. Today's Highlights**  
The SGLang project continues advancing toward its **1.0 stability milestone**, with critical focus on CI reliability and unified memory architecture. Key progress includes fixes for flaky tests (tracked in #42752), a new PR to enable **Hopper tiny BF16 GEMV** alignment checks (#53767), and performance optimizations for **Mooncake disaggregation** and **Hy4-Flash FP8 MoE inference** on H200. The team is also deepening support for physical AI serving via the `diffusion` stack.

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours.  
- **SGLang 1.0 Roadmap (#50045)** remains active: This release will enforce stricter configuration validation, eliminate silent changes, and define backward compatibility policies for the 1.x series. Upgrading from 0.5.x may require code adjustments—see [Upgrade notes](#upgrade-notes).  
- **`--completion-template` bug fix (#53810)**: Now correctly handles list prompts and rejects invalid token-id prompts with FIM suffixes.

---

### **3. New Model & Hardware Support**  
- **Hopper (SM90) Tiny BF16 GEMV**: New alignment enforcement added to prevent misaligned data pointer issues (#53767).  
- **Mooncake Disaggregation**: Enhanced transfer range building directly from index runs (#53809), improving CPU efficiency in distributed KV caching.  
- **Ascend NPU**: Prewarming DeepSeek-V4 AiCPU kernels before Mooncake L3 setup now enforced (#53084).  
- **Qwen4-Exp PLE**: Embedding offload with UVA supported on Ascend NPU (#41530).

---

### **4. Performance & Optimization**  
- **Hy4-Flash FP8 MoE on H200 (TP4)**: Added dedicated Triton 3.8.0 configs to avoid fallback to inefficient default tiles (#53699), enabling up to **2.35× faster prefill** vs. FA2 with FP8 KV.  
- **Mooncake PD**: Built transfer ranges directly from index runs, reducing temporary list allocations (#53809).  
- **Inkling2Attention**: Source-grouping qkvr weights avoids 3× FLOP penalty in prefill (#53372).  
- **Multi-Item Scoring (MIS)**: Re-enabled breakable prefill CUDA graphs under `--enable-mis`, lifting CPU launch overhead (#50616).  
- **SM120**: DSA dense prefill now supports threshold-based switching (#51473).

---

### **5. Stability & Regressions**  
- **Critical**: `--completion-template` injects literal `"None"` into prompts if no suffix provided (#53766) — fixed by #53810.  
- **High severity**: `hy_v4` hard-depends on FlashInfer JIT (nvcc), blocking decode CUDA graph capture on non-CUDA accelerators (#53683).  
- **Moderate**: Sliding-window attention kernel reads wrong tree-mask bits in deterministic mode (#51096).  
- **CI Infrastructure**: GitHub API rate limit (15k/h) exhausted daily (~08:55–09:20 UTC), causing workflow failures (#53552).  
- **Flaky Tests**: Persistent CI instability observed in NVIDIA PR Test Base/Extra pipelines (#42752, #17050).

---

### **6. What This Means for Application Developers**  
- **Expect fewer silent config drifts** as SGLang 1.0 enforces explicit erroring on invalid settings.  
- **Avoid `--completion-template` misuse** — ensure `suffix` is set when using list prompts.  
- **Leverage optimized MoE and hybrid models** on H200/SM120 with FP8 and DSA prefill support.  
- **Be cautious with non-CUDA backends** — `hy_v4` currently blocks CUDA graph capture unless FlashInfer is available.  
- **Monitor CI stability** if contributing; GitHub token limits can disrupt testing workflows (#53552).  

> 🔗 [SGLang 1.0 Roadmap](https://github.com/sgl-project/sglang/issues/50045) | [CI Failure Tracker](https://github.com/sgl-project/sglang/issues/17050) | [Unified Memory Roadmap](https://github.com/sgl-project/sglang/issues/49944)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-11-29**

---

### **1. Today's Highlights**  
The latest updates focus on critical stability fixes for long-context inference and backend-specific performance optimizations, particularly around Vulkan, Metal, and SYCL. Key improvements include fixing a regression in Gemma 4 QAT on Vulkan that caused up to 60% slower prefill and 37% decode slowdowns, and enabling cooperative matrices on Intel Arc Alchemist dGPUs via Vulkan. Additionally, support for MiniCPM5 MoE models and enhanced tokenization speed via Unicode optimization are notable additions.

---

### **2. Releases & Breaking Changes**  
- **b12843**: Fixed `--kl-divergence` behavior when using `--chunks` in `llama-perplexity`. Now properly respects chunking during evaluation.  
  🔗 [PR #32257](https://github.com/ggml-org/llama.cpp/pull/32257)  
- **b12842**: Optimized Unicode tokenization performance; removed redundant asserts and improved byte encoding path.  
  🔗 [PR #33164](https://github.com/ggml-org/llama.cpp/pull/33164)  
- **b12840**: Made Metal ADD chain fusion independent of batch size, improving memory layout efficiency for residual adds.  
  🔗 [PR #33217](https://github.com/ggml-org/llama.cpp/pull/33217)  
- **b12839**: Implemented DDP (Distributed Data Parallel) path for sum reduction in HIP backend, supporting widths 2, 4, 8, and 16.  
  🔗 [PR #32215](https://github.com/ggml-org/llama.cpp/pull/32215)  
- **b12835**: Enabled TP (Tensor Parallelism) to assign data to a single device, improving scalability in multi-GPU setups.  
  🔗 [PR #32983](https://github.com/ggml-org/llama.cpp/pull/32983)

---

### **3. New Model & Hardware Support**  
- ✅ **MiniCPM5 MoE**: Added full GGUF support for MiniCPM5’s Mixture-of-Experts architecture, including gated GQA, dense FFN layers, and routed experts.  
  🔗 [PR #32644](https://github.com/ggml-org/llama.cpp/pull/32644)  
- ✅ **Bert-based embedding models**: Added support for Sentence Transformers’ dense output projections (`dense_2.weight`) in GGUF conversion.  
  🔗 [PR #33280](https://github.com/ggml-org/llama.cpp/pull/33280)  
- ✅ **Intel Arc Alchemist (Xe1) dGPU**: Vulkan now enables cooperative matrices (coopmat) on these discrete GPUs after performance fixes.  
  🔗 [PR #32706](https://github.com/ggml-org/llama.cpp/pull/32706)  
- ✅ **Haiku OS**: Added build support for Haiku, with minimal header/preprocessor changes.  
  🔗 [PR #33168](https://github.com/ggml-org/llama.cpp/pull/33168)  
- ✅ **Apple Neural Accelerators**: Metal backend now detects future Apple chips dynamically by checking GPU family instead of hardcoding M5/M6/A19/A20.  
  🔗 [PR #33272](https://github.com/ggml-org/llama.cpp/pull/33272)

---

### **4. Performance & Optimization**  
- 🚀 **Unicode tokenization**: Speedup achieved via optimized byte encoding and removal of redundant checks.  
  🔗 [PR #33164](https://github.com/ggml-org/llama.cpp/pull/33164)  
- ⚡ **SYCL backend**: Re-enabled MMQ (Multi-Quantum) for Q4_0/Q4_1/Q5_0/Q5_1/Q8_0 due to fix for uninitialized scratch buffer padding.  
  🔗 [PR #32961](https://github.com/ggml-org/llama.cpp/pull/32961)  
- 💻 **Hexagon (v73)**: Flash attention now defaults to FP16 HMX kernels for Q8_0 K/V, improving prefill and decode speed over INT-HMX W8A8.  
  🔗 [PR #33278](https://github.com/ggml-org/llama.cpp/pull/33278)  
- 📈 **WebGPU**: Applied weight scale handling for `MUL_MAT` and `MUL_MAT_ID`, preventing fallback to CPU for scaled weights like Gemma 4 Q8_0 experts.  
  🔗 [PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266)  
- 🧠 **CPU Optimization**: S390x vector intrinsics optimized for better performance on IBM Z systems.  
  🔗 [PR #32253](https://github.com/ggml-org/llama.cpp/pull/32253)  

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Status | Fix PR |
|--------|------|-------|--------|--------|
| 🔴 High | **Gemma 4 QAT on Vulkan**: ~60% slower prefill, ~37% slower decode since #28898 | Regression in prompt processing and generation | Open | ❌ No fix yet |
| 🔴 High | **Vulkan output corruption on Intel Arc B-series** under long-context/RAG prompts | Persistent even with `GGML_VK_DISABLE_COOPMAT` workaround | Open | ❌ No fix yet |
| 🔴 High | **Flash attention garbage output at long context on gfx1201 (RDNA4)** | Immediate EOS, corrupted logits, model stops decoding | Open | ❌ No fix yet |
| 🟡 Medium | **Inkling-2-Mini DFlash/DSpark drafter fails to load** due to vocab_size mismatch (padded vs unpadded) | Prevents speculative decoding | Open | ❌ No fix yet |
| 🟡 Medium | **SIGSEGV in `unicode_regex_split_stl`** with long unbroken character runs (~26K chars) | Stack overflow crash in tokenizer | Open | ❌ No fix yet |
| 🟡 Medium | **CUDA gpt-oss-120b with IQ1_M experts produces NaN ("GGGG")** at batch > 8 | Floating-point overflow in dequantize + cuBLAS fallback | Open | ❌ No fix yet |

> 🔗 See top issues: [#33246](https://github.com/ggml-org/llama.cpp/issues/33246), [#33263](https://github.com/ggml-org/llama.cpp/issues/33263), [#30951](https://github.com/ggml-org/llama.cpp/issues/30951), [#31828](https://github.com/ggml-org/llama.cpp/issues/31828), [#27783](https://github.com/ggml-org/llama.cpp/issues/27783)

---

### **6. What This Means for Application Developers**  
- **Use `b12843+` for accurate perplexity calculations** when using `--chunks` — earlier versions ignored chunking in KL divergence.
- **Avoid `--fit` on MoE models like Inkling-2-Mini** until [#33091](https://github.com/ggml-org/llama.cpp/issues/33091) is resolved; ensure draft models match padded vocab sizes.
- **Upgrade to `b12840+` if using Metal with multi-token batches** — ADD chain fusion now scales correctly across batch sizes.
- **Be cautious with Vulkan on Intel Arc B-series and RDNA4 GPUs** — avoid flash attention or long contexts until regressions are patched.
- **Enable coopmat on Intel Arc Alchemist dGPUs via Vulkan** for better performance in large-scale inference.
- **For SYCL users**, recent changes improve quantized inference performance — especially relevant for Intel Xeon and Arc platforms.
- **When building agents**, use the new `--bash-completion` fix and background command execution in UI (`#33211`) for smoother workflow integration.

👉 **Recommended**: Pin to `b12843` or later for stability, especially in production inference pipelines involving long contexts or MoE models.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **Ollama Digest — 2026-11-29**

#### **1. Today's Highlights**  
The latest release, `v0.40.20`, includes a critical bump to `llama-server` that addresses multiple stability issues on high-end hardware, particularly the DGX Spark (GB10) and M2 Pro Macs. A surge in critical regressions—especially around `inkling-2-mini` crashes and VRAM misreporting—has been reported across CUDA, ROCm, and MLX backends, indicating systemic instability in recent versions.

#### **2. Releases & Breaking Changes**  
- **v0.40.20-rc0**: Released with an updated `llama-server` dependency ([PR #19953](https://github.com/ollama/ollama/pull/19953)).  
  - *Note*: This version is flagged as a release candidate; users on DGX Spark or M2 Pro systems should proceed with caution due to ongoing stability issues.  
  - No breaking API changes detected, but behavior changes in model rendering and memory accounting may affect downstream integrations.

#### **3. New Model & Hardware Support**  
- **MLX**: Improved support for long conversations on M5 Pro/M2 Pro via PR [#19994](https://github.com/ollama/ollama/pull/19994), which fixes KV cache retention logic.  
- **ROCm**: Fix PR [#19981](https://github.com/ollama/ollama/pull/19981) improves GPU detection priority on mixed NVIDIA/AMD hosts, preventing ROCm-only installs when NVIDIA drivers are missing.  
- **New Model Request**: Feature request [#19978](https://github.com/ollama/ollama/issues/19978) seeks support for `gigachat4` architecture in `llama.cpp`.

#### **4. Performance & Optimization**  
- **Memory Efficiency**: PR [#19991](https://github.com/ollama/ollama/pull/19991) introduces compact storage for hidden-state snapshots in MLX, reducing GPU memory pressure from retained history.  
- **Parallelism Visibility**: PR [#19988](https://github.com/ollama/ollama/pull/19988) adds `num_parallel` reporting in `/api/ps` and `ollama ps`, enabling better monitoring of effective concurrency.  
- **GPU Discovery**: PR [#19907](https://github.com/ollama/ollama/pull/19907) improves available memory estimation on macOS by including kernel-reported free + purgeable RAM.  
- **Throughput**: PR [#19769](https://github.com/ollama/ollama/pull/19769) batches draft proposals for DFlash2, improving throughput under load.

#### **5. Stability & Regressions**  
High-severity issues dominate today’s report:  

| Issue | Severity | Status | Impact | Fix PR? |
|------|----------|--------|--------|---------|
| [#19879](https://github.com/ollama/ollama/issues/19879): `inkling-2-mini` crashes DGX Spark (OOM, CPU spike) | Critical | Closed | System unresponsiveness, hard reboot required | ❌ |
| [#19927](https://github.com/ollama/ollama/issues/19927): Upgrade from 0.34.4 → 0.40.18 causes system freeze across models | Critical | Open | Full system lockup on GB10 | ❌ |
| [#19900](https://github.com/ollama/ollama/issues/19900): `inkling-2-mini` panics on M2 Pro (MLX) | High | Open | Inability to run on Apple Silicon | ❌ |
| [#17251](https://github.com/ollama/ollama/issues/17251): `ollama ps` reports incorrect VRAM usage vs `rocm-smi` | Medium | Open | Misleading monitoring data | ❌ |
| [#17916](https://github.com/ollama/ollama/issues/17916): `n_threads` ignores cgroup CPU limits | Medium | Open | ~45x throughput collapse in containers | ❌ |

> 🔥 **Critical Note**: Multiple users report that upgrading to `v0.40.18+` on DGX Spark leads to system-wide instability—even with non-`inkling` models—suggesting a regression in the underlying inference runtime.

#### **6. What This Means for Application Developers**  
- **Avoid v0.40.18–v0.40.20-rc0** on production systems using DGX Spark, M2 Pro, or containerized environments until stability fixes land.  
- Use `OLLAMA_NO_THINK=true` (via PR [#17739](https://github.com/ollama/ollama/pull/17739)) to disable reasoning frames globally if `inkling2` models cause unexpected token billing.  
- Monitor `ollama ps` output carefully—VRAM reporting is unreliable; validate against `rocm-smi` or `nvidia-smi`.  
- For containerized workloads, explicitly set `n_threads` and use cgroups to avoid CPU throttling-induced stalls.  
- Consider pinning to `v0.34.4` for now if running on older GPUs or mixed GPU setups.  

👉 **Action Items**: Review open issues [#19927](https://github.com/ollama/ollama/issues/19927), [#19879](https://github.com/ollama/ollama/issues/19879), and [#19900](https://github.com/ollama/ollama/issues/19900) before upgrading.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-11-29**

#### **1. Today's Highlights**  
The LiteLLM project continues its rapid evolution with a focus on security hardening, stability improvements in the proxy and gateway layers, and deeper integration with Lens for observability. Key developments include enhanced auth workflows via Rust-based core logic, fixes for critical issues around header leakage and session token abuse, and improved handling of streaming failures and cost accounting. The release of `v1.113.0-dev.2` signals active development toward a stable v1.113.0, with strong emphasis on auditability and compliance.

#### **2. Releases & Breaking Changes**  
- **v1.113.0-dev.2** (latest dev build): Includes foundational work for future enterprise-grade features, including stricter identity enforcement and improved logging fidelity. Use `cosign verify` to validate image integrity:  
  [Verify `v1.113.0-dev.2`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **v1.112.0-rc.2**: RC candidate with stability fixes for routing and guardrail hooks; recommended for testing production-like deployments.  
  [Verify `v1.112.0-rc.2`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **v1.111.1** (patch): Addresses security-sensitive issues related to unauthenticated request spam and dashboard session leaks.  
  [Verify `v1.111.1`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **LTS Update**: `ghcr.io/berriai/litellm:lts` now points to `v1.108.21`, ensuring long-term support users remain on a stable, audited baseline.  

> 🔒 *Note:* All releases are signed using GitHub Actions OIDC + Cosign. Always verify signatures before deployment.

#### **3. New Model & Hardware Support**  
- Added **GMI Cloud’s `gmi/tencent/hy4-flash`** model to the cost map with pricing per token (`7e-08` input, `2.81e-07` output). This expands LiteLLM’s support for high-throughput, low-latency inference from emerging Chinese cloud providers.  
  [PR #53484](https://github.com/BerriAI/litellm/pull/53484)  
- **NVIDIA NIM** support remains functional but is under scrutiny due to a regression where `max_retries` is ignored—this will be addressed in upcoming patches.  
  [Issue #54967](https://github.com/BerriAI/litellm/issues/54967)

#### **4. Performance & Optimization**  
- **Streaming Cost Accuracy**: Fixes ensure partial or early-stopped streams are now correctly charged (as in Python backend), eliminating underbilling risks.  
  [PR #54989](https://github.com/BerriAI/litellm/pull/54989)  
- **Gateway-Level Optimizations**: Rust-based gateway now records failure details more precisely (via `CallFailure`), enabling richer diagnostics without runtime overhead.  
  [PRs #54521, #54527, #54535](https://github.com/BerriAI/litellm/pulls?q=is%3Aopen+sort%3Aupdated-desc+label%3Afeat%28gateway%29)  
- **Cache Security**: Redis write values are now redacted from error logs, reducing risk of credential exposure during cache failures.  
  [PR #39225](https://github.com/BerriAI/litellm/pull/39225)

#### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| **Unauthenticated clients cause arbitrary spend log growth** (auth bypass) | 🔴 Critical | Closed | [PR #42689](https://github.com/BerriAI/litellm/pull/42689) |
| **Expired UI session tokens recorded as failed LLM requests** | 🔴 Critical | Closed | [PR #35789](https://github.com/BerriAI/litellm/pull/35789) |
| **`pass_through_endpoints` forwards proxy `Authorization` header** (key leak) | 🔴 High | Open | [Issue #32202](https://github.com/BerriAI/litellm/issues/32202) |
| **`nvidia_nim` ignores `max_retries` setting** | 🟡 Medium | Open | [Issue #54967](https://github.com/BerriAI/litellm/issues/54967) |
| **Bedrock Converse rewrites tool names globally across keys** | 🟡 Medium | Open | [Issue #54172](https://github.com/BerriAI/litellm/issues/54172) |

> ⚠️ **Critical vulnerabilities**: Two high-risk issues involving unauthorized spending and key leakage have been resolved. Teams should upgrade immediately if using `v1.111.0` or earlier.

#### **6. What This Means for Application Developers**  
- **Enforce immutable user tracking**: Enable `LITELLM_ENFORCE_SAFETY_IDENTIFIER = TRUE` to prevent override of `user_id`, critical for compliance and audit trails.  
  [Issue #14505](https://github.com/BerriAI/litellm/issues/14505)  
- **Avoid header leaks**: If using `forward_headers: true`, ensure you’re not exposing internal proxy credentials upstream—use `x-pass-*` prefix strictly and avoid forwarding `Authorization`.  
  [Issue #32202](https://github.com/BerriAI/litellm/issues/32202)  
- **Monitor streaming costs**: Ensure your billing system accounts for early-stopped streams—fixes landed in `v1.113.0-dev.2` address this gap.  
- **Upgrade LTS**: For production systems requiring stability, use `ghcr.io/berriai/litellm:lts` to stay on `v1.108.21` until full v1.113.0 release.  
- **Watch for i18n**: Multi-language dashboard support is in progress ([#19730](https://github.com/BerriAI/litellm/issues/19730))—ideal for global teams deploying LiteLLM.

---  
*Digest generated: 2026-11-29 | Source: [BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-11-29**

#### **1. Today's Highlights**  
The Unsloth team continues to deepen integration with advanced inference backends and fine-tuning workflows, with key PRs advancing **QAT-LoRA merging on MoE expert stacks** and **native FP8 quantization stability**. A major focus is on improving **multi-user governance** in Studio via per-account permissions (PR #20225), while performance optimizations for **diffusion models on Apple MPS** and **CUDA graph re-recording after offload** address critical latency and memory issues.

#### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. Users should continue using the latest stable build from `unslothai/llama.cpp` releases (v0.1.924+).

#### **3. New Model & Hardware Support**  
- **AMD ROCm / Strata Engine Integration**: Proposal (#16626) for optional native integration of [Strata](https://github.com/Niko1221/Strata) as an inference engine in Unsloth Studio—targeting MoE streaming and AMD GPU acceleration.  
- **Apple MPS Optimization**: PR #20170 enables dense weight retention in GGUF DiT models on MPS when host RAM allows, reducing repeated dequantization and improving image generation throughput by 1.2–1.7x with bit-identical output.  
- **MLX SFT Support**: PR #20011 adds EOS token handling for plain prompt/completion rows during SFT training on MLX, aligning behavior with HF/Torch paths.

#### **4. Performance & Optimization**  
- **QAT-LoRA Merging on MoE**: PRs #20232, #20238, and #20151 enable training and export of merged QAT-LoRA weights directly on packed MoE expert stacks (e.g., Qwen3-MoE), ensuring quantized exports reflect actual trained parameters.  
- **CUDA Graph Re-recording**: PR #20235 fixes a warm-home crash in diffusion pipelines by re-recording CUDA graphs after offload hooks move weights—critical for long-running Studio sessions.  
- **Decode Batch Efficiency**: PR #20211 removes finished rows from decode batches in non-vLLM rollouts (FastModel), reducing memory pressure and improving throughput on CPU/AMD setups.  
- **bitsandbytes Stand-in**: PR #20207 confirms that the torch.compile-compatible stand-in matches real bitsandbytes performance on Colab T4/L4, enabling faster QLoRA training without dependency on `bitsandbytes`.

#### **5. Stability & Regressions**  
- **Critical Crash in OffBackward Optimizer** (#20106): Exception during `step()` leaves `_done` populated, causing subsequent backward passes to fail with spurious `RuntimeError`. *Fix pending*.  
- **AMD Unified Memory Load Failure** (#19309): Incorrect memory loading on Ryzen 8700G + Radeon 780M; reproducible on `cuda13-portable` prebuilt llama.cpp. *Fix PR under review*.  
- **Missing CUDA Runtime in Prebuilt** (#19341): `cuda13-portable` archive ships without CUDA runtime, silently falling back to CPU. *Security/compatibility risk*.  
- **Intermittent MCP Header Mismatch** (#19876): "missing Mcp-Param-owner header" on large `create_or_update_file` payloads in remote GitHub MCP server calls. *Affects workflow reliability*.  
- **LaTeX Preview Missing** (#20237): Formatted preview does not render LaTeX math in Studio UI—user-facing regression in content presentation.

#### **6. What This Means for Application Developers**  
Developers building AI agents or tools on Unsloth should:  
- Prepare for **MoE-aware QAT-LoRA training** via upcoming merged exports (#20232, #20238)—ideal for efficient, production-ready model distillation.  
- Monitor **Studio’s evolving RBAC system** (PR #20225): expect granular control over MCP, training, and export permissions in managed accounts.  
- Implement **explicit EOS handling** for raw SFT data on MLX (PR #20011) to avoid model misbehavior.  
- Avoid `cuda13-portable` prebuilts until #19341 is resolved—use official `llama.cpp` builds instead.  
- Plan for **enhanced Studio UX** with file downloads (#19140), nested projects (#17431), and LaTeX support (#20237) in near-term updates.

> 🔗 **Key Links**:  
> - [Feature: File Download UI](https://github.com/unslothai/unsloth/issues/19140)  
> - [QAT-LoRA on MoE](https://github.com/unslothai/unsloth/pull/20238)  
> - [MPS Diffusion Optimization](https://github.com/unslothai/unsloth/pull/20170)  
> - [Per-Account Permissions](https://github.com/unslothai/unsloth/pull/20225)  
> - [CUDA Graph Re-recording Fix](https://github.com/unslothai/unsloth/pull/20235)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*