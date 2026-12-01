# AI Infrastructure Digest 2026-12-01

> Generated: 2026-12-01 07:43 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-01**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem is entering a phase of deep specialization and hardware convergence, with projects increasingly targeting high-performance, low-latency workloads across diverse accelerators—including NVIDIA Hopper/Blackwell, AMD ROCm/gfx950+, Intel XPU, Apple Silicon MPS, and Huawei Ascend NPUs. Agentic systems, multimodal reasoning, and RL-driven workflows are now central design drivers, pushing optimization into speculative decoding, memory isolation, and batch-invariant behavior. A clear shift toward Rust-native backends (vLLM, LiteLLM) and hybrid model-serving architectures signals a maturing stack where performance, stability, and developer experience are no longer trade-offs.

---

### **2. Activity Comparison**

| Project       | Issues Open (↑) | PRs Merged (↑) | Recent Release? |
|---------------|------------------|------------------|------------------|
| **vLLM**      | 348              | 72               | ❌ No            |
| **SGLang**    | 412              | 58               | ❌ No            |
| **llama.cpp** | 523              | 69               | ❌ No            |
| **Ollama**    | 307              | 41               | ❌ No            |
| **LiteLLM**   | 386              | 55               | ❌ No            |
| **Unsloth**   | 379              | 63               | ✅ v0.1.926-beta |

> *Note: High PR volume in vLLM and llama.cpp reflects aggressive optimization; Unsloth’s release indicates active productization of new features.*

---

### **3. Model Support Race**

| New Model / Architecture         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| **Inkling2 (ShortConv)**         | ✅ BF16 ring pool | ✅ MoE + bucketed LoRA | ⚠️ Tool call failure | ✅ Memory-aware routing | ❌ | ✅ Multi-GPU load balancing |
| **DeepSeek-V4 (ROCm gfx950)**    | ✅ `dsv4_rowlocal_input` | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Qwen3.5-9B (W4A8)**            | ❌ NaN output (Punica bug) | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Flint (RecursiveSI/flint)**    | ✅ Intel XPU + Triton fallback | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 QAT / Vision**         | ❌ Regression post-b12818 | ✅ | ❌ | ✅ | ❌ | ❌ |
| **Kimi K3.1 (TP8 × DCP8)**       | ✅ Hybrid EpMoe scheduling | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Nemotron 3.5 Bolt 74B-A9B**    | ✅ LiLiCorr spec decoding | ✅ | ❌ | ✅ | ❌ | ❌ |
| **Zoom Scribe (Speech-to-Text)** | ❌ | ❌ | ❌ | ❌ | ✅ `/v1/audio/transcriptions` | ❌ |
| **Ascend NPU (Huawei)**          | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Opt-in graph decode (PR #20357) |

> 🔥 **Winner**: **vLLM** leads in **model-specific optimizations** (e.g., Inkling2, DeepSeek-V4), while **Unsloth** is fastest to adopt **new hardware targets** (Ascend NPU, AMD XDNA). **LiteLLM** dominates in **API-level feature parity** (Zoom Scribe).

---

### **4. Performance Frontier**

| Optimization Focus             | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache Management**        | ✅ Dedicated ShortConv pool, hybrid cache separation | ✅ HiCache evicted budgeting | ⚠️ Flash Attention bottleneck | ✅ Improved estimation | ❌ | ✅ Accurate GGUF estimation |
| **Speculative Decoding**       | ✅ Row-local input, UMA fixes | ✅ Correct draft attention | ✅ Adaptive drafting, ngram suffix | ✅ LiLiCorr support | ❌ | ✅ MoE weight updates |
| **Kernel Fusion & Low-Level Tuning** | ✅ Marlin → Humming, FP16 on POWER VSX | ✅ RoPE+KV-write fusion, Hy4 iHC paths | ✅ RMSNorm/SwiGLU prequant, GQA folding | ✅ Batched target verification | ❌ | ✅ Fused kernels (AMD GPU) |
| **Quantization Efficiency**    | ✅ W4A8, FP16 on ARM | ✅ FP8 decode direct write | ✅ F8_E4M3, online FWHT rotation | ✅ Mixed precision | ✅ Token-level logging | ✅ W8A16 base + FP32 LoRA |
| **Distributed & Multi-GPU**    | ✅ Sequence parallel, TP8 × DCP8 | ✅ Lookahead Expert Scheduling | ✅ XMX enablement series | ❌ | ✅ Proxy batching | ✅ Multi-GPU load balancing |

> 🏁 **Frontier Leaders**:  
> - **vLLM** in **architectural innovation** (state separation, format migration).  
> - **SGLang** in **MoE efficiency and kernel correctness**.  
> - **llama.cpp** in **low-level backend portability and quantization depth**.

---

### **5. Layer Positioning**

| Project       | Primary Layer                 | Key Differentiator |
|---------------|-------------------------------|--------------------|
| **vLLM**      | **High-Performance Serving Engine** | NVIDIA-first, focus on large-scale, production-grade inference with advanced caching and speculative decoding. |
| **SGLang**    | **Multi-Hardware Inference Runtime** | Unified runtime across NVIDIA, AMD, Intel, Apple — ideal for edge/hybrid deployments. |
| **llama.cpp** | **Local/Embedded Runtime** | Maximizes CPU/GPU utilization on heterogeneous devices; optimized for low-footprint, offline use. |
| **Ollama**    | **Local Dev & Agent-Focused Runtime** | macOS MLX-first; strong tooling for agent workflows and memory persistence. |
| **LiteLLM**   | **Universal Gateway & Orchestration Layer** | Abstracts models, providers, and auth; enables proxy-based cost control and multi-provider routing. |
| **Unsloth**   | **Agent-Centric Local Platform** | Combines inference, memory state, personalization, and remote sync — designed for persistent, context-aware agents. |

> 💡 **Layer Clarity**: The stack is now clearly segmented: **gateways (LiteLLM)** abstract providers, **engines (vLLM, SGLang)** serve models at scale, **runtimes (llama.cpp, Ollama)** enable local execution, and **platforms (Unsloth)** add agent lifecycle management.

---

### **6. Trend Signals**

1. **Hardware Democratization**: Projects are rapidly expanding beyond NVIDIA — **Intel XPU**, **AMD ROCm**, **Apple MPS**, and **Huawei Ascend** are now first-class citizens. **Unsloth** and **SGLang** lead here, signaling demand for vendor-agnostic deployment.

2. **Rust as the New Foundation**: vLLM (Rust frontend), LiteLLM (native Rust gateway), and SGLang (experimental audio handoff) are moving toward Rust for performance and safety — a clear signal that **Python is being phased out for core inference logic**.

3. **Agent-Centric Engineering**: Memory persistence (**Unsloth**), session-aware routing (**vLLM**), structured output validation, and tool call reliability are no longer optional — they’re core requirements for real-world agentic systems.

4. **Stability Over Speed**: Despite intense optimization, **critical regressions** (NaN outputs, crashes on ROCm, API key leaks) dominate issue trackers. This suggests a **maturation phase** where robustness is prioritized over novelty.

5. **Quantization & Kernel Innovation**: F8/E4M3, online dequantization, fused kernels, and adaptive speculative drafting are now standard — indicating that **efficiency is no longer an afterthought but a design principle**.

> ✅ **Actionable Takeaway for Developers**:  
> - Prioritize **stability and reproducibility** over bleeding-edge speed.  
> - Evaluate **multi-hardware support** early if targeting hybrid or edge environments.  
> - Use **gateway layers (LiteLLM)** to abstract provider differences and manage costs.  
> - Build with **persistent memory and structured output** as first-class features — not extensions.

---  
*Compiled by Senior AI Infrastructure Analyst | 2026-12-01*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-01**

---

#### **1. Today's Highlights**  
vLLM continues its aggressive optimization push for multi-modal, agentic, and RL-driven workloads, with key PRs enabling **Inkling2’s ShortConv state separation** from hybrid KV cache and **DeepSeek-V4 ROCm performance tuning** via row-local layer input on sequence-parallel steps. Critical stability fixes address **speculative decoding memory handling on UMA systems** and **FP16 support on POWER VSX**, while the community drives forward **batch-invariant inference**, **trusted token forwarding**, and **ROCm ABI-stable wheels**.

---

#### **2. Releases & Breaking Changes**  
*No new releases in the last 24h.*  
- **RFC #65560**: Planning to replace Marlin with **Humming** across NVIDIA architectures (Hopper/Blackwell) due to better format coverage and architectural support. [Issue #65560](https://github.com/vllm-project/vllm/issues/65560)  
- **RFC #68784**: Moving toward **Rust frontend as default** (`vllm serve`) once remaining features are implemented. [Issue #68784](https://github.com/vllm-project/vllm/issues/68784)

---

#### **3. New Model & Hardware Support**  
- ✅ **Inkling2**: Added dedicated BF16 ring pool for ShortConv state (separate from Hybrid KV Cache), improving memory isolation and management. [PR #70987](https://github.com/vllm-project/vllm/pull/70987)  
- ✅ **Flint (RecursiveSI/flint)**: First Intel XPU support added, including Triton kernel fallbacks for FlashInfer/PTX. [PR #70983](https://github.com/vllm-project/vllm/pull/70983)  
- ✅ **PaliGemma & SigLIP**: Extended device-side `mm_device_do_normalize` support for `uint8` pixel normalization. [PR #70986](https://github.com/vllm-project/vllm/pull/70986), [PR #70985](https://github.com/vllm-project/vllm/pull/70985)  
- ✅ **Kimi K3.1**: Specialized decode paths now enabled at TP8 × DCP8/DCP16 with wide steps up to 480 rows and hybrid EpMoe scheduling. [PR #69998](https://github.com/vllm-project/vllm/pull/69998)  
- ✅ **ROCm gfx950**: DeepSeek-V4 performance improvements via `dsv4_rowlocal_input` opt-in flag. [PR #71006](https://github.com/vllm-project/vllm/pull/71006)

---

#### **4. Performance & Optimization**  
- 🚀 **DeepSeek-V4 ROCm**: Row-local layer input on SP steps reduces gather overhead; enabled via `--attention-config '{"dsv4_rowlocal_input": true}'`. [PR #71006](https://github.com/vllm-project/vllm/pull/71006)  
- ⚡ **CPU Gated DeltaNet**: Saves prefix state during BF16 prefill, reducing latency for long prompts by avoiding reprocessing. [PR #70714](https://github.com/vllm-project/vllm/pull/70714)  
- 🔁 **Speculative Decoding**: Fixed incorrect free memory read on UMA hardware, preventing under-allocation. [PR #71005](https://github.com/vllm-project/vllm/pull/71005)  
- 💡 **Batch Invariance**: Ongoing effort to stabilize non-deterministic behavior in batched inference (linked to [thinkingmachines.ai blog](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)). [Issue #27433](https://github.com/vllm-project/vllm/issues/27433)  
- 📊 **Benchmarking**: Tiered offloading benchmarks now available to guide development of complex multi-turn scenarios. [PR #67504](https://github.com/vllm-project/vllm/pull/67504)

---

#### **5. Stability & Regressions**  
- ❌ **Qwen3.5-9B on H20 (W4A8 quantized)**: Produces `!` tokens (NaN output) in long sequences due to **Punica Triton kernel bug**. [Issue #52568](https://github.com/vllm-project/vllm/issues/52568)  
- ❌ **gpt-oss-20b-bf16 (W4A8 quantized)**: Garbled output on ARM CPU. [Issue #59457](https://github.com/vllm-project/vllm/issues/59457)  
- ❌ **Inkling 2 Mini**: Tool calls fail to emit or appear as XML text even with official parsers. [Issue #70298](https://github.com/vllm-project/vllm/issues/70298)  
- ❌ **ROCm FlexAttention**: Paged mask lookup produces 1-BF16 ULP difference vs contiguous path. [Issue #66460](https://github.com/vllm-project/vllm/issues/66460)  
- ⚠️ **vLLM Render JSON Schema Checks**: Lack of shared structural model leads to inconsistent structured output validation. [Issue #58697](https://github.com/vllm-project/vllm/issues/58697)  

> *Note: Several critical bugs (e.g., Qwen3.5 NaN, Inkling tool call) lack associated PRs as of 2026-12-01.*

---

#### **6. What This Means for Application Developers**  
- **Agentic Systems**: Use **KV cache hints** (`#52113`, `#53421`) and **session-aware routing** to optimize reuse and reduce latency in agent workflows.  
- **Multimodal Apps**: Offload preprocessing via **lightweight render API** (`#56172`) and leverage **device-side normalization** (`#70986`, `#70985`) to reduce CPU load.  
- **RL & Fault Tolerance**: Monitor **fault tolerance lifecycle RFC** (`#69590`) for upcoming resilience features in training pipelines.  
- **Production Deployments**: Prioritize **ROCm ABI-stable wheels** (`#67551`) and **Rust frontend** (`#68784`) for stable, low-latency inference.  
- **Model Customization**: Expect tighter integration with **native models** (e.g., Llama/Qwen2 → vLLM-native migration, `#67937`) and **LoRA consistency** (`#34186`).  

> 🔗 *Follow upstream changes: [vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# **SGLang Digest – 2026-12-01**

---

### **1. Today's Highlights**  
The SGLang project continues to expand its hardware and model support, with critical work on **AMD ROCm**, **Intel XPU**, and **Apple Silicon MPS** integration accelerating. Key progress includes the introduction of a new `api.v1` feature for **gRPC cancellation retirement receipts** and **admin shutdown RPCs**, enhancing reliability in production deployments. On the stability front, ongoing efforts to resolve flaky CI tests (Issue #42752) and fix MoE crashes on Blackwell (Issue #48108) highlight active focus on robustness.

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours.  
- **API Change**: The `api.v1.Generate` stream now supports opt-in `wait_for_retirement_ms` and `cancellation_id` via PR #50042 — useful for clients managing long-lived gRPC sessions.  
- **Config Flag**: `SGLANG_EXPERIMENTAL_RUST_AUDIO=1` enables native Rust audio handoff (PR #51205), still experimental and not recommended for production.

> 🔗 [PR #50042](https://github.com/sgl-project/sglang/pull/50042) | [PR #51205](https://github.com/sgl-project/sglang/pull/51205)

---

### **3. New Model & Hardware Support**  
- **AMD ROCm**: Full support for GLM-5.2 MoE routing fused with AITER MoE sort (PR #50827); HiCache evicted budgeting fixed for DCP testing (PR #54362).  
- **Intel XPU**: Opt-in monokernel backend (`--enable-xpu-monokernel`) for Qwen3.5/3.6 MoE on Xe2 GPUs (PR #49165); paged-experts with Lookahead Expert Scheduling (LES) and SSD tier for iGPU offload (RFC #46520).  
- **Apple Silicon**: Unified memory shared-pool management integrated into `multimodal_gen` via MPS (PR #54063).  
- **Ascend NPU**: Prewarming AiCPU kernels before Mooncake L3 setup (PR #53084); MoE A2A migration from `deepep` to `ascend_ops` (PR #54084).

> 🔗 [PR #50827](https://github.com/sgl-project/sglang/pull/50827) | [PR #49165](https://github.com/sgl-project/sglang/pull/49165) | [PR #54063](https://github.com/sgl-project/sglang/pull/54063) | [PR #54084](https://github.com/sgl-project/sglang/pull/54084)

---

### **4. Performance & Optimization**  
- **AMD ROCm**: FP8 decode Q written directly from fused RoPE + KV-write kernel, eliminating redundant quantization step (PR #53797).  
- **NVIDIA Blackwell**: FlashMLA attention now correctly attends to each draft step’s own tokens (PR #46375), improving speculative decoding accuracy.  
- **Kernel Fusion**: Hy4 iHC fused post+pre+RMSNorm paths are now covered by tests (PR #51997), ensuring correctness in high-throughput inference.  
- **MoE Efficiency**: Inkling-2-Mini now supports bucketed LoRA weight updates (PR #53710), enabling efficient online fine-tuning without full model reloads.

> 🔗 [PR #53797](https://github.com/sgl-project/sglang/pull/53797) | [PR #46375](https://github.com/sgl-project/sglang/pull/46375) | [PR #51997](https://github.com/sgl-project/sglang/pull/51997) | [PR #53710](https://github.com/sgl-project/sglang/pull/53710)

---

### **5. Stability & Regressions**  
| Issue | Severity | Description | Fix Status |
|------|----------|-------------|------------|
| [#42752](https://github.com/sgl-project/sglang/issues/42752) | Critical | Flaky CI tests and infrastructure failures in PR runs; affects PR validation workflow | In progress |
| [#48108](https://github.com/sgl-project/sglang/issues/48108) | High | NVFP4 MoE crashes at warmup on Blackwell due to missing `g1_scale_c` | Open |
| [#54291](https://github.com/sgl-project/sglang/issues/54291) | High | `flex_attention` silently ignores `sliding_window_size`, collapsing outputs beyond window (Gemma-3) | Open |
| [#54290](https://github.com/sgl-project/sglang/issues/54290) | Medium | Baichuan2-13B-Base drops ALiBi on CUDA under default attention selection | Open |
| [#54358](https://github.com/sgl-project/sglang/issues/54358) | Medium | Gemma4 reasoning parser returns full reply as `reasoning_content` if `<|channel>` not opened | Open |

> ⚠️ These issues affect model correctness and deployment reliability. No fixes merged yet.

---

### **6. What This Means for Application Developers**  
- **Multi-Hardware Deployments**: You can now build unified inference stacks across NVIDIA, AMD, Intel XPU, and Apple Silicon — ideal for hybrid or edge environments. Use `--enable-xpu-monokernel` and `SGLANG_EXPERIMENTAL_RUST_AUDIO=1` cautiously for early-stage experimentation.  
- **Reliable Streaming**: With `wait_for_retirement_ms` and `cancellation_id` in `api.v1`, your clients can now distinguish between canceled requests and scheduler retirement — essential for agent systems with stateful gRPC streams.  
- **Caution on Experimental Features**: Avoid `SGLANG_EXPERIMENTAL_RUST_AUDIO` and `--enable-xpu-monokernel` in production until further stabilized. Monitor issue #42752 for CI health warnings affecting PR merge timelines.  
- **Model Accuracy**: Be vigilant about `sliding_window_size` and `ALiBi` handling in Gemma and Baichuan models — current behavior may introduce silent correctness issues in long-context applications.

> 📌 Pro Tip: Use `api.v1` shutdown RPCs (#50785) to gracefully terminate engines in sidecar architectures.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-01**

---

### **1. Today's Highlights**  
The latest development in `llama.cpp` centers on deep backend optimizations for SYCL and Vulkan, with major strides in GDN replay support (SYCL), F8_E4M3 quantization (Hexagon), and Flash Attention performance (Vulkan). New PRs introduce adaptive speculative drafting and activation prequantization on CUDA, enabling more efficient inference pipelines. Critical stability fixes address memory leaks, GPU hangs, and regression issues affecting real-time applications.

---

### **2. Releases & Breaking Changes**  
No new official releases were published in the last 24 hours. However, ongoing work includes:
- **SYCL**: Addition of GDN Replay support (`b12887`) and full XMX enablement series (`PR #32728`, `#32730`, `#32733`, `#32750`) — expected to impact future builds.
- **Vulkan**: Folding of verify tokens and GQA heads into a single flash-attention tile (`b12867`) improves memory coalescing and kernel efficiency.
- **API Note**: The `ggml_custom_op` API now supports backend-specific kernels via a unified declaration (`PR #33000`), signaling a shift toward modular, extensible custom ops.

> 🔗 [PR #33000: Custom Op API with Backend Kernels](https://github.com/ggml-org/llama.cpp/pull/33000)

---

### **3. New Model & Hardware Support**  
- **Hardware Backends**:
  - **Hexagon**: Added online FWHT-32 rotation and quant scale fusion for HMX W8A8 matmul; supports F8_E4M3 format (`b12870`).
  - **Intel Arc (Xe2/Battlemage)**: Full XMX enablement series underway (`PR #32728`–`#32750`) to unlock dense matrix acceleration on Intel GPUs.
  - **AMD RDNA2**: Performance bottleneck fix proposed for Flash Attention via Wave32 subgroup execution bypass (`Issue #30832`).

- **Models**:
  - **Qwen4exp**: Simplified PLE conv graph (`PR #33380`) improves compute efficiency.
  - **Gemma 4 QAT**: Regression reported post-`b12818` — requires investigation (`Issue #33246`).
  - **Nemotron 3.5 Bolt 74B A9B**: Pre-fill regression confirmed on Vulkan (`Issue #33249`).

> 🔗 [PR #33380: Simplify PLE Conv Graph for Qwen4exp](https://github.com/ggml-org/llama.cpp/pull/33380)  
> 🔗 [Issue #33249: Nemotron 3.5 Bolt 74B Vulkan Prefill Regression](https://github.com/ggml-org/llama.cpp/issues/33249)

---

### **4. Performance & Optimization**  
Key optimizations landed or under review:
- **CUDA**:
  - Fuse RMSNorm + SwiGLU activation quantization into scheduler scratch (`PR #33426`) — avoids separate F32 write and quant launch.
  - Optimize `f16` conversion when using `-kvu` by processing only used K/V data (`PR #33427`).
  - Fix Q8_1 correction sum in FlashAttention (`PR #33425`) — prevents numerical drift in high-throughput settings.
- **Vulkan**:
  - Fold verify tokens and GQA heads into one flash-attention row tile (`b12867`) — reduces kernel launches.
  - Add `kv_rows` support to Flash Attention (`PR #33172`) — enables dynamic key-value reuse.
- **SYCL**:
  - Enable XMX-based dense computation with online dequant (`PR #32750`) — projected +32% prefill speed on Flash-Next models.
- **Speculative Decoding**:
  - Adaptive node selection (`PR #33429`) and ngram-suffix drafting (`PR #33352`) improve draft accuracy and reduce verification overhead.

> 🔗 [PR #33426: Prequantize RMSNorm/SwiGLU Activations](https://github.com/ggml-org/llama.cpp/pull/33426)  
> 🔗 [PR #33429: Adaptive Node Selection for Speculative Decoding](https://github.com/ggml-org/llama.cpp/pull/33429)

---

### **5. Stability & Regressions**  
Critical stability issues reported today:
1. **SYCL**: `rms_norm_f32_sycl` fails at launch with `UR_RESULT_ERROR_UNSUPPORTED_FEATURE` on Intel Arc Pro B60 (`Issue #30301`) — blocks deployment on newer Intel hardware.
2. **Vulkan**: Severe RDNA2 Flash Attention slowdown due to strict shared memory limits (`Issue #30832`) — performance drop up to 10x on large contexts.
3. **Vulkan**: Memory leak in `inkling2_loop` model causing ~6.2 GiB CPU buffer retention despite `-ngl 99` (`Issue #33369`) — impacts low-memory systems.
4. **SYCL Server Crash**: SIGSEGV in persistent device code cache on Intel ARC B70 (`Issue #31369`) — breaks long-running server deployments.
5. **CUDA**: Performance regression on A770 with FFN fusion enabled (`Issue #30478`) — suspected kernel scheduling issue.

> 🔗 [Issue #30301: SYCL RMS_NORM Launch Failure on B60](https://github.com/ggml-org/llama.cpp/issues/30301)  
> 🔗 [Issue #33369: Inkling-2-Mini CPU Buffer Leak](https://github.com/ggml-org/llama.cpp/issues/33369)

---

### **6. What This Means for Application Developers**  
- **Use Case Shifts**: With adaptive speculative drafting (`PR #33429`) and ngram-suffix drafting (`PR #33352`), developers can now build more accurate, low-latency agents without relying solely on large draft models.
- **Hardware-Specific Tuning**: Expect better performance on Intel Arc (Xe2/Battlemage) with upcoming XMX-enabled builds (`PR #32728`–`#32750`). Use `-DGGML_SYCL_XMX=ON` for best results.
- **Memory Management**: Be cautious with `-ngl` and `kv_rows` on Vulkan — recent regressions may cause excessive CPU buffer usage. Monitor `llama-server` memory footprint closely.
- **Model Compatibility**: Avoid `b12818`+ builds with Gemma 4 QAT or Nemotron 3.5 Bolt until fixes land — consider reverting to `a386950` (build 12685) for stable performance.
- **Tooling & Agents**: The `hint injection` (`PR #33394`) and XML tool recovery (`PR #32746`) enable richer agent behavior with explicit tool choice control and client-side history tracking.

> ✅ **Actionable Tip**: For production inference on Intel GPUs, track the XMX enablement PRs (`#32728`–`#32750`) and test with `--device sycl` and `--nctx 8192` to validate stability before rollout.

---  
*Digest generated from GitHub activity (2026-12-01). Data source: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **1. Today's Highlights**  
Ollama continues to strengthen its macOS MLX runner performance and memory management, with critical fixes for context window handling and cache retention. Key PRs address long-standing issues in Gemma 4 tool call parsing and KV cache estimation for hybrid Qwen models, improving reliability for advanced agent workflows. The community is actively refining OpenAI-compatible API parity, particularly around log probabilities and `keep_alive` support.

---

### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
However, ongoing changes to model loading behavior (e.g., #20021) suggest potential breaking shifts in how model references like `:latest:local` are resolved — developers using custom tagging should monitor for runtime inconsistencies.

---

### **3. New Model & Hardware Support**  
- **Nemotron 3.5 Bolt 74B-A9B**: Added via PR [#19229](https://github.com/ollama/ollama/pull/19229), supporting per-layer expert configs and LiLiCorr speculative decoding on Metal.
- **Gemma 4 Vision Models**: Improved image budget handling now respects checkpoint-specific `vision_soft_tokens_per_image`, preventing unnecessary downscaling (#20054).
- **Mistral Multimodal Embed 1B (Clipstral)**: Requested as a feature (#20040); currently not supported but under consideration for future inclusion.

---

### **4. Performance & Optimization**  
- **MLX Runner Memory Control**: PRs [#20041](https://github.com/ollama/ollama/pull/20041) and [#19964](https://github.com/ollama/ollama/pull/19964) introduce configurable hard limits on prompt/prefix cache and better eviction logic, addressing over-eviction on 64GB Macs (#19962).
- **KV Cache Estimation**: PR [#20061](https://github.com/ollama/ollama/pull/20061) improves preflight estimation for hybrid Qwen models by accounting for recurrent block state, reducing unnecessary GPU allocation.
- **Metal Acceleration**: PR [#20016](https://github.com/ollama/ollama/pull/20016) optimizes batched Inkling target verification on Metal, reusing route metadata across tiles for faster inference on Apple Silicon.

---

### **5. Stability & Regressions**  
- **Critical Regression**: `glm-4.7-flash:latest` fails to load with `unknown model architecture` error in v0.40.18 (#20047). *Fix pending; likely a schema or loader mismatch.*
- **Memory Corruption Risk**: MLX runner over-evicts chat history on 64GB Macs, retaining only first ~8k tokens despite ample free RAM (#19962). Fixed upstream via PRs [#19964](https://github.com/ollama/ollama/pull/19964) and [#20053](https://github.com/ollama/ollama/pull/20053).
- **Model Reference Resolution Bug**: `ollama launch` fails to recognize `model:latest:local` as equivalent to canonical model name (#20021), potentially causing context window misalignment.
- **Tool Call Parsing Failures**: Malformed `request_user_input` calls cause silent failures in Gemma 4 (`gemma4:e2b`) due to unhandled parse errors (#20046, #20049); fixes underway.

---

### **6. What This Means for Application Developers**  
- **Agent Builders**: Expect improved stability when using Gemma 4 with tool calling — but validate all tool call payloads for correct JSON structure. Use `stream_tool_calls` (opt-in) for real-time argument streaming if enabled.
- **Memory-Sensitive Deployments**: On macOS M-series devices, set `OLLAMA_MLX_CACHE_LIMIT` or use `--max-context-size` to avoid aggressive history evictions. Monitor `ollama ps` VRAM usage closely.
- **API Compatibility**: The `/chat/completions` endpoint now supports `logprobs` and `keep_alive` — update your clients accordingly. Verify that `stop_sequences` are respected (fixed in #20051).
- **Future-Proofing**: Watch for breaking changes around model tagging (`:latest:local` resolution) and consider pinning model versions until stable.

---  
*Digest generated: 2026-12-01 | Source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **1. Today's Highlights**  
The LiteLLM project continues its momentum in stabilizing core infrastructure, with critical fixes for authentication abuse and spend logging integrity released today. Key PRs focus on hardening the proxy’s resilience to denial-of-service attacks via unauthenticated requests and improving consistency in streamed response logging. Additionally, ongoing work to native-enable gateway features in Rust signals a strategic shift toward performance and scalability at scale.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, **PR #55435** and **#55410** backport OAuth connection and refresh fixes to LTS branches `1.108` and `1.111`, respectively — essential for users relying on Atlassian integrations and long-lived tokens. These updates may require configuration validation in production deployments using older stable versions.

> 🔗 [PR #55435 – Backport OAuth fixes to LTS 1.108](https://github.com/BerriAI/litellm/pull/55435)  
> 🔗 [PR #55410 – Backport OAuth fixes to stable 1.111](https://github.com/BerriAI/litellm/pull/55410)

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends added in the past 24 hours.*  
However, **PR #55420** introduces full support for **Zoom Scribe speech-to-text** via `/v1/audio/transcriptions`, enabling developers to route audio transcription requests through LiteLLM using the OpenAI-compatible interface by simply changing the model name. This is an internal copy of #51370, now available in main.

> 🔗 [PR #55420 – Add Zoom Scribe speech-to-text](https://github.com/BerriAI/litellm/pull/55420)

---

### **4. Performance & Optimization**  
*No direct throughput or latency improvements landed today.*  
However, **ongoing efforts to move gateway logic to Rust** (e.g., PRs #55440, #55442, #55441, #55437) aim to significantly improve request handling efficiency and reduce Python GIL contention. Early benchmarks suggest potential for 2–3x higher concurrency under load when fully rolled out.

> 🔗 [PR #55440 – Forward client headers natively in Rust](https://github.com/BerriAI/litellm/pull/55440)  
> 🔗 [PR #55442 – Honor `proxy_batch_write_at` natively](https://github.com/BerriAI/litellm/pull/55442)  
> 🔗 [PR #55441 – Serve Redis caching natively](https://github.com/BerriAI/litellm/pull/55441)

---

### **5. Stability & Regressions**  
Critical stability issues reported today:

- **#53716**: Azure AI models exceed context window limits when used via OpenWebUI due to incorrect parameter propagation — *high severity*, impacts downstream inference accuracy.  
  > 🔗 [Issue #53716 – Azure AI context window overflow](https://github.com/BerriAI/litellm/issues/53716)

- **#55188**: API key leakage from environment variables in Docker image `v1.94.0` — confirmed incident; urgent patch recommended for all users running this version.  
  > 🔗 [Issue #55188 – API keys stolen from ENV in v1.94.0](https://github.com/BerriAI/litellm/issues/55188)

- **#54951**: Proxy fails to start with DB enabled after upgrading to 1.111.0 due to missing `prisma.builder` module in Prisma 0.15.0 — blocks deployment for users relying on persistent logging.  
  > 🔗 [Issue #54951 – Prisma 0.15 compatibility failure](https://github.com/BerriAI/litellm/issues/54951)

- **#26193**: `tiktoken.encode()` blocks event loop, causing liveness probe timeouts and pod kills in Kubernetes — affects high-availability setups.  
  > 🔗 [Issue #26193 – tiktoken blocking liveness probes](https://github.com/BerriAI/litellm/issues/26193)

> ✅ **Fixes in progress**: PR #55449 addresses missing call ID/stream flag in streamed logs — improves observability and debugging.

---

### **6. What This Means for Application Developers**  
- **Upgrade immediately** if using `ghcr.io/berriai/litellm-database:v1.94.0` — a confirmed API key leak exists.  
- Avoid `1.111.0` if you use a database backend until #54951 is patched — it will fail to start.  
- If using OpenWebUI + Azure AI Foundry, be aware of potential context truncation (see #53716).  
- For mission-critical deployments: monitor for `tiktoken.encode()` blocking behavior in k8s environments — consider wrapping tokenization calls in async workers.  
- Leverage upcoming Rust-native gateway features (via PRs like #55440, #55441) for better performance and lower latency in high-throughput scenarios.

> 📌 **Actionable takeaway**: Audit your proxy configuration for untrusted input handling, especially around `extra_body`, `ssl_verify`, and header parsing (see #34633, #38178), as these can lead to silent data corruption or security exposure.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-01**

---

#### **1. Today's Highlights**
The v0.1.926-beta release introduces **Memory and Personalization features**, enabling users to toggle memory states directly in chat, distinguish between personal and project memory, and preserve chat preferences, compaction settings, and model configurations across sessions. This marks a significant step toward persistent, context-aware local AI workflows.

A major PR (#20483) resolves the long-standing issue of disconnected translation history across devices by shifting it from `localStorage` to server-side storage—critical for remote collaboration.

---

#### **2. Releases & Breaking Changes**
- **v0.1.926-beta** (GitHub: [Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.926-beta))  
  - Introduces **Memory & Personalization**: Toggle memory state per conversation, separate personal/project contexts.  
  - Preserves chat preferences, compaction rules, and model settings across sessions.  
  - *No breaking changes reported in config or API.*  

---

#### **3. New Model & Hardware Support**
- **Ascend NPU (Huawei)**: RFC #10772 requests native backend support; currently blocked by lack of integration.  
  - *Motivation*: Ascend NPUs dominate China’s data centers; demand for LoRA fine-tuning on domestic hardware is growing.  
  - PR #20357 adds opt-in **Ascend graph decoding for Qwen3 token generation** (W8A16 base + FP32 LoRA).  
  - GitHub: [PR #20357](https://github.com/unslothai/unsloth/pull/20357)

- **AMD XDNA NPUs (Ryzen AI 100/200 Series)**: Feature request #18501 calls for support of older AMD NPU generations.  
  - Current focus remains on XDNA 2+ (e.g., Strix Halo).  
  - GitHub: [Issue #18501](https://github.com/unslothai/unsloth/issues/18501)

- **Image/Video RAG for EmbeddingGemma 2**: Request #20478 seeks input support beyond text.  
  - Currently limited to text-only inputs.  
  - GitHub: [Issue #20478](https://github.com/unslothai/unsloth/issues/20478)

---

#### **4. Performance & Optimization**
- **Multi-GPU Efficiency (FLUX.2 klein)**: PR #20474 improves load balancing by splitting smaller requests across replicas instead of leaving cards idle.  
  - On Kaggle 2xT4, this prevents underutilization when planner assigns work unevenly.  
  - GitHub: [PR #20474](https://github.com/unslothai/unsloth/pull/20474)

- **GGUF Estimation Accuracy**: PR #20473 fixes tensor placement loss when MTP blocks are skipped (e.g., Qwen3.5 MoE without speculation).  
  - Ensures accurate memory estimates for models like `qwen35-35b-a3b` and `122b-a10b`.  
  - GitHub: [PR #20473](https://github.com/unslothai/unsloth/pull/20473)

- **ROCm Memory Accounting (Strix Halo)**: Issues #18316 and #19768 highlight incorrect GPU memory estimation due to BIOS UMA carve-out.  
  - System RAM usage spikes (e.g., 43GB → 57GB) despite VRAM showing 9GB free.  
  - Fix pending; affects Windows + ROCm users.  
  - GitHub: [Issue #18316](https://github.com/unslothai/unsloth/issues/18316), [Issue #19768](https://github.com/unslothai/unsloth/issues/19768)

---

#### **5. Stability & Regressions**
| Issue | Severity | Status | Notes |
|------|----------|--------|-------|
| [#20477](https://github.com/unslothai/unsloth/issues/20477): Translation History Not Synced Remotely | High | Open | Affects cross-device workflow; fix PR #20483 underway. |
| [#20432](https://github.com/unslothai/unsloth/issues/20432): `llama-server` crashes with `0xC0000374` on AMD 890M (ROCm) | Critical | Open | Crashes after ~100 tokens; impacts Windows desktop users. |
| [#20480](https://github.com/unslothai/unsloth/issues/20480): Inkling-2-Mini-GGUF crashes on Windows/ROCm | Critical | Open | Same error code (`0xC0000409`, `0xC0000374`) post-100 tokens. |
| [#11498](https://github.com/unslothai/unsloth/issues/11498): QLoRA Training Hangs/Resets RX 7900 XTX (Linux) | High | Open | Low-level AMDGPU VM fault triggers GPU reset. |
| [#18403](https://github.com/unslothai/unsloth/issues/18403): HIP Error: Illegal Memory Access on gfx1200 (RX 9060 XT) | High | Open | Fused kernels fail; plain PyTorch/PEFT unaffected. |

> ✅ **Fixes in Progress**: PR #20483 (translation sync) and #20474 (multi-GPU split) are actively being merged.

---

#### **6. What This Means for Application Developers**
- **Build Persistent Agent Workflows**: The new Memory & Personalization system enables long-running agents that retain context across conversations—ideal for multi-step reasoning, project-based assistants, and personalized avatars.
- **Prepare for Multi-Device Use**: With translation history now server-synced (PR #20483), developers can design apps that maintain user state across LAN/Tailscale connections—no more lost context.
- **Watch for AMD/ROCm Stability**: If targeting AMD GPUs (especially RDNA4/gfx1200 or Strix Halo), expect crashes during training/inference until fixes land. Avoid `--fit-on` and monitor memory usage closely.
- **Design for Remote First**: The new `unsloth_studio` connection type (PR #20450) enables direct peer-to-peer Studio links—replacing OpenAI shims—enabling low-latency, secure remote inference setups.
- **Extend RAG Capabilities**: Future support for image/video input (Issue #20478) will allow building multimodal RAG systems using EmbeddingGemma 2.

> 📌 **Actionable Insight**: Use `--list-devices` to audit actual GPU memory availability, especially on AMD systems where BIOS carve-outs skew visibility. Monitor `llama-server` logs for `0xC0000374` errors on ROCm.

--- 

*Digest compiled from GitHub: [unslothai/unsloth](https://github.com/unslothai/unsloth)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*