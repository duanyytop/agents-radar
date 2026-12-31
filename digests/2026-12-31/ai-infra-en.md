# AI Infrastructure Digest 2026-12-31

> Generated: 2026-12-31 03:00 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-31**

---

### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is defined by a sharp bifurcation between **high-performance, low-level serving engines** (vLLM, SGLang, llama.cpp) and **abstraction layers that unify deployment, orchestration, and agent workflows** (Ollama, LiteLLM, Unsloth). While vLLM and SGLang push the boundaries of inference efficiency with advanced kernel optimizations and distributed systems maturity, Ollama and LiteLLM are evolving into full-stack platforms for developer-centric LLM application development. Meanwhile, Unsloth emerges as a hybrid player—bridging training, fine-tuning, and multimodal generation through its Creative Studio launch. The ecosystem is increasingly focused on **zero-downtime upgrades**, **multi-modal robustness**, and **cross-platform consistency**, reflecting growing demands from real-world production deployments.

---

### **2. Activity Comparison**

| Project       | Issues Opened (Last 24h) | PRs Merged (Last 24h) | Releases (Last 24h) | Status |
|---------------|----------------------------|-------------------------|----------------------|--------|
| **vLLM**      | 8                          | 5                       | None                 | Active R&D, RFC-driven |
| **SGLang**    | 7                          | 4                       | None                 | Stability-focused |
| **llama.cpp** | 6                          | 5                       | None                 | Critical fixes, perf tuning |
| **Ollama**    | 9                          | 3                       | None                 | Regression-heavy |
| **LiteLLM**   | 7                          | 3                       | None                 | Agent workflow fixes |
| **Unsloth**   | 11                         | 2                       | 1 (beta)             | New product launch |

> 🔍 *Note: Unsloth leads in activity volume due to the launch of Creative Studio, while vLLM and SGLang maintain the highest technical depth in optimization and system design.*

---

### **3. Model Support Race**

| New Model / Architecture       | Supported By                | Key Advancement |
|-------------------------------|-----------------------------|----------------|
| **Qwen4-35B-A3B**             | vLLM, SGLang, Unsloth       | FP8 + MTP speculative decoding issues under active investigation; AMD/ROCm support lagging |
| **Kimi K3 XTML**              | vLLM                        | Targeted fixes for streaming & non-streaming empty responses |
| **Granite Docling V2 (500M)** | llama.cpp                   | First enterprise-grade document reasoning model added to CPU/edge runtime |
| **HunyuanImage 2.1 / LTX-2.5**| Unsloth                     | Full integration into Creative Studio UI for multimodal generation |
| **NemoChonk-Nano-95B (UD-Q4_K_XL)** | Unsloth               | Added with crash fix; enables ultra-lightweight creative generation |
| **Cohere ASR Encoder**        | vLLM                        | Batch-split frame preservation fixed |
| **Apple Silicon (MLX)**       | SGLang (RFC #32321)         | Redesign proposed for native Torch-owned SRT path |
| **Intel Arc (XPU)**           | Unsloth, SGLang, Ollama     | Mixed support: detection exists but backend activation remains inconsistent |

> 🏆 **Leader**: **Unsloth** leads in new model variety and multimodal integration. **vLLM** maintains dominance in high-end LLM stability and quantization rigor. **SGLang** shows strongest cross-architecture ambition (NVIDIA, AMD, Ascend, Intel).

---

### **4. Performance Frontier**

| Optimization Focus          | Primary Projects                     | Key Developments |
|------------------------------|---------------------------------------|------------------|
| **KV Cache Offloading**      | vLLM, SGLang, Ollama                  | vLLM’s TP-agnostic offloading, SGLang’s EPLB-aware migration, Ollama’s TurboQuant v3/v4 |
| **Speculative Decoding**     | vLLM, SGLang, llama.cpp               | DFly2 drafting (llama.cpp), adaptive overlap (SGLang), DCP=2/MTP fixes (vLLM) |
| **Quantization & Memory**    | vLLM, llama.cpp, Unsloth              | FP8 decode fixes (vLLM), SYCL top-k rows (llama.cpp), INT8 LoRA precision (Unsloth) |
| **Distributed Serving**      | vLLM, SGLang                          | ROCm peer-to-peer all-reduce (vLLM), NCCL/Gloo collective fixes (SGLang) |
| **Kernel-Level Tuning**      | SGLang, vLLM, llama.cpp               | SM103 TMA kernels (SGLang), gfx950 GEMMs (SGLang), f16 matvec (llama.cpp) |

> ⚙️ **Trend**: The performance frontier is shifting toward **systemic intelligence** — not just raw speed, but intelligent memory management (admission logic), topology-aware routing (EPLB), and zero-overhead reconfiguration (hot reload).

---

### **5. Layer Positioning**

| Project       | Layer Position                          | Core Differentiator |
|---------------|------------------------------------------|---------------------|
| **vLLM**      | **High-Performance Serving Engine**      | Industry standard for large-scale, low-latency inference; strong focus on scalability and correctness |
| **SGLang**    | **Distributed Inference Framework**      | Built for pipeline parallelism, multi-GPU coordination, and hardware abstraction |
| **llama.cpp** | **Local Runtime / Edge Inference**       | Optimized for CPU, edge devices, and GGUF models; ideal for offline/low-resource use |
| **Ollama**    | **Developer-Focused Gateway & CLI**      | Abstracts complexity via simple CLI, web UI, and model management; “batteries included” |
| **LiteLLM**   | **Universal LLM Gateway / Proxy**        | Enables multi-provider routing, tool calling, cost tracking, and dynamic discovery |
| **Unsloth**   | **Training + Multimodal Application Platform** | Unifies fine-tuning, inference, and content creation in one stack; unique for creative agents |

> 📊 **Insight**: The stack is now layered: **Unsloth (training → app)** → **vLLM/SGLang (infrastructure)** → **LiteLLM/Ollama (application interface)**. This reflects a move from monolithic inference stacks to modular, composable pipelines.

---

### **6. Trend Signals**

#### ✅ **Key Industry Trends Extracted from Activity**:
1. **Zero-Downtime Operations Are Now Mandatory**:  
   - vLLM’s RFC #73184 (live engine reconfiguration) signals that full restarts during updates are no longer acceptable for production services.
   - Developers must prepare for hot reload capabilities across their stack.

2. **Multimodal Is No Longer Optional**:  
   - Unsloth’s Creative Studio launch and vLLM’s `mm_device_do_normalize` default show that image/audio preprocessing is now embedded at the engine level.
   - Expect tighter integration between vision, audio, and language models in next-gen agents.

3. **Agent Workloads Drive System Design**:  
   - Speculative decoding, long-context KV cache retention, and streaming tool calls dominate issue reports.
   - Systems are being optimized not just for throughput, but for **agent longevity**, **context continuity**, and **real-time feedback**.

4. **Hardware Abstraction Is Maturing Rapidly**:  
   - SGLang and vLLM are making strides in ROCm, AMD RDNA4, and Intel XPU support—critical for reducing vendor lock-in.
   - However, regressions (e.g., AMD RDNA3 performance drops) reveal that cross-platform parity remains fragile.

5. **Stability > Speed in Production**:  
   - Despite major performance gains, multiple projects face critical regressions (OOM, silent truncation, garbled output).
   - The industry has crossed the threshold where **correctness and reliability** are more important than raw benchmark numbers.

#### 📌 **What Application Developers Should Watch**:
- **Pin versions carefully** — avoid `0.40.26` (Ollama), `v0.1.943-beta+` (Unsloth), and `1.108.x` (LiteLLM) until patches land.
- **Validate speculative decoding behavior** — especially with FP8 + MTP combinations (Qwen4, Kimi).
- **Use `--fit-ctx` (Ollama)** and **`--enable-eplb` (vLLM)** to future-proof context handling.
- **Monitor OpenTelemetry/Rust frontend integrations** (vLLM, LiteLLM) for observability in complex agent systems.

---

> 🎯 **Final Takeaway**: The AI infrastructure ecosystem is no longer about choosing the fastest inference engine—it’s about selecting a **cohesive, resilient, and extensible stack** that supports the full lifecycle of agent applications. Prioritize projects with strong observability, live update capabilities, and proven stability over those chasing theoretical peak performance.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **1. Today's Highlights**  
The vLLM project continues to advance its vision for high-performance, production-grade LLM serving with a strong focus on **KV cache offloading**, **zero-overhead inference engine reconfiguration**, and **multi-modal model robustness**. Key developments include the stabilization of `mm_device_do_normalize` for GPU-based image preprocessing (now default), progress toward TP-agnostic KV offloading, and critical bug fixes for speculative decoding and tool calling in Qwen4 and Kimi models.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, ongoing RFCs signal major upcoming changes:  
- **RFC #73184**: Proposes *live engine reconfiguration* (hot reload) to eliminate full restarts during updates — currently requiring minutes of downtime for large models. [Link](https://github.com/vllm-project/vllm/issues/73184)  
- **RFC #72871**: Makes `mm_device_do_normalize` the default behavior for supported models, moving image normalization from CPU to GPU via fused kernels. [Link](https://github.com/vllm-project/vllm/issues/72871)  
- **RFC #25700**: Advocates reducing reliance on environment variables in favor of structured config APIs to improve maintainability and clarity. [Link](https://github.com/vllm-project/vllm/issues/25700)

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - **Qwen4-35B-A3B** now under active scrutiny due to FP8 + MTP speculation causing output divergence. [Issue #74051](https://github.com/vllm-project/vllm/issues/74051)  
  - **Kimi K3 XTML** receives targeted fixes for empty responses in both streaming and non-streaming modes. [PR #79210](https://github.com/vllm-project/vllm/pull/79210)  
  - **MiniCPM-o audio embeddings** corrected for batch padding artifacts. [PR #79220](https://github.com/vllm-project/vllm/pull/79220)  
  - **Cohere ASR encoder** fixed to preserve last frames in split batches. [PR #79219](https://github.com/vllm-project/vllm/pull/79219)  

- **Hardware & Backend**:  
  - **ROCm support expanded**: New performance tuning for Mistral Large 4 on RDNA4 GPUs. [PR #76636](https://github.com/vllm-project/vllm/pull/76636)  
  - **AMD RDNA4 PCIe peer-to-peer all-reduce enabled** for distributed training/inference. [PR #61848](https://github.com/vllm-project/vllm/pull/61848)  
  - **HiSparse + KV offloading** validation underway for hybrid models. [Issue #73859](https://github.com/vllm-project/vllm/issues/73859)  
  - **Ascend plugin integration**: PR #78634 enables out-of-tree platforms to provide VMM drivers for extensible KV cache. [Link](https://github.com/vllm-project/vllm/pull/78634)

---

### **4. Performance & Optimization**  
- **Zero-overhead OffloadingConnector**: Issue #77160 targets eliminating idle connector overhead — crucial for long-running agents and low-latency services. [Link](https://github.com/vllm-project/vllm/issues/77160)  
- **Unified store admission logic**: RFC #76227 aims to optimize CPU tier usage for agentic/multi-turn workloads by prioritizing admissions over evictions. [Link](https://github.com/vllm-project/vllm/issues/76227)  
- **Network-aware EPLB**: RFC #71632 introduces topology-aware migration and locality-aware replica selection to reduce inter-node communication costs. [Link](https://github.com/vllm-project/vllm/issues/71632)  
- **FP8 decode slowdown fix**: A regression causing ~14x slower decode on MI300X with `--kv-cache-dtype-skip-layers` is being investigated. [Issue #70172](https://github.com/vllm-project/vllm/issues/70172)  
- **Speculative decoding optimization**: DCP=2 + MTP spec decode issues in Qwen3.6-35B-A3B are being resolved to prevent NaN logits. [Issue #72719](https://github.com/vllm-project/vllm/issues/72719)

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|--------|------|-------------|------------|
| ⚠️ Critical | #72719 | Qwen3.6-35B-A3B: NaN logits with DCP=2 + MTP speculative decoding | PRs pending |
| ⚠️ High | #73922 | DCP=2 + ngram spec decode + TRITON_MLA: repeated draft tokens or early failure | PRs pending |
| ⚠️ High | #74051 | Qwen4-35B-A3B FP8: MTP changes greedy output on literal-output prompt | PRs pending |
| ⚠️ Medium | #74863 | Default prefix-cache retention fills KV cache on hybrid Mamba models → preemption | PRs pending |
| ⚠️ Medium | #78689 | Sharded weight loader silently truncates oversized tensors | PRs pending |

> 🔍 Note: Several stability issues involve **speculative decoding**, **FP8 quantization**, and **multi-modal model handling** — common pain points in real-world deployment.

---

### **6. What This Means for Application Developers**  
- **Build more resilient agents**: With improved KV offloading (especially TP-agnostic and unified admission logic), you can run longer, multi-turn conversations across limited GPU memory without latency spikes. Use `--enable-eplb` and `--offload-kv` confidently with hybrid models once HiSparse+offload integration stabilizes.  
- **Avoid silent failures**: The silent tensor truncation bug (#74846) and incorrect tool-call parsing (#47179) highlight the need for robust input validation and testing — especially when using LoRA, tool calling, or custom tokenizers.  
- **Prepare for live upgrades**: If your service requires zero-downtime updates, track RFC #73184 closely — it promises hot reload capability that could eliminate costly full restarts.  
- **Leverage observability**: The new OpenTelemetry support for Rust frontend (PR #78642) and Mooncake EC metrics (PR #79091) will enable deeper tracing and debugging in production.  
- **Monitor quantization quirks**: FP8 + MTP interactions (e.g., #74051) may cause unexpected output drift — test with speculative decoding disabled until fixes land.

> 💡 **Actionable Tip**: For multi-modal apps, ensure `--mm-encoder-only` is used early to avoid downloading unnecessary language shards. See PR #78689.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

---

### **1. Today's Highlights**  
The SGLang project continues to strengthen its foundation for scalable, high-performance LLM serving with a focus on stability and cross-architecture support. Critical fixes address flaky CI infrastructure (Issue #42752) and several low-level correctness bugs in CUDA graphs, KV cache handling, and memory management—particularly affecting pipeline-parallel deployments on Blackwell GPUs. New performance optimizations target MoE, attention kernels, and quantization paths across NVIDIA, Ascend, and AMD backends.

---

### **2. Releases & Breaking Changes**  
*None.* No new releases were published in the last 24 hours. However, **`--enable-dp-attention` has been officially removed in SGLang 1.0**, as noted in Issue #63235. Users must now use `--attn-dp-size` instead; documentation updates are pending to reflect this change.

> 🔗 [Issue #63235 – Documentation: Remove `--enable-dp-attention`](https://github.com/sgl-project/sglang/issues/63235)

---

### **3. New Model & Hardware Support**  
- **Apple Silicon (MLX):** A major redesign proposal (#32321) is under discussion to enable full Torch-owned SRT path with exported MLX regions, aiming for native Apple Silicon inference performance.
- **Intel Xeon (CPU):** Expanded nightly test coverage via PR #60216 introduces a dedicated CPU test suite to catch regressions early.
- **Ascend NPU:** Continued integration of fused operators (e.g., PR #60069 for gfx950 GEMMs), with recent kernel tag bump to `post13` (PR #63381).
- **AMD ROCm:** Performance improvements for DeepSeek-V4 Pro on MI355X (PR #60069) and expanded CI testing.
- **GGUF Quantization:** Tracking progress for Intel GPU support (Issue #52458), though not yet implemented.

> 🔗 [RFC #32321 – Apple Silicon Serving Redesign](https://github.com/sgl-project/sglang/issues/32321)  
> 🔗 [Issue #52458 – GGUF Support on Intel GPU](https://github.com/sgl-project/sglang/issues/52458)

---

### **4. Performance & Optimization**  
- **NVIDIA Hopper (SM90):**  
  - Enabled SM103 TMA mHC Sinkhorn kernel and small-M decode grid → improved low-concurrency throughput (PR #63351).  
  - Emits TMA-aligned FP32 scales directly → reduced memory overhead in block-FP8 quantization (PR #63348).  
- **NVIDIA H100:**  
  - Tuned Triton MoE down projection tile size from 32→64 columns → **10.02% median reduction in fused-expert time** (PR #63418).  
- **AMD:**  
  - Added fast-path attention blocks and tuned wqkv_a/o_proj GEMMs for DeepSeek-V4-Pro on gfx950 → significant latency gains (PR #60069).  
- **DSpark / Speculative Decoding:**  
  - Fused ring commit-inject layout into single Triton launch (PR #60196) → reduced kernel overhead.  
  - Enabled adaptive speculative decoding with two-batch overlap (PR #62662) — critical for dynamic agent workloads.

> 🔗 [PR #63418 – MoE Triton Tuning on H100](https://github.com/sgl-project/sglang/pull/63418)  
> 🔗 [PR #63351 – SM90 TMA mHC Kernel Enablement](https://github.com/sgl-project/sglang/pull/63351)  
> 🔗 [PR #60069 – AMD DSV4 Fast Paths](https://github.com/sgl-project/sglang/pull/60069)

---

### **5. Stability & Regressions**  
Top severity issues reported today:

1. **Critical Crash in Pipeline Parallelism (Blackwell):**  
   Decode output garbles past ~4K context when using `--decode-cuda-graph` on GLM-5.4-NVFP4 (3-stage PP on GB300). Eager decode works correctly.  
   > 🔗 [Bug #61988 – GLM-5.4 NVFP4 Decode Garble](https://github.com/sgl-project/sglang/issues/61988)  

2. **CUDA Graphs + Memory Corruption:**  
   `IndexerKPool` dual-stream paths lack `record_stream()` → causes stream-ordered use-after-free under `cudaMallocAsync`.  
   > 🔗 [Bug #63390 – Missing record_stream() in IndexerKPool](https://github.com/sgl-project/sglang/issues/63390)  

3. **NCCL Collective Mismatch / Deadlock:**  
   `agree_on_copy_engine()` fails if `resolve_physical_device_index()` raises → triggers Gloo collective mismatch.  
   > 🔗 [Bug #63166 – Gloo Mismatch in PP Copy Engine](https://github.com/sgl-project/sglang/issues/63166)  

4. **Scheduler Crash Exit Bug:**  
   Server exits with code 0 after scheduler crash when running as PID 1 → hides failure state.  
   > 🔗 [Bug #59843 – Server Exits with Code 0 After Crash](https://github.com/sgl-project/sglang/issues/59843)  

> ✅ *Note:* Several fixes are in flight or proposed (e.g., PR #63388 for NPU timeout fix), but no merged PRs yet addressing these top bugs.

---

### **6. What This Means for Application Developers**  
- **Use caution with `--decode-cuda-graph` on large-context models (e.g., GLM-5.4)** until #61988 is resolved — disable it temporarily if you see garbled outputs.
- **Avoid relying on `--enable-dp-attention`** — migrate to `--attn-dp-size` immediately.
- **For agents requiring speculative decoding with dynamic batching**, track PR #62662 for full support of adaptive speculation with two-batch overlap.
- **Expect increased stability on Apple Silicon** as the MLX integration matures (RFC #32321).
- **Monitor CI health**: Flaky tests (Issue #42752) may delay merges; consider pinning to stable commits during production rollouts.

> 📌 *Pro Tip:* Use `lmsysorg/sglang-nightly:dev` (PR #63383) for latest perf fixes and experimental features — ideal for benchmarking and pre-production validation.

--- 

**SGLang Digest | 2026-12-31**  
*Built for infrastructure engineers who serve AI at scale.*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-31**

---

### **1. Today's Highlights**  
The latest round of commits centers on critical stability fixes for the `llama-server` API, particularly around streaming content block lifecycle handling in Anthropic-compatible endpoints and prompt management in non-causal models. Key performance work includes native speculative decoding enhancements for HY4 Flash via DFly2 drafting and optimizations for SYCL-backed GPU execution (especially on Intel Arc). Support for Granite Docling V2 (500M) has been added, marking a major step toward enterprise-grade document reasoning.

---

### **2. Releases & Breaking Changes**  
No new tagged releases were published in the last 24h. However, several **API and behavioral changes** are notable:  
- **Server**: Fixed `/v1/messages` streaming lifecycle to prevent premature block closure (#35853).  
- **Server**: Prevents shared prompt leakage between clients by isolating prompts in hybrid/recurrent models (#35597).  
- **Infill endpoint**: Now trims input to fit context budget, avoiding 400 errors due to oversized prompts (#36366).  

> 🔗 [PR #36366](https://github.com/ggml-org/llama.cpp/pull/36366) | [PR #35853](https://github.com/ggml-org/llama.cpp/pull/35853)

---

### **3. New Model & Hardware Support**  
- ✅ **Granite Docling V2 (2B)**: Added core support with 500M variant; enables high-accuracy document reasoning on CPU and edge devices.  
  > 🔗 [PR #33607](https://github.com/ggml-org/llama.cpp/pull/33607)  
- ✅ **XDNA Backend**: Feature request opened for hardware-specific backend targeting XDNA accelerators (high priority, 44 comments).  
  > 🔗 [Issue #21725](https://github.com/ggml-org/llama.cpp/issues/21725)  
- ✅ **MongrelKV v1/v2**: Experimental sparse KV and hybrid state page support now available via server API for caching reuse.  
  > 🔗 [PR #36268](https://github.com/ggml-org/llama.cpp/pull/36268)

---

### **4. Performance & Optimization**  
Significant gains across multiple backends:  
- **Speculative Decoding**: Native DFly2 drafting for HY4 Flash now drafts **5 tokens per block** using target cache normalization and sparse MLA rows — reducing draft latency.  
  > 🔗 [PR #35929](https://github.com/ggml-org/llama.cpp/pull/35929)  
- **SYCL (Intel Arc)**: Optimized matrix-vector kernels for Xe2 GPUs — up to **~15% faster decode** at small n (`n=1–8`) and improved matvec shader spill behavior.  
  > 🔗 [PR #35859](https://github.com/ggml-org/llama.cpp/pull/35859)  
- **SYCL Top-K Rows**: Reimplemented with per-subgroup ranking — **13x speedup** in top_k_rows, boosting Qwen4-35B-A3B decode by **5.9–8.0%** at depth 32K–40K.  
  > 🔗 [PR #35256](https://github.com/ggml-org/llama.cpp/pull/35256)  
- **CUDA MOE**: Vectorized `moe_weighted_reduction` with 16-byte loads (`int4`/`nv_bfloat16`), improving throughput on large MoE models.  
  > 🔗 [PR #36363](https://github.com/ggml-org/llama.cpp/pull/36363)  

---

### **5. Stability & Regressions**  
Critical stability issues reported today:  
- ❌ **Vulkan**: Intermittent device lost during `coopmat2` matmul with f32 accumulators on RTX 5090 — likely due to memory or kernel overflow.  
  > 🔗 [Issue #35145](https://github.com/ggml-org/llama.cpp/issues/35145)  
- ❌ **Vulkan (AMD RDNA3)**: Output changes by 1 fp16 ulp when masked KV cell’s value is negative (`0 × negative = −0`).  
  > 🔗 [Issue #34760](https://github.com/ggml-org/llama.cpp/issues/34760)  
- ❌ **Hexagon NPU**: Qwen2-VL 7B GGUF models fail on Galaxy S26 Ultra (Snapdragon 8 Elite Gen 5 / v81) and OnePlus 11 (Gen 2 / v73).  
  > 🔗 [Issue #36211](https://github.com/ggml-org/llama.cpp/issues/36211)  
- ⚠️ **CUDA**: Misaligned MUL_MAT views cause CUDA aborts on odd-element starts — fixed in PR #36267.  
  > 🔗 [PR #36267](https://github.com/ggml-org/llama.cpp/pull/36267)  

> 💡 *Note: Several regression issues (e.g., Volta prefill slowdown, Vulkan prompt processing drop) remain open but are not newly reported today.*

---

### **6. What This Means for Application Developers**  
- **Use `--spec-type draft-mtp`** to unlock ~56% decode speedups in Qwen4 GGUF files — previously silently ignored before b13077.  
  > 🔗 [Issue #34117](https://github.com/ggml-org/llama.cpp/issues/34117)  
- **Avoid `-np 4 -kvu` concurrency** with Qwen4exp if prompt > 512 tokens — known to collapse into endless "////" output.  
  > 🔗 [Issue #34920](https://github.com/ggml-org/llama.cpp/issues/34920)  
- **Enable `GGML_SYCL_DYNAMIC_PRECISION=F16`** for better performance on Intel Arc GPUs — now routes to optimized f16 GEMM path.  
  > 🔗 [PR #35498](https://github.com/ggml-org/llama.cpp/pull/35498)  
- **Upgrade to build b13840+** to avoid CUDA misalignment crashes and ensure correct `moe_weighted_reduction` behavior.  
- **Monitor for model-specific regressions** in `server-cuda12-b9354` and `v1.1.1-dev` builds — especially on AMD and older NVIDIA GPUs.

> 📌 **Pro Tip**: Use `--skip-chat-parsing` to bypass buggy chat parsing logic in Qwen4 models if you're seeing inconsistent outputs.  
> 🔗 [Issue #33751](https://github.com/ggml-org/llama.cpp/issues/33751)

---  
*Data sourced from [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) — updated 2026-12-31*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-31**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with significant progress in model compatibility, UI internationalization, and runtime stability. Key developments include native RTL language support in the chat UI (PR #21102), critical fixes for GPU offload regressions on Intel Arc iGPUs (Issue #19158), and a major regression in `0.40.26` causing CUDA OOM errors and CPU spilling (Issue #21117). Additionally, foundational work on context memory optimization (`--fit-ctx`) and improved tool call handling is now actively shaping the next release cycle.

---

### **2. Releases & Breaking Changes**  
*No new releases in the past 24 hours.*  
However, **`0.40.26` introduced a critical regression**:  
- **CUDA OOM issues** on multi-GPU setups (e.g., RTX 6000 PROs) due to increased memory pressure during inference (Issue #21117).  
- **GPU spilling behavior change**: Large-context models with DFlash drafts now spill ~7 layers to CPU despite sufficient VRAM, reducing performance by ~5x (Issue #21108).  
- **Fix PRs are pending**: No official fix yet; users should consider rolling back to `0.40.25` for stable inference on high-memory GPUs.

> 🔗 [Issue #21117: CUDA OOM regression in 0.40.26](https://github.com/ollama/ollama/issues/21117)  
> 🔗 [Issue #21108: CPU spilling after 0.40.26 update](https://github.com/ollama/ollama/issues/21108)

---

### **3. New Model & Hardware Support**  
- **Intel Arc 130V (Lunar Lake iGPU)**: Full Vulkan backend support restored for `gemma4:12b`, though issues persist post-`0.40.x` auto-updates (Issue #19158).  
- **KZ22 (.kz) Checkpoints**: Feature request (#20776) proposes native import support for Kestrel-style fine-tuned models, enabling direct use of `.kz` files without conversion.  
- **Multi-file GGUF Models**: High-priority feature request (#5245) seeks support for loading split GGUF files — essential for large models like `nemotron-3.5-lightning`.  
- **Anthropic SDK CORS Headers**: Added support in preflight checks (PR #21143), improving compatibility with web-based Anthropic clients.

> 🔗 [Feature Request: Multi-file GGUF import](https://github.com/ollama/ollama/issues/5245)  
> 🔗 [Support .kz checkpoints](https://github.com/ollama/ollama/issues/20776)  
> 🔗 [PR: Add Anthropic SDK CORS headers](https://github.com/ollama/ollama/pull/21143)

---

### **4. Performance & Optimization**  
- **Context Memory Optimization**: PR #20883 introduces `--fit-ctx`, which dynamically selects the largest context that fits in available memory — replacing static defaults (4k/32k/256k). This enables better utilization of high-VRAM systems (≥48GB) and avoids unnecessary model eviction.  
- **KV Cache Compression**: TurboQuant v3/v4 (`tq3`, `tq4`) now supported via `OLLAMA_KV_CACHE_TYPE=tq3` (PR #15090). Improves memory efficiency for long-context inference with minimal accuracy loss.  
- **Tool Call Streaming**: PR #21140 enhances streaming by emitting deltas for `thinking` and `tool_use` blocks during web search responses — critical for real-time agent UX.  
- **Memory Efficiency**: PR #14804 bypasses CPU fallback for tied embeddings (Gemma3), eliminating redundant host transfers and improving throughput on unified memory systems.

> 🔗 [PR: Dynamic context fitting with --fit-ctx](https://github.com/ollama/ollama/pull/20883)  
> 🔗 [PR: TurboQuant KV cache compression](https://github.com/ollama/ollama/pull/15090)

---

### **5. Stability & Regressions**  
**Critical Regressions:**  
1. **CUDA OOM in `0.40.26`** (Issue #21117): Inference fails on dual RTX 6000 PROs despite sufficient VRAM. *Impact: High — breaks production workflows.*  
2. **CPU Spilling Post-Update** (Issue #21108): Large-context models with DFlash draft now move ~7 layers to CPU, slowing inference by 5x. *Impact: High — affects all large-model users.*  
3. **Intel Arc iGPU Device Lost** (Issue #19158): `gemma4:12b` crashes on Lunar Lake iGPU with `ggml_vulkan: device lost`. *Impact: Medium — limits accessibility on integrated graphics.*

**Stability Fixes in Progress:**  
- PR #21124: Drops incomplete tool calls at token limit on OpenAI endpoints — resolves `HTTP 500` error when `max_tokens` cuts mid-tool call (Issue #21122).  
- PR #21139: Fixes `/save` failure when parent model is missing locally — preserves conversation state even if parent tag is unpublished.

> 🔗 [Issue #21117: CUDA OOM in 0.40.26](https://github.com/ollama/ollama/issues/21117)  
> 🔗 [PR #21124: Drop incomplete tool calls at token limit](https://github.com/ollama/ollama/pull/21124)

---

### **6. What This Means for Application Developers**  
- **Use `--fit-ctx`** for dynamic context tuning on variable hardware — especially effective on systems with ≥48GB RAM. Avoid hardcoded `num_ctx` values.  
- **Avoid `0.40.26`** for production workloads involving large models or multi-GPU setups — revert to `0.40.25` until the CUDA/OOM bug is patched.  
- **Expect stricter tool call validation** — partial tool calls now return `finish_reason: "length"` instead of crashing (PR #21124). Use `ignore_eos` + `max_tokens` for benchmarking (Issue #21109).  
- **RTL language support is live** — enable right-to-left rendering in chat UI via PR #21102 (now merged). Ideal for Arabic, Persian, Hebrew applications.  
- **Plan for multi-file model support** — expect future updates to handle split GGUF files; avoid manual merging for large models today.

> 🔗 [PR #21102: RTL Chat Rendering](https://github.com/ollama/ollama/pull/21102)  
> 🔗 [Issue #21109: Need ignore_eos for benchmarks](https://github.com/ollama/ollama/issues/21109)

---  
*Digest compiled from GitHub activity as of 2026-12-31. Monitor [Ollama’s issue tracker](https://github.com/ollama/ollama/issues) for real-time status updates.*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# **LiteLLM Digest – 2026-12-31**

---

### **1. Today's Highlights**  
The final week of 2026 sees a flurry of critical fixes for agent workflows, especially around **Claude Code integration**, **MCP tool routing**, and **response caching consistency**. Key PRs address regression in `messages-to-chat` bridging (PR #62572), fix streaming guardrail behavior (PR #62754), and resolve memory leaks in the `/usage` dashboard (Issue #62360). These updates ensure more reliable execution for agentic systems using LiteLLM as a proxy.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, **v1.116.0** (expected soon) will include several breaking changes:
- Fix: `use_chat_completions_url_for_anthropic_messages` now correctly handles `thinking.budget_tokens` clamping (PR #62018).
- Fix: The Messages-to-Chat bridge no longer sends invalid `strict: true` for OpenAI-rejected schemas (PR #62539).
- **Migration Note**: Users on `1.108.x` LTS should upgrade to avoid silent failures in Claude Code workflows due to header stripping (Issue #62572).

> 🔗 [PR #62572](https://github.com/BerriAI/litellm/pull/62572) | [PR #62539](https://github.com/BerriAI/litellm/pull/62539)

---

### **3. New Model & Hardware Support**  
- ✅ **Kling Text-to-Video & Image-to-Video Support Added**: Direct support for Kling’s video generation models via the LiteLLM gateway (PR #62744). Developers can now generate videos from text prompts or frame pairs using a single developer key.
- ✅ **GitHub Copilot Dynamic Model Discovery**: With live endpoint discovery enabled, LiteLLM dynamically fetches available models per user from GitHub Copilot’s `/models` API (PR #57439), improving personalization in OAuth/GitHub App deployments.
- 🚧 **Volcengine Seedance Video Models (Token-Based Billing)**: Feature request (#60568) pending implementation; expected to enable cost tracking for asynchronous video generation.

> 🔗 [PR #62744](https://github.com/BerriAI/litellm/pull/62744) | [PR #57435](https://github.com/BerriAI/litellm/pull/57435)

---

### **4. Performance & Optimization**  
- ⚠️ **Memory Leak in Usage Dashboard**: Opening the `/usage` page can consume **10+ GB of RAM** when handling **1M+ distinct tags** (Issue #62360). This is caused by loading all tag data into memory without limits.
- 📈 **Improved Fallback Latency**: PR #60444 fixes incorrect `first-token-time` propagation during fallbacks, preventing negative TTFB values in Prometheus metrics — critical for observability.
- 🔄 **Optimized Prompt Compression**: PR #56234 ensures one-line messages are properly compressed even if they span a single line (e.g., minified JSON), reducing overflows and avoiding unnecessary context bloat.

> 🔗 [Issue #62360](https://github.com/BerriAI/litellm/issues/62360) | [PR #60444](https://github.com/BerriAI/litellm/pull/60444)

---

### **5. Stability & Regressions**  
| Severity | Issue | Summary | Fix Status |
|---------|-------|--------|------------|
| P0 (Critical) | [#62572](https://github.com/BerriAI/litellm/issues/62572) | `/v1/messages` bridge strips `x-anthropic-billing-header`, breaking prompt caching on OpenAI upstreams | **PR Open** (#62572) |
| P1 (High) | [#48145](https://github.com/BerriAI/litellm/issues/48145) | JSON-defined providers lose tools if model not in catalog | **Fixed in v1.116.0** |
| P2 (Medium) | [#62360](https://github.com/BerriAI/litellm/issues/62360) | Usage page crashes with high memory usage under large tag load | **PR Open** (#62360) |
| P2 | [#61880](https://github.com/BerriAI/litellm/issues/61880) | Prompt compression misidentifies tool results as user input, corrupting context | **PR Open** (#61880) |
| P2 | [#62539](https://github.com/BerriAI/litellm/issues/62539) | Messages-to-Chat bridge sends `strict: true` for schemas OpenAI rejects | **PR Open** (#62539) |

> 🔗 All issues linked above

---

### **6. What This Means for Application Developers**  
- **Agentic Systems (especially Claude Code)**: Be cautious with `1.108.x` — use `1.116.0` or later to avoid silent breakdowns in tool execution and prompt caching due to header stripping.
- **Cost Monitoring & Budgeting**: Avoid hitting `BudgetExceededError` with stale spend data (Issue #27735); monitor virtual key spend via `/key/info` and consider upgrading to fix drift.
- **Scaling Agents & Proxies**: If you have high-cardinality tagging (e.g., 100k+ tags), avoid opening the `/usage` UI unless throttled or filtered — it can crash pods.
- **Future-Proofing**: Enable dynamic model discovery (`GitHub Copilot`) and prepare for token-based billing (Volcengine) as async video becomes mainstream.

> ✅ **Actionable Takeaway**: Audit your proxy config for `model_info`, `tools`, and `stream_options` — especially when mixing non-standard providers like Nano-GPT, Bedrock, or OVHcloud.

---  
*Digest compiled from GitHub activity (2026-12-30–31). For real-time status, check [BerriAI/litellm](https://github.com/BerriAI/litellm).*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest – 2026-12-31**

---

#### **1. Today's Highlights**  
Unsloth launches **Creative Studio**, a unified interface for image, video, audio, and voice generation—now live at [unsloth.ai/creative](https://unsloth.ai/creative). This marks a major expansion beyond LLM inference into full multimodal content creation. Meanwhile, critical performance regressions on AMD RDNA3 (RX 7900 series) and ROCm-specific issues with Qwen4-35B-A3B continue to dominate issue reports, highlighting ongoing challenges in cross-platform optimization.

---

#### **2. Releases & Breaking Changes**  
- **v0.1.944-beta**: Official release introducing **Unsloth Creative Studio** with support for image, video, music, voice cloning, and audio generation.  
  🔗 [GitHub Release v0.1.944-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.944-beta)  
- **Windows-Signed Files**: New signed library artifacts (e.g., `libtorchaudio.pyd`) released to resolve Windows Smart App Control blocking issues. These are not installable packages but should be used by developers bundling Unsloth in their apps.  
  🔗 [Windows-signed-files](https://github.com/unslothai/unsloth/releases/tag/windows-signed-files)

> ⚠️ **Migration Note**: Users on Windows may need to update their environment to use signed libraries if encountering `0xc0e90002` errors.

---

#### **3. New Model & Hardware Support**  
- **AMD ROCm (gfx1201)**: R9700 32GB now supported, though active issues persist with non-finite logits during inference (see #24619).  
- **Intel Arc (Meteor Lake)**: Desktop app now detects XPU-capable Intel Arc GPUs on Fedora 45—but currently installs CPU-only PyTorch instead of XPU backend (see #28205).  
- **New Models Added to Creative Studio**: HunyuanImage 2.1, LTX-2.5, and NemoChonk-Nano-95B (UD-Q4_K_XL) are now available via the UI, with expanded guidance and model loading logic.  
  🔗 [HunyuanImage 2.1 Guidance Fix PR #28901](https://github.com/unslothai/unsloth/pull/28901)  
  🔗 [NemoChonk-Nano-95B Crash Fix PR #28894](https://github.com/unslothai/unsloth/pull/28894)

---

#### **4. Performance & Optimization**  
- **Context Parallel + Tensor Parallel (CP+TP)**: `UNSLOTH_PARALLEL=pp=2,cp=2` now works for SFT, DPO, KTO, ORPO, and GRPO training—enabling scalable multi-GPU training across pipeline stages.  
  🔗 [PR #28719](https://github.com/unslothai/unsloth/pull/28719)  
- **INT8 LoRA Optimization**: Small LoRA updates no longer lost due to premature bf16 rounding; **5% faster** INT8 training with tensor parallelism.  
  🔗 [PR #28858](https://github.com/unslothai/unsloth/pull/28858)  
- **LTX-2.5 Memory Efficiency**: First load reduces RAM usage by ~2.5 GB during prompt read phase via deferred VAE kernel compilation.  
  🔗 [PR #28869](https://github.com/unslothai/unsloth/pull/28869)  
- **FP8/INT4 Merge Behavior**: `merge_and_unload()` now properly handles LoRAs in layers stored on disk or RAM—previously losing them silently.  
  🔗 [PR #28903](https://github.com/unslothai/unsloth/pull/28903)

---

#### **5. Stability & Regressions**  
| Severity | Issue | Summary | Fix Status | GitHub |
|---------|------|--------|------------|--------|
| Critical | #23735 | Qwen4-35B-A3B prompt processing **-18–22%** on RX 7900 XT/XTX (gfx1100) since `b13121-mix-3cb2ae4` | Regression tied to `libllama x CUDA-pin interaction` | ❌ Open |
| High | #24619 | Non-finite logits on R9700 (gfx1201) with Qwen4-35B-A3B (ROCm) — fails even without speculative decoding | Unexplained, linked to MTP/CUDA 13 issue | ❌ Open |
| High | #22854 | Speed drop from **49 t/s → 18–20 t/s** on RX 6800 XT after llama.cpp update (v0.1.933-beta) | Likely regression in newer `llama.cpp` fork | ❌ Open |
| Medium | #28524 | Model loading appears to split into SSD access (unexpected I/O behavior) | Suspected memory mapping issue | ❌ Open |
| Medium | #28094 | Increased memory usage post-v0.1.943-beta; medium/large context fails | Possibly due to KV cache or auto-unload logic | ❌ Open |
| Low | #28205 | CPU-only PyTorch installed on Intel Arc (Meteor Lake) despite XPU support | Mis-detection in setup script | ❌ Open |

> 🔍 **Note**: Multiple high-severity issues affect **AMD ROCm (gfx1100/gfx1201)** and **Qwen4-35B-A3B** across both inference and training workflows. No fix PRs currently address these core regressions.

---

#### **6. What This Means for Application Developers**  
- **For AI Agents & Apps**: The new **Creative Studio** enables direct integration of image/video/audio generation pipelines—ideal for agent systems requiring multimodal output. Use `UNSLOTH_PARALLEL=pp=2,cp=2` for scalable training of assistant models.  
- **For Deployment Engineers**: Avoid `v0.1.943-beta` and later on **AMD RDNA3** hardware until #23735 and #24619 are resolved. Consider pinning to earlier versions (`b13121-mix-3cb2ae4`) for stability.  
- **For DevOps & CI**: Enable signed Windows libraries in your build chain to avoid Smart App Control rejections. Monitor `merge_and_unload()` behavior when using FP8/INT4 checkpoints—silent LoRA loss is possible.  
- **For Training Pipelines**: Use `--fit-target` carefully—default `512` causes suboptimal throughput on AMD (see #24637); manually set to `992` for better performance.

> ✅ **Actionable Takeaway**: Prioritize testing on **ROCm (gfx1100/gfx1201)** and **Qwen4-35B-A3B** before production rollout. Watch PRs #28858, #28719, and #28894 for near-term stability improvements.

---  
*Digest compiled from GitHub activity (2026-12-31 UTC). Data sourced from unslothai/unsloth.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*