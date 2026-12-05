# AI Infrastructure Digest 2026-12-05

> Generated: 2026-12-05 01:09 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-05**

---

### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is defined by a sharp bifurcation between **high-performance, production-grade inference engines** and **local-first, developer-centric runtime platforms**, with growing convergence at the edges. vLLM and SGLang lead in scalable, low-latency serving for cloud and edge deployments, while llama.cpp and Ollama dominate lightweight, offline inference. Unsloth and LiteLLM occupy the emerging middle layer—enabling local fine-tuning and multi-provider abstraction—catering to developers building agentic workflows. The race for MoE model support, efficient KV cache strategies, and cross-platform backend parity (especially on Apple Silicon and AMD) has intensified, signaling maturity beyond basic LLM serving.

---

### **2. Activity Comparison**

| Project       | Issues Open (Total) | PRs Merged (Last 7d) | Release Status         |
|---------------|---------------------|------------------------|------------------------|
| **vLLM**      | 89                  | 14                     | Stable: v0.34.0        |
| **SGLang**    | 127                 | 9                      | v1.0.0 (stable)        |
| **llama.cpp** | 132                 | 11                     | v1.1.1 (latest)        |
| **Ollama**    | 156                 | 6                      | v0.40.21 (patch)       |
| **LiteLLM**   | 78                  | 8                      | v1.114.0-dev.1 (dev)   |
| **Unsloth**   | 143                 | 12                     | v0.1.929-beta (beta)   |

> ✅ *Note: High issue counts reflect active development and stability scrutiny. vLLM and Unsloth show strongest momentum in PR activity.*

---

### **3. Model Support Race**

| Model / Architecture             | Supported By                          | Notes |
|----------------------------------|---------------------------------------|------|
| **Qwen4-35B-A3B (MoE)**          | ✅ vLLM, SGLang, llama.cpp, Ollama, Unsloth | Most comprehensive coverage; Unsloth leads with dynamic GGUF + LoRA training |
| **Amazon-FMR/Ergo (1.1T MoE)**   | ✅ llama.cpp (experimental)           | Only project with experimental MoE support beyond Qwen |
| **Qwen4 MoE (Intel XPU)**        | ✅ vLLM (PR #71866)                   | Unique Intel XPU support; others lack hardware parity |
| **Nemotron 3.5 ASR (Streaming)** | ✅ vLLM (tracking)                    | Early-stage streaming ASR integration |
| **Kimi K2.5 / Qwen3-VL (Multimodal)** | ✅ vLLM (ViT CUDA graph roadmap) | Leading in multimodal optimization via full ViT graph capture |
| **Ascend 950 / 310P**            | ✅ SGLang (Day-0 bring-up)            | Only project with native Ascend backend support |

> 🏆 **Winner**: **Unsloth** — fastest adoption of Qwen4-35B-A3B with unique GGUF + LoRA capabilities.  
> 🥈 **Runner-up**: **vLLM** — most mature ecosystem for high-throughput, distributed inference across diverse hardware.

---

### **4. Performance Frontier**

| Optimization Focus               | Key Projects & Highlights |
|----------------------------------|----------------------------|
| **KV Cache Efficiency**          | vLLM (FlashInfer batch-invariant kernels), SGLang (FP8 keys + FP4 values proposal), llama.cpp (fused dequant in MMA kernels) |
| **Batching & Throughput**        | vLLM (beam search streaming), SGLang (HiCache L3 prefetch), llama.cpp (pool spans + attention scopes) |
| **Quantization Innovation**      | Unsloth (PQ2_0/PTQ1_0 request), SGLang (hybrid FP8/F4 cache), vLLM (XPU-optimized MoE kernels) |
| **Distributed Serving & Scalability** | vLLM (P/D disaggregation, MooncakeConnector), SGLang (dVLA/WAM roadmap), LiteLLM (multi-provider routing) |
| **Kernel-Level Acceleration**    | vLLM (CUDA graph for ViT), llama.cpp (Hexagon DSV4_HC_COMB), SGLang (SM90 GLM-5.3-Flash optimization) |

> 🔍 **Trend**: All major projects are investing heavily in **batch-invariant execution**, **mixed-precision KV caching**, and **hardware-specific kernel tuning**—indicating that performance differentiators now lie in low-level optimizations.

---

### **5. Layer Positioning**

| Project       | Primary Layer                         | Role Summary |
|---------------|----------------------------------------|-------------|
| **vLLM**      | **Serving Engine**                     | High-throughput, stateless inference with gRPC extensibility; gateway-ready |
| **SGLang**    | **Serving Engine + Physical AI Platform** | Unified stack for agent-driven robotics; bridges model, storage, and action |
| **llama.cpp** | **Local Runtime / Edge Inference**     | Cross-platform, self-contained inference engine; ideal for edge devices |
| **Ollama**    | **Local Runtime + Developer Gateway**  | Simplified CLI + API for local models; gateways to cloud providers |
| **LiteLLM**   | **API Gateway / Abstraction Layer**    | Multi-provider orchestration with cost tracking, security, and OAuth |
| **Unsloth**   | **Fine-Tuning + Local Runtime**        | Enables direct LoRA training on GGUF; bridges training and inference |

> 💡 **Strategic Insight**: vLLM and SGLang are converging toward **production-grade inference stacks**, while Ollama and Unsloth serve as **developer accelerators**. LiteLLM remains the **critical glue layer** for enterprise-scale API management.

---

### **6. Trend Signals**

#### **Key Industry Trends Extracted from Today’s Activity**:
1. **MoE Models Are Now Mainstream** – Support for Qwen4-35B-A3B and Amazon-FMR/Ergo signals that large-scale MoE models are entering production pipelines, demanding specialized memory and routing optimizations.
2. **Hardware Parity Is the New Battleground** – Projects are rapidly expanding support beyond NVIDIA: Intel XPU (vLLM), AMD ROCm (vLLM/SGLang), Qualcomm HTP (llama.cpp), Ascend (SGLang), and Apple MLX (Unsloth/Ollama).
3. **Statelessness & Rendering Offload Are Critical** – vLLM’s `Render/Derender` gRPC service enables true stateless gateways—a clear shift toward scalable, microservice-ready inference architectures.
4. **Security & Supply Chain Trust Matter** – LiteLLM’s Cosign signing and CVE patching highlight growing demand for verified, auditable deployments.
5. **Agent Workflows Drive Feature Prioritization** – Tool call integrity (Malformed output in vLLM), reasoning control (Unsloth), and prompt caching (LiteLLM) are being fixed due to real-world agent usage.

#### **What Developers Should Watch**:
- ✅ **vLLM’s Rust frontend** – A strong signal for high-performance, low-latency services.
- ✅ **SGLang’s dVLA/WAM roadmap** – Pivotal for physical AI and robotics applications.
- ⚠️ **Ollama’s Apple Silicon instability** – Avoid `qwen4:35b-a3b-nvfp4` on Mac until #20177 is resolved.
- ⚠️ **vLLM’s FP8 + prefix caching deadlock** – Production systems should avoid this combination until #37729 is patched.
- 📌 **Unsloth’s LoRA-on-GGUF** – A game-changer for rapid, iterative model customization without format conversion.

---

> **Final Takeaway**: The infrastructure ecosystem is no longer just about "running models"—it's about **orchestrating agents across heterogeneous hardware, ensuring consistency, security, and efficiency at scale**. Choose your stack based on deployment context: use **vLLM or SGLang** for production serving, **llama.cpp or Ollama** for local experimentation, **Unsloth** for fine-tuning agility, and **LiteLLM** for secure, multi-cloud API abstractions.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# **vLLM Digest – 2026-12-05**

---

### **1. Today's Highlights**  
The vLLM project continues to deepen its support for **Rust frontend parity**, with critical improvements in beam search and streaming performance landing in PRs. Major progress is also underway on **multi-modality and P/D disaggregation**, including ViT CUDA graph optimization and enhanced MooncakeConnector capabilities. On the infrastructure side, a new `vllm.Render`/`Derender` gRPC service enables gateway-side request rendering, paving the way for stateless, high-performance inference gateways.

---

### **2. Releases & Breaking Changes**  
*None*  
No new releases were published in the last 24 hours. The latest stable version remains v0.34.0 (as of 2026-11), with no breaking changes announced today.

---

### **3. New Model & Hardware Support**  
- **Qwen4 MoE on Intel XPU**: PR #71866 enables Qwen4 MoE models on Intel GPUs via XPU backends, using adapted kernels from NVIDIA’s implementation.  
  🔗 [PR #71866](https://github.com/vllm-project/vllm/pull/71866)  
- **NVIDIA Nemotron 3.5 ASR Streaming (0.6b)**: Issue #47455 tracks support for this multilingual streaming ASR model under OpenMDW-1.1.  
  🔗 [Issue #47455](https://github.com/vllm-project/vllm/issues/47455)  
- **ROCm Support**: PR #70237 adds a specialized decode path for `Qwen/Qwen3-1.7B` on ROCm (`gfx1151`) with BF16 and eager-only execution.  
  🔗 [PR #70237](https://github.com/vllm-project/vllm/pull/70237)  
- **Apple Silicon CPU**: PR #68594 updates installation docs with prebuilt wheels and C++20 build troubleshooting.  
  🔗 [PR #68594](https://github.com/vllm-project/vllm/pull/68594)

---

### **4. Performance & Optimization**  
- **Rust Frontend Speedups**: PR #71766 improves streaming detokenization and single-choice stream latency by reducing per-token byte-level decoding overhead.  
  🔗 [PR #71766](https://github.com/vllm-project/vllm/pull/71766)  
- **ViT Full CUDA Graph (Multimodal)**: Issue #38175 tracks roadmap progress for full ViT encoder CUDA graph capture, crucial for low-latency multimodal serving (e.g., Qwen3-VL, Kimi K2.5).  
  🔗 [Issue #38175](https://github.com/vllm-project/vllm/issues/38175)  
- **FlashInfer Batch-Invariant Kernels**: Issue #70948 tracks integration of FlashInfer’s batch-invariant kernels behind `batch_invariant=True`, enabling bit-for-bit RL rollout consistency.  
  🔗 [Issue #70948](https://github.com/vllm-project/vllm/issues/70948)  
- **Intel XPU Optimizations**: PR #71559 enables oneCCL SYCL persistent temp buffers by default, improving collective communication efficiency.  
  🔗 [PR #71559](https://github.com/vllm-project/vllm/pull/71559)

---

### **5. Stability & Regressions**  
- **Critical Deadlock Under Concurrent Load (FP8 + Prefix Caching + Qwen3.5)**: Issue #37729 reports a V1 engine core deadlock under concurrent load with FP8 and prefix caching enabled. This impacts production workloads; no fix PR yet.  
  🔗 [Issue #37729](https://github.com/vllm-project/vllm/issues/37729)  
- **Engine Stall After Idle (aarch64, GB10/sm_121)**: Issue #51921 describes a permanent stall after ~1 minute idle on 4-node TP=4 systems, where requests fail to reach scheduler. Affects ARM-based deployments.  
  🔗 [Issue #51921](https://github.com/vllm-project/vllm/issues/51921)  
- **Malformed Tool-Call Output (DeepSeek-V4-Flash-0731)**: Issue #51914 reports intermittent corruption in DSML tool-call wrappers (e.g., `<｜DSML｜tool_calls>` → `<｜DSML｜toolcalls>`), affecting agent workflows.  
  🔗 [Issue #51914](https://github.com/vllm-project/vllm/issues/51914)  
- **KV Transfer Crash on Aborted Requests**: Issue #43226 reveals an assertion failure in `_update_from_kv_xfer_finished` when async KV connectors report transfers for freed requests.  
  🔗 [Issue #43226](https://github.com/vllm-project/vllm/issues/43226)

---

### **6. What This Means for Application Developers**  
- **Gateway Design Shift**: With `vllm.Render`/`Derender` now available via gRPC (PRs #65503, #67652, #71356), developers can offload tokenization and rendering to local sidecars, enabling true stateless, high-throughput gateways. Use `--remote-generation-url` to route inference via external services.  
  🔗 [Issue #71356](https://github.com/vllm-project/vllm/issues/71356)  
- **Future-Proofing for RL & Batch Invariance**: If you're building reinforcement learning pipelines, enable `VLLM_BATCH_INVARIANT=1` and refer to the updated zero-mismatch recipes (via #66550) to ensure train-inference alignment.  
  🔗 [PR #66550](https://github.com/vllm-project/vllm/pull/66550)  
- **Rust Frontend Readiness**: The Rust API is maturing fast—beam search is now supported (#64862), and streaming performance is being optimized (#71766). For low-latency, high-throughput services, consider migrating to the Rust frontend (`VLLM_USE_RUST_FRONTEND=1`).  
  🔗 [Issue #44280](https://github.com/vllm-project/vllm/issues/44280)  
- **Watch for ARM & ROCm Stability**: Deployments on aarch64 (GB10) or ROCm should monitor issues #51921 and #37729 closely. Avoid FP8 + prefix caching until fixes land.  

> ✅ **Actionable Tip**: Use `--dump-config my_config.yaml` (tracked in #70265) to generate reproducible configs for CI/CD and multi-environment deployment.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang Digest – 2026-12-05

---

### **1. Today's Highlights**  
SGLang v1.0.0 marks a major milestone, stabilizing the project’s API and configuration surface with stricter validation rules—breaking changes now fail fast instead of silently adjusting. Key progress includes active development on physical AI serving (via `dVLA`, `WAM`), experimental support for Ascend 310P and Qwen4-35B-A3B on Ascend 950, and critical fixes to GPU power management and memory safety in high-throughput scenarios.

---

### **2. Releases & Breaking Changes**  
- **v1.0.0**: Released today, this is the first stable release in the 1.x series. It enforces strict validation of configuration settings—previously ignored or auto-adjusted values will now raise errors during startup.  
  🔗 [GitHub Release v1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0)  
  > *Migration Note:* Review your config files and remove any deprecated or unsupported parameters. Use `--strict-config` mode to catch issues early.

---

### **3. New Model & Hardware Support**  
- **Ascend 950 (arch35)**: Tracking Day-0 bring-up and optimization for **Qwen4-35B-A3B** (FP8 block-quantized, BF16, MTP/non-MTP).  
  🔗 [Issue #55298](https://github.com/sgl-project/sglang/issues/55298)  
- **Ascend 310P**: Experimental backend support added via PR #54960. Targeting Atlas 300I Duo devices.  
  🔗 [PR #54960](https://github.com/sgl-project/sglang/pull/54960)  
- **Diffusion Stack**: Roadmap initiated for unified physical AI serving across `multimodal_gen`, `miles_diffusion`, and `miles`, enabling shared model/session handling for vision-language-action policies (`dVLA`) and world-action models (`WAM`).  
  🔗 [Issue #53203](https://github.com/sgl-project/sglang/issues/53203)  
- **DeepSeek-V4.1 on SM80**: Ongoing performance validation on A100/A800 PCIe (TP4, no NVLink); benchmark results show strong parity with official reference (GSM8K 97.5%).  
  🔗 [Issue #54418](https://github.com/sgl-project/sglang/issues/54418)

---

### **4. Performance & Optimization**  
- **GLM-5.3-Flash on Hopper (SM90)**: Active kernel optimization work underway (#45373), targeting better utilization of SM90’s advanced tensor cores.  
  🔗 [Issue #45373](https://github.com/sgl-project/sglang/issues/45373)  
- **FP8 Keys + FP4 Values KV Cache**: Proposal for a new hybrid cache recipe to reduce memory footprint while maintaining precision.  
  🔗 [Issue #54780](https://github.com/sgl-project/sglang/issues/54780)  
- **MLX Backend**: Feature request to book KV slots during chained decode steps to avoid prefix recomputation.  
  🔗 [Issue #54545](https://github.com/sgl-project/sglang/issues/54545)  
- **HiCache L3 Storage Prefetch**: Fixing infinite wait loops under CP (attn_cp_size=8) with fast_file backend.  
  🔗 [Issue #51608](https://github.com/sgl-project/sglang/issues/51608)

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Link |
|---------|-------|-------------|------|
| ⚠️ Critical | #55479 | `Qwen3-MoE` loader silently skips fused-expert checkpoints (transformers 5 layout), leading to garbage outputs. No error logged. | [Issue #55479](https://github.com/sgl-project/sglang/issues/55479) |
| ⚠️ High | #55056 | Main server initializes CUDA at import, locking GPUs at boost clocks even when idle; `CUDA_DISABLE_PERF_BOOST` ineffective unless set before launch. | [Issue #55056](https://github.com/sgl-project/sglang/issues/55056) |
| ⚠️ High | #54725 | Crash when `hicache_storage_backend` is enabled but tree cache is `RadixCache`: missing attribute `'hicache_storage_pass_prefix_keys'`. | [Issue #54725](https://github.com/sgl-project/sglang/issues/54725) |
| ⚠️ Medium | #54752 | `moeTopK` kernel routes to expert 0 and generates weights >1.0 when `sigmoid + correction_bias <= -1.0f`. | [Issue #54752](https://github.com/sgl-project/sglang/issues/54752) |
| ⚠️ Medium | #55360 | Missing weight-type and byte-length validation in GGUF quantization logic → potential silent corruption. | [Issue #55360](https://github.com/sgl-project/sglang/issues/55360) |

> ✅ **Fixes in Progress**: PRs exist for several stability issues (e.g., #55257 addresses host offload for DeepSeek-V4.1 INT8 tables on Ascend).

---

### **6. What This Means for Application Developers**  
- **Upgrade cautiously**: If you're using custom configs or non-standard settings, upgrade to v1.0.0 only after validating all parameters—unsupported options will now fail explicitly.  
- **GPU Power & Efficiency**: Be aware that idle GPUs may remain at high power draw due to premature CUDA context initialization (#55056). Set `CUDA_DISABLE_PERF_BOOST` **before** launching SGLang processes.  
- **Physical AI Workloads**: The roadmap for unified `dVLA`/`WAM` serving opens doors for agent-based robotics and simulation apps using shared multimodal models. Watch for upcoming `miles` stack integrations.  
- **Quantization Safety**: Avoid relying on unvalidated GGUF inputs (#55360)—validate metadata and weight types in production pipelines.  
- **Security Note**: The `stop_regex` issue (#51834) has been privately disclosed (GHSA-m7xv-579r-jpwr); ensure you’re using a patched version if your app uses regex stopping logic.

> 📌 **Pro Tip**: Monitor CI status via #17050 — 2 broken, 13 flaky tests reported as of 2026-12-05. Use nightly builds with caution until fixes land.  
> 🔗 [CI Status Tracker #17050](https://github.com/sgl-project/sglang/issues/17050)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-05**

---

### **1. Today's Highlights**  
The latest release, `v1.1.1`, introduces support for **Qwen4-35B-A3B**, **Amazon-FMR/Ergo (1.1T MoE)**, **clef-omni**, **Apertus v1.5**, and **MiniCPM5 MoE**, marking a major expansion in model coverage. Significant backend improvements include **Hexagon DSV4_HC_COMB support**, **FlashAttention optimizations on Hexagon**, and **Vulkan tuning for RDNA3/4 large ubatch**, enhancing performance on edge and high-end GPUs.

---

### **2. Releases & Breaking Changes**  
- **`v1.1.1`** (GitHub: [Release](https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1))  
  - Introduces **restructured decision-model batch API** using *pool spans* and *attention scopes*, simplifying batch scheduling logic.
  - Adds **background task support** in `llama-server`'s built-in shell tool for improved UX during long-running inference.
  - Deprecates legacy `mmproj_model` loading event (`#33676`) — users should update configs accordingly.

> 🔗 [Full changelog](https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1)

---

### **3. New Model & Hardware Support**  
#### **Models Added**  
- ✅ **Qwen4-35B-A3B** – Full support with DFlash2 draft path via PR [#33695](https://github.com/ggml-org/llama.cpp/pull/33695)  
- ✅ **Amazon-FMR/Ergo (1.1T MoE)** – Experimental MoE support with new quantization handling  
- ✅ **clef-omni** – Multimodal model added to core inference stack  
- ✅ **Apertus v1.5** – Text-only model with improved context handling  
- ✅ **MiniCPM5 MoE** – Mixture-of-Experts architecture now supported  

#### **Hardware & Backends**  
- 🚀 **Hexagon (Qualcomm HTP v75)**: Added `DSV4_HC_COMB` op + DMA pipeline optimization; fixes vision encoder corruption (`#31104`)  
- 🖥️ **Vulkan**: Optimized Flash Attention shader for RDNA3/4 with large `ubatch` (`#33683`)  
- 🧠 **OpenVINO**: Added Q2_0 & Bonsai 2 support; enabled NPU host gather by default (`#33652`)  
- ⚙️ **SYCL**: Fixes for Intel Arc B70 memory overflow (`#27595`) and oneAPI 2026.2.0 segfault (`#31064`)

---

### **4. Performance & Optimization**  
- **Hexagon**:  
  - DSV4_HC_PRE gated sigmoid speedup + COMB mdev split fix (`#33565`)  
  - W8A8 rescale optimized via `hmx_qf32_to_i32_zp128 + xor 0x80` (`#33581`)  
  - `dma_pipeline` integration reduces loop overhead

- **CUDA/HIP**:  
  - `depth_mix` split across blocks at decode improves SM utilization (5% decode gain) (`#33564`)  
  - Masking kernel tuned for RDNA2/3/4 and CDNA1 (`#32741`)  
  - Fused q8_0/q4_0/f8_e4m3 KV dequant in MMA flash-attention kernels (`#31802`) → reduces scratch memory usage

- **Memory Efficiency**:  
  - Use large prefill scratch space as MOE cache during decode (`#33473`) → mitigates VRAM pressure for MoE models like Qwen3.8-27B

- **Server-Level**:  
  - Background tasks in `llama-server` shell improve responsiveness (`b13002`)

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Impact | Fix PR |
|--------|------|--------|--------|--------|
| 🔴 High | `--spec-type draft-mtp` + `--kv-unified` + `--parallel >1` fails with `decode: Compute error` on Qwen4-35B-A3B (`#30368`) | Open | Crashes on multi-GPU spec decoding | ❌ No fix yet |
| 🔴 High | CUDA illegal memory access with `draft-mtp depth >= 2` on Qwen4-35B-A3B (`#33673`) | Open | Runtime crash on GPU | ❌ Pending |
| 🔴 High | Vulkan: device lost on `Vulkan0` (AMD RX 6900XT) (`#27076`) | Open | Unrecoverable crash | ❌ No fix |
| 🟡 Medium | Metal prompt processing ~3% slower with `--spec-type draft-dflash2` since #30139 (`#33399`) | Open | Latency regression on Apple M5 Max | ❌ Not yet resolved |
| 🟡 Medium | SYCL: segmentation fault on oneAPI 2026.2.0 (`#31064`) | Open | Crash on Intel Arc | ❌ No fix |
| 🟢 Low | `--load-mode none` seems ignored (`#31425`) | Open | Misleading behavior | ❌ No fix |

> 🔗 [Top Issues Dashboard](https://github.com/ggml-org/llama.cpp/issues?q=is%3Aopen+sort%3Aupdated-desc+label%3Abug-unconfirmed)

---

### **6. What This Means for Application Developers**  
- ✅ **Build more capable agents**: With **Qwen4-35B-A3B**, **Ergo (1.1T MoE)**, and **MiniCPM5 MoE** now supported, developers can deploy larger, more efficient reasoning models locally.
- ⚠️ **Watch out for draft decoding bugs**: Avoid `--spec-type draft-mtp` with `--kv-unified` and `--parallel >1` until #30368 is fixed — it causes crashes.
- 📦 **Optimize memory use**: Leverage the new **MoE cache reuse** (`#33473`) to reduce VRAM pressure when running large models with `-cmoe`.
- 🛠️ **Use modern backends**: Prefer **Hexagon (HTP v75)** for mobile vision inference and **Vulkan/RDNA3/4** for high-throughput server workloads.
- 💬 **Fix streaming contract issues**: The `/v1/responses` endpoint now correctly emits `function_call_arguments.done` (`#31638`), enabling reliable tool call completion detection.

> 🔗 [Documentation](https://llama.app) | [GitHub Repo](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-05**

---

### **1. Today's Highlights**  
The latest release, **v0.40.21**, brings official support for Alibaba’s new **Qwen4-35B-A3B** model, marking a major step in high-capacity LLM availability on local hardware. This release also includes critical CUDA compatibility fixes and ongoing improvements to MLX runner stability on Apple Silicon, particularly around context handling and memory management for large models.

---

### **2. Releases & Breaking Changes**  
- **v0.40.21**: Released today with support for `qwen4:35b-a3b` and updated CUDA presets (`sm120` added via [PR #20186](https://github.com/ollama/ollama/pull/20186)).  
  - **Note**: Users upgrading from earlier versions may encounter regressions (e.g., `embeddinggemma:latest` fails due to tensor count mismatch — see [Issue #20129](https://github.com/ollama/ollama/issues/20129)) or crashes during long embeddings (see [Issue #16582](https://github.com/ollama/ollama/issues/16582)).  
- **Migration Advisory**: The `qwen3.5` series now defaults to YaRN enabled ([Issue #20134](https://github.com/ollama/ollama/issues/20134)), which may impact performance on older hardware.

---

### **3. New Model & Hardware Support**  
- **New Model**: ✅ **Qwen4-35B-A3B** (Q4_K_M quant) is now available via `ollama run qwen4:35b-a3b`.  
  - Supports expert routing with DFlash draft models and is optimized for GPU offload.
- **Hardware & Backend**:
  - **CUDA**: Added `sm120` preset for newer NVIDIA GPUs (e.g., RTX 4070 Ti SUPER).
  - **MLX (Apple Silicon)**: Ongoing work to improve support for `qwen4:35b-a3b-nvfp4` on M-series Macs (32GB RAM), though current load failures persist due to PLE table size miscalculation ([Issue #20177](https://github.com/ollama/ollama/issues/20177)).
  - **AMD NPU**: Still under active request ([Issue #5186](https://github.com/ollama/ollama/issues/5186)) — no native support yet.

---

### **4. Performance & Optimization**  
- **Qwen4-35B-A3B on RTX 4070 Ti SUPER (16GB VRAM)**:  
  - With experts spilled to RAM, **draft_num_predict=2** improves decoding speed by **27% (code)** and **13% (chat)** vs. MTP off.  
  - However, the packaged version (without draft tuning) is **up to 32% slower** on first-seen prompts — suggesting suboptimal memory layout or cache utilization ([Issue #20187](https://github.com/ollama/ollama/issues/20187)).
- **MLX Optimizations**:
  - Batched drafting proposals and recurrent replay in DFlash2/MTP ([PR #19769](https://github.com/ollama/ollama/pull/19769)) aim to reduce overhead in multi-request scenarios.
  - Inkling 2 Mini speedups via kernel fusion and optimized attention paths ([PR #20127](https://github.com/ollama/ollama/pull/20127)) show early gains on Metal.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Impact |
|------|----------|--------|--------|
| [Issue #20187](https://github.com/ollama/ollama/issues/20187) | Critical | Open | Qwen4-35B-A3B crashes or stalls on long contexts (>2K tokens) due to Metal compiler aborts in `indexed_block_attention_mma` |
| [Issue #20175](https://github.com/ollama/ollama/issues/20175) | Critical | Open | MLX runner panics during Qwen4 PLE lookup with out-of-bounds row ID (-1081590231) |
| [Issue #20177](https://github.com/ollama/ollama/issues/20177) | High | Open | MLX runner refuses to load `qwen4:35b-a3b-nvfp4` on 32GB Macs due to incorrect memory budget calculation |
| [Issue #20129](https://github.com/ollama/ollama/issues/20129) | High | Open | `embeddinggemma:latest` fails to load post-0.40.19 with “wrong number of tensors” error |
| [Issue #16582](https://github.com/ollama/ollama/issues/16582) | Medium | Open | macOS/Metal crash on `/api/embed` with long inputs using `qwen3-embedding:0.6b` after upgrade from 0.24.0 |

> 🔧 **Fix PRs in Progress**:  
> - [PR #20184](https://github.com/ollama/ollama/pull/20184): Fixes output index collision in `/v1/responses` streams.  
> - [PR #20182](https://github.com/ollama/ollama/pull/20182): Ensures assistant text is preserved when tool calls are present.  
> - [PR #20183](https://github.com/ollama/ollama/pull/20183): Implements cross-endpoint consistency testing for `/v1/*` APIs.

---

### **6. What This Means for Application Developers**  
- **Use caution with `qwen4:35b-a3b` on Apple Silicon**: While promising, it exhibits instability under long contexts and may require manual `--mmproj` tuning or reduced `indexer_budget`. Monitor for Metal compiler crashes ([#20173](https://github.com/ollama/ollama/issues/20173)).
- **Avoid `embeddinggemma:latest` until 0.40.21+ patch** — a known tensor mismatch breaks loading; use `embeddinggemma:0.6b` as workaround.
- **Expect inconsistent behavior across `/v1/responses` and `/v1/chat/completions`**: Recent bugs indicate that assistant text and reasoning items may be dropped or misattributed when tool calls are involved — validate output structure carefully.
- **Consider LTR (Long Term Release) requests**: With frequent breaking changes (e.g., `qwen3.5` YaRN default), developers should track [Issue #20168](https://github.com/ollama/ollama/issues/20168) for future stable releases.

> 📌 **Recommendation**: Pin model versions in production workflows and test against v0.40.21+ before deployment. Use `OLLAMA_MLX_CACHE_LIMIT` ([PR #20076](https://github.com/ollama/ollama/pull/20076)) to control memory pressure on Macs.

---  
*Data source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **1. Today's Highlights**  
LiteLLM’s latest updates focus on critical stability fixes, enhanced security in authentication flows, and improved compatibility with Anthropic’s latest API changes. Notably, two PRs address high-severity issues: one resolves a 502 error during OAuth token refreshes (PR #56276), and another ensures proper handling of Mistral’s updated Vibe allowance policy (PR #56342). The release of `v1.114.0-dev.1` includes hardened image signing via Cosign, reinforcing supply-chain trust.

---

### **2. Releases & Breaking Changes**  
- **`v1.114.0-dev.1` (latest dev)**: Introduces verified Docker image signing using Cosign with OIDC issuer `https://token.actions.githubusercontent.com`. Verify with:
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.0-dev.1
  ```
  [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.114.0-dev.1)  
- **`v1.113.0-rc.2` & `v1.112.2`**: RC and patch releases with minor bug fixes; no breaking changes reported.  
- **LTS Tag Update**: `ghcr.io/berriai/litellm:lts` now points to `v1.108.25`, which includes critical cost map fixes for AWS Bedrock pricing (PR #56374). Use this tag for production stability.

---

### **3. New Model & Hardware Support**  
- **Lens Integration (MCP)**: Added built-in support for Lens as an MCP server (PR #56100), enabling secure, identity-aware access from LiteLLM gateway.  
- **Cloudflare AI Image Generation**: Added support for `cloudflare/@cf/black-forest-labs/flux-1-schnell` via `/v1/images/generations` (Issue #55828).  
- **Vertex AI Prompt Caching Fix**: Resolved incorrect prompt cache utilization on Vertex Claude models (PR #56268), improving efficiency for long conversations.

---

### **4. Performance & Optimization**  
- **Streaming Latency Fix**: PR #56224 skips unnecessary partial usage rebuilds when token counting is disabled, reducing event loop overhead and improving worker health check performance.  
- **Bedrock Cost Accuracy**: PR #56374 adds missing Flex and Priority pricing data from AWS, ensuring accurate cost tracking for over 20 Bedrock models — critical for budgeting and forecasting.  
- **vLLM Metrics Preservation**: PR #56372 restores per-request performance metrics in streaming Chat Completions when `--enable-per-request-metrics` is enabled (issue #56372).

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|------|-------------|------------|
| High | [Bug] #56276 | MCP token proxy returns 502 on expired refresh tokens, causing clients to retry instead of re-authenticating | ✅ PR #56276 pending review |
| High | [Bug] #56342 | Mistral pass-through endpoint fails to respect new Vibe allowance rules post-2026-12-01 policy change | ✅ PR #56342 merged |
| Medium | [Bug] #55854 | CVE-2025-4565 in protobuf 5.29.6 affects all published images; blocks upgrade due to pinned dependencies | ⚠️ Patch in progress (dependency conflict in `google-generativeai`) |
| Medium | [Bug] #55758 | Mistral’s `finish_reason: "model_length"` incorrectly mapped to `"stop"` → truncated responses appear complete | ✅ Fixed in v1.114.0-dev.1 |
| Low | [Bug] #56372 | vLLM per-request metrics dropped in streaming responses | ✅ PR #56372 merged |

---

### **6. What This Means for Application Developers**  
- **Security & Compliance**: Always use the `lts` tag (`ghcr.io/berriai/litellm:lts`) for production deployments. Ensure your CI/CD pipeline verifies image signatures using Cosign.  
- **Cost Accuracy**: If using AWS Bedrock, migrate to `v1.108.25` or later to avoid underbilling due to missing Flex/Priority pricing.  
- **OAuth Reliability**: For applications relying on MCP-based OAuth (e.g., Lens, Copilot), update to `v1.114.0-dev.1` or later to prevent 502 errors on token refresh.  
- **Prompt Caching**: If using Vertex AI Claude models, ensure you’re on `v1.113.0+` to benefit from corrected prompt cache behavior.  
- **Streaming & Logging**: Disable token counting if low-latency streaming is critical; the fix in PR #56224 prevents unnecessary cost recalculations mid-stream.

> 🔗 **Action Items**:  
> - Update to `v1.114.0-dev.1` for latest security and stability fixes.  
> - Audit all `protobuf`-based dependencies for CVE-2025-4565 (see #55854).  
> - Test OAuth flows with expired tokens to validate fix in #56276.  

---  
*Digest generated: 2026-12-05 | Source: GitHub @ BerriAI/litellm*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-05**

#### **1. Today's Highlights**  
The release of **v0.1.929-beta** marks a major milestone with the integration of **Qwen4 35B-A3B**, a 35B MoE model (3B active) featuring vision, 1M context, and dynamic GGUF support—now runnable locally from ~9.3 GB VRAM. This version also enables direct LoRA training on GGUF models and introduces two new inference engines, accelerating local LLM experimentation. Meanwhile, ongoing PRs focus on memory optimization, multi-GPU handling, and native MLX support for Qwen4.

> 🔗 [GitHub Releases](https://github.com/unslothai/unsloth/releases) | [Qwen4 Documentation](https://unsloth.ai/docs/models/qwen4)

---

#### **2. Releases & Breaking Changes**  
- **v0.1.929-beta**: Full rollout of Qwen4 35B-A3B with dynamic GGUF loading, enabling low-memory deployment (~9.3 GB VRAM).  
- **LoRA Training on GGUF**: Direct fine-tuning now supported without conversion to Hugging Face format.  
- **Inference Engines**: Two new engines added (details not specified in release notes; see PRs for implementation).  
- **Migration Note**: Users upgrading from prior versions should verify their model paths and quantization settings, especially when using MTP or custom GGUF variants.

> 🔗 [Release v0.1.929-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.929-beta)

---

#### **3. New Model & Hardware Support**  
- **Models**:  
  - **Qwen4 35B-A3B** (MoE, 3B active, vision, 1M context) via Dynamic GGUF.  
  - **Kromoss-GGUF** (MOSS-Image derivative) reported as unsupported due to missing schema validation (#17552).  
  - **Granite Docling V2 (500M / 2B)**: Feature request pending (#21384).  
  - **PrismML PQ2_0 / PTQ1_0** (GGML types 142/143): Requested support for ternary quantizations (#19750).

- **Hardware & Backends**:  
  - **MLX Native Renderer**: Added for Qwen4 on Apple Silicon (M-series), though reasoning controls are currently hidden (#21475).  
  - **NPU Acceleration**: Feature request for Qualcomm HTP backend (#21488).  
  - **ROCm (AMD)**: Managed Strata engine still Linux-only; Windows support requested (#21388).  
  - **Vulkan (AMD)**: Crash reported during warmup on gfx1151 (Strix Halo) GPUs (#21380).

> 🔗 [Issue #21475](https://github.com/unslothai/unsloth/issues/21475) | [Issue #21388](https://github.com/unslothai/unsloth/issues/21388) | [PR #21480](https://github.com/unslothai/unsloth/pull/21480)

---

#### **4. Performance & Optimization**  
- **Memory Efficiency**:  
  - Qwen-Image-2.1 text encoder now kept resident on 16GB cards between requests (0.17s faster per inference) — re-landed after prior revert due to slowdowns (#21515).  
  - FLUX.3 FP8 optimization: Shared input quantization merged across Q/K/V/MLP GEMMs to reduce redundant operations on sm89 (L4/RTX 40) GPUs (#21504).  

- **Throughput & Latency**:  
  - Auto batch scheduling improved for LTX-2.5 clips: avoids serializing three clips into one slow job (#21507).  
  - MiniMax-H3 video load now runs text encoder on second GPU in multi-card setups (#21491).  

- **System-Level Optimizations**:  
  - Prefetching module list from first forward reduces latency in streamed encoders (#21512).  
  - Memory clock test now runs on CPU-only torch builds (#21505).

> 🔗 [PR #21515](https://github.com/unslothai/unsloth/pull/21515) | [PR #21504](https://github.com/unslothai/unsloth/pull/21504) | [PR #21512](https://github.com/unslothai/unsloth/pull/21512)

---

#### **5. Stability & Regressions**  
- **Critical Crashes**:  
  - **Vulkan Build Crash (0xC0000005)**: Occurs during warmup when loading `qwen4exp` GGUF on AMD Strix Halo (gfx1151) GPUs (#21380).  
  - **Windows Chat Install Failure**: Fails to create `C:\tc` if Long Paths are disabled (#21388).  

- **Functional Bugs**:  
  - **Reasoning Deactivation**: During MCP tool calls (especially Memories), reasoning is disabled despite being enabled (#21056).  
  - **Qwen4 Not Launching**: Model fails to start in Studio UI despite valid download (#21397).  
  - **Download Resume Failure**: Download progress does not resume after interruption (#21391).  
  - **Project Folder Loss**: Linked disk folder disappears unexpectedly (#21387).  

- **Fixes in Progress**:  
  - PR #21480 addresses Qwen4 MLX renderer issue hiding reasoning controls.  
  - PR #21517 aims to persist verified dense twin checksums across restarts to prevent re-hashing.  

> 🔗 [Issue #21380](https://github.com/unslothai/unsloth/issues/21380) | [PR #21480](https://github.com/unslothai/unsloth/pull/21480) | [PR #21517](https://github.com/unslothai/unsloth/pull/21517)

---

#### **6. What This Means for Application Developers**  
- **Local Deployment**: With Qwen4 35B-A3B now available via dynamic GGUF and sub-10GB RAM usage, developers can deploy high-capacity multimodal agents locally without cloud dependency.  
- **Fine-Tuning Flexibility**: Direct LoRA training on GGUF models simplifies iterative development—no need for HF-compatible formats.  
- **Multi-GPU & Hybrid Workloads**: Use cases involving video generation (MiniMax-H3, FLUX.3) benefit from smarter GPU assignment and batch scheduling.  
- **Platform Caution**: Avoid Vulkan on AMD gfx1151 until #21380 is resolved. On Windows, ensure Long Paths are enabled for chat-only installs.  
- **Future-Proofing**: Monitor for updates to PrismML quant formats (PQ2_0/PTQ1_0) and consider requesting support early via #19750.  

> 📌 **Actionable Tip**: Use `unsloth start pi` cautiously—user extensions may fail silently due to missing provider configs in ephemeral agent dirs (#21401). Validate model availability in `models.json`.

---  
*Digest compiled from GitHub activity (2026-12-05). For real-time status, check [Unsloth’s Issue Tracker](https://github.com/unslothai/unsloth/issues).*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*