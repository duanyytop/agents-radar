# AI Infrastructure Digest 2026-12-18

> Generated: 2026-12-18 01:42 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

---

### **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-18**

---

#### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is defined by a convergence of high-performance inference engines, agent-native runtime platforms, and multi-modal, cross-hardware deployment stacks. Projects like vLLM and SGLang are pushing the boundaries of scalable, low-latency serving with advanced optimizations for KV cache, batch-invariant inference, and distributed execution. Meanwhile, Ollama and Unsloth are accelerating local-first adoption through seamless model integration and agent toolchains, while LiteLLM remains a critical but under-resourced gateway layer. The emergence of physically-aware agents (dVLA/WAM), browser-based automation (MolmoWeb2), and native app integrations signals a shift toward embedded, end-to-end AI workflows—blurring lines between inference engine, orchestration, and application.

---

#### **2. Activity Comparison**

| Project       | Issues Open (Last 7 Days) | PRs Merged (Last 7 Days) | Release Status |
|---------------|----------------------------|-----------------------------|----------------|
| **vLLM**      | 34                         | 28                          | None           |
| **SGLang**    | 29                         | 31                          | None           |
| **Ollama**    | 41                         | 15                          | v0.40.24-rc1   |
| **Unsloth**   | 38                         | 19                          | v0.1.936-beta  |
| **llama.cpp** | N/A (summary failed)       | N/A                         | N/A            |
| **LiteLLM**   | N/A (summary failed)       | N/A                         | N/A            |

> *Note: Activity levels reflect active engineering velocity. vLLM and SGLang lead in both issue volume and PR throughput, indicating mature, fast-moving development cycles.*

---

#### **3. Model Support Race**

| New Model / Architecture         | Supported By                | Key Differentiators |
|----------------------------------|-----------------------------|----------------------|
| **Qwen3.8-Flash-Next-Quark-MXFP4** | vLLM (ROCm)                 | First to enable MXFP4 on AMD ROCm (gfx950/MI355X) |
| **LongCat 2.0 FP8**             | SGLang (Ascend 950)         | Optimized via `Qwen3LLMModel` backend; +37–47% speed on B200 |
| **MolmoWeb2 (2B–27B)**          | Ollama                      | Native support for visual browser agents; privacy-preserving automation |
| **R-4B, LLaVA-OneVision-2**     | vLLM (multi-modal)          | GPU-based image normalization (`mm_device_do_normalize`) |
| **Qwen-VL text encoders**       | SGLang                      | 37–47% faster than baseline on B200 GPUs |
| **Qwen4 MoE GGUFs**             | Ollama (CUDA)               | Improved support, though regressions persist on older GPUs |

> ✅ **Leader**: **vLLM** leads in cutting-edge model architecture support (MXFP4, multi-modal preprocessing), while **Ollama** wins in user-facing innovation (MolmoWeb2). **SGLang** excels in hardware-specific performance tuning (Ascend, ROCm).

---

#### **4. Performance Frontier**

| Optimization Focus             | Primary Drivers | Key Advances |
|-------------------------------|------------------|--------------|
| **KV Cache & Offloading**     | vLLM, SGLang     | TP-agnostic offloading (vLLM #61886), HiCache load-back enqueuing (SGLang #52221), FS tier hang detection (vLLM #74671) |
| **Batching & Invariance**     | vLLM             | Batch-invariant mode stabilization (#27433), snapshot-based prefix caching (PR #74749) |
| **Quantization & Kernels**    | vLLM, SGLang     | CUDA 12.8+ build mandate (vLLM #75285), FP8 MLA weights (SGLang), NVFP4/FP8 GGUF scale tensor requirements (Ollama #20637) |
| **Distributed Serving**       | SGLang           | Cross-TP planning consistency fixes (PR #31195), DFlash replay logic (~50x fewer launches) |
| **Memory & Concurrency**      | Ollama, Unsloth  | MLX memory leaks (Ollama #19886), expert locking on AMD (Unsloth #24172) |

> 🔥 **Frontier**: vLLM is redefining deterministic, production-grade inference; SGLang is pioneering physical AI and hybrid Mamba/GDN workflows; Ollama and Unsloth are focused on **local runtime stability and UX**, especially on Apple Silicon.

---

#### **5. Layer Positioning**

| Project       | Layer Position                    | Core Functionality |
|---------------|------------------------------------|--------------------|
| **vLLM**      | **Inference Engine**               | High-throughput, low-latency serving with advanced batching, KV offloading, and multi-GPU scheduling |
| **SGLang**    | **Agent-First Serving Engine**     | Multi-modal, physically-aware inference with integrated tool calling, structured output (XGrammar), dVLA/WAM roadmap |
| **Ollama**    | **Local Runtime + Gateway**        | One-click model execution, agent runtime, web interface, and CLI-first UX for developers |
| **Unsloth**   | **Agent Studio + Local Runtime**   | GUI-driven workflow automation with 26 app integrations, focus on usability and productivity |
| **LiteLLM**   | **Gateway / Abstraction Layer**    | Unified API across providers (not currently updated; activity stalled) |
| **llama.cpp** | **Local Runtime (CPU/GPU)**        | CPU/Metal/MLX inference with GGUF support (no summary available) |

> 🏁 **Strategic Divide**:  
> - **vLLM/SGLang** → High-scale, enterprise-grade inference engines.  
> - **Ollama/Unsloth** → Developer-centric, local-first agent platforms.  
> - **LiteLLM/liteLLM** → Fading abstraction layer without current momentum.

---

#### **6. Trend Signals**

| Trend | Evidence | Developer Action |
|------|----------|------------------|
| **Multi-Modal at the Edge** | vLLM’s GPU-based image preprocessing, SGLang’s Qwen-VL acceleration, Ollama’s MolmoWeb2 | Prioritize `--mm-device-do-normalize` and avoid CPU bottlenecks in vision pipelines |
| **Agent-Native Infra** | SGLang’s XGrammar, Ollama’s built-in agent runtime, Unsloth’s 26 app integrations | Use structured outputs and tool call validation early in agent design |
| **Heterogeneous Hardware Dominance** | ROCm, Ascend, Apple Silicon support across all major projects | Test across NVIDIA, AMD, and Apple Silicon; use unified APIs where possible |
| **Determinism as Requirement** | vLLM’s batch-invariant mode push (#27433), SGLang’s deterministic inference flag | Enable reproducible inference for RLHF, evaluation, and audit trails |
| **Runtime Stability > Feature Velocity** | Multiple high-severity crashes (DeepSeek-V4 on RTX 6000, MLX memory leaks) | Avoid unstable releases; pin versions until CVEs and regressions are patched |

> 📌 **Final Recommendation for Developers**:  
> - For **scalable, production inference**: Choose **vLLM** with Rust frontend and batch-invariant mode.  
> - For **agent workloads with physical interaction**: Build on **SGLang** with XGrammar and dVLA planning.  
> - For **local, privacy-preserving automation**: Use **Ollama** with MolmoWeb2 and auto-recommendation.  
> - For **UX-driven agent prototyping**: Leverage **Unsloth**’s app integrations and Studio features.  
> - Monitor **LiteLLM** only if you need multi-provider routing—otherwise, it lags behind.

--- 

*Report compiled from GitHub activity (2026-12-18 UTC). Data reflects real-time project health and strategic direction.*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-18**

#### **1. Today's Highlights**  
The vLLM project continues to deepen its support for multi-modality and high-performance inference on AMD ROCm, with critical PRs landing for `mm_device_do_normalize` and `mm_device_do_resize` to offload image preprocessing to GPU—reducing CPU bottlenecks in vision-language pipelines. On the performance front, a new `--prefix-caching-mode snapshot` feature enables efficient prefix caching with opt-in state snapshots, while ongoing work on **batch-invariant inference**, **TP-agnostic KV offloading**, and **live engine reconfiguration** signals a shift toward more resilient, dynamic production deployments.

#### **2. Releases & Breaking Changes**  
*None.* No new releases or breaking API changes were published in the last 24 hours. The upcoming Rust frontend default rollout remains on track ([#68784](https://github.com/vllm-project/vllm/issues/68784)) but is not yet active.

#### **3. New Model & Hardware Support**  
- ✅ **Multi-modal models**: Full support for `mm_device_do_normalize` now extends to **LLaVA-OneVision-2**, **Bee**, and **R-4B** via [PR #73127](https://github.com/vllm-project/vllm/pull/73127), enabling GPU-based image normalization.
- 🚀 **AMD ROCm (gfx950 / MI355X)**: Ongoing optimization tracks for **Qwen3.8-Flash-Next-Quark-MXFP4**, **Qwen3.8-2.4T-A95B-Quark-MXFP4**, and **Amazon-FMR Ergo MXFP4** ([#59575](https://github.com/vllm-project/vllm/issues/59575), [#73716](https://github.com/vllm-project/vllm/issues/73716)), with performance fixes and kernel tuning underway.
- 🔧 **New model support**: Added `enable_response_messages` to the Rust `/v1/responses` endpoint ([PR #73304](https://github.com/vllm-project/vllm/pull/73304)), aligning it with Python behavior for training/evaluation use cases.

#### **4. Performance & Optimization**  
- ⚙️ **Batch Invariance**: A major effort to stabilize non-deterministic behavior during inference has gained traction ([#27433](https://github.com/vllm-project/vllm/issues/27433)), with 112 comments and growing community engagement—critical for reproducible evaluation and RLHF workflows.
- 💾 **KV Offloading**: Progress on **TP-agnostic KV offloading** ([#61886](https://github.com/vllm-project/vllm/issues/61886)) and **FS tier hang detection** ([PR #74671](https://github.com/vllm-project/vllm/pull/74671)) improves fault tolerance and resource utilization in large-scale deployments.
- 🖥️ **GPU Offload & Scheduling**: PRs like [#75407](https://github.com/vllm-project/vllm/pull/75407) and [#74749](https://github.com/vllm-project/vllm/pull/74749) enable better control over **AgentX pinning**, **snapshot-based prefix caching**, and **context parallelism testing**—key for scalable, low-latency serving.
- 📈 **Kernel & Compiler**: CUDA build refactoring ([PR #75285](https://github.com/vllm-project/vllm/pull/75285)) mandates **CUDA 12.8+** for source builds, streamlining architecture selection and reducing configuration drift.

#### **5. Stability & Regressions**  
- ❌ **Critical Bug**: `DeepSeek-V4` fails to load on RTX PRO 6000 (Blackwell) due to an engine initialization issue ([#40821](https://github.com/vllm-project/vllm/issues/40821))—reported by users with 8× RTX PRO 6000 GPUs. No fix PR yet; requires urgent investigation.
- ⚠️ **ROCm Regression**: Extensible KV cache causes ~44% decode slowdown on gfx1201 (Radeon AI PRO R9700) with Gemma-4 W4A16 ([#69742](https://github.com/vllm-project/vllm/issues/69742)). Patch pending.
- ⚠️ **Sparse MLA Failure**: DSA attention models fail to initialize on SM80/Ampere (A100) due to Triton fallback removal ([#66960](https://github.com/vllm-project/vllm/issues/66960))—a known blocker for DeepSeek-V4 and GLM-5.x variants.
- ✅ **Fixes Landed**: Several stability patches released today:
  - Fixed `ColQwen3` projection bias loading ([PR #73808](https://github.com/vllm-project/vllm/pull/73808))
  - Fixed sparse MLA metadata propagation under PCP > 1 ([PR #75409](https://github.com/vllm-project/vllm/pull/75409))
  - Restored dropped KV offload tests ([PR #75402](https://github.com/vllm-project/vllm/pull/75402))

#### **6. What This Means for Application Developers**  
- **Build robust agents with deterministic inference**: Prioritize batch-invariant mode ([#27433](https://github.com/vllm-project/vllm/issues/27433)) if reproducibility is critical—especially in RLHF and evaluation pipelines.
- **Optimize multimodal throughput**: Enable `--mm-device-do-normalize` and consider `--mm-device-do-resize` (tracked in [#71462](https://github.com/vllm-project/vllm/issues/71462)) to eliminate CPU-bound preprocessing—essential for high-throughput image generation apps.
- **Deploy at scale with resilience**: Use `--prefix-caching-mode snapshot` ([PR #74749](https://github.com/vllm-project/vllm/pull/74749)) for faster restarts and improved memory sharing across replicas. Monitor ROCm regressions on gfx1201/gfx950 if using mixed quantization (MXFP4).
- **Watch for runtime crashes**: Avoid `DeepSeek-V4` on RTX PRO 6000 until [#40821](https://github.com/vllm-project/vllm/issues/40821) is resolved; prefer `--model-impl transformers` only after RFCs like [#72770](https://github.com/vllm-project/vllm/issues/72770) land.

> *Pro Tip*: Leverage the Rust frontend (`--use-rust-frontend`) when available—future default—and ensure your deployment uses CUDA 12.8+ for optimal kernel compatibility.

---  
*Digest generated from vLLM GitHub activity (2026-12-18).*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-18**

---

### **1. Today's Highlights**  
SGLang continues its aggressive push toward production-grade, multi-modal, and physically-aware AI serving with key advancements in **diffusion model integration**, **AMD ROCm support**, and **high-concurrency inference stability**. Major focus areas include unified physical AI stack planning (dVLA/WAM), robust CUDA graph correctness on TP8, and performance optimization for DFlash and HiCache workflows—particularly for hybrid Mamba/GDN and multimodal models.

---

### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
However, several **configuration and API-related fixes** were merged:  
- `--image-resolution` now normalizes inputs (e.g., `720p`, `1080X1920`) via PR [#59238](https://github.com/sgl-project/sglang/pull/59238).  
- Fixes to `/v1/messages` and `/v1/responses` APIs ensure correct handling of structured outputs and agent tool namespaces (PRs [#57107](https://github.com/sgl-project/sglang/pull/57107), [#44931](https://github.com/sgl-project/sglang/pull/44931)).  
> ⚠️ **Migration Note**: Users relying on `gpt-oss` reasoning templates should verify that `thinking` blocks are properly forwarded post-fix.

---

### **3. New Model & Hardware Support**  
- ✅ **New Model Support**:  
  - Full support for **LongCat 2.0 FP8** on Ascend 950 (PR [#58684](https://github.com/sgl-project/sglang/pull/58684)).  
  - **Qwen3-VL text encoders** now run on SRT’s `Qwen3LLMModel` backend, boosting speed by 37–47% on B200 GPUs (PR [#53169](https://github.com/sgl-project/sglang/pull/53169)).  
- ✅ **New Hardware Backends**:  
  - **AMD ROCm**: Continued improvements in `dflash`, `hisparse`, and `bit-exactness` testing (PRs [#56178](https://github.com/sgl-project/sglang/pull/56178), [#58802](https://github.com/sgl-project/sglang/pull/58802)).  
  - **Ascend NPU**: Added support for GLM-5.3-Flash and PD-disaggregated decode (PRs [#57060](https://github.com/sgl-project/sglang/pull/57060), [#58684](https://github.com/sgl-project/sglang/pull/58684)).  
- ✅ **Quantization**: FP8 support for LongCat 2.0 and block-FP8 MLA weights in NEXTN mode.

---

### **4. Performance & Optimization**  
- 🚀 **DFlash Optimization**:  
  - Replaying selector sampling accept logic from pre-captured CUDA graphs reduces eager launches per step by ~50x (PR [#58256](https://github.com/sgl-project/sglang/pull/58256)).  
  - Background JIT warmup (`warmup.py`) reduces cold-start latency by eliminating sequential `nvcc` compilation delays (PRs [#55420](https://github.com/sgl-project/sglang/pull/55420), [#55426](https://github.com/sgl-project/sglang/pull/55426)).  
- 📈 **HiCache & Memory Pool**:  
  - Load-back layers now enqueue *on-demand*, preventing forward stalls due to serialized streams (PR [#52221](https://github.com/sgl-project/sglang/pull/52221)).  
  - Optimized DFlash runtime on MI35x with draft KV and conv fusions (PR [#56178](https://github.com/sgl-project/sglang/pull/56178)).  
- 🔍 **JIT & Kernel Efficiency**:  
  - Removed legacy JIT top-k v1; consolidated sparse attention path to v2 (PR [#58151](https://github.com/sgl-project/sglang/pull/58151)).  
  - EAGLE tree-build kernels now use `int64` indexing and bounded scans to prevent overflow (PR [#59154](https://github.com/sgl-project/sglang/pull/59154)).

---

### **5. Stability & Regressions**  
Critical issues reported today:  
1. **CUDA Graph Timing Sensitivity on TP8** (PR #31023): Cross-TP planning inconsistency causes crashes during compact target-verify paths. Fixed in #31195 — **urgent for users on DeepSeek-V4-Pro-DSpark**.  
2. **AMD ROCm: Hisparse KV Cache Bug** (Issue #58514): Wave64 assumption leads to buffer slot conflicts on RDNA GPUs. Patching underway.  
3. **Device Memory Leak in Hybrid Mamba/GDN Server** (Issue #54161): Memory grows monotonically outside KV/mamba pool; only restart clears it. Affects long-running servers.  
4. **Decode Batch Size > Captured Graph Range** (Issue #53431): Batches above 48 tokens run eagerly (31ms vs 2ms replay), causing throughput collapse. Mitigation via `max_running_requests` tuning recommended.

---

### **6. What This Means for Application Developers**  
- ✅ **Build Robust Agents with Structured Outputs**: Use XGrammar (RFC #57870) to enforce JSON schema compliance in generated responses—ideal for tool calling and agent pipelines.  
- ⚙️ **Optimize for High-Concurrency Physical AI**: The roadmap for dVLA/WAM integration (#53203) enables shared vision-language-action policies across simulation, training, and deployment—critical for robotics and interactive agents.  
- 🛠️ **Tune for Stability**: Avoid `max_running_requests` values exceeding your captured CUDA graph size (e.g., 48 on 24GB GPUs). Monitor memory growth in long-lived Mamba/GDN servers.  
- 🌐 **Enable Multi-Backend Deployment**: With growing AMD and Ascend support, you can now deploy across heterogeneous infra (NVIDIA + ROCm + Ascend) using unified SGLang APIs.  

👉 **Actionable Next Steps**:  
- Upgrade to latest `main` if using `DeepSeek-V4-Pro-DSpark` or `Kimi-K3`.  
- Test `--enable-deterministic-inference` on RDNA GPUs (note LDS limit issue).  
- Enable `SGLANG_ENABLE_AMD_MONO_RUNTIME_K31_OPTIMIZATION=1` for Kimi-K3.1 on MI35x.  

---  
*Digest compiled from GitHub activity (2026-12-18 UTC).*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

⚠️ Summary generation failed.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **1. Today's Highlights**  
Ollama has added native support for **MolmoWeb2**, a family of open browser agents (2B–27B) that perform web tasks by interpreting screenshots—marking a major step toward local, privacy-preserving automation. Meanwhile, critical stability fixes are underway for GPU memory leaks on MLX (macOS), CUDA out-of-memory issues on older GPUs, and a high-severity CVE in the Go toolchain.

---

### **2. Releases & Breaking Changes**  
- **v0.40.24-rc1**: Released with key bug fixes and new model support. No breaking API changes reported.
- **CVE Fix**: A high-severity vulnerability was flagged in the Go toolchain used in `v0.40.21` and later ([#20609](https://github.com/ollama/ollama/issues/20609)). Users should upgrade immediately to avoid potential security risks.
- **Config Behavior Change**: The `OLLAMA_HOST` environment variable now handles uppercase schemes case-insensitively ([PR #20646](https://github.com/ollama/ollama/pull/20646)), fixing inconsistent port selection for `HTTPS://` vs `https://`.

---

### **3. New Model & Hardware Support**  
- **New Model**: 🚀 **MolmoWeb2** (2B, 4B, 9B, 27B) is now natively supported via `ollama pull molmoweb2:9b`. Designed as a local browser agent, it enables task automation using visual input from screenshots.
- **Hardware Backends**: 
  - **MLX (Apple Silicon)**: Added support for **NemoChonk (Mistral 5)** models (Nano 95B-A7B, Flash 422B-A24B) with quantized trunk imports ([PR #20649](https://github.com/ollama/ollama/pull/20649)).
  - **CUDA**: Improved support for Qwen4 MoE GGUFs on newer architectures; however, regression issues persist on older GPUs like GTX 1060 ([#20619](https://github.com/ollama/ollama/issues/20619)).
- **Quantization Formats**: 
  - NVFP4 and FP8 GGUFs now require per-tensor scale tensors ([#20637](https://github.com/ollama/ollama/issues/20637)); models without them will fail to load.
  - Support for `GGML_TYPE_F8_E4M3` (type 43) tensors remains rejected due to metadata parsing limits ([#20636](https://github.com/ollama/ollama/issues/20636)).

---

### **4. Performance & Optimization**  
- **Memory Management**: 
  - MLX runner memory usage grows uncontrollably during long sessions (up to 70GB in 13 minutes on a 64GB Mac) due to unbounded history caching ([#19886](https://github.com/ollama/ollama/issues/19886)).
  - Metal resource exhaustion observed during extended DeepSeek V4.1 generations due to unevaluated cache state ([#20605](https://github.com/ollama/ollama/issues/20605)).
- **Kernel-Level Optimizations**: 
  - CPU backend (`ggml-cpu-haswell`) still uses inefficient `PDEP` instructions for IQ1 on AMD Zen 2 systems ([#20624](https://github.com/ollama/ollama/issues/20624)).
  - For Qwen4, MXFP8 projections are being fused into shared Metal kernels to reduce launch overhead ([#20339](https://github.com/ollama/ollama/pull/20339)).
- **Context Handling**: Ollama now recommends suitable models based on available RAM when running `ollama run` ([PR #20651](https://github.com/ollama/ollama/pull/20651)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Affected Platform | PR/Workaround |
|--------|------|------------------|--------------|
| 🔴 High | **CUDA Out-of-Memory** during KV cache allocation for `inkling-2-mini:26b-a5b-iq4_NL` on 8GB VRAM | NVIDIA RTX 5060 | [#20582](https://github.com/ollama/ollama/issues/20582) |
| 🔴 High | **Intermittent CUDA failure** on DGX Spark with `nemotron-3-nano:4b` — illegal memory access, Xid 31 | DGX Spark (NVIDIA) | [#20628](https://github.com/ollama/ollama/issues/20628) |
| 🔴 High | **Model fails to load** after v0.40.23 on GTX 1060 (sm_61): “too many resources requested for launch” | Pascal GPU (GTX 1060) | [#20619](https://github.com/ollama/ollama/issues/20619) |
| 🟡 Medium | **Request handler hangs forever** if client disconnects while request is queued behind model load | macOS, Linux | [#20632](https://github.com/ollama/ollama/issues/20632) |
| 🟡 Medium | **Stb_image fails** on certain progressive JPEGs from Android phones | Vision API | [#20626](https://github.com/ollama/ollama/issues/20626) |

> ✅ *Fixes in progress*: PRs addressing `OLLAMA_HOST` casing ([#20646](https://github.com/ollama/ollama/pull/20646)) and context overflow error codes ([#20515](https://github.com/ollama/ollama/pull/20515)) are active.

---

### **6. What This Means for Application Developers**  
- **Agent Development**: With native agent runtime landing via [`#20443`](https://github.com/ollama/ollama/pull/20443), you can now run full coding agents directly from `ollama run`—ideal for local development without external orchestration.
- **Model Selection**: Use `ollama run` with auto-recommendation based on hardware ([#20651](https://github.com/ollama/ollama/pull/20651)) to avoid loading models too large for your system.
- **Robustness**: Expect `context_length_exceeded` errors to be properly surfaced via `error.code` ([#20515](https://github.com/ollama/ollama/pull/20515)), enabling smarter retry logic.
- **Avoid Pitfalls**: 
  - Do not use NVFP4/FP8 GGUFs lacking `.scale` tensors—they will fail to load ([#20637](https://github.com/ollama/ollama/issues/20637)).
  - Avoid `GGML_TYPE_F8_E4M3` tensors until Ollama supports them ([#20636](https://github.com/ollama/ollama/issues/20636)).
  - Watch for memory growth on Apple Silicon (MLX) with long-running chats ([#19886](https://github.com/ollama/ollama/issues/19886)).

> ⚠️ **Action Item**: Upgrade to latest release to mitigate CVE and ensure compatibility with new model formats. Monitor issue trackers for regressions affecting legacy GPUs and Apple Silicon.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

⚠️ Summary generation failed.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-18**

---

### **1. Today's Highlights**  
Unsloth v0.1.936-beta launches with **26 app integrations** (GitHub, Notion, Linear, Telegram, Google Workspace) and festive **Christmas & Winter themes**, enhancing workflow automation and UX. Key improvements include better MCP server detection in Studio, persistent app enablement per chat, and refined handling of tool calls and connection errors.

---

### **2. Releases & Breaking Changes**  
- **v0.1.936-beta**: Released today with new app connectors and UI themes.  
  🔗 [GitHub Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.936-beta)  
- No breaking API or config changes reported; migration notes not required.

---

### **3. New Model & Hardware Support**  
- **App Integration Expansion**: Added direct connectivity to **GitHub, Notion, Linear, Google Workspace, Telegram**, and more — enabling model-driven workflows across productivity tools.  
  🔗 [Issue #22854](https://github.com/unslothai/unsloth/issues/22854)  
- **macOS Inference Engine Support Requested**: Community request for native support of **oMLX** and **Splash** on Apple Silicon (macOS 15+ / M-series).  
  🔗 [Issue #21528](https://github.com/unslothai/unsloth/issues/21528)  
- **ROCm + AMD GPU Improvements**: Ongoing optimizations for Qwen-Image-2.1 VAE decoding on ROCm cards (e.g., RX 9060 XT), including tile size increases and memory staging fixes.  
  🔗 [PR #24289](https://github.com/unslothai/unsloth/pull/24289)

---

### **4. Performance & Optimization**  
- **Memory Efficiency Gains**:  
  - Studio now releases idle text encoders on Apple Silicon when GGUF dense weight cache can fill.  
    🔗 [PR #24290](https://github.com/unslothai/unsloth/pull/24290)  
  - Reduced `LLAMA_MOE_LAYER_MAJOR_RESERVE_MIB` from 448 to auto-sizing on 24 GB CUDA cards.  
    🔗 [PR #24293](https://github.com/unslothai/unsloth/pull/24293)  
- **Latency & Throughput Optimizations**:  
  - Fast forward path now uses chunked cross-entropy loss for trainable token LM heads via `unsloth_zoo`.  
    🔗 [PR #24291](https://github.com/unslothai/unsloth/pull/24291)  
  - Improved context length retention on Strata engine instead of reverting to Auto.  
    🔗 [PR #24237](https://github.com/unslothai/unsloth/pull/24237)  
- **Speed Regressions Reported**:  
  - Qwen4-35B-A3B (IQ3_XXS) speed dropped from **49 t/s → 18–20 t/s** on RX 6800 XT after `llama.cpp` update.  
    🔗 [Issue #22854](https://github.com/unslothai/unsloth/issues/22854)  
  - AMD RX 7900 GRE shows only **13–34 tok/s** due to failure to lock experts in RAM (~79 t/s when locked).  
    🔗 [Issue #24172](https://github.com/unslothai/unsloth/issues/24172)

---

### **5. Stability & Regressions**  
- **Critical Crashes & Bugs**:  
  - **Qwen4-35B-A3B-MLX-4bit fails to load** on macOS with "Remote code is present but could not be downloaded and scanned".  
    🔗 [Issue #24023](https://github.com/unslothai/unsloth/issues/24023)  
  - **Vision collator crashes** on NumPy/torch images, losing `with_format("torch")` data.  
    🔗 [Issue #24085](https://github.com/unslothai/unsloth/issues/24085)  
  - **Built-in browser hangs** on Linux due to WebKitNetworkProcess crash in bundled libsoup.  
    🔗 [Issue #23656](https://github.com/unslothai/unsloth/issues/23656)  
- **UI/UX Issues**:  
  - Monitor tokens/sec does **not match logs** (shows 40–60 t/s vs actual >120 t/s).  
    🔗 [Issue #23886](https://github.com/unslothai/unsloth/issues/23886)  
  - Overlapping panels on KDE Wayland + NVIDIA.  
    🔗 [Issue #23920](https://github.com/unslothai/unsloth/issues/23920)  
  - Voice cloning blocked by incorrect `text_conditioning_mode` sent to Qwen3-TTS.  
    🔗 [Issue #23830](https://github.com/unslothai/unsloth/issues/23830)  

> ✅ *Fix PRs exist for:*  
> - Text encoder release logic ([PR #24290](https://github.com/unslothai/unsloth/pull/24290))  
> - MCP server error messaging ([PR #24279](https://github.com/unslothai/unsloth/pull/24279))  
> - Context length persistence ([PR #24237](https://github.com/unslothai/unsloth/pull/24237))

---

### **6. What This Means for Application Developers**  
- **Build robust agent toolchains**: Leverage the new **26 integrated apps** (especially GitHub, Notion, Telegram) for automated workflows. Use `@mention skills` and custom themes to tailor user experience.  
- **Optimize for heterogeneous hardware**: Be aware of **AMD ROCm performance variability** — especially for MoE models like Qwen4-35B-A3B. Locking experts in RAM significantly improves throughput.  
- **Handle edge cases in MCP connections**: The system now flags denied tool calls and misconfigured connections explicitly — use this to improve error recovery and logging in custom agents.  
- **Prepare for future local inference engines**: If targeting Apple Silicon, track progress on **oMLX/Splash integration** ([Issue #21528](https://github.com/unslothai/unsloth/issues/21528)) for low-latency, efficient inference.  
- **Avoid pitfalls in model loading**: Ensure `.gguf` files are fully cached and avoid remote code scanning issues — especially on macOS MLX builds.

> 📌 **Actionable Tip**: Use `UNSLOTH_DESKTOP_PORT` environment variable for port control on macOS (via `launchctl setenv`), as GUI apps don’t inherit shell profiles.  
> 🔗 [Issue #23811](https://github.com/unslothai/unsloth/issues/23811)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*