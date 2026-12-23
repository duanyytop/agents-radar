# AI Infrastructure Digest 2026-12-23

> Generated: 2026-12-23 02:52 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-23**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem in late 2026 is rapidly maturing beyond basic model hosting, evolving into a highly specialized stack focused on **production-grade performance**, **cross-hardware portability**, and **agent-native capabilities**. Projects are converging on shared challenges: optimizing KV cache management, enabling live reconfiguration, and supporting multimodal and long-context workloads. A clear bifurcation has emerged between high-performance engines (vLLM, SGLang) and lightweight, portable runtimes (llama.cpp, Unsloth), while gateways like LiteLLM and Ollama serve as unifying layers for multi-provider orchestration. The rise of NPU acceleration (Ascend, MLU), FP8 quantization, and speculative decoding signals a shift toward **low-latency, high-throughput agent pipelines**.

---

### **2. Activity Comparison**

| Project | Open Issues | PRs Merged (Last 24h) | Release Status |
|--------|--------------|--------------------------|----------------|
| vLLM | 1,247 | 9 | None |
| SGLang | 1,153 | 12 | **v1.0.1** (stable) |
| llama.cpp | 1,302 | 8 | None |
| Ollama | 1,458 | 6 | None |
| LiteLLM | 1,194 | 7 | **v1.115.0** (patched) |
| Unsloth | 1,092 | 5 | `0.1.940-beta` (no release) |

> ✅ *SGLang leads in community momentum with v1.0.1 release and 12 PRs; vLLM shows strong engineering focus with stability fixes despite no new release.*

---

### **3. Model Support Race**

| Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B** | ✅ ViT CUDA graphs | ✅ Full NPU (Ascend 950/910B) | ✅ FP8 KV Flash Attention | ✅ Supported (but schema bug) | ✅ Bedrock/Claude Fable support | ✅ ROCm/Vulkan/MLX |
| **Granite 4 Vision** | ✅ ViT CUDA graph | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Molmo2** | ✅ Encoder CUDA graph | ❌ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1 Flash** | ✅ SM90 + interleaved KV | ✅ Interleaved layout (+83% decode pool) | ✅ DFlash draft support | ❌ (RTX 5060 crash) | ❌ | ❌ |
| **Mistral-Large-4** | ❌ | ✅ Full VLM support | ❌ | ❌ | ❌ | ❌ |
| **NPU (Ascend 950/910B)** | ❌ | ✅ Production-ready | ❌ | ❌ | ❌ | ❌ |
| **Apple MLX (arm64)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Improved context handling |
| **FP8 KV Flash Attention** | ✅ Humming preferred | ✅ Native (Vulkan) | ✅ Vulkan native | ⚠️ Experimental | ❌ | ❌ |

> 🏆 **Winner: SGLang** — Leads in **new hardware support** (Ascend NPU), **model diversity**, and **full-stack VLM integration**.  
> 🥈 **Runner-up: vLLM** — Strongest in **multimodal efficiency** (ViT CUDA graphs) and **quantization strategy** (Humming over Marlin).  
> 🥉 **Third: Unsloth** — Best-in-class **cross-platform portability**, especially for AMD/Intel/Apple.

---

### **4. Performance Frontier**

| Focus Area | Leading Projects | Key Developments |
|-----------|------------------|------------------|
| **KV Cache Management** | vLLM, SGLang | Batch-invariant inference (vLLM), persistent top-k (SGLang), Rust-based offloading (vLLM), repair mode (vLLM) |
| **Batching & Throughput** | SGLang, vLLM | Interleaved KV layout (+83.96%), adaptive admission logic (vLLM), Mamba prefill kernel (SGLang) |
| **Quantization & Kernels** | vLLM, llama.cpp | Humming quantization (vLLM), FP8 kernels (vLLM/SGLang), CUDA/Turing optimizations (llama.cpp) |
| **Distributed Serving** | SGLang, LiteLLM | Speculative decoding (SGLang), MCP gateway token handling (LiteLLM), DFlash cross-GPU draft inference |
| **Low-Level Kernel Optimization** | llama.cpp, vLLM | FP8 Flash Attention (Vulkan), few-row MMQ (Turing), coopmat1 fixes (AMD RDNA1) |

> 🔍 **Trend**: Optimizations are increasingly targeting **edge cases** (e.g., non-contiguous slots, fragmented caches) and **system-level resilience** (OOM prevention, memory leaks).

---

### **5. Layer Positioning**

| Project | Primary Layer | Role Summary |
|--------|---------------|--------------|
| **vLLM** | **Serving Engine** | High-throughput inference engine with advanced batching, CUDA graph optimization, and production resilience. Targets datacenter-scale deployments. |
| **SGLang** | **Serving Engine + Gateway** | Hybrid engine/gateway with speculative decoding, NPU support, and full LLM/VLM lifecycle management. Ideal for agent systems. |
| **llama.cpp** | **Local Runtime** | Lightweight, portable runtime optimized for edge devices and mobile SoCs. Prioritizes compatibility over raw throughput. |
| **Ollama** | **Gateway + CLI Runtime** | Developer-friendly gateway with local model hosting, tool calling, and agent workflow support. Acts as an entry point to the ecosystem. |
| **LiteLLM** | **API Gateway + Orchestration Layer** | Unified API layer for multi-provider inference, cost tracking, logging, and observability. Central to enterprise deployment. |
| **Unsloth** | **Local Runtime + Fine-Tuning Framework** | Optimized runtime with built-in training resilience (gradient checkpointing), fine-tuning support, and cross-backend consistency. |

> 🔄 **Ecosystem Flow**:  
> `Fine-tuning (Unsloth)` → `Serving (vLLM/SGLang)` → `Orchestration (LiteLLM/Ollama)` → `Agent Workflows`

---

### **6. Trend Signals**

#### 🔮 **Emergent Industry Trends**:
1. **Agent-Centric Design**: Live engine reconfiguration (vLLM), adaptive speculative decoding (SGLang), and tool call reliability (Ollama) signal that **agents are now the primary use case**.
2. **Hardware Diversity Acceleration**: NPU (Ascend), Apple MLX, and Intel Arc support indicate **decentralization of inference infrastructure** beyond NVIDIA dominance.
3. **Production Resilience > Raw Speed**: Critical crashes (SIGILL, memory corruption), OOM risks, and KV offloading bugs dominate issue trackers—proving that **stability and observability are now paramount**.
4. **FP8 & Quantization Convergence**: Humming quantization (vLLM) and FP8 Flash Attention (SGLang/llama.cpp) suggest a **standardization around efficient low-bit inference**.
5. **Memory Safety as a Priority**: Multiple projects report CPU memory corruption (SGLang), garbled outputs (llama.cpp), and session bloat (LiteLLM)—highlighting **security and correctness as non-negotiables**.

#### 🛠️ **Actionable Guidance for Developers**:
- **For agents**: Use **SGLang v1.0.1** or **vLLM with live reconfiguration** for dynamic batch tuning and speculative decoding.
- **For edge/mobile**: Prefer **llama.cpp** or **Unsloth** with Vulkan/MLX backends for portability and low latency.
- **For enterprise**: Deploy **LiteLLM + vLLM/SGLang** for unified cost accounting, logging, and multi-provider routing.
- **Avoid experimental features** until critical bugs are resolved (e.g., FP8 on AMD, DFlash on RTX 5060).
- **Monitor proxy CPU usage** (LiteLLM #59919) and **KV offloading reliability** (vLLM #65172) in production.

> 💡 **Bottom Line**: The infrastructure is no longer just about speed—it’s about **reliability, safety, and adaptability under real-world agent workloads**. Choose tools not by benchmark alone, but by their ability to handle failure gracefully.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-23**

#### **1. Today's Highlights**  
The vLLM project continues to deepen its support for multimodal and long-context inference, with critical progress on **ViT CUDA graph integration**, **batch-invariant inference**, and **Rust-based KV cache management**. Key RFCs and PRs focus on improving **production readiness** through better error handling, live engine reconfiguration, and robustness under high load—especially for RL and P/D disaggregation workflows.

#### **2. Releases & Breaking Changes**  
*None* – No new releases or breaking changes were published in the last 24 hours.

#### **3. New Model & Hardware Support**  
- ✅ **Granite 4 Vision** now supports full ViT encoder CUDA graphs via [PR #74973](https://github.com/vllm-project/vllm/pull/74973).  
- ✅ **Molmo2** encoder CUDA graph support added in [PR #72510](https://github.com/vllm-project/vllm/pull/72510), enabling efficient image processing for multimodal pipelines.  
- 📌 **Qwen4** tokenizer is under active development ([Issue #72851](https://github.com/vllm-project/vllm/issues/72851)) to eliminate `--trust-remote-code` dependency.  
- 🔧 **ROCm** performance improvements continue: `amd_kernels` route optimized for DeepSeek-V4.1-Flash on MI355X ([PR #76101](https://github.com/vllm-project/vllm/pull/76101)).  
- ⚙️ **Mooncake Store SSD offloading** is being tracked as a WIP ([PR #68903](https://github.com/vllm-project/vllm/pull/68903)), aiming to extend external KV persistence beyond GPU memory.

#### **4. Performance & Optimization**  
- 🚀 **Humming quantization** now preferred over Marlin across all NVIDIA architectures ([PR #76583](https://github.com/vllm-project/vllm/pull/76583)), simplifying backend selection and improving throughput on SM90+ GPUs.  
- 💡 **LoRA kernel optimization**: Skips untargeted adapter/slice pairs, reducing unnecessary computation ([PR #76976](https://github.com/vllm-project/vllm/pull/76976)).  
- 🔥 **FP8 kernels enhanced**: Added `SPLIT_K`, `SWAP_AB`, and `EVEN_K` support for `w8a8_triton_block_scaled_mm` on non-DeepGEMM GPUs (e.g., RTX 4090) ([PR #74849](https://github.com/vllm-project/vllm/pull/74849)).  
- 🎯 **Batch-invariant inference** remains a top priority ([Issue #27433](https://github.com/vllm-project/vllm/issues/27433)), with ongoing work to stabilize deterministic outputs across batches—a key requirement for reproducible agent training.  
- 🔄 **Live engine reconfiguration** is being designed to enable hot reloads and warm restarts without full process restarts ([Issue #73184](https://github.com/vllm-project/vllm/issues/73184)).

#### **5. Stability & Regressions**  
- ❌ **Critical crash on CPU without AVX-512**: EngineCore crashes with `SIGILL` during warmup ([Issue #72363](https://github.com/vllm-project/vllm/issues/72363)). *No fix PR yet*.  
- ❌ **Lazy SimpleCPUOffload bug**: Blocks are copied indefinitely on idle engines since #74537 ([Issue #76426](https://github.com/vllm-project/vllm/issues/76426)). *Fix pending*.  
- ⚠️ **Invalid config handling**: A `num_attention_heads=0` in `config.json` causes `ZeroDivisionError` during init ([PR #76239](https://github.com/vllm-project/vllm/pull/76239)) – fixed in draft.  
- ⚠️ **Incorrect time stamps in Muse Spark clips** due to frame sampling drift ([PR #77059](https://github.com/vllm-project/vllm/pull/77059)) – addressed in Rust frontend update.

#### **6. What This Means for Application Developers**  
- **Multimodal apps** should expect improved efficiency with Granite 4 Vision and Molmo2 via CUDA graph support—ideal for real-time vision-language agents.  
- **RL and agent systems** will benefit from upcoming **live reconfiguration** and **adaptive admission logic** ([Issue #68546](https://github.com/vllm-project/vllm/issues/68546)), enabling dynamic batch tuning under KV pressure.  
- Avoid `--trust-remote-code` for Qwen4 once native tokenizer lands ([Issue #72851](https://github.com/vllm-project/vllm/issues/72851)).  
- For production deployments, monitor **KV offloading reliability** and **external load failure policies**—new features like `repair` mode ([Issue #65172](https://github.com/vllm-project/vllm/issues/65172)) will reduce costly replays.  
- **Rust frontend adoption** is accelerating ([Issue #72875](https://github.com/vllm-project/vllm/issues/72875)): expect lower-latency, higher-throughput inference with safer memory management in future versions.

---  
*Digest compiled from GitHub activity (2026-12-23). Source: [vllm-project/vllm](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang Digest – 2026-12-23

---

### **1. Today's Highlights**  
SGLang v1.0.1 marks a major milestone with over **2,250 PRs merged by 485 contributors**, signaling strong community momentum ahead of the 2027 roadmap. Key focus areas include **NPU (Ascend) acceleration**, **speculative decoding improvements**, and **critical stability fixes for CI/CD and memory safety**. The release also introduces **Qwen4-35B-A3B** and **Mistral-Large-4** support with full VLM capabilities.

---

### **2. Releases & Breaking Changes**  
- **v1.0.1**: Official release with extensive bug fixes, performance gains, and new model integrations.  
  🔗 [GitHub Release](https://github.com/sgl-project/sglang/releases/tag/v1.0.1)  
- No breaking API changes reported in this release cycle. Existing `sglang.api.v1` interface remains stable.

---

### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B** (FP8/BF16, MTP/Non-MTP): Full Day-0 support on **Ascend 950 (`arch35`)** and **Ascend 910B (`arch22`)** via NPU-specific optimizations.  
  🔗 [Cookbook: Qwen4-35B-A3B](https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B)  
- **Mistral-Large-4**: Added as a supported LLM/VLM model with full serving stack integration.  
- **Cambricon MLU Backend**: Roadmap initiated (#45615), with initial feature tracking underway.  
- **Intel Xeon CPU**: First-stage support for **Nemotron-H models** now enabled via CPU kernels (#48308).  

---

### **4. Performance & Optimization**  
- **DeepSeek-V4.1 Flash-1214**: Interleaved KV layout opt-in on SM90 increases decode pool capacity by **+83.96%** (from ~6M to ~11.1M logical tokens).  
  🔗 [PR #60556](https://github.com/sgl-project/sglang/pull/60556)  
- **Nemotron-Decision**: Shared full-state KV pages across FA4 reads reduce row overhead from 235K to near-zero per tensor.  
  🔗 [PR #60574](https://github.com/sgl-project/sglang/pull/60574)  
- **Mamba Prefill Kernel**: Filled GPU occupancy in `LFM3 gated conv prefill` by optimizing CTA utilization—improves throughput for small prefills.  
  🔗 [PR #60623](https://github.com/sgl-project/sglang/pull/60623)  
- **FlashInfer Optimizations**: Persistent top-k reduce used in MegaMoE decode eliminates latency overhead from static grid launches.  
  🔗 [PR #39832](https://github.com/sgl-project/sglang/pull/39832)  

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|--------|------|-------------|------------|
| ⚠️ High | [#60683](https://github.com/sgl-project/sglang/issues/60683) | `bmm_cpu` does not validate output third dimension → potential memory corruption | Open |
| ⚠️ High | [#60680](https://github.com/sgl-project/sglang/issues/60680) | `store_cache_cpu` writes into zero-page KV cache → silent data corruption risk | Open |
| ⚠️ High | [#60084](https://github.com/sgl-project/sglang/issues/60084) | Unsynchronized STAGING_REQ handler vs room teardown → `decode_thread` crashes & deadlocks | Open |
| ⚠️ Medium | [#57059](https://github.com/sgl-project/sglang/issues/57059) | Scheduler AssertionError during echo+logprobs batch → OOM under load | Open |
| ⚠️ Medium | [#56249](https://github.com/sgl-project/sglang/issues/56249) | `/v1/completions` with `echo=true, logprobs=N` on 2.9K prompt → OOM and server kill | Open |
| ⚠️ Low | [#58440](https://github.com/sgl-project/sglang/issues/58440) | BOS-sensitive short-context collapse in DeepSeek-V4.1-Flash-1214 → regression in token distribution | Opt-in mitigation available |

> **Note**: Flaky tests and CI failures remain high (555 comments on #42752), with 19 flaky, 1 broken, and 969 recently fixed tests tracked in #17050.

---

### **6. What This Means for Application Developers**  
- **Build agents with confidence**: Adaptive speculative decoding roadmap (#23705) enables dynamic optimization for agentic workloads—expect smarter draft/verify behavior soon.  
- **Scale efficiently on NPU**: Ascend 950/910B support for Qwen4-35B-A3B is production-ready; use `--npu-arch arch35` and HiSparse offload for best results.  
- **Avoid memory bugs**: Avoid `bmm_cpu` / `store_cache_cpu` paths until fixes land. Use `--kv-cache-dtype bf16` instead of `nvfp4` if speculative decoding is needed.  
- **Monitor long prompts**: Be cautious with `echo=true, logprobs=N` on long inputs—this can crash servers. Use streaming + chunked batching to avoid OOMs.  
- **Prepare for CPU backends**: Nemotron-H on Xeon and DFLASH speculative decoding on CPU are now viable options—ideal for low-latency edge inference.  

👉 **Actionable Tip**: Use `sglang.api.v1` with loopback mode enabled via #55024 for internal gateway testing.  
🔗 [Feature Request: sgl-router loopback](https://github.com/sgl-project/sglang/issues/55024)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The latest round of updates centers on **Vulkan backend improvements**, including native FP8 KV Flash Attention support and optimizations for Intel B70 and AMD RDNA1 GPUs. Significant performance gains are emerging in CUDA and HIP backends through kernel specialization for Turing and RDNA3 architectures, while critical stability fixes address MoE cache allocation failures and Flash Attention correctness issues across multiple platforms.

---

### **2. Releases & Breaking Changes**  
No new tagged releases were published today. However, the following **non-breaking but impactful changes** were merged:

- **FP8 KV Flash Attention (Vulkan)**: Native FP8 acceleration is now supported on compatible devices via `#35377` — enables faster inference for models using FP8 quantized keys/values. [PR #35377](https://github.com/ggml-org/llama.cpp/pull/35377)
- **CUDA: Few-row MMQ for Turing**: Enables optimized eight-column K-quant matmuls on SM75 (Turing) GPUs with shared-memory staging, improving throughput for Q4_K/Q5_K/Q6_K models. [PR #35643](https://github.com/ggml-org/llama.cpp/pull/35643)
- **DFlash Target Feature Gathering**: Fixes prefill latency regression when using DFlash draft models across different GPUs by gathering target device features directly instead of relying on host copies. [PR #35642](https://github.com/ggml-org/llama.cpp/pull/35642)

> ✅ *Note: These changes may require recompilation or updated model metadata for optimal results.*

---

### **3. New Model & Hardware Support**  
- **FP8 KV Flash Attention (Vulkan)**: Added support for FP8 quantized key/value tensors in Flash Attention, particularly beneficial for models like Qwen4-35B-A3B using `--flash-attn` with `fp8` kernels.
- **HGGC Backend (CUDA)**: A new HGGC backend has been added, leveraging existing multi-vendor infrastructure to support Alibaba’s HGGC hardware via ACBLAS and runtime integration. [PR #34899](https://github.com/ggml-org/llama.cpp/pull/34899)
- **SenseNova Loop Architecture**: Official support added for SenseNova Loop models via `#32588`, enabling use of loop-based attention patterns in llama.cpp. [PR #32588](https://github.com/ggml-org/llama.cpp/pull/32588)
- **Hexagon Backend Improvements**: Enhanced precision in GDN F16 output path improves accuracy for Qwen3.6-35B-A3B under `--hex-oplower 1`. [PR #34902](https://github.com/ggml-org/llama.cpp/pull/34902)

---

### **4. Performance & Optimization**  
- **Vulkan (Intel B70)**: Optimized Flash Attention path reduces spilling and tile overhead; benchmarks show up to **~15% improvement** in prompt processing latency. [PR #35083](https://github.com/ggml-org/llama.cpp/pull/35083)
- **HIP (RDNA3)**: Reuse of NVFP4 weight decoding across unrolled columns improves efficiency in MMVQ kernels. [PR #35594](https://github.com/ggml-org/llama.cpp/pull/35594)
- **OpenCL (Adreno 850)**: Perf-opt for IQ MoE on Adreno 850 improves GEMM and MUL_MAT_ID execution speed by reducing memory stalls and optimizing row grouping. [PR #35589](https://github.com/ggml-org/llama.cpp/pull/35589)
- **CPU (SVE128/NEON)**: Fixed mismatch between SVE and NEON q4_K/q8_K dot products by aligning fused multiply-add ordering — ensures bit-identical results across ARM platforms. [PR #33543](https://github.com/ggml-org/llama.cpp/pull/33543)

> 📈 *Overall, these optimizations suggest a ~10–20% average gain in prefill throughput on mid-tier GPUs and mobile SoCs.*

---

### **5. Stability & Regressions**  
Critical stability issues reported today include:

| Issue | Severity | Affected Platform | Status | Fix PR |
|------|----------|-------------------|--------|--------|
| `#35067`: Vulkan coopmat1 FLASH_ATTN_EXT flip path returns `-FLT_MAX` for partial KV tiles | ⚠️ High | AMD RDNA1/Radeon 4070 SUPER | Open | ❌ No fix yet |
| `#34753`: `dequant_cache` regression in Vulkan causes **-5% to -9% prefill slowdown** on AMD RDNA1 | ⚠️ Medium | AMD RX 5700 XT / Radeon 680M | Open | ❌ No fix yet |
| `#33882`: Garbled output on gfx1152 (Radeon 860M) with Qwen4-35B-A3B-Q4_K_M | 🔴 Critical | AMD GPU (HIP) | Closed | ❌ Not resolved |
| `#31068`: SYCL XMX-ESIMD path slows MoE prompt processing by **~35%** on Arc Pro B70 | ⚠️ Medium | Intel Arc B70 (Xe2) | Open | ❌ No fix yet |

> 💡 *Developers using AMD RDNA1 (gfx101x), Intel Arc B70, or FP8-enabled models should test with `--no-dequant-cache` or disable `coopmat1` paths temporarily until fixes land.*

---

### **6. What This Means for Application Developers**  
- **Use FP8 with caution**: While FP8 KV Flash Attention is now available, it remains experimental on non-RTX 50xx hardware. Use `--flash-attn` only if you have verified compatibility via `--debug`.
- **Leverage DFlash with cross-GPU setups**: The fix in `#35642` enables efficient draft-to-target inference across heterogeneous devices without performance penalties.
- **Avoid `dequant_cache` on older AMD Vulkan drivers**: If experiencing slow prefill on RDNA1 cards, explicitly disable via `--no-dequant-cache` until `#34753` is patched.
- **Optimize for mobile and edge**: With improved OpenCL/Adreno support and Hexagon precision fixes, llama.cpp is becoming viable for on-device LLM apps targeting Snapdragon 8 Gen 2+ and Apple Silicon.
- **Monitor regressions in CI**: Several open bugs affect core inference quality (NaNs, garbled outputs). For production deployments, pin to stable builds from `v1.1.1` or earlier until `#35067` and `#34753` are resolved.

> 🔗 **Recommended Action**: Review your deployment stack against [GitHub Issues #35067](https://github.com/ggml-org/llama.cpp/issues/35067), [#34753](https://github.com/ggml-org/llama.cpp/issues/34753), and [PR #35642](https://github.com/ggml-org/llama.cpp/pull/35642) before upgrading.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with critical fixes for tool call parsing and context handling in `gemma4` and `qwen4` models, particularly around JSON schema preservation and DFlash2 prefix cache behavior. Notably, PRs #20826 and #20822 address long-standing issues in Glimmer and gemma4 renderers, improving reliability for agent workflows. Meanwhile, Windows UX improvements (PR #20824) resolve persistent console flash issues when opening the Apps tab.

---

### **2. Releases & Breaking Changes**  
None reported in the last 24 hours. No new releases or breaking API/config changes were published.

---

### **3. New Model & Hardware Support**  
- **Model**: `mistral-5-nano` is now officially supported on Ollama Cloud (Issue #20793), though its documentation still misrepresents image input capability (Issue #20782).  
- **Hardware**: RTX 5060 Laptop (Blackwell) GPU users face CUDA crashes due to `fattn-mma-f16.cuh` kernel issues (Issue #20655), indicating incomplete support for next-gen architectures.  
- **Backend**: ROCm/CUDA iGPU users report `use_mmap: true` being ignored (Issue #20751), forcing `--load-mode dio` and risking memory bloat on large models.

---

### **4. Performance & Optimization**  
- **Throughput Drop**: Concurrent requests (>3) with non-contiguous slots cause ~43% decode throughput loss due to fragmented KV cache (Issue #20398). Suggested fix: enable `--kv-unified` by default when `OLLAMA_NUM_PARALLEL > 1`.  
- **DFlash2 Cache Invalidation**: Once a conversation exceeds the draft model’s sliding window (~2k tokens), any minor change triggers full prompt re-prefill (Issue #20517). PR #20828 aims to restore matching snapshots under such conditions.  
- **Test Speedup**: CI Go tests reduced from ~15 minutes to ~6.5 minutes via PR #20730, accelerating development cycles.

---

### **5. Stability & Regressions**  
| Severity | Issue | Impact | Fix Status |
|--------|------|-------|-----------|
| 🔴 High | CUDA crash in `fattn-mma-f16.cuh` on RTX 5060 Laptop (Issue #20655) | System instability; `OLLAMA_FLASH_ATTENTION=0` ineffective | ❌ Pending |
| 🔴 High | `gemma4` drops `pattern`, `enum`, and `description` in tool schemas (Issue #20580) | Tool-call failures due to missing validation constraints | ✅ PR #20822 merged |
| 🟡 Medium | `inferhunt` collates `ToolCalls` incorrectly across assistant turns (Issue #20462) | Agent logic corruption during multi-turn reasoning | ⚠️ PR #20826 pending |
| 🟡 Medium | MLX runner: garbled context under concurrency (Issue #20402) | Incorrect responses with `OLLAMA_NUM_PARALLEL=4` | ⚠️ PR #20828 addressing root cause |
| 🟡 Medium | `web_fetch` uses remote Ollama service instead of local rendering (Issue #20788) | Privacy/latency concerns for sensitive URLs | ⚠️ Feature request only |

---

### **6. What This Means for Application Developers**  
- **Use caution with `gemma4` and `qwen4`** in production agents: ensure tool schemas include `pattern`, `enum`, and `description`—these are currently dropped unless explicitly rendered via PR #20822.  
- **Avoid `OLLAMA_NUM_PARALLEL > 1` on MLX runners** until PR #20828 lands, as concurrent requests risk corrupted context.  
- **Disable Flash Attention on Blackwell GPUs** (`RTX 5060`) via `OLLAMA_FLASH_ATTENTION=0` — but be aware this may not fully mitigate CUDA crashes (Issue #20655).  
- **Leverage `ollama run -x`** for agent workflows: it now recommends models based on available RAM (PR #20651) and supports native Agent Client Protocol over stdio (PR #20815).  
- **Expect stricter error codes** in `/v1/responses`: `context_length_exceeded` will now be surfaced correctly (PR #20515), enabling better client-side retry logic.

> 🔗 [GitHub Issues](https://github.com/ollama/ollama/issues) | [PRs](https://github.com/ollama/ollama/pulls)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-23**

---

### **1. Today's Highlights**  
The latest release, **v1.115.0**, introduces critical fixes for memory leaks and CPU usage regression in the proxy (Issue #59919), while also enhancing security and observability—particularly around MCP gateway token handling and logging redaction. Key PRs include improved time-to-first-token tracking in streaming responses (PR #60801) and better cost accounting for chat completions (PR #59374).

---

### **2. Releases & Breaking Changes**  
- **v1.115.0** released with verified Docker image signature via cosign:  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.115.0
  ```
  - No breaking API changes reported, but users should review migration notes for `DualCache` TTL behavior (see PR #60676).
  - The fix for `default_redis_ttl` not being applied to Redis writes is now live—ensure config consistency if relying on long-lived cache entries.

> 🔗 [GitHub Release v1.115.0](https://github.com/BerriAI/litellm/releases/tag/v1.115.0)

---

### **3. New Model & Hardware Support**  
No new models or hardware backends added today. However:
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**: Support for `count_tokens` now properly mapped after PR #60296 fixed missing `token_count_model` entries in cost map.
- **DeepInfra**: Parameters like `seed`, `logprobs`, and `user` are now correctly rejected with proper error messages (PR #56702), improving client-side validation.
- **Vertex AI Gemini Transcribe 1**: Custom vocabulary support via `customVocabulary` is now available through `/v1/audio/transcriptions` (PR #59403).

> 🔗 [Issue #60296](https://github.com/BerriAI/litellm/issues/60296) | 🔗 [PR #59403](https://github.com/BerriAI/litellm/pull/59403)

---

### **4. Performance & Optimization**  
- **Time-to-First-Token (TTFB)**: Now recorded at first real token arrival, not on empty keepalive chunks (PR #60801). Fixes misleading Prometheus metrics where a 38-second thinking phase showed ~2 seconds latency.
- **Token Counting Accuracy**: Fixed incorrect token counts for **DeepSeek R1 and R1-0528** by switching from cl100k_base to DeepSeek’s native tokenizer (PR #60331). Previously overestimated Chinese prompt tokens by ~1.8x.
- **Model List Lookup**: Team model tagging performance improved from ~25ms per lookup to single-pass retrieval (PR #59637), reducing overhead for teams with thousands of tagged models.

> 🔗 [PR #60801](https://github.com/BerriAI/litellm/pull/60801) | 🔗 [PR #60331](https://github.com/BerriAI/litellm/pull/60331) | 🔗 [PR #59637](https://github.com/BerriAI/litellm/pull/59637)

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| Proxy CPU usage increased by **+46%** from v1.105.1 to v1.114.1 under identical load (Issue #59919) | ⚠️ High | Open | In progress |
| Every open `/mcp` session retains deep copies of all MCP server configs in memory (Issue #60553) | ⚠️ High | Open | Not yet fixed |
| `function.strict: true` silently dropped when sending tools to Anthropic (Issue #51230) | ⚠️ Medium | Closed | ✅ Fixed |
| `count_tokens` returns 404 for Bedrock Claude Fable 5.1/5.2, etc. (Issue #60296) | ⚠️ Medium | Closed | ✅ Fixed |
| Streamed chat with fixed cost margin returns only fixed amount in `x-litellm-response-cost` (Issue #46364) | ⚠️ Medium | Open | In progress |

> 🔗 [Issue #59919](https://github.com/BerriAI/litellm/issues/59919) | 🔗 [Issue #60553](https://github.com/BerriAI/litellm/issues/60553)

---

### **6. What This Means for Application Developers**  
- **Avoid CPU bloat**: If you're using v1.105.1 → v1.114.1+, monitor proxy CPU usage closely; consider pinning to v1.115.0 or earlier until #59919 is resolved.
- **Security & Observability**: Be cautious with MCP integrations—unrestricted memory retention in sessions can lead to OOMs under high concurrency. Use role-based access controls (newly enhanced via PRs #59977, #59978).
- **Cost Accuracy**: Ensure your spend logs reflect actual usage—PR #59374 ensures chat output tokens are now counted in logs and batches.
- **Tooling & Validation**: Expect stricter parameter rejection for providers like DeepInfra and Gradient AI (e.g., `seed`, `tools`). Handle `UnsupportedParamsError` gracefully in clients.
- **Streaming Reliability**: With TTFB now accurately measured, monitoring and alerting on real user-perceived latency will improve significantly.

> 📌 Pro Tip: Use `set_verbose=True` cautiously—PR #34705 highlights that raw API keys and control chars may be logged without sanitization.

---  
*Digest generated: 2026-12-23 | Source: [BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-23**

#### **1. Today's Highlights**  
The Unsloth team has made significant strides in stability and performance across AMD ROCm, Intel Vulkan, and Apple MLX backends, with multiple PRs focused on eliminating startup delays, fixing non-finite logits crashes, and improving memory management. Key improvements include faster image generation on Radeon AI PRO R9700 (15% gain), reduced latency for INT8 inference on Tesla T4, and robust handling of large context loads—even when system RAM is constrained.

#### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the past 24 hours.*  
Latest stable version remains `0.1.940-beta` (as of `2026.12.22`). No migration notes or config-breaking updates reported.

#### **3. New Model & Hardware Support**  
- **AMD ROCm (gfx1201)**: Full support confirmed for Qwen4-35B-A3B and MiniMax-H3-Image models; recent fixes resolve non-finite logits and prompt processing regressions.  
- **Intel Arc A770 (Vulkan)**: Reproducible inference failure fixed via PR #25171 (resolves crash during vision decoding).  
- **Apple MLX (arm64)**: Improved context handling for long prompts (PR #25179); now leverages available memory more efficiently.  
- **NVIDIA FP8 (RTX 40/50 series)**: LoRA support restored for streaming quantized models (PR #25174).

#### **4. Performance & Optimization**  
- **Qwen4-35B-A3B**: Prompt processing speed improved by **12–16% on Mac** with sufficient RAM (PR #25179).  
- **MiniMax-H3-Image**: **15% faster inference on Radeon AI PRO R9700 (gfx1201)** due to optimized attention kernel selection (PR #25176).  
- **INT8 Inference (Tesla T4)**: Eliminated 3.5s delay between image generations (PR #25168).  
- **System RAM Planning**: Prevents out-of-memory crashes on CPU-only builds by respecting system limits (PR #25173).  
- **Flash Attention Testing**: Now cached per GPU type—no longer rechecked at every startup (PR #25167).  

#### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR | Notes |
|---------|------|--------|--------|-------|
| Critical | Non-finite logits on Qwen4-35B-A3B (ROCm gfx1201) | Open (#24619) | N/A | Affects R9700 and RX 7900 series; linked to speculative decoding and MTP reports |
| High | Crash on Windows/ROCm after ~100 tokens (Inkling-2-Mini-GGUF) | Closed (#20480) | N/A | Fixed in `2026.11.1`, but users still report instability |
| High | `llama-server` crash during vision decode under 2-GPU split (ROCm gfx1100) | Open (#24663) | N/A | Regression from context-checkpoint rollback; GGML_ASSERT failure |
| Medium | `generate(..., past_key_values=prefix_cache)` fails with transformers 5.24+ | Open (#24843) | N/A | Regression of #497; affects Llama/Qwen3/Mistral |
| Medium | Desktop app freezes at splash screen (WebKit renderer) | Open (#24580) | N/A | Reported on Ubuntu + CUDA |
| Low | UI warning leaves non-n00b users confused | Open (#25016) | N/A | Minor UX issue |

> ✅ **Fixes in progress**: Multiple PRs address memory estimation errors (e.g., Metal overestimation in #24685) and stale weight loading in MoE models (#24824).

#### **6. What This Means for Application Developers**  
- **For GPU-heavy inference apps**: Prioritize ROCm and Vulkan builds for AMD/Intel hardware—recent optimizations unlock up to **15% faster image generation** and eliminate startup stalls.  
- **When using LoRAs or large contexts**: Avoid `--fit-target` defaults on AMD GPUs; manually tune to avoid excessive VRAM use (see #24637).  
- **Fine-tuning workflows**: Gradient checkpointing now retries steps that fail due to OOM (PR #25180), increasing training resilience on low-memory cards like RTX 2080 Ti.  
- **Model hosting services**: Use `unsloth studio` with caution on systems with limited RAM—auto-sizing can cause crashes if no GPU backend is available (PR #25173).  
- **Custom model integration**: Image tools now respect local file paths and skip redundant Hugging Face checks (PR #25170), reducing load time by up to 7 requests per model.

👉 **Recommended Actions**:  
- Update to `0.1.940-beta` for latest stability fixes.  
- Monitor [PR #25167](https://github.com/unslothai/unsloth/pull/25167) for flash attention caching improvements.  
- Test critical workloads on ROCm gfx1201/gfx1100 before deployment—non-finite logits remain a known risk.

---  
*Digest compiled from GitHub data: [unslothai/unsloth](https://github.com/unslothai/unsloth)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*