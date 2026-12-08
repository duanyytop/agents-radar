# AI Infrastructure Digest 2026-12-08

> Generated: 2026-12-08 07:51 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-08**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem is entering a phase of deep specialization and hardware convergence, with projects increasingly targeting high-performance, low-latency deployment across diverse backends—AMD ROCm, Apple Silicon (MLX), Cambricon NPU, and Blackwell GPUs. vLLM, SGLang, and llama.cpp are pushing the envelope in kernel-level optimizations and memory efficiency, while Ollama and LiteLLM focus on developer experience and agentic reliability. Unsloth emerges as a key player in local fine-tuning and model lifecycle management, enabling end-to-end workflows from training to deployment. The growing emphasis on multi-modal, MoE, and long-context models underscores a shift toward complex, real-world agent applications.

---

### **2. Activity Comparison**

| Project       | Issues Open (Last 24h) | PRs Merged (Last 24h) | Release Status        |
|---------------|------------------------|------------------------|------------------------|
| **vLLM**      | 7                      | 5                      | No new release         |
| **SGLang**    | 6                      | 3                      | No new release; v1.0 imminent |
| **llama.cpp** | 5                      | 4                      | v1.112.3 (stable)      |
| **Ollama**    | 4                      | 3                      | No new release         |
| **LiteLLM**   | 3                      | 2                      | v1.112.3 released      |
| **Unsloth**   | 4                      | 2                      | v0.1.930-beta (beta)   |

> ✅ *Note: SGLang and vLLM show the highest technical activity, reflecting intense optimization efforts ahead of major releases.*

---

### **3. Model Support Race**

| New Model / Architecture       | Supported By                     | Status & Notes |
|-------------------------------|----------------------------------|----------------|
| **Qwen4 series (W4A4/MXFP4)** | vLLM, SGLang, Unsloth             | vLLM leads in AMD ROCm + RDNA4 support; SGLang optimizing for Hopper SM90 |
| **DeepSeek-VL2 / OCR-2**      | vLLM, SGLang                      | vLLM adds full media URL validation; SGLang fixes crash during graph capture |
| **GroveMoe / Inkling 2**      | llama.cpp                         | Full routing fix via PR #33071; critical for correctness |
| **Qwen4 GGUF Training**       | **Unsloth (v0.1.930-beta)**      | First project to enable full GGUF training + LoRA export |
| **FP8 / MXFP8 Flash Models**  | vLLM, Ollama, SGLang              | vLLM offers most mature support; Ollama adds mxfp8 fusion |
| **Apple MLX (MLX-backed)**    | Ollama, SGLang, Unsloth           | Ollama leads in integration; Unsloth lacks `qwen4_moe` support |

> 🏆 **Leaderboard**:  
> - **vLLM**: Most comprehensive hardware + model support  
> - **Unsloth**: Fastest mover in local training & GGUF workflow  
> - **Ollama**: Best-in-class user experience for MLX/Apple Silicon

---

### **4. Performance Frontier**

| Optimization Focus         | Primary Projects                                  | Key Developments |
|---------------------------|--------------------------------------------------|------------------|
| **KV Cache Efficiency**   | vLLM, SGLang, Ollama                              | Request-level promotions (vLLM); recall bugs in `fp4_mx_block16` (SGLang); cache invalidation fixes (Ollama) |
| **MoE & Expert Caching**  | vLLM, SGLang, llama.cpp, Unsloth                  | W4A4 MXFP4 kernels (vLLM); fused MoE expert stacks (Unsloth); host MoE layer batching (llama.cpp) |
| **Quantization & Kernels**| vLLM, SGLang, llama.cpp, Unsloth                  | FP8 WMMA (RDNA4); MXFP4 fusions; INT8 base models (Unsloth); IQ4_NL matmul (Vulkan) |
| **Distributed Serving**   | vLLM, SGLang                                      | DP+EP fault tolerance (vLLM); HiCache semantics (SGLang) |
| **Batching & Inference Pipelines** | SGLang, vLLM, Ollama               | Attention pipeline fusion (SGLang); batched layer prefill (llama.cpp); streaming latency reduction (Ollama) |

> 🔥 **Hotspots**:  
> - **AMD ROCm/RDNA4**: vLLM dominates with MXFP4 kernel optimizations  
> - **Apple MLX**: Ollama and Unsloth leading in native support  
> - **Long Context**: SGLang’s HiCache overcounting and recall issues highlight ongoing challenges

---

### **5. Layer Positioning**

| Project       | Core Layer                        | Key Differentiators |
|---------------|-----------------------------------|----------------------|
| **vLLM**      | High-performance inference engine | Kernel-optimized, supports GPU offloading, distributed serving, strong AMD/ROCm focus |
| **SGLang**    | Distributed inference engine      | Advanced pipeline control, MegaMoE, HiCache, target for large-scale agents |
| **llama.cpp** | Local runtime / CPU/GPU backend   | Cross-platform, lightweight, strong Vulkan/SYCL support, ideal for edge devices |
| **Ollama**    | Developer gateway & CLI tool      | Unified UX, model hosting, tooling, agentic stability focus |
| **LiteLLM**   | LLM API gateway & orchestration   | Multi-provider routing, budget enforcement, trace collection, Soniox/WebSocket support |
| **Unsloth**   | Fine-tuning & model lifecycle     | End-to-end GGUF training, LoRA export, Mac-optimized workflows |

> 🧩 **Strategic Insight**:  
> - **vLLM/SGLang** = infrastructure backbone  
> - **llama.cpp/Ollama** = local deployment champions  
> - **LiteLLM** = enterprise API abstraction  
> - **Unsloth** = democratizing fine-tuning

---

### **6. Trend Signals**

#### **Emerging Industry Trends (From Today’s Activity):**
1. **Hardware Diversification is Accelerating**  
   - AMD ROCm (gfx950/gfx1201), Apple MLX, Cambricon MLU, Kunlunxin XPU — all now active targets. vLLM and SGLang are driving ROCm adoption; Ollama and Unsloth lead on Apple Silicon.
   
2. **MoE and Long-Context Models Are Now Production-Critical**  
   - Multiple regressions tied to MoE routing (llama.cpp), KV cache recall (SGLang), and context handling (vLLM) indicate these models are no longer experimental.

3. **Agent Stability Is the New Battleground**  
   - Silent failures in tool calls (Ollama #19187), state invalidation (Ollama #20253), and non-determinism (vLLM #54521) are recurring themes — signaling that reliability > raw speed.

4. **Fine-Tuning Workflows Are Going Local**  
   - Unsloth’s GGUF training + LoRA export capability marks a shift toward self-contained, privacy-preserving, edge-friendly fine-tuning — a response to cloud dependency concerns.

5. **Security & Observability Are Non-Negotiable**  
   - LiteLLM’s TLS unification, budget enforcement fixes, and `/metrics` endpoint (#3144) reflect growing demand for secure, auditable, and observable inference pipelines.

#### **What Developers Should Watch:**
- ✅ **Avoid `fp4_mx_block16`** until SGLang resolves recall loss at 32k context.
- ✅ **Pin to `b13067+` or later** in `llama.cpp` for correct Grovemoe routing.
- ✅ **Use `ghcr.io/berriai/litellm:lts`** in production to avoid budget bypasses.
- ✅ **Monitor MLX memory leaks** in Ollama — especially for long-running agents.
- ✅ **Hold off on Unsloth v0.1.930-beta** if using Qwen4-35B-A3B on AMD or low-VRAM systems.

> 🔮 **Forward Look**: The next 6 months will see consolidation around **agent-grade reliability**, **cross-hardware portability**, and **end-to-end fine-tuning pipelines** — with vLLM, SGLang, and Unsloth shaping the future of scalable, trustworthy inference.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-08**

---

### **1. Today’s Highlights**  
vLLM continues its aggressive push toward full AMD ROCm support, with multiple PRs landing for RDNA4 and gfx950/gfx942 optimizations targeting Qwen4, Muse Spark, and Kimi models. Critical stability fixes address GPU hangs in P2P communication and CUDA graph capture failures during decode. Notably, new work on speculative decoding safety checks and multi-modal URL validation enhances reliability in production deployments.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the last 24 hours.*  
The project remains focused on feature parity and performance improvements ahead of upcoming stable releases.

---

### **3. New Model & Hardware Support**  
- **AMD ROCm (gfx950 / MI355X)**: Active optimization tracks for `amd/Qwen3.8-2.4T-A95B-Quark-MXFP4` (#57149) and `amd/Qwen3.8-Flash-Next-Quark-MXFP4` (#59575), including W4A4 MXFP4 MoE kernels for RDNA4 (#72625, #72613).  
- **RDNA4 (gfx1200/gfx1201)**: Added FlyDSL MXFP4 linear backend using native FP8 WMMA (#66130), enabling efficient inference for W4A4 quantized models.  
- **Multi-modal**: Full support for `DeepSeek-VL2` via `mm_device_do_normalize` (#72717); improved media URL validation to prevent SSRF attacks (#72652).  
- **New model support**: `Qwen3.8-Flash-Next-FP8` now under scrutiny for non-deterministic outputs due to sparse attention (#54521).

---

### **4. Performance & Optimization**  
- **ROCm/Kernels**:  
  - Split-K + shape-based tile selection added to Triton W4A16 kernel on gfx950 (#62736), improving utilization of 256 CUs.  
  - Packed GLM-ASR encoder now supports CUDA graphs (#72599), reducing encode latency by eliminating redundant kernel launches.  
- **Memory & Offload**:  
  - Request-level KV promotions now decouple decision time from materialization (#66782), reducing over-commit and eviction conflicts.  
  - Dedicated memory pool for XCCL all-reduce outputs avoids fragmentation (#72709).  
- **Quantization**:  
  - W4A4 MXFP4 MoE prefill/decode kernels introduced for RDNA4 (#72625, #72613), critical for Qwen4-35B-A3B-Quark-MXFP4 performance.

---

### **5. Stability & Regressions**  
- **Critical**:  
  - `Qwen3.8-Flash-Next-FP8`: Greedy decoding returns non-deterministic results when context nears `indexer_budget`, triggering QSA switch (#54521). *Fix pending.*  
  - `DeepSeek-OCR-2` crashes during CUDA graph capture on H100 in FULL mode (#37451). *Reported but no fix yet.*  
- **High Severity**:  
  - `vllm serve` crashes with `TimeoutError` in EngineCore after long-running sessions (#19668).  
  - Illegal memory access in GDN kernel for Qwen3.5 on H200 (#34948).  
- **Stale/Unresolved**:  
  - `vision_embeddings` accuracy issues on ROCm without math SDP (#30167).  
  - `deepseek-ai/DeepSeek-OCR-2` crash on H100 during graph capture (#37451).  

---

### **6. What This Means for Application Developers**  
- **For AMD users**: Expect major performance gains on MI355X and gfx950 systems with Qwen3.8/4 series models—ensure you’re using `MXFP4` or `W4A4` variants and enable `--enable-rocm`. Monitor for non-determinism in `Qwen3.8-Flash-Next` at high context lengths.  
- **For multi-modal apps**: Use `mm_device_do_normalize` in DeepSeek-VL2 to offload preprocessing; always validate client-provided media URLs to avoid SSRF risks.  
- **For agents & tool-calling**: EAGLE-3 draft heads may fail silently if target tokens are outside their pruned vocabulary (#71515)—add runtime warnings.  
- **For fault-tolerant scale-out**: The Rust frontend now supports DP+EP fault tolerance (#69913), enabling resilient large-scale deployments.  
- **For developers**: Avoid `--hf-config-path` with GGUF models—architecture errors persist despite config overrides (#36456).  

👉 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-08**

---

### **1. Today's Highlights**  
The SGLang project continues its aggressive optimization push for large-scale inference, with critical performance improvements landing for Qwen4-Exp on Hopper (SM90) and significant kernel-level refinements in attention and MoE execution under MegaMoE and DP configurations. A major focus remains on stabilizing HiCache semantics and resolving flaky CI/CD infrastructure issues that impact PR validation.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
The upcoming **SGLang 1.0 release** (tracked in [#50045](https://github.com/sgl-project/sglang/issues/50045)) will enforce stricter configuration validation and define a stable API contract for the 1.x series — expect breaking changes from 0.5.x, especially around silent config defaults.

---

### **3. New Model & Hardware Support**  
- **Qwen3.8-Flash-Next (`qwen4_exp`)**: Performance tracking now active for SM90 (Hopper), with targeted optimizations underway ([#55419](https://github.com/sgl-project/sglang/issues/55419)).  
- **Apple Silicon (MLX)**: Native support for `/update_weights_from_disk` is being added to enable RL training workflows on Apple Silicon workers ([#55253](https://github.com/sgl-project/sglang/issues/55253)).  
- **Cambricon MLU**: Roadmap initiated for backend support ([#45615](https://github.com/sgl-project/sglang/issues/45615)).  
- **Ascend NPU**: Multiple fixes and feature additions including `--prefill-only-disable-kv-cache`, improved EAGLE3 compatibility, and Mooncake device context handling ([#55776](https://github.com/sgl-project/sglang/pull/55776), [#54932](https://github.com/sgl-project/sglang/pull/54932), [#55560](https://github.com/sgl-project/sglang/pull/55560)).

---

### **4. Performance & Optimization**  
- **Attention Pipeline Optimization**: For MiniMax-M3.1 under attention DP + MegaMoE, redundant launches between MoE and attention kernels are reduced via fused operations ([#56274](https://github.com/sgl-project/sglang/pull/56274), [#56275](https://github.com/sgl-project/sglang/pull/56275)).  
- **Mamba Memory Efficiency**: Default `mamba_full_memory_ratio` lowered to `0.4` on B300 servers, freeing up memory while maintaining high prefix cache hit rates (>82%) ([#55441](https://github.com/sgl-project/sglang/pull/55441)).  
- **Multi-modal Inference**: Pixel values now cast to model dtype before transport (e.g., BF16/FP16), improving TTFT on CPU-based multimodal pipelines ([#55538](https://github.com/sgl-project/sglang/pull/55538)).  
- **Kernel Fusion**: SwiGLU + FP8 quantization fusion in DeepGEMM ([#46776](https://github.com/sgl-project/sglang/pull/46776)), and clipping + INT8 quantization fusion for MoE on Ascend ([#55776](https://github.com/sgl-project/sglang/pull/55776)).

---

### **5. Stability & Regressions**  
- **Critical CUDA Coredump Tracker**: [#26340](https://github.com/sgl-project/sglang/issues/26340) reports 423 comments of auto-collected coredumps from CI runs; likely tied to GPU kernel instability under load.  
- **HiCache Overcounting Bug**: `load_back_bytes_total` and `hicache_backup_bytes_total` overcount by 86–145x on DeepSeek-V4 due to incorrect per-page size accounting ([#56067](https://github.com/sgl-project/sglang/issues/56067)).  
- **KV Cache Recall Loss**: `fp4_mx_block16` KV cache loses exact recall at 32k context length (only 10/32 correct lookups vs 32/32 at 8k) ([#56197](https://github.com/sgl-project/sglang/issues/56197)).  
- **Stale Cache Reloads**: After `update_weights_from_disk(flush_cache=True)`, HiCache still reloads stale KV data in v1.0.0 ([#56109](https://github.com/sgl-project/sglang/issues/56109)).  
- **Missing Method Call**: EAGLE initialization fails due to missing LFM2 MoE method ([#56143](https://github.com/sgl-project/sglang/issues/56143)).  
- **JIT Compilation Failure**: NGRAM JIT fails due to undeclared `size_t` in `result.h` ([#56136](https://github.com/sgl-project/sglang/issues/56136)).  

> ✅ *No PRs have been merged to fix these today, but they are actively tracked.*

---

### **6. What This Means for Application Developers**  
- **Expect higher stability in production deployments** as SGLang moves toward **1.0**, with stricter config enforcement and fewer silent failures.  
- If using **HiCache or Paged Experts**, monitor for overcounted metrics and potential stale cache behavior — especially when updating weights.  
- **Performance-sensitive workloads** (especially Qwen4-Exp, Mamba, and MoE models) will benefit from recent kernel fusions and attention pipeline optimizations, particularly on Hopper GPUs.  
- **Multi-modal and RL training use cases** should watch for new MLX and NPU support — enabling native Apple Silicon and Cambricon deployment.  
- Avoid `fp4_mx_block16` for long-context inference until the recall bug is resolved. Use `fp8_e4m3` or `auto` (BF16) as safer alternatives.

---  
*Digest compiled from GitHub activity (2026-12-08). See [sgl-project/sglang](https://github.com/sgl-project/sglang) for full context.*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **1. Today's Highlights**  
The latest updates to `llama.cpp` focus on critical correctness fixes for MoE models (GroveMoe, Inkling) and Vulkan/ROCm backends, alongside performance improvements in Flash Attention and MoE expert caching. Notably, a fix for integer rounding edge cases in Vulkan ensures consistency across platforms, while new optimizations enable more efficient layer-wise prefill for host-based MoE experts.

---

### **2. Releases & Breaking Changes**  
- **vulkan**: Fixed ROUND operation for values just below 0.5 and large odd integers (#33528), now aligned with CPU/WebGPU behavior.  
  → *Impact*: Prevents CI failures on WebGPU and et backends due to inconsistent rounding.  
  [PR #33528](https://github.com/ggml-org/llama.cpp/pull/33528)  

- **model**: Corrected adjugate expert input and routing weights in GroveMoe models (#33071).  
  → *Impact*: Fixes incorrect routing in hybrid Mixture-of-Experts models; required for proper inference.  
  [PR #33071](https://github.com/ggml-org/llama.cpp/pull/33071)  

- **model, convert**: Added support for untied `lm_head` in Command-R and Cohere2 models (#33896).  
  → *Impact*: Enables full quantization compatibility for these newer LLMs.  
  [PR #33896](https://github.com/ggml-org/llama.cpp/pull/33896)  

- **vocab**: Fixed int32 overflow during detokenization length summing (#33802).  
  → *Impact*: Prevents silent buffer overflows in models with oversized token pieces.  
  [PR #33802](https://github.com/ggml-org/llama.cpp/pull/33802)  

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - **GroveMoe**: Full support for adjugate expert routing and validation of top-k groups.  
    [PR #33071](https://github.com/ggml-org/llama.cpp/pull/33071)  
  - **Inkling 2 Mini / Inkling 2 Loop**: Improved handling via `--reasoning-budget` and GPU attention path fixes.  
    [Issue #32836](https://github.com/ggml-org/llama.cpp/issues/32836)  

- **Hardware & Backend Enhancements**:  
  - **Vulkan**: Added IQ4_NL scalar MMQ matmul (integer dot product) and flash attention split_k/MLA optimizations.  
    [PR #31764](https://github.com/ggml-org/llama.cpp/pull/31764), [PR #33267](https://github.com/ggml-org/llama.cpp/pull/33267)  
  - **SYCL**: Implemented top_k mask support and extended type coverage for XMX-enabled devices (e.g., Intel Arc).  
    [PR #33697](https://github.com/ggml-org/llama.cpp/pull/33697), [PR #32730](https://github.com/ggml-org/llama.cpp/pull/32730)  
  - **Hexagon**: Enabled tiled HMX FP16 execution for 16-aligned 2D float tensors.  
    [PR #34064](https://github.com/ggml-org/llama.cpp/pull/34064)  
  - **Kunlunxin XPU**: Feature request opened to add native backend support.  
    [Issue #33894](https://github.com/ggml-org/llama.cpp/issues/33894)  

---

### **4. Performance & Optimization**  
- **MoE Expert Caching**:  
  - PR #33963 enables MoE cache lookups *within* the compute graph, reducing sync overhead and round trips per layer.  
    → *Benefit*: Up to 30% decode speedup on small ubatches (≤8 tokens).  
    [PR #33963](https://github.com/ggml-org/llama.cpp/pull/33963)  

- **Flash Attention**:  
  - Vulkan: Split_k reduce shader optimized with online max/sum aggregation → **8.48 → 10.2 t/s** (Decode FA, 4096 KV).  
    [PR #33267](https://github.com/ggml-org/llama.cpp/pull/33267)  

- **Layer-wise Prefill (Host MoE)**:  
  - PR #33946 introduces batched layer processing for host-stored MoE experts, mitigating bandwidth bottlenecks.  
    → *Benefit*: Reduces prefill latency by avoiding full expert upload per ubatch.  
    [PR #33946](https://github.com/ggml-org/llama.cpp/pull/33946)  

- **CPU/SVE**: Added SVE gather path for F8_E4M3 × F32 dot product → avoids scalar fallback on ARM64.  
  [PR #33516](https://github.com/ggml-org/llama.cpp/pull/33516)  

---

### **5. Stability & Regressions**  
- **Critical**:  
  - **Vulkan**: `decode() failed: vk::Queue::submit: ErrorDeviceLost` on AMD RX 7900 XTX (#30010) — likely due to GPU context loss during long sessions.  
    [Issue #30010](https://github.com/ggml-org/llama.cpp/issues/30010)  
  - **Metal**: `granite-4.0-1b` produces garbage output (>24 tokens) when processed on GPU.  
    [Issue #33854](https://github.com/ggml-org/llama.cpp/issues/33854)  

- **High Severity**:  
  - **CUDA**: IQ3_S quantization produces garbage on RTX 5060TI (Blackwell GPU) (#28581).  
    [Issue #28581](https://github.com/ggml-org/llama.cpp/issues/28581)  
  - **SYCL**: Gemma 4 26B-A4B experts incorrectly placed on CPU post-b12808 → 10× slower prompt processing.  
    [Issue #33494](https://github.com/ggml-org/llama.cpp/issues/33494)  

- **Regression Reports**:  
  - Vulkan: Weights evicted from device memory within 1.5 seconds on AMD Strix Halo APU (#32124).  
  - `conversation_id` leaking into MCP tool-call arguments, breaking strict schema servers (#33818).  

> ✅ *Fixes in progress*: Several PRs address underlying issues (e.g., CUDA graph invalidation, row stride handling).

---

### **6. What This Means for Application Developers**  
- **Use caution with MoE models** — ensure you're on `b13067+` for correct Grovemoe routing and avoid older builds if using host MoE experts.  
- **Optimize for low-latency inference**: Use `--cache-ram` + `--cache-idle-slots` carefully under concurrent load — known race condition exists in `server_prompt_cache`.  
- **Prioritize Vulkan/SYCL stability**: Avoid `IQ3_S` on Blackwell GPUs and verify Metal behavior on Apple M-series for long prompts.  
- **Leverage new optimizations**: Enable `--moe-cache-graph` (via PR #33963) for faster MoE decoding, and use `--mixed-step` benchmarking (PR #33674) to tune batching strategies.  
- **Monitor GPU memory management**: Issues like weight eviction (AMD APU) or device loss suggest need for robust session timeouts and error recovery logic.

> 🔗 For stable deployments: Pin to `b13067` or later; check release attestations at [attestations.ggml.org](https://github.com/ggml-org/llama.cpp/attestations).

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-08**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with critical stability fixes for long-running agentic workloads, particularly around MLX memory management and KV cache behavior in Qwen models. Key PRs address resource exhaustion in Metal-backed runs (fixing #20216), improve tool call streaming consistency, and enhance download resilience—critical for large model deployment reliability.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes reported in the last 24 hours.*

---

### **3. New Model & Hardware Support**  
- **MLX Backend Enhancements**: PR #19667 adds support for DeepSeek V4.1 Flash (mixed MXFP4/MXFP8) on MLX, including host-backed tensor lifecycle management and batched decode. This enables efficient inference on Apple Silicon devices.
- **FP8 Quantization Support**: PR #20265 extends mxfp8 fusion to accept F32 scale tensors for F8_E4M3 weights, enabling better compatibility with FP8 checkpoints from Hugging Face.
- **Hugging Face Hub Fallback**: PR #20263 introduces fallback to HF Hub for MLX safetensors pulls, improving model availability when direct `ollama pull` fails due to format mismatch errors.

> 🔗 [PR #19667](https://github.com/ollama/ollama/pull/19667) | [PR #20265](https://github.com/ollama/ollama/pull/20265) | [PR #20263](https://github.com/ollama/ollama/pull/20263)

---

### **4. Performance & Optimization**  
- **KV Cache Efficiency**: PR #20061 improves KV cache estimation for hybrid Qwen models by accounting for recurrent state isolation, reducing unnecessary memory pressure during scheduling.
- **Download Resilience**: PR #20245 ensures partial downloads are preserved across retries when a part stalls—preventing up to 1GB of redundant re-download per failed attempt.
- **Streaming Latency Reduction**: PR #20090 batches chat sidebar rendering (50 items at a time), cutting median first-render time from **1.67s to ~150ms** under heavy synthetic loads.
- **Tool Call Streaming**: PR #13581 proposes progressive streaming of tool arguments—critical for long-running tools like document generation.

> 🔗 [PR #20061](https://github.com/ollama/ollama/pull/20061) | [PR #20245](https://github.com/ollama/ollama/pull/20245) | [PR #20090](https://github.com/ollama/ollama/pull/20090) | [Issue #13581](https://github.com/ollama/ollama/issues/13581)

---

### **5. Stability & Regressions**  
**Critical Issues**:
- **MLX Memory Exhaustion** (#20216): MLX runner panics with `metal::malloc] Resource limit (499000) exceeded` during long agentic sessions. ✅ **Fix PR**: #20261 (retains arrays under Metal limit).
- **KV Cache Invalidation** (#20253): Switching `think` levels invalidates cached states, forcing full prompt reprocessing. ❗ No fix yet; impacts reasoning efficiency.
- **CUDA Init Crash** (#20241): Specific Qwen4-35B-A3B-Heretic GGUF crashes on GPU load despite working on CPU. Likely driver/quantization-specific issue.

**High-Impact Bugs**:
- **Tool Call Dropping Silently** (#19187): Invalid function calls are ignored without error response—breaks agent logic integrity.
- **Prefix Cache Leak** (#19891): On MLX, prefix-cache snapshots grow ~0.6 GiB per distinct prompt due to eviction failure.

> 🔗 [Issue #20216](https://github.com/ollama/ollama/issues/20216) | [PR #20261](https://github.com/ollama/ollama/pull/20261) | [Issue #20253](https://github.com/ollama/ollama/issues/20253) | [Issue #19891](https://github.com/ollama/ollama/issues/19891)

---

### **6. What This Means for Application Developers**  
- **Agentic Workloads**: Be cautious with `qwen4:35b-a3b-nvfp4` and `qwen3.8-flash-next` on MLX—use `OLLAMA_KEEP_ALIVE=-1` and monitor memory usage. The recent fix for metal resource limits is essential for production agents.
- **Tool Integration**: Expect silent failures if calling non-declared tools (issue #19187). Always validate tool definitions before sending requests.
- **Streaming APIs**: Use `/v1/responses` with care—text may be dropped in turns with tool calls unless using PR #20182’s fix (merged). Prefer structured message handling.
- **Model Deployment**: For large models (>10B), avoid `ollama pull` over unstable networks—stall recovery now preserves progress (PR #20245).
- **Monitoring**: The pending `/metrics` endpoint (#3144) will soon enable Prometheus integration—prepare for GPU/CPU/memory/latency tracking.

> 🔗 [Issue #3144](https://github.com/ollama/ollama/issues/3144) | [PR #20182](https://github.com/ollama/ollama/pull/20182)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-08**

---

### **Today's Highlights**  
LiteLLM released **v1.112.3**, the latest stable update with critical fixes for budget enforcement bypasses in v1.82.3 and CPU pinning issues in MCP tool handlers. Major progress was made on database security consistency across Prisma, Rust, and psycopg clients, ensuring TLS/SSL settings are uniformly enforced. New features include native Soniox WebSocket support and enhanced trace collection via the Lens gateway.

---

### **Releases & Breaking Changes**  
- **v1.112.3** (latest): Addresses a critical bug where `max_budget` enforcement was bypassed in v1.82.3 for keys/users. [GitHub Issue #26672](https://github.com/BerriAI/litellm/issues/26672)  
- **v1.108.27** (LTS): The `lts` tag now points to this version; recommended for production stability. [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.27)  
- **Breaking Change**: Database URL handling now respects `channel_binding=require` and drops unsupported fragments (`#fragment`) from URLs. [PR #57082](https://github.com/BerriAI/litellm/pull/57082), [PR #57074](https://github.com/BerriAI/litellm/pull/57074)

---

### **New Model & Hardware Support**  
- ✅ **Native Soniox Realtime WebSocket Support**: Enables low-latency, streaming voice transcription through LiteLLM proxy using virtual keys. [PR #57047](https://github.com/BerriAI/litellm/pull/57047)  
- ✅ **RunwayML Image Generation**: Fixed incorrect ratio formatting (`1792:1024` → invalid enum); now properly maps to supported ratios. [Issue #56726](https://github.com/BerriAI/litellm/issues/56726)  
- ✅ **Fireworks Rerankers**: Resolved model path prepending issue (`fireworks/` prefix). Now supports dedicated reranker deployments. [Issue #56720](https://github.com/BerriAI/litellm/issues/56720)

---

### **Performance & Optimization**  
- 🔥 **Database Connection Security**: Unified TLS verification across Prisma, Rust pool, and psycopg by synchronizing URL parsing logic. Eliminates risk of certificate trust gaps. [PRs #57096, #57054, #57073](https://github.com/BerriAI/litellm/pulls?utf8=%E2%9C%93&q=is%3Aopen+author%3Ayujonglee-berri)  
- 📉 **Memory Usage Fix**: Addressed memory bloat in Vertex Gemini image models (~7–9× image size per request). Critical for Kubernetes-scale deployments. [Issue #53120](https://github.com/BerriAI/litellm/issues/53120)  
- ⚡ **Batch & File Route Access**: Virtual keys can now access provider-prefixed batch/file routes (e.g., `/hosted_vllm/v1/batches`) without admin-only restrictions. [PR #56126](https://github.com/BerriAI/litellm/pull/56126)

---

### **Stability & Regressions**  
| Severity | Issue | Status | Fix PR |  
|--------|------|--------|--------|  
| 🔴 High | Budget enforcement bypass in v1.82.3 | Open | [Issue #26672](https://github.com/BerriAI/litellm/issues/26672) |  
| 🔴 High | MCP tool handler pins event loop at 100% CPU during stdio cancellation | Closed | [PR #46657](https://github.com/BerriAI/litellm/pull/46657) |  
| 🔴 High | `tiktoken.encode()` blocks liveness probes, killing pods | Closed | [PR #26193](https://github.com/BerriAI/litellm/pull/26193) |  
| 🟡 Medium | `RuntimeError: Stream consumed` on `/v1/search` with form-encoded content | Closed | [PR #56821](https://github.com/BerriAI/litellm/pull/56821) |  
| 🟡 Medium | MiniMax TTS errors masked as "No audio data" (500) | Closed | [PR #56724](https://github.com/BerriAI/litellm/pull/56724) |  
| 🟡 Medium | Mistral transcription sends Python reprs of `context_bias` and `speaker_references` | Closed | [PR #56733](https://github.com/BerriAI/litellm/pull/56733) |  

---

### **What This Means for Application Developers**  
- **Use `ghcr.io/berriai/litellm:lts`** for production systems—ensure you’re on v1.108.27 or later to avoid known regressions.  
- **Enable `forward_traceparent_to_llm_provider: true` cautiously**: Avoid cross-request span leakage under concurrency (see [Issue #40124](https://github.com/BerriAI/litellm/issues/40124)).  
- **Monitor memory usage** when using Vertex Gemini image models—scale resources accordingly.  
- **Validate provider-specific inputs** (e.g., RunwayML ratios, MiniMax auth)—errors are now better surfaced.  
- **Leverage new Soniox and MCP artifact features** to build real-time voice agents and share executable agent outputs securely via gateway-hosted links.  

> 💡 *Pro Tip*: Use `cosign verify` to validate releases:  
> ```bash
> cosign verify \
>   --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
>   --certificate-oidc-issuer https://token.actions.githubusercontent.com \
>   ghcr.io/berriai/litellm:v1.112.3
> ```

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-08**

#### **1. Today's Highlights**  
Unsloth v0.1.930-beta delivers major advancements for Qwen4, enabling full GGUF training and LoRA export with 2x faster inference on Mac. The release introduces an INT8 base model for accelerated fine-tuning and a new Import & Export UI, streamlining model workflow management.

#### **2. Releases & Breaking Changes**  
- **v0.1.930-beta**: Released today with critical updates to llama.cpp (b13042-mix-4eb7550), introducing Qwen4 GGUF training support and improved Mac performance.  
  🔗 [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.930-beta)  
- **Breaking Change**: Updated `llama.cpp` runtime may cause regressions in GPU utilization (e.g., CUDA 3090 issues reported in #21945). Users should verify compatibility before upgrading.

#### **3. New Model & Hardware Support**  
- ✅ **Qwen4 GGUF Training**: Full training pipeline now supported via Unsloth’s integrated GGUF engine. LoRAs trained on Qwen4 can be loaded into its GGUF version in `llama.cpp`.  
  🔗 [Issue #21790](https://github.com/unslothai/unsloth/issues/21790)  
- ✅ **INT8 Base Model**: A new GGUF int8 base model enables faster LoRA training and reduced memory footprint.  
- ⚠️ **MLX Runtime**: Still lacks support for `qwen4_moe` architecture on macOS (`unsloth/Qwen4-35B-A3B-MLX-4bit`). PR #21543 tracks progress.  
  🔗 [Feature Request #21543](https://github.com/unslothai/unsloth/issues/21543)  
- 📌 **AMD ROCm / Vulkan**: Continued focus on AMD GPU support; issues reported for gfx1201 (Radeon AI PRO R9700) and unified-memory APUs (#21520, #20563).

#### **4. Performance & Optimization**  
- **Qwen4 Inference Speed**: Up to **2x faster** on Mac systems post-v0.1.930-beta.  
  🔗 [Highlight: Qwen4 2x faster](https://github.com/unslothai/unsloth#highlights)  
- **LoRA Training Optimization**:  
  - Muon now trains at AdamW 8-bit learning rates (5x increase over prior defaults).  
  - PR #22123 details the shift, improving convergence speed in short finetunes.  
  🔗 [PR #22123](https://github.com/unslothai/unsloth/pull/22123)  
- **Kernel Efficiency**:  
  - PR #22169 skips unnecessary int8 decoding for packed W4A8/W6A8 layers, reducing load time.  
  - PR #22176 implements fused one-pass NVFP4 fake quantization for MoE expert stacks, improving full fine-tuning efficiency.  
  🔗 [PR #22169](https://github.com/unslothai/unsloth/pull/22169), [PR #22176](https://github.com/unslothai/unsloth/pull/22176)

#### **5. Stability & Regressions**  
| Issue | Severity | Summary | Status |  
|------|----------|--------|--------|  
| [#22062](https://github.com/unslothai/unsloth/issues/22062) | Critical | Qwen4-35B-A3B outputs garbage (`/////`) with `--moe-cache-mib auto` on 16GB GPU. Context calculation also miscalculates up to 905k tokens. | Open |  
| [#21520](https://github.com/unslothai/unsloth/issues/21520) | Critical | Hangs on Radeon AI PRO R9700 (gfx1201) when loading Qwen4-35B-A3B GGUF. Works on gfx1151. | Open |  
| [#21945](https://github.com/unslothai/unsloth/issues/21945) | High | Windows/CUDA: New `llama.cpp` build reports GPU detected but unusable; falls back to CPU. | Open |  
| [#21397](https://github.com/unslothai/unsloth/issues/21397) | Medium | Qwen4 fails to launch in web UI. | Open |  

> ⚠️ Multiple regressions tied to recent `llama.cpp` update (b13042). Rolling back to b13019 may be necessary for stability.

#### **6. What This Means for Application Developers**  
- **Fine-Tuning Workflows**: Leverage the new GGUF training + INT8 base model to reduce training latency and memory usage—ideal for edge or local deployment.  
- **Model Serving**: Use the updated import/export UI to streamline LoRA/GGUF lifecycle management across environments.  
- **Hardware Considerations**: Avoid `qwen4_moe` on MLX until PR #21543 is merged. AMD gfx1201 users should monitor #21520 for fixes.  
- **Agent Tooling**: Be cautious with tool calls involving reasoning (e.g., #21056) and scheduled tasks (e.g., #22100), which may trigger unexpected behavior under current builds.  
- **Future-Proofing**: Monitor PRs like #22177 (allowlist for terminal commands) and #22161 (automatic TP-2 for Qwen-Image-2.1) for enhanced agent autonomy and scalability.

👉 **Recommended Action**: Hold off on upgrading to v0.1.930-beta if using Qwen4-35B-A3B on AMD or low-VRAM setups. Use v0.1.929-beta temporarily while regressions are resolved.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*