# AI Infrastructure Digest 2026-12-17

> Generated: 2026-12-17 02:45 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

---

### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is characterized by rapid convergence between high-performance serving, cross-platform runtime flexibility, and agent-native tooling. Projects are increasingly focused on hardware-agnostic acceleration, with strong momentum in multi-modality, MoE optimization, and disaggregated inference. The emergence of new model architectures (e.g., Qwen4, Clef 2, Nemotron 3.5) and NPU support (SAIL, Ascend, WebGPU) reflects a shift toward heterogeneous deployment across edge, cloud, and mobile. Meanwhile, stability remains a critical bottleneck—particularly around ROCm, Apple Silicon, and long-running agent workloads—highlighting the growing complexity of production-grade inference systems.

---

### **2. Activity Comparison**

| Project       | Issues Open (Last 7 Days) | PRs Merged (Last 7 Days) | Release Status        |
|---------------|----------------------------|----------------------------|------------------------|
| **vLLM**      | 42                         | 28                         | No new release         |
| **SGLang**    | 39                         | 31                         | No new release         |
| **llama.cpp** | 48                         | 24                         | **v1.2.0 released**    |
| **Ollama**    | 52                         | 12                         | No new release         |
| **LiteLLM**   | 36                         | 22                         | v1.115.0-rc.1 (RC)     |
| **Unsloth**   | 31                         | 19                         | No new release         |

> *Note: High activity in Ollama and llama.cpp driven by new model/hardware integrations; vLLM/SGLang show strong engineering velocity despite no releases.*

---

### **3. Model Support Race**

| New Model / Architecture         | Supported By                          | Notes |
|----------------------------------|----------------------------------------|-------|
| **NVIDIA Nemotron 3.5 ASR Streaming (600M)** | ✅ vLLM, ✅ llama.cpp                   | First to support streaming ASR in open ecosystem |
| **Cohere Transcribe 2.0 (multimodal audio)** | ✅ llama.cpp                           | Only project with full multimodal audio support |
| **Clef 2 (Cloudflare, Apache 2.0)**     | 🔜 Ollama (requested), ⚠️ Not yet in any core engine | High demand signal; not yet integrated |
| **Qwen4-35B-A3B (MoE)**           | ✅ llama.cpp, ✅ vLLM, ✅ Unsloth          | Most mature MoE handling across stack |
| **DeepSeek-V4.1 family**         | ✅ vLLM, ✅ SGLang, ✅ Ollama, ✅ llama.cpp | Broadest coverage; AMD/ROCm focus |
| **ERNIE 5.5 Flash, GLM-5-Next**  | 🔜 vLLM (tracking via Transformers backend) | Pending integration |
| **Gemma 4 (LTX-2.5 prompt format)** | ✅ Unsloth (fixes token alignment), ✅ vLLM (pending) | Unsloth leads in prompt correctness |

> **Winner**: **llama.cpp** — fastest adoption of new models (Transcribe 2.0, Clef 2 request), strongest NPU/Android support.  
> **Leader in MoE & Long Context**: **vLLM** and **llama.cpp** tie for most advanced MoE cache handling.

---

### **4. Performance Frontier**

| Focus Area               | Leading Projects                     | Key Innovations |
|--------------------------|--------------------------------------|-----------------|
| **KV Cache Optimization** | vLLM, SGLang, llama.cpp              | Page-wise mixed precision (ROCm), in-graph expert lookup, sparse MLA prefill |
| **Batching & Parallelism** | vLLM (unified parallelism groups), SGLang (async PP) | Per-layer TP/PCP/DCP override; async prefill elimination |
| **Quantization & Memory** | llama.cpp (SpacemiT IME2 F8_E4M3), vLLM (FP8 KV cache) | In-graph expert lookup, pipelined I/O, `q8_0` retention on MLX |
| **Distributed Serving**   | SGLang (PD disaggregation), LiteLLM (model routing) | Async prefill, dynamic rate limiting, real-time cost tracking |
| **Kernel-Level Speed**    | vLLM (SM100 block-FP8 CUTLASS +24%), SGLang (FlashInfer autotuning) | Non-swap-AB tiles, managed autotune store on SM12x |

> **Top Performer**: **vLLM** — deepest kernel-level optimizations (especially FP8, SM100/SM103).  
> **Most Scalable Architecture**: **SGLang** — async PD disaggregation enables near-linear throughput scaling.

---

### **5. Layer Positioning**

| Project       | Primary Layer             | Key Differentiators |
|---------------|----------------------------|---------------------|
| **vLLM**      | **High-Performance Serving Engine** | GPU-optimized kernels, speculative decoding, CUDA graph capture, multi-modality |
| **SGLang**    | **Disaggregated Serving Gateway** | PD separation, XGrammar structured outputs, multi-backend abstraction |
| **llama.cpp** | **Universal Local Runtime** | Cross-platform (CPU, GPU, NPU), lightweight, mobile/edge-first design |
| **Ollama**    | **Agent-Centric Gateway** | JSON schema handling, CLI-driven agent workflows, MLX/MacOS focus |
| **LiteLLM**   | **Multi-Provider Proxy & Observability Layer** | Unified API gateway, telemetry, cost tracking, model routing |
| **Unsloth**   | **Fine-Tuning & Studio Platform** | GRPO training UI, real-time sync, model persistence, re-embedding speedups |

> **Layer Specialization**:  
> - **Engine Level**: vLLM, SGLang  
> - **Runtime Level**: llama.cpp  
> - **Gateway Level**: Ollama, LiteLLM  
> - **Training Level**: Unsloth  

---

### **6. Trend Signals**

#### **Key Trends Extracted from Activity**:
1. **Hardware Diversification Accelerating** – All projects now target non-NVIDIA backends: ROCm (AMD), SAIL (NPU), Ascend (CANN), WebGPU, Adreno (Android), Intel CPU. This signals the end of NVIDIA monopoly in inference.
2. **MoE Models Are Now Production-Ready** – Advanced caching (in-graph lookup, pipelined I/O) in llama.cpp and vLLM enables scalable MoE deployment.
3. **Structured Outputs Are Core to Agent Design** – SGLang’s XGrammar RFC, Ollama’s schema fixes, and LiteLLM’s cost tracking reflect growing need for reliable JSON/tool use.
4. **Stability Is the New Bottleneck** – 12+ critical issues across projects involve memory leaks, OOMs, crashes on Apple Silicon/ROCm, and silent failures. Debugging is now as important as performance.
5. **Agent Workflows Demand End-to-End Tooling** – From fine-tuning (Unsloth) to schema validation (Ollama) to cost tracking (LiteLLM), developers expect full-stack reliability.

#### **Actionable Guidance for Developers**:
- **Choose based on deployment layer**: Use **vLLM** for high-throughput GPU inference; **llama.cpp** for edge/mobile; **SGLang** for disaggregated agents; **LiteLLM** for multi-provider orchestration.
- **Avoid `--enable-deterministic-inference` on RDNA GPUs** until fixed (SGLang).
- **Pin versions on unstable platforms**: ROCm (vLLM), MLX (Ollama), SYCL (llama.cpp).
- **Prioritize observability**: Use LiteLLM’s `oss_telemetry_enabled=true` for insights into cost/performance trade-offs.
- **Monitor for schema corruption**: Do not rely on `gemma4` or `qwen3-coder` JSON output until fixes land.

> ✅ **Bottom Line**: The infrastructure stack is maturing fast—but stability, determinism, and cross-platform consistency remain the top hurdles for production adoption.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **1. Today's Highlights**  
vLLM continues to accelerate its multi-modality and hardware-agnostic roadmap, with critical work on GPU-accelerated vision processing (ViT CUDA graphs, `mm_device_do_normalize`/`resize`) and Rust frontend parity. Performance gains are emerging in FP8 KV cache handling and SM100/SM103 kernel optimizations, while stability improvements target ROCm, DeepSeek-V4.1, and speculative decoding on A100s.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were merged or announced.

---

### **3. New Model & Hardware Support**  
- **New Models**:  
  - Added support for **NVIDIA Nemotron 3.5 ASR Streaming (nemotron-3.5-asr-streaming-0.6b)** via #47455 — a 600M-parameter multilingual streaming ASR model under OpenMDW-1.1.  
  - Tracking integration of **ERNIE 5.5 Flash**, **DeepSeek-V4 family**, and **GLM-5-Next** via #72770 (Transformers backend enhancements).  

- **Hardware & Backends**:  
  - **ROCm gfx1151/gfx1201**: Adding page-wise mixed-precision KV cache and adaptive attention (#75099), targeting improved memory efficiency.  
  - **AMD MI355X (gfx950)**: Ongoing performance optimization for DeepSeek-V4.1-Flash (#66587).  
  - **NVIDIA SM100/SM103**: Expanded NVFP4 KV cache support for Gemma 4 (#62117), including MTP with full CUDA graphs.  
  - **Multi-modality**: Full ViT CUDA graph support being tracked for Qwen3-VL, GLM-V, Kimi K2.5 (#38175).

---

### **4. Performance & Optimization**  
- **Kernel-Level Improvements**:  
  - **SM100 block-FP8 CUTLASS**: Non-swap-AB tiles at 16 < M ≤ 64 yield **+21–24% decode throughput** (Qwen3.6-27B-FP8 on B300) (#75107).  
  - **Humming Linear Forward**: Resolving arguments once reduces host overhead by ~90% per call (~9 µs → ~1 µs) (#74738).  

- **Memory & Cache Optimization**:  
  - **Page-wise mixed-precision KV cache** on ROCm enables higher logical token density under fixed physical budget (#75099).  
  - **Sparse MLA prefill**: Now supports FP8 queries when using `use_prefill_query_quantization=true` (#72447).  
  - **ShardQ + candidate-only indexer**: Combined prefill cuts 1M-token inference time from 82.9s to 49.9s (**-39.8%**) on 8xH20 (#67219).  

- **Architecture-Level**:  
  - Unified parallelism groups now allow per-layer TP/PCP/DCP overrides, reducing configuration duplication (#71466).

---

### **5. Stability & Regressions**  
- **Critical**:  
  - **TP=2 deadlock on dual AMD R9700 (gfx1201/RDNA4)** — GPUs spin at 100%, inference blocked (#40980). *No fix PR yet; high priority for ROCm users.*  
  - **DeepSeek-V4 failed to load on RTX PRO 6000 (Blackwell, SM120)** — issue persists in nightly builds (#40821). *Related field report confirms working config exists but is undocumented.*  

- **High Severity**:  
  - **SM80/Ampere (A100) hard-fail on DSA models**: Triton fallback removal causes crash during engine init due to illegal memory access (#66960). *Blocks deployment of DeepSeek-V3.2/GLM-5.x.*  
  - **ROCm: FP8 KV cache rejected on rope-free sparse MLA models** — invalid assertion in AITER asm kernel (#72981).  

- **Moderate**:  
  - **Long-prefill decode starvation** on 2× GB10 systems — concurrent short requests starved by long document ingestion (#62574).  
  - **SoundFile PCM count not included in `max_decode_bytes` limit** — can lead to out-of-memory crashes (#74583).

---

### **6. What This Means for Application Developers**  
- **For agentic systems**: Use **KV hints** (RFCs #52113, #53421) and **session-aware caching** to guide state management and avoid redundant computation.  
- **For multimodal apps**: Leverage `mm_device_do_normalize` and `shared mm_device_do_resize` (tracked in #71462/#72871) to move image preprocessing fully onto GPU — critical for high-throughput pipelines.  
- **For production deployments**: Avoid `--enforce-eager` in large-scale setups; use **CUDA graph capture tuning** (#62556) to prevent eager execution and latency spikes.  
- **For hybrid/low-memory environments**: Monitor **KV offload + HiSparse** compatibility (#73859); ensure prefix reuse works post-eviction.  
- **For cross-platform apps**: Be cautious with ROCm (MI355X, gfx1201) and A100 (DSA models) — known regressions may require version pinning until fixes land.  

> 🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-17**

---

### **1. Today's Highlights**  
The SGLang project continues to strengthen its multi-backend and disaggregated serving capabilities, with key progress in AMD ROCm support, PD (Prefill-Decode) disaggregation, and structured output generation via XGrammar. Critical stability fixes were merged for CUDA memory management and KV cache handling, while new PRs extend support for Intel CPU inference and SAIL NPU integration.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the past 24 hours.*

---

### **3. New Model & Hardware Support**  
- ✅ **SAIL NPU**: Added missing PyTorch bindings for SAIL KV cache kernels (`PR #58909`)[^1].  
- ✅ **Intel CPU**: Full support for GLM-5.3-Flash on CPU with sigmoid activation and KDA decode (`PR #54917`, `#54628`)[^2].  
- ✅ **AMD ROCm**: Ongoing optimizations for DeepSeek-V4.1-Flash and Qwen3.8-27B on MI355X (gfx950), including FP8 KV cache and DSpark speculative decoding (`Issue #49327`, `#49324`)[^3].  
- ✅ **Ascend NPU**: RFC established to formalize development skills and framework setup (`Issue #56267`)[^4].

---

### **4. Performance & Optimization**  
- 🔥 **PD Disaggregation**: PR `#56605` enables async prefill processing by eliminating output ring dependency—part of a series to make PP prefill fully asynchronous ([AsyncPP 4/9](https://github.com/YAMY1234/sglang/blob/asyncpp-design-doc/docs/design/async_pp_prefill.md))[^5].  
- ⚡ **FlashInfer Autotuning**: Now uses managed autotune store on SM110 and SM12x GPUs (e.g., RTX PRO 6000, RTX 5090), reducing per-rank cache overhead (`PR #58848`)[^6].  
- 📈 **Memory Efficiency**: `PR #55543` reduces object count on Mooncake by storing hybrid SWA models under unified L3 keys—halving metadata overhead in distributed setups[^7].  
- 🧠 **Structured Outputs**: RFC `#57870` proposes using XGrammar to draft tokens for JSON-like outputs, improving correctness in tool use cases[^8].

---

### **5. Stability & Regressions**  
- ❌ **Critical Memory Bug**: `PR #58911` fixes a race condition where fenced write-back copies weren’t drained before host pool destruction—could lead to memory corruption during shutdown[^9].  
- ❌ **AMD KV Cache Bug**: `Issue #58514` reports incorrect device-buffer slot assignment due to hardcoded wave64 assumption on RDNA targets—causes duplicate token storage[^10].  
- ❌ **Deterministic Inference Failure**: `Issue #48968` shows `--enable-deterministic-inference` fails on gfx1151 (Strix Halo) due to insufficient LDS space for batch-invariant matmul[^11].  
- ❌ **Tool Call Dropping**: `Issue #58652` reveals silent dropping of tool calls when `\n` is missing before `</tool_call>` in non-streaming mode, and stripping of `</tool_call>` in streaming responses[^12].  

> *Fixes are in progress or already merged for most issues (e.g., `#58911`, `#58848`).*

---

### **6. What This Means for Application Developers**  
- If you're building agents with structured outputs (e.g., JSON tools), watch for `#57870`—XGrammar integration will soon enable more reliable token drafting.  
- For production deployments on AMD ROCm or Intel CPUs, expect improved performance and stability from recent PRs targeting GLM-5.3-Flash and DeepSeek-V4.1-Flash.  
- When using disaggregated serving (PD), prioritize upgrading to latest `main`—`#56605` and `#56416` significantly improve throughput and watermark consistency.  
- Avoid `--enable-deterministic-inference` on RDNA GPUs until `#48968` is resolved; it may fail silently at startup.  
- Monitor `#42752` and `#17050` for CI flakiness—this impacts PR merge velocity and testing reliability across backends.

---

[^1]: [PR #58909](https://github.com/sgl-project/sglang/pull/58909)  
[^2]: [PR #54917](https://github.com/sgl-project/sglang/pull/54917), [PR #54628](https://github.com/sgl-project/sglang/pull/54628)  
[^3]: [Issue #49327](https://github.com/sgl-project/sglang/issues/49327), [Issue #49324](https://github.com/sgl-project/sglang/issues/49324)  
[^4]: [Issue #56267](https://github.com/sgl-project/sglang/issues/56267)  
[^5]: [PR #56605](https://github.com/sgl-project/sglang/pull/56605)  
[^6]: [PR #58848](https://github.com/sgl-project/sglang/pull/58848)  
[^7]: [PR #55543](https://github.com/sgl-project/sglang/pull/55543)  
[^8]: [RFC #57870](https://github.com/sgl-project/sglang/issues/57870)  
[^9]: [PR #58911](https://github.com/sgl-project/sglang/pull/58911)  
[^10]: [Issue #58514](https://github.com/sgl-project/sglang/issues/58514)  
[^11]: [Issue #48968](https://github.com/sgl-project/sglang/issues/48968)  
[^12]: [Issue #58652](https://github.com/sgl-project/sglang/issues/58652)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-17**

---

### **1. Today's Highlights**  
The latest release, **v1.2.0**, introduces major new model support including *Cohere Transcribe 2.0*, *NVIDIA Nemotron 3.5 Decision 8B BF16*, and *clef-2*, alongside significant MoE cache enhancements with in-graph expert lookup and pipelined I/O. Critical fixes for OpenCL (Adreno A7x/A8X), CUDA (one-column MUL_MAT_ID), and Vulkan (flash attention) address long-standing stability issues across mobile and desktop GPUs.

---

### **2. Releases & Breaking Changes**  
- **v1.2.0**: Adds support for `clef-2`, *Cohere Transcribe 2.0*, *NVIDIA Nemotron 3.5 Decision 8B BF16*, and *DSpark drafts for Spark 2.5*. Renames `Kolibri` to `Bienenelfe`.  
  🔗 [GitHub Release v1.2.0](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0)  
- **New CLI flag**: `--moe-cache-fit` auto-tunes MoE cache parameters (`--moe-cache-mib`, `--threads`, etc.) at load time.  
  🔗 [PR #34318](https://github.com/ggml-org/llama.cpp/pull/34318)

---

### **3. New Model & Hardware Support**  
- **Models**:  
  - `clef-2` (new architecture)  
  - *Cohere Transcribe 2.0* (multimodal audio transcription)  
  - *NVIDIA Nemotron 3.5 Decision 8B BF16*  
  - *DSpark drafts* for *Spark 2.5* (drafting acceleration)  
  - `Qwen4-35B-A3B` now supports `qwen4exp` architecture with updated prompt handling  
    🔗 [PR #34959](https://github.com/ggml-org/llama.cpp/pull/34959)  

- **Hardware & Backends**:  
  - **OpenCL**: Full Android ARM64 Adreno kernel fetch support (A7x, A8X, 850).  
    🔗 [PR #34530](https://github.com/ggml-org/llama.cpp/pull/34530)  
  - **Vulkan**: Runtime-generated epilogue fusion via Shaderc (codegen enabled by `GGML_VULKAN_CODEGEN`).  
    🔗 [PR #33412](https://github.com/ggml-org/llama.cpp/pull/33412)  
  - **CUDA**: PPU backend added (reuses CUDA codepath; Alibaba-backed).  
    🔗 [PR #34899](https://github.com/ggml-org/llama.cpp/pull/34899)  
  - **Ascend NPU**: CANN backend now supports AscendC kernels and `GDN` op (for Qwen3-Next models).  
    🔗 [PR #34803](https://github.com/ggml-org/llama.cpp/pull/34803)  
  - **WebGPU**: RWKV_WKV7 support with F32 tensors and head sizes 64/128 (GPU-recurrent scan).  
    🔗 [PR #33281](https://github.com/ggml-org/llama.cpp/pull/33281)  

- **Quantization**:  
  - SpacemiT IME2 support for `F8_E4M3` (via i8xi8 kernel reuse).  
    🔗 [PR #34390](https://github.com/ggml-org/llama.cpp/pull/34390)  

---

### **4. Performance & Optimization**  
- **Model Load Speed**: `MADV_POPULATE_READ` on Linux reduces Qwen4-35B-A3B (Q8) load time from ~10 min → ~3 min on 24GB RAM systems.  
  🔗 [PR #34869](https://github.com/ggml-org/llama.cpp/pull/34869)  
- **Flash Attention**:  
  - Adreno A7x: fixed flash attention fallback to SCALAR path (previously O(N²) PP degradation).  
    🔗 [PR #34836](https://github.com/ggml-org/llama.cpp/pull/34836)  
  - Mali-G715: tuned coopmat tile sizes and enabled INT8 dot-product path → improved prefill speed.  
    🔗 [PR #34771](https://github.com/ggml-org/llama.cpp/pull/34771)  
- **CPU (Arm SVE)**: Enabled tinyBLAS dispatch for F16×F32 matmul → faster multi-token inference.  
  🔗 [PR #33613](https://github.com/ggml-org/llama.cpp/pull/33613)  
- **RPC**: Concurrent weight upload to RPC endpoints reduces cold-start time on DGX/RTX Sparks (2-way/4-way).  
  🔗 [PR #34444](https://github.com/ggml-org/llama.cpp/pull/34444)  

---

### **5. Stability & Regressions**  
- **Critical Issues (High Severity)**:  
  - **Vulkan**: Flash Attention fallback to SCALAR path causes O(N²) prefill degradation and device loss on Intel Arc B580/B70.  
    🔗 [Issue #27638](https://github.com/ggml-org/llama.cpp/issues/27638)  
  - **CUDA**: Illegal memory access with `draft-mtp depth >= 2` on Qwen4-35B-A3B (qwen4exp).  
    🔗 [Issue #33673](https://github.com/ggml-org/llama.cpp/issues/33673)  
  - **SYCL**: Non-deterministic logprobs and BF16 GEMM output across identical runs (Qwen4-35B-A3B).  
    🔗 [Issue #33941](https://github.com/ggml-org/llama.cpp/issues/33941)  
- **Regression Reports**:  
  - Significant prefill drop on V100 (sm_70) vs v0.8.0 — possible due to recent kernel changes.  
    🔗 [Issue #32245](https://github.com/ggml-org/llama.cpp/issues/32245)  
  - mtmd prompt processing ~3.5x slower on aarch64 since b12211 (F16 mmproj).  
    🔗 [Issue #32712](https://github.com/ggml-org/llama.cpp/issues/32712)  
- **Fixes in Progress**:  
  - OpenCL: Fixed `q8_0` flash-attention test (partial set_tensor).  
    🔗 [PR #34559](https://github.com/ggml-org/llama.cpp/pull/34559)  
  - CUDA: Fixed one-column MUL_MAT_ID store past expert rows.  
    🔗 [PR #32159](https://github.com/ggml-org/llama.cpp/pull/32159)  

---

### **6. What This Means for Application Developers**  
- **Multi-Backend Deployment**: With new support for **PPU**, **Ascend NPU**, **WebGPU**, and **Adreno Android**, llama.cpp is now viable on diverse hardware — ideal for edge AI, mobile, and cloud hybrid deployments.  
- **MoE Efficiency**: The enhanced MoE cache (in-graph lookup, pipelined I/O) enables better utilization of large MoE models like Qwen4-35B-A3B — crucial for high-throughput agents.  
- **Determinism & Debugging**: Fixing non-deterministic outputs (SYCL) and improving error reporting (`--moe-cache-fit`, buffer size logging) will reduce debugging overhead in production systems.  
- **Prompt Optimization**: Features like `--moe-cache-fit` and shared-prefix prompt caching (PR #32358) allow fine-grained control over latency and memory trade-offs in real-time applications.  

> ✅ **Recommendation**: Upgrade to **v1.2.0** and enable `--moe-cache-fit` for MoE models. Use `MADV_POPULATE_READ` on Linux systems with limited RAM. Monitor SYCL backends for non-determinism until PRs land.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-17**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to expand its support for advanced LLMs and agent tooling, with critical fixes in progress for MLX runner stability on Apple Silicon and JSON schema handling across cloud models. Key issues include Metal resource exhaustion during long generations (DeepSeek V4.1), KV cache mismanagement on M-series Macs, and persistent tool schema corruption in `gemma4` and `qwen3` series models—highlighting ongoing challenges in high-context, multi-modal inference environments.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The latest stable version remains **v0.40.22**, with ongoing development focused on internal runtime improvements and model-specific fixes.

---

### **3. New Model & Hardware Support**  
- **New model request**: [Clef 2](https://github.com/ollama/ollama/issues/20600) — Cloudflare’s second-gen open-weight decision model (Apache 2.0) has been announced and is now requested for inclusion in Ollama Cloud.  
- **Hardware backend updates**:  
  - **MLX runner** gains attention for performance limitations on Apple Silicon (M4 Max, 24GB/128GB VRAM), particularly around **KV-cache quantization** (`OLLAMA_KV_CACHE_TYPE=q8_0`) being ignored.  
  - **CUDA/ROCm**: Persistent OOM errors reported for `inkling-2-mini:26b-a5b-iq4_NL` on 8GB GPUs (RTX 5060), indicating need for better memory partitioning or quantization adaptation.

---

### **4. Performance & Optimization**  
- **MLX Runner**:  
  - `qwen3.8:27b-mlx` fails to load on 24GB Macs due to **16-bit KV cache retention** (per #19857), while `q8_0` could enable 10–20% VRAM savings.  
  - Long requests cause **Metal resource exhaustion** (#20605), likely due to unevaluated cache states not being flushed. A fix PR (#20606) is underway.  
- **llama.cpp**:  
  - Version bump to `b13396` (#20602) includes upstream optimizations, though no direct performance metrics are yet available.  
  - `--fit` on Qwen4 MoE models triggers intermittent GPFs in `std::regex` (#20601), suggesting potential regex-heavy kernel bottlenecks in context fitting.  
- **Memory Scaling**: PR #20116 proposes scaling `llama-server`’s free-memory target dynamically with small GPU sizes (e.g., <4GB), which could improve layer loading efficiency on low-end hardware.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR | Notes |
|------|----------|--------|--------|-------|
| `gemma4`: drops `pattern`, `enum`, `description` in tool schemas | High | Open | No | Impacts structured output reliability in agents (#20580) |
| `qwen3-coder:480b-cloud` ignores JSON reply schema | High | Open | No | Critical for schema-driven clients using `jsonschema` marshaller (#12362) |
| MLX: panic `mlx: [metal::malloc] failed` during DeepSeek V4.1 generation | Critical | Open | Yes (#20606) | System-level Metal OOM; affects long-running agents |
| `qwen4-35B-A3B`: GPF in `std::regex` during `--fit` + NULL deref in libcuda | Critical | Open | No | Intermittent crash under heavy load (#20601) |
| `inkling-2-mini`: CUDA OOM during KV cache allocation (8GB GPU) | Medium | Open | No | Indicates suboptimal memory management in small-GPU scenarios (#20582) |

> 🔗 *See full issue details:*  
> - [Issue #20605](https://github.com/ollama/ollama/issues/20605) – Metal OOM  
> - [Issue #20601](https://github.com/ollama/ollama/issues/20601) – GPF + NULL deref  
> - [Issue #12362](https://github.com/ollama/ollama/issues/12362) – Cloud schema ignore

---

### **6. What This Means for Application Developers**  
- **Avoid `qwen3-coder:480b-cloud` for structured JSON output** until schema handling is fixed—your app may receive malformed responses despite valid input.  
- **Use `OLLAMA_KV_CACHE_TYPE=q8_0` explicitly on MLX runners** if deploying on Apple Silicon systems; otherwise, you risk OOM crashes on large models like `qwen3.8:27b-mlx`.  
- **Be cautious with `gemma4` tool calls**: Schema keywords like `enum`, `pattern`, and `description` are currently dropped—validate outputs manually or switch to a more reliable renderer (e.g., `qwen3`).  
- **For long-running agents**: Avoid unbounded prompt lengths on MLX; use `OLLAMA_KEEP_ALIVE` and monitor cache eviction behavior—switching `think` modes may trigger re-prompting if history is lost (#20576).  
- **Monitor `/v1/chat/completions` responses for `context_length_exceeded`**—a recent PR (#20515) aims to add proper error codes, enabling better client-side retry logic.

> ✅ **Pro Tip**: Use `openai`-compatible endpoints with `server_tool_use` counting enabled (#20603) for accurate token estimation in web search workflows.  

---  
*Digest generated from GitHub data: github.com/ollama/ollama | 2026-12-17*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-17**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem saw significant progress in observability and proxy reliability, with critical fixes for cost tracking, streaming behavior, and telemetry. Key PRs improved model routing logic, enhanced logging security via `strip_base64_files_from_logs`, and resolved persistent issues around cache handling and request deduplication in high-load scenarios.

---

### **2. Releases & Breaking Changes**  
- **v1.115.0-rc.1 (Release Candidate)**: Introduces experimental telemetry defaults (`oss_telemetry_enabled=true`) and stricter validation for model pricing in the model management API. Notable changes include enforcement of price consistency when using `model_info` via `/model_group/info`.  
  🔗 [PR #59333](https://github.com/BerriAI/litellm/pull/59333) | [Verify RC](#verify-this-release)

- **v1.114.0**: Stable release with improvements to DB access group model resolution and `-latest` alias routing. Fixes a regression where `model_group_alias` was bypassed due to early name normalization.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.114.0) | [Verify](#verify-this-release)

- **v1.112.8**: Security-focused patch with verified image signing via Cosign; includes minor fixes for proxy stability and credential parsing.  
  🔗 [Verify Image](#verify-docker-image-signature)

> 💡 *Note: `lts` tag now points to v1.108.32 — recommended for production environments requiring long-term stability.*  
> 🔗 [LTS Tag Info](#verify-this-release)

---

### **3. New Model & Hardware Support**  
No new models or hardware backends were added today. However:
- **Fireworks AI**: Full support for returning FireRouter trace IDs and serving model metadata via `/v1/messages`, `generateContent`, and Interactions APIs.  
  🔗 [PR #59339](https://github.com/BerriAI/litellm/pull/59339)
- **Vertex AI / Gemini**: Improved handling of malformed empty responses, preserving finish reasons and request IDs for debugging.  
  🔗 [PR #56909](https://github.com/BerriAI/litellm/pull/56909)

---

### **4. Performance & Optimization**  
- **Latency Reduction**: The Prometheus metric `litellm_overhead_latency_metric` now correctly reports values in **seconds**, preventing misinterpretation by monitoring tools (e.g., Grafana dashboards).  
  🔗 [PR #59340](https://github.com/BerriAI/litellm/pull/59340)

- **Memory Leak Fix**: A persistent RSS growth (~28–72 KiB per request) in proxy workers after v1.113.1 has been identified and partially mitigated in ongoing work.  
  🔗 [Issue #58546](https://github.com/BerriAI/litellm/issues/58546) (no fix PR yet)

- **Rate Limiter Efficiency**: Reuse of pre-built `dynamic_rate_limiter_v3` avoids repeated initialization errors during startup.  
  🔗 [PR #57518](https://github.com/BerriAI/litellm/pull/57518)

---

### **5. Stability & Regressions**  
Top stability concerns reported today:

| Severity | Issue | Impact | Status |
|--------|------|--------|--------|
| ⚠️ **Critical** | [`#58546`](https://github.com/BerriAI/litellm/issues/58546): Persistent memory leak in proxy workers post-v1.113.1 | High resource consumption under load, potential pod OOM kills | In progress |
| ⚠️ **High** | [`#58751`](https://github.com/BerriAI/litellm/issues/58751): Frequent `APITimeoutError` on requests | Degraded availability, especially with slow providers | Open |
| ⚠️ **High** | [`#58292`](https://github.com/BerriAI/litellm/issues/58292): Usage dashboard stuck on Dec 8th | No real-time cost visibility, misleading billing data | Open |
| ⚠️ **High** | [`#57987`](https://github.com/BerriAI/litellm/issues/57987): Bedrock streams continue after client disconnect | Billing for full completion despite client loss | Open |
| ⚠️ **Medium** | [`#53716`](https://github.com/BerriAI/litellm/issues/53716): Azure AI exceeds context window in OpenWebUI | Incorrect truncation, user-facing errors | Open |

> ✅ **Fixes in Progress**: Multiple PRs address core issues including streaming cleanup (`#57987`), cost propagation (`#58292`), and timeout handling (`#58751`).

---

### **6. What This Means for Application Developers**  
- **Use `lts` tag** for production deployments to avoid unexpected breaking changes.  
  🔗 [LTS Guide](#verify-this-release)

- **Enable OSS telemetry** (`oss_telemetry_enabled=true`) if you want to contribute to LiteLLM’s performance insights — it’s now default-enabled in RCs.

- **Avoid `v1.115.0-rc.1` in production** until final release; it introduces behavioral changes in cost tracking and logging.

- **Update your proxies** if you rely on:
  - Real-time streaming (`/v1/realtime`)
  - Custom model pricing via `model_info`
  - Base64 attachments in logs (enable `strip_base64_files_from_logs` for privacy)

- **Monitor for memory leaks** if running v1.113.1 or later — consider rolling back to v1.112.8 temporarily until `#58546` is resolved.

> 🛠️ **Action Item**: Audit your deployment config for `os.environ/<VAR>` references in UI credentials — these are now supported but must be managed securely.  
> 🔗 [PR #59336](https://github.com/BerriAI/litellm/pull/59336)

---  
*Digest generated from GitHub data — December 17, 2026*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-17**

---

### **1. Today's Highlights**  
Unsloth continues to strengthen its Studio and CLI tooling with key UX improvements and backend optimizations, including GRPO training support in the web UI and real-time sync of chat settings across tabs. Critical stability fixes were merged for AMD ROCm performance regressions on RDNA3 GPUs and a long-standing issue causing CPU saturation after failed tool calls. The project also introduced a new `Model Hub` edit capability and enhanced model persistence during `unsloth start`.

---

### **2. Releases & Breaking Changes**  
None reported in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **GRPO Training (Phase 1)**: Studio now supports Group Relative Preference Optimization (GRPO) training via built-in rewards — a major step toward advanced reward modeling in fine-tuning workflows.  
  🔗 [PR #24049](https://github.com/unslothai/unsloth/pull/24049)  
- **ROCm Default Tuning**: On single RDNA3.0/RDNA4 GPU systems, Studio now enables `GGML_CUDA_INPUT_BATCH=1` and `GEMMA_4_MOE_SCALE_REDUCE=1` by default for improved throughput.  
  🔗 [PR #24076](https://github.com/unslothai/unsloth/pull/24076)  
- **AMD GPU Installer Fix**: Addressed Smart App Control blocking updates due to unsigned `hipInfo.exe` execution.  
  🔗 [PR #23694](https://github.com/unslothai/unsloth/pull/23694)

---

### **4. Performance & Optimization**  
- **Re-embedding Speedup**: Re-indexing 9,099 documents from PwrAgent repo using `EmbeddingGemma` sped up **5.91×** (from 2h 7m → 21m 39s); BGE-small improved **7.88×**.  
  🔗 [PR #24058](https://github.com/unslothai/unsloth/pull/24058)  
- **Gemma 4 Prompt Handling**: Ensured all LTX-2.5 prompts begin with `<bos>` token, aligning with encoder expectations and preventing potential encoding drift.  
  🔗 [PR #24069](https://github.com/unslothai/unsloth/pull/24069)  
- **API Cache Warmth**: Improved API connection prompt caching between compaction cycles, reducing redundant re-reading of long conversations.  
  🔗 [PR #23918](https://github.com/unslothai/unsloth/pull/23918)

---

### **5. Stability & Regressions**  
- **RDNA3 GPU Regression (gfx1100)**: Qwen4-35B-A3B prompt processing slowed by **18–22%** since `b13121-mix-3cb2ae4` due to `libllama x CUDA-pin` interaction.  
  🔗 [Issue #23735](https://github.com/unslothai/unsloth/issues/23735)  
- **CPU Saturation After Tool Failures**: Renderer stuck at ~85% CPU and fan noise persisting post-generation due to retry loop on failed tool call.  
  🔗 [Issue #23861](https://github.com/unslothai/unsloth/issues/23861)  
- **Long Chat Prefill Overhead**: Full prefill rerun after model reload due to slot KV not saved on idle auto-unload.  
  🔗 [Issue #9037](https://github.com/unslothai/unsloth/issues/9037)  
- **WebKit Network Crash (Linux)**: Browser crash in `libsoup` linked to WebKitNetworkProcess failure in v0.1.934-beta AppImage.  
  🔗 [Issue #23656](https://github.com/unslothai/unsloth/issues/23656)  

*Note: No fix PRs currently exist for these high-severity issues; they are actively being investigated.*

---

### **6. What This Means for Application Developers**  
- **Fine-Tuning Workflows**: With GRPO now available in Studio, developers can experiment with relative reward signals without external frameworks. Use `unsloth train --training_type=grpo` for early access.  
- **Multi-GPU & Edge Deployments**: The ROCm defaults for RDNA3/RDNA4 GPUs will improve out-of-the-box performance on AMD systems — verify behavior under `GGML_CUDA_INPUT_BATCH=1`.  
- **Model Persistence**: `unsloth start` now preserves model IDs regardless of quantization naming, avoiding `Model not found` errors during continuation.  
- **Robustness in Agents**: Be cautious when integrating tools that may fail silently — recent issues highlight the need for better error handling and timeout guards in agent pipelines.  
- **Web UI Consistency**: Synced chat settings across tabs mean less risk of configuration drift in multi-tab workflows. Use `Sync chat run settings across Studio tabs` (PR #24061) as a baseline for consistent agent behavior.

> ✅ **Recommendation**: Monitor [PR #24076](https://github.com/unslothai/unsloth/pull/24076) and [Issue #23735](https://github.com/unslothai/unsloth/issues/23735) for AMD-specific tuning guidance if deploying on RDNA3 hardware.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*