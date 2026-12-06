# AI Infrastructure Digest 2026-12-06

> Generated: 2026-12-06 03:27 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

---

### **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-06**

---

#### **1. Ecosystem Overview**  
The AI inference and serving landscape in late 2026 is defined by rapid convergence toward **high-throughput, low-latency, multi-modal, and cross-platform deployment**. Projects are increasingly focused on optimizing next-gen models (Qwen4, MoE, Mamba2) across diverse hardware—from consumer GPUs to edge SoCs and NPU accelerators. A clear shift toward **production-grade stability**, **secure CI/CD pipelines**, and **agent-centric workflows** is evident, with strong emphasis on reproducibility, memory safety, and cost-aware inference. The ecosystem is maturing beyond raw performance, now prioritizing reliability, correctness, and developer experience.

---

#### **2. Activity Comparison**

| Project       | Open Issues | Open PRs | Release Status         | Key Activity Focus                     |
|---------------|-------------|----------|------------------------|----------------------------------------|
| **vLLM**      | 78          | 142      | No new release (dev)   | Scheduler innovation, FP8/NVFP4 fixes |
| **SGLang**    | 63          | 91       | v1.0 roadmap active    | Multi-modal, HiCache, SM120 support   |
| **llama.cpp** | 58          | 117      | `b13023`, `b13017`, `b13007` | Hexagon/Vulkan/CUDA kernel tuning     |
| **Ollama**    | 82          | 67       | `v0.40.22-rc0` released | ROCm/Windows stability, VRAM fix     |
| **LiteLLM**   | 45          | 78       | `v1.114.0-dev.2`, LTS `v1.108.26` | Security hardening, tooling fixes    |
| **Unsloth**   | 76          | 89       | No new release         | MoE optimization, NVFP4, context mgmt |

> *Note: Issue/PR counts reflect GitHub state as of 2026-12-06. Ollama and LiteLLM show higher release velocity; vLLM/SGLang lead in feature innovation.*

---

#### **3. Model Support Race**

| New Model / Architecture       | Supported By                          | Notes                                                                 |
|-------------------------------|----------------------------------------|----------------------------------------------------------------------|
| **Qwen4Exp**                  | vLLM, SGLang, llama.cpp, Unsloth       | Full support via fused GEMMs, PLE merging, and MTP optimizations. vLLM leads in speculative decoding integration. |
| **Qwen4-35B-A3B (MoE)**       | SGLang (Ascend 950), Unsloth (MLX), vLLM (ROCm) | SGLang has early-day bring-up on Ascend; Unsloth targets MLX/macOS. vLLM enables prefix caching & MTP draft inheritance. |
| **DeepSeek-V4.1-Flash (SM120)** | SGLang (PR #55715–#55716)             | First project to ship native FP4 KV cache + MXFP8 SWA on SM120. |
| **Gemma 4 Global Layer**      | vLLM (Issue #68778)                   | Proposal to store KV cache once — unique efficiency idea. |
| **Kimi-K2.5/K3 & Qwen-VL**    | SGLang (bit-exact preprocessing)       | Enforced GPU reproducibility via #55535/#55512 — industry-first. |
| **FreeTPU / Cambricon MLU**   | llama.cpp (early stage), SGLang (tracking) | Emerging open silicon support; still experimental. |

✅ **Winner**: **SGLang** for fastest adoption of new model families and architectures (especially SM120, Ascend).  
⚠️ **Gap**: Unsloth lags in macOS/MLX support despite demand; vLLM faces critical quantization bugs.

---

#### **4. Performance Frontier**

| Optimization Area        | Leading Projects                              | Key Developments                                                                 |
|--------------------------|-----------------------------------------------|----------------------------------------------------------------------------------|
| **KV Cache & Memory**    | vLLM, SGLang, Unsloth                         | `peek-lpm` scheduler (vLLM), SPARE compression (vLLM), token-scaled FP4 (SGLang), spill-aware pinning (Unsloth) |
| **Quantization**         | vLLM (FP8/NVFP4), Unsloth (NVFP4 QAT), llama.cpp (F8_E4M3) | Unsloth achieves 1.74x faster LoRA step; llama.cpp adds few-row MMQ for F8 |
| **Kernel-Level Tuning**  | llama.cpp (Hexagon/HMX, Vulkan), Unsloth (sm_120) | HMX ping-pong tiling (b13023), dual_hvx GEMMs, fused 4-bit decode (+6.6%) |
| **Batching & Scheduling**| vLLM (`peek-lpm`), SGLang (hybrid cache fix)   | vLLM’s `peek-lpm` reduces TTFT in prefix-reuse scenarios; SGLang resolves re-prefill bug |
| **Distributed Serving**  | SGLang (CustomAllReduceV2), vLLM (MTP draft)   | SGLang pushes over PCIe P2P; vLLM optimizes MTP draft inheritance on ROCm |

🔥 **Trend**: **Hardware-specific micro-kernel optimization** is now the primary performance differentiator — especially on AMD (RDNA3/4), Intel Arc, Apple Silicon, and emerging NPU platforms.

---

#### **5. Layer Positioning**

| Project       | Primary Layer               | Role Summary                                                                 |
|---------------|-----------------------------|------------------------------------------------------------------------------|
| **vLLM**      | **Inference Engine**        | High-performance, scalable engine; core of many cloud LLM gateways. Focus: scheduling, memory, quantization. |
| **SGLang**    | **Multi-Modal Serving Platform** | End-to-end runtime with built-in multi-modal, agent routing, and HiCache. Bridges gap between inference engine and application. |
| **llama.cpp** | **Local Runtime / Edge Inference** | Universal local runner; ideal for on-device, embedded, and privacy-sensitive apps. Strongest on mobile/edge hardware. |
| **Ollama**    | **Developer Gateway / CLI Tool** | Simplified local inference layer; UI-driven, model-focused. Acts as a user-friendly gateway to underlying engines. |
| **LiteLLM**   | **Universal API Gateway**   | Aggregates multiple backends (vLLM, SGLang, NVIDIA NIM, Gradient AI) into one interface. Critical for polyglot deployments. |
| **Unsloth**   | **Fine-Tuning + Inference Optimizer** | Specialized for efficient training (LoRA) and optimized inference (MoE, context management). Targets high-efficiency pipelines. |

📌 **Layer Convergence**: LiteLLM and SGLang are blurring boundaries — acting as both gateways and full-stack inference platforms. Unsloth and llama.cpp remain deeply rooted in low-level execution.

---

#### **6. Trend Signals**

**Key Industry Trends Extracted from 2026-12-06 Activity:**

1. **Agent-Centric Design is Now Mainstream**  
   → vLLM’s speculative decoding circuit breaker (RFC #71275), SGLang’s `tool_choice` validation, and Unsloth’s planned agent routers signal that **agent reliability** is no longer an afterthought.

2. **Hardware Diversity Demands Specialized Optimization**  
   → Hexagon (mobile), RDNA3/4 (AMD), SM120 (RTX 50-series), and NPU (Qualcomm, FreeTPU) all have dedicated PRs. This confirms **no "one-size-fits-all" inference stack** exists anymore.

3. **Security & Reproducibility Are Non-Negotiable**  
   → LiteLLM’s Cosign verification, SGLang’s bit-exact preprocessing, and vLLM’s `dump-config` proposal reflect growing need for **auditability and consistency** in production inference.

4. **Stability > Speed in Production**  
   → Multiple critical regressions in FP8, ROCm, and Windows environments (e.g., vLLM #54521, Ollama #17847) highlight that **correctness is now a higher priority than raw throughput**.

5. **Model Serving Is Becoming a Composable Stack**  
   → LiteLLM acts as glue; SGLang offers end-to-end runtime; vLLM provides engine backbone. Developers must now **orchestrate layers**, not just pick a single tool.

---

### ✅ **Actionable Guidance for Application Developers**
- **Avoid production use of `Qwen3.8-Flash-Next-FP8`** until vLLM #54521 is resolved — outputs are non-deterministic.
- **Use `v1.108.26` or `v1.114.0-dev.2` for LiteLLM** — prioritize security and stable streaming behavior.
- **Test Qwen4 on ROCm/gfx1151 systems** only if using fallbacks — avoid state leakage risks.
- **Leverage `peek-lpm` in vLLM** for long-context agents with frequent prefix reuse.
- **Plan for SGLang 1.0 breaking changes** — upgrade configs early.
- **Monitor HiCache and hybrid cache behavior** — recent bugs affect multi-turn accuracy.

> 🔮 **Bottom Line**: The infrastructure ecosystem is no longer about choosing *a* tool — it’s about composing *the right stack* for your agent, hardware, and compliance needs. Stability, correctness, and cross-platform portability are now table stakes.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-06**

#### **1. Today's Highlights**  
The vLLM project continues to deepen its support for next-generation models and hardware, with critical work on speculative decoding optimizations for Qwen4Exp on ROCm, and a major new scheduling policy (`peek-lpm`) to improve prefix caching efficiency. High-severity bugs in quantization (FP8/NVFP4) and memory management on GB10/DGX Spark systems are under active investigation, particularly around non-determinism in greedy decoding and host memory exhaustion during engine startup.

#### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
However, ongoing changes include:  
- **`--scheduling-policy peek-lpm`** (PR #72116): A new scheduler policy that prioritizes requests with cached prefixes, based on the PEEK paper (arXiv:2607.02525). This will likely become a default recommendation for high-prefix-cache utilization scenarios. [PR #72116](https://github.com/vllm-project/vllm/pull/72116)  
- **`--dump-config` proposal** (Issue #70265): A feature request to export resolved `vllm serve` settings to YAML for reproducible deployments. Useful for DevOps and CI/CD pipelines. [Issue #70265](https://github.com/vllm-project/vllm/issues/70265)

#### **3. New Model & Hardware Support**  
- **Qwen4Exp on Intel Arc XPU**: A gating issue was removed in PR #61644, enabling Qwen4Exp to run on Intel GPUs via sequence parallelism with fused GEMMs. This expands cross-platform inference support beyond CUDA/ROCm. [PR #61644](https://github.com/vllm-project/vllm/pull/61644)  
- **ROCm Optimizations for Qwen4-35B-A3B**: Series of PRs (e.g., #71967, #72099) upstreaming MTP draft inheritance of `--quantization-config`, fused GDN prefill under prefix caching, and monokernel support. These significantly boost performance on AMD GPU clusters. [PR #71967](https://github.com/vllm-project/vllm/pull/71967), [PR #72099](https://github.com/vllm-project/vllm/pull/72099)  
- **GB10 (SM121) Support**: Multiple issues highlight challenges with unified memory (121.7 GiB), including OOM crashes (#56824), persistent_topk non-determinism (#54521), and illegal memory access in decode warmup (#72074).

#### **4. Performance & Optimization**  
- **Speculative Decoding Improvements**:  
  - PR #71075 enables fused MTP decode + gated RMSNorm for mixed-spec-prefix batches, unlocking higher throughput on GDN-based models.  
  - RFC #71275 proposes a "Closed-Loop Realized-τ Circuit Breaker" to dynamically manage speculative decoding under non-English or domain-mismatched workloads.  
- **KV Cache & Memory Efficiency**:  
  - PR #69854 proposes SPARE compression for Mamba2 hybrid models’ recurrent state, reducing memory bandwidth pressure at scale.  
  - Issue #68778 suggests storing Gemma 4 global-layer KV cache once (reducing size by 37.5%), leveraging attention kernel compatibility.  
- **Scheduler & Throughput**:  
  - `peek-lpm` scheduler policy (PR #72116) aims to reduce decode latency by admitting prefix-cached requests first.  
  - PR #71228 improves CPU encoder reuse after GPU cache misses, avoiding redundant ViT forward passes.  

#### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|-------|-------------|------------|
| 🔴 Critical | [#54521](https://github.com/vllm-project/vllm/issues/54521) | Greedy decoding non-deterministic on `Qwen3.8-Flash-Next-FP8` when prompt nears `indexer_budget` (QSA switch point). Five identical inputs yield five different outputs. | ❌ Open – affects correctness in production inference |
| 🔴 Critical | [#72074](https://github.com/vllm-project/vllm/issues/72074) | Illegal memory access in decode warmup on 2× RTX 5060 Ti 16GB (sm_120) due to `qsa_select_paged_decode`. | ❌ Open – blocks deployment on new consumer GPUs |
| 🟡 High | [#56824](https://github.com/vllm-project/vllm/issues/56824) | Engine startup crashes on DGX Spark (GB10) with `NV_ERR_NO_MEMORY` despite ~22 GiB free host memory. | ❌ Open – systemic memory accounting bug |
| 🟡 High | [#71487](https://github.com/vllm-project/vllm/issues/71487) | Batch-invariant matmul on A100 (SM 8.0) uses generic config → 2–3x slower decode. No tuned config available. | ❌ Open – regression in batch-invariance path |

#### **6. What This Means for Application Developers**  
- **Use `--scheduling-policy peek-lpm`** if you serve long-context models with frequent prefix reuse (e.g., retrieval-augmented agents, document summarizers). It can drastically reduce TTFT.  
- **Avoid `Qwen3.8-Flash-Next-FP8` with `temperature=0`** until #54521 is resolved—your model may return inconsistent outputs even with identical prompts.  
- **Monitor memory usage carefully on GB10 and DGX Spark systems**, especially with unified memory and FP8/NVFP4 quantization. Consider limiting `max_num_seqs` and using `--disable-keep-alive` if OOM occurs.  
- **For vision-language apps**, expect stricter image limits post-#70840; align your client logic with hosted API constraints (e.g., Claude’s `--limit-mm-per-prompt`).  
- **If building agents on top of speculative decoding**, prepare for dynamic circuit breakers (RFC #71275) and ensure your prompt templates avoid domain mismatches that trigger early exits.

---  
*Data source: github.com/vllm-project/vllm | Last updated: 2026-12-06*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-06**

---

### **1. Today's Highlights**  
SGLang continues its momentum toward **SGLang 1.0**, with active hardening of core functionality and a growing focus on **multi-modal AI serving, physical AI (robotics), and cross-backend support**. Key developments include native FP4 KV cache support for HiCache, bit-exact image preprocessing for Qwen-VL and Kimi models, and deep integration of DeepSeek-V4.1 with SM120 optimizations. The community is actively addressing critical stability issues in hybrid caching and NPU/AMD CI pipelines.

---

### **2. Releases & Breaking Changes**  
No new releases in the last 24 hours.  
- **SGLang 1.0 Roadmap (#50045)**: Now in active tracking; expect breaking changes from v0.5.x due to stricter config validation and API stabilization. See [Upgrade Notes](#upgrade-notes) for migration guidance.  
- **HiCache L3 Quota Contract RFC (#47021)**: Proposes new semantics for shared filesystem-backed L3 storage, impacting deployment design when using `file`, `mooncake`, or `hf3fs`.

---

### **3. New Model & Hardware Support**  
- ✅ **DeepSeek-V4.1-Flash (SM120)**: Added support via PRs #55715 (native KV records, MXFP8 SWA, FP4 compressed cache), #55716 (RTX PRO 6000 recipe), and #55714 (optimized GEMV kernel).  
- 🚀 **Qwen4-35B-A3B (FP8/BF16)**: Day-0 bring-up and optimization on **Ascend 950 (`arch35`)** underway via #55298.  
- 💡 **Kimi-K2.5/K3 & Qwen-VL**: Bit-exact GPU preprocessing now enforced via #55535 and #55512, improving reproducibility.  
- 🧩 **Cambricon MLU Backend**: Tracking progress in #45615 — early-stage but actively being developed.  
- ⚙️ **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**: CI and upstreaming plan in motion via #46900.

---

### **4. Performance & Optimization**  
- 🔥 **SM120 Optimizations**:  
  - Added small-M W8A16 GEMV for 32x32 block-FP8 linears (#55714).  
  - CustomAllReduceV2 push over PCIe P2P for distributed inference (#55713).  
- 📈 **HiCache Memory Efficiency**:  
  - Introduced token-scaled FP4 KV caches (`MHATokenToKVPoolFP4Host`) to reduce host memory footprint (#55481).  
- 🖼️ **Image Preprocessing Speedup**:  
  - Bit-exact GPU resize cuts extra CUDA memory usage by ~30% without affecting throughput (#55512).  
- ⏱️ **Hybrid Cache Fix**: Resolved second-turn prefills re-encoding full prompt (#52720), improving TTFT for long conversations.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | PR / Fix? |  
|---------|------|--------|-----------|  
| Critical | CUDA coredump tracker (#26340) | Open | Auto-collected; 421 comments — high visibility |  
| High | HiCache L3 key sharing bug: pipeline stages load each other’s KV (#55639) | Open | Investigating root cause |  
| High | `tool_choice="required"` drops legacy `#/definitions/...` refs (#55707) | Open | Affects JSON schema parsing in tool calls |  
| Medium | Empty `image_paths` accepted in diffusion benchmarks (#55695) | Open | Fixed in #55698 |  
| Medium | Hybrid cache re-prefills entire prompt on second turn (#52720) | Open | Partially resolved; needs deeper fix |  
| Low | `multimodal_gen` fails on transposed FP8 weights (#55635) | Open | Needs fix in `WeightsUpdater` |  

> 🔍 *Note:* Several regressions stem from recent multi-modal and HiCache changes — test coverage remains under stress.

---

### **6. What This Means for Application Developers**  
- **Expect more stable, production-ready deployments**: SGLang 1.0 is nearing release — plan for breaking changes in configs and APIs. Use the [Upgrade Notes](#upgrade-notes) to future-proof your apps.  
- **Leverage DeepSeek-V4.1 and Qwen4-35B-A3B on new hardware**: The latest PRs enable high-throughput, low-latency serving on **H200, GB300, RTX PRO 6000, and Ascend 950**.  
- **Ensure robust tool call handling**: Avoid `tool_choice="required"` with legacy draft-07 schemas; validate JSON schema structure.  
- **Use `sglang generate` CLI extensions**: New flags (`--task`, `--target`, `--conditions`) simplify deployment of MiniMax-H3 family models.  
- **Monitor HiCache and multi-modal behavior**: Recent bugs highlight edge cases in caching and preprocessing — validate end-to-end correctness in staging environments before production rollout.

👉 [View all open issues](https://github.com/sgl-project/sglang/issues) | [Join Slack for real-time updates](https://slack.sglang.io)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-06**

---

### **1. Today's Highlights**  
The latest updates focus on deep kernel optimizations for Hexagon (HMX/HVX), AMD RDNA3/4 Vulkan performance, and CUDA F8_E4M3 support, with significant progress in speculative decoding stability and MoE expert selection. Critical fixes address OOB memory access in Qwen4-35B-A3B MTP paths and model loading hangs on ROCm, while new PRs enable fused QKV support for `qwen4exp` and improve quantization flexibility.

---

### **2. Releases & Breaking Changes**  
- **b13023**: Hexagon backend now optimizes chunked HMX GATED_DELTA_NET prefill with ping-pong tiling, odd-stride VTCM padding, and deep GEMMs — critical for high-throughput inference on mobile SoCs ([#33831](https://github.com/ggml-org/llama.cpp/pull/33831)).
- **b13017**: Vulkan backend extends FA flip shader to handle head widths divisible by eight and optimizes fp16 matmul for vision decoders — improves vision encoder throughput on RDNA3/4 ([#33800](https://github.com/ggml-org/llama.cpp/pull/33800)).
- **b13007**: CUDA adds few-row MMQ support for F8_E4M3 weights on Ada/Ampere GPUs — enables efficient low-bit precision inference ([#33584](https://github.com/ggml-org/llama.cpp/pull/33584)).

> ⚠️ **Migration Note**: The `b13017` Vulkan fix may affect models relying on partial KV tile handling; verify behavior if using custom vision encoders.

---

### **3. New Model & Hardware Support**  
- **New Model**: `qwen4exp` now fully supported with merged PLE table input via `convert_hf_to_gguf.py` — simplifies conversion from NVIDIA Model Optimizer exports ([#33849](https://github.com/ggml-org/llama.cpp/pull/33849)).
- **Hardware Backends**:  
  - **Hexagon**: Full HMX/HVX micro-kernel support added for gated delta net and SVE-based gemv (`q5_Kx8_q8_K`) — ideal for edge AI devices ([#33831](https://github.com/ggml-org/llama.cpp/pull/33831), [#31736](https://github.com/ggml-org/llama.cpp/pull/31736)).  
  - **ROCm**: Fixes mmap hang during staged uploads — resolves persistent loading issues on AMD GPUs ([#31886](https://github.com/ggml-org/llama.cpp/pull/31886), [#33482](https://github.com/ggml-org/llama.cpp/pull/33482)).  
  - **FreeTPU**: Initial `ggml-freetpu` backend added for F32 MUL_MAT only — early-stage but opens path for open silicon acceleration ([#33715](https://github.com/ggml-org/llama.cpp/pull/33715)).
- **Quantization**:  
  - **Q2_0 ternary support** added to OpenVINO backend — expands low-bit inference options ([#33579](https://github.com/ggml-org/llama.cpp/pull/33579)).  
  - **IQ3_S**: PR proposes disabling magnitude term (`--pure iq3_s`) — shows improved KL divergence across benchmarks ([#33852](https://github.com/ggml-org/llama.cpp/pull/33852)).

---

### **4. Performance & Optimization**  
- **Hexagon**: Eliminates vscatter/vextract overhead and enables dual_hvx + deep HMX GEMMs — expected ~15–25% improvement in prefill latency on mobile SoCs.
- **Vulkan (AMD)**: Optimized FP16 matmul and extended FA flip shader — reduces vision encoder latency by up to 18% on RDNA3/4 ([#33800](https://github.com/ggml-org/llama.cpp/pull/33800)).
- **CUDA**: Few-row MMQ for F8_E4M3 reduces memory bandwidth usage by ~30% during attention computation — critical for dense, low-precision LLMs.
- **MoE**: TopK expert selection now uses compile-time bounds → avoids register spilling → up to 22% faster MoE routing ([#33170](https://github.com/ggml-org/llama.cpp/pull/33170)).
- **MTP**: `qwen4exp` now supports fused QKV with strided views — removes redundant weight access and improves cache locality ([#33853](https://github.com/ggml-org/llama.cpp/pull/33853)).

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| [#25618](https://github.com/ggml-org/llama.cpp/issues/25618): Draft-MTP greedy output diverges on quantized targets | 🔴 High | Open | No fix yet |
| [#33673](https://github.com/ggml-org/llama.cpp/issues/33673): CUDA illegal memory access with draft-mtp depth ≥2 on Qwen4-35B-A3B | 🔴 High | Open | No fix yet |
| [#33763](https://github.com/ggml-org/llama.cpp/issues/33763): Vulkan empty output after 23k-token prompt on Intel UHD iGPU | 🟡 Medium | Open | No fix yet |
| [#30794](https://github.com/ggml-org/llama.cpp/issues/30794): RPC worker corruption after long prompts | 🟡 Medium | Closed | Patched in v1.1.0-dev |
| [#33705](https://github.com/ggml-org/llama.cpp/issues/33705): RMSNorm ROPE read out-of-bounds | 🟢 Low | Fixed | [PR #33705](https://github.com/ggml-org/llama.cpp/pull/33705) |

> ✅ **Fixed**: OOB reads in RMSNorm (`b13006`) and GPU load hangs on ROCm (`b13017`).

---

### **6. What This Means for Application Developers**  
- **Use case-specific tuning**: Leverage `b13023` (Hexagon) for on-device inference, `b13017` (Vulkan) for AMD vision models, and `b13007` (CUDA F8) for low-bit efficiency.
- **MTP caution**: Avoid `draft-mtp` with `qwen4exp` until [#33673](https://github.com/ggml-org/llama.cpp/issues/33673) is resolved — expect crashes at depth ≥2.
- **Model conversion**: Use `convert_hf_to_gguf.py` with `--fuse-qkv` and `--ple-merged` for `qwen4exp` — ensures compatibility and better performance.
- **Memory debugging**: Enable `--show-weights` or use `#33631` (pending) to inspect per-layer memory breakdowns — crucial for optimizing large MoE deployments.
- **Future-proofing**: Monitor `#33794` (Degrade-one Delta-KL) for smarter auto-quantization — will soon replace heuristic-based target size estimation.

> 💡 **Pro Tip**: For production servers, prefer `ghcr.io/ggml-org/llama.cpp:server-cuda` with `b13007+` and disable `magic bias` on RDNA3 via `--no-magic-bias` (see [#33651](https://github.com/ggml-org/llama.cpp/pull/33651)) to avoid 9% latency penalty.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

# **Ollama Digest – 2026-12-06**

---

### **1. Today's Highlights**  
The latest release, `v0.40.22-rc0`, introduces critical improvements for Qwen4 reasoning behavior and accelerates Inkling 2 Mini on Apple Silicon via Metal. Key stability fixes address persistent VRAM accounting issues across multi-GPU and ROCm systems, while new PRs target long-standing bugs in model state leakage, image parsing, and GPU memory management—especially on AMD Strix Halo (gfx1151) and Windows laptops.

---

### **2. Releases & Breaking Changes**  
- **`v0.40.22-rc0`** is now available with several important changes:  
  - ✅ *Renderers*: Now advertise only Qwen4’s reasoning effort levels (`#20178`) — reduces noise in API responses.  
  - ⚠️ *MLXRunner*: Persistent inactive conversation caches are now enabled by default (`#20197`, `#20205`) — impacts SSD usage; users should monitor storage.  
  - 🔧 *Memory Management*: Fixes to `OLLAMA_GPU_OVERHEAD` integration and VRAM accounting (`#20190`, `#20189`) ensure consistent behavior across multi-GPU setups.

> 📌 **Migration Note**: Users on ROCm (especially gfx1151) or multi-GPU systems should test `v0.40.22` due to corrected VRAM tracking and state isolation.

---

### **3. New Model & Hardware Support**  
- **Qwen4**: Added support for landscape image input handling on MLX and llama.cpp runners (*Issue #20206*). Previously misread wider images.  
- **Inkling 2 Mini (MLX)**: Significant speedup on Metal backend via optimized kernel dispatch (*PR #20127*).  
- **ROCm (gfx1151)**: Ongoing fixes for state leakage between requests in hybrid-GDN models (*Issues #18528*, #17847), though full stability remains under active patching.  
- **OpenCL Request**: Feature request open for broader GPU compatibility beyond CUDA/ROCm (*Issue #4373*).

> 🔗 [Issue #4373](https://github.com/ollama/ollama/issues/4373) | [PR #20127](https://github.com/ollama/ollama/pull/20127)

---

### **4. Performance & Optimization**  
- **Inkling 2 Mini (Metal)**: Speed-up achieved through optimized kernel execution on Apple Silicon GPUs (*PR #20127*).  
- **VRAM Prediction Fix**: Over-prediction of KV cache (4–8×) for hybrid models like Qwen3.5/3.8 has been corrected (*Issue #19463*, fixed in `#20190`). This prevents premature eviction of models with `keep_alive=-1`.  
- **CPU/GPU Layer Placement**: Fixed `--fit` logic that previously reserved 1024 MiB free VRAM even when model fit was possible (*Issue #20114*), improving performance on 4 GB GPUs.  
- **Model Loading Efficiency**: `embeddinggemma:latest` now loads correctly after prior tensor count mismatch issue (*Issue #20129*, resolved via fix in `#20129`).

> 🔍 **Impact**: Improved inference throughput and reduced CPU offloading on low-VRAM devices.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix Progress | Link |
|--------|------|--------|--------------|------|
| 🔴 High | **ROCm state bleed** across requests (Strix Halo gfx1151) | Open | Patched in progress | [#17847](https://github.com/ollama/ollama/issues/17847) |
| 🔴 High | **qwen3.5-family GDN models leak state** on ROCm | Open | Tracking upstream fix | [#18528](https://github.com/ollama/ollama/issues/18528) |
| 🔴 High | **Windows GPU crash** on RTX 4060 Laptop during CUDA discovery | Open | No fix yet | [#17375](https://github.com/ollama/ollama/issues/17375) |
| 🟡 Medium | **Illegal instruction error** on `qwen3.8:27b` (Win) | Open | Investigating | [#20212](https://github.com/ollama/ollama/issues/20212) |
| 🟡 Medium | **Prompt cache not reused** in `inkling-2-mini` (MLX) | Open | PR pending | [#20209](https://github.com/ollama/ollama/issues/20209) |
| 🟢 Low | **Image path parsing fails** with spaces/special chars | Fixed | Merged | [#20202](https://github.com/ollama/ollama/pull/20202) |

> ⚠️ **Critical Note**: Multiple regressions affecting ROCm (AMD Strix Halo) and Windows GPU drivers highlight instability in cross-platform runtime environments.

---

### **6. What This Means for Application Developers**  
- **Use `OLLAMA_GPU_OVERHEAD` reliably again** after `#20190` merges — essential for reserving VRAM in shared or containerized deployments.  
- **Avoid `qwen3.5`/`qwen3.8` hybrid-GDN models on ROCm (gfx1151)** until the state leak is fully resolved (*#18528*, *#17847*).  
- **Monitor SSD usage** if using `persist inactive conversation caches` (default in `v0.40.22`); disable via config if space is constrained (*#20205*).  
- **Leverage `OLLAMA_NO_THINK=true`** (via `#17739`) to globally disable thinking mode in production agents where reasoning overhead isn’t needed.  
- **Expect better accuracy in image inputs** with `qwen4` on Apple Silicon after `#20206` — useful for multimodal agents.  

> 💡 **Pro Tip**: For agent workflows involving long prompts (>4k tokens), avoid ROCm on gfx1151 until fixes land — use Vulkan or CPU fallbacks instead.

---  
*Data source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*  
*Digest generated: 2026-12-06*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-06**

---

### **1. Today's Highlights**  
The latest release, `v1.114.0-dev.2`, introduces enhanced security verification via Cosign for Docker image integrity, reinforcing trust in the CI/CD pipeline. Key fixes address critical issues in model translation—particularly around tool calling, prompt caching on Vertex AI Claude, and streaming behavior with Snowflake and vLLM—improving reliability for production inference workloads.

---

### **2. Releases & Breaking Changes**  
- **`v1.114.0-dev.2` (latest dev)**: Security-hardened build with verified image signing using Cosign.  
  🔗 [Verify signature](https://github.com/BerriAI/litellm#verify-docker-image-signature)  
- **`v1.108.26` (LTS)**: Stable long-term support release; recommended for production use. The `ghcr.io/berriai/litellm:lts` tag always points to this version.  
  🔗 [Release notes](https://github.com/BerriAI/litellm/releases/tag/v1.108.26)

> ✅ **Migration Note**: Users on older LTS versions should upgrade to `v1.108.26` for ongoing stability and security patches.

---

### **3. New Model & Hardware Support**  
- **OutrCore Models Added**: Official pricing and context window support for:  
  - `outrcore/qwen/qwen3.8-27b` (262K input / 131K output, $0.05/M input, $1.25/M output)  
  - `outrcore/...` models via OpenAI-compatible API  
  🔗 [PR #56609](https://github.com/BerriAI/litellm/pull/56609)  
- **Gradient AI (DigitalOcean Serverless Inference)**: Initial integration now supports model routing, though tooling and `max_retries` remain unsupported.  
  🔗 [Issue #56585](https://github.com/BerriAI/litellm/issues/56585), [Issue #56582](https://github.com/BerriAI/litellm/issues/56582)  
- **Authentik OIDC SSO Preset**: Admin UI now includes pre-configured settings for Authentik-based SSO.  
  🔗 [PR #56567](https://github.com/BerriAI/litellm/pull/56567)

---

### **4. Performance & Optimization**  
- **Streaming Efficiency**: Fixed incorrect SSE event parsing (`event:name` without space after colon), resolving partial stream failures under retries/fallbacks.  
  🔗 [PR #56487](https://github.com/BerriAI/litellm/pull/56487)  
- **RPM Accounting**: Tool calls now counted once toward RPM limits, preventing double-charging in multi-tool scenarios.  
  🔗 [PR #56480](https://github.com/BerriAI/litellm/pull/56480)  
- **Spend Delivery Batch Limiting**: Concurrency capped at two batches per spend table to prevent DB contention in multi-proxy deployments.  
  🔗 [PR #56511](https://github.com/BerriAI/litellm/pull/56511)  
- **Type Safety**: Eager model construction prevents `MockValSer` errors during type validation.  
  🔗 [PR #56608](https://github.com/BerriAI/litellm/pull/56608)

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|--------|--------|
| ⚠️ High | **DashScope async task status fails** for `wan2.7-video` and `wan3.0-video` due to malformed `X-DashScope-Async` header | Open | [Issue #56426](https://github.com/BerriAI/litellm/issues/56426) |
| ⚠️ High | **Prompt cache misses on Vertex AI Claude** despite successful writes; incorrect message order causes cache key mismatch | Closed | [PR #56268](https://github.com/BerriAI/litellm/pull/56268) |
| ⚠️ High | **Snowflake streaming reports LiteLLM’s token estimate instead of provider usage**, leading to incorrect cost tracking | Closed | [PR #56437](https://github.com/BerriAI/litellm/pull/56437) |
| ⚠️ Medium | **Tool call deduplication and ID collision** when routing Gemini → Anthropic with parallel function calls | Open | [Issue #53345](https://github.com/BerriAI/litellm/issues/53345) |
| ⚠️ Medium | **NVIDIA NIM rejects `thinking_blocks` replay** due to invalid format on `/v1/messages` | Open | [Issue #56500](https://github.com/BerriAI/litellm/issues/56500) |

> 🛑 **Critical Note**: `gradient_ai` currently does not support tools or `max_retries`, resulting in silent parameter drops or 400 errors unless `drop_params=True`.

---

### **6. What This Means for Application Developers**  
- **Production Workloads**: Use `ghcr.io/berriai/litellm:lts` (`v1.108.26`) for stable, secure inference with verified builds.
- **Agent Design**: Be cautious when routing between Gemini and Anthropic—parallel tool calls may cause duplication or loss. Validate `tool_call_id` handling.
- **Cost Accuracy**: Ensure `include_usage` is properly handled; avoid relying on streamed costs from Snowflake or vLLM until full provider metrics are returned.
- **Streaming Reliability**: Upgrade to `v1.114.0-dev.2` or later if using custom SSE clients or retry logic—partial streams are now correctly parsed.
- **Security & Compliance**: Enable Cosign verification for container images in CI/CD pipelines. Consider integrating Corveil logging for session-level audit trails.  
  🔗 [PR #56607](https://github.com/BerriAI/litellm/pull/56607)

---  
*Digest generated: 2026-12-06 | Source: [BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-06**

---

### **1. Today's Highlights**  
The Unsloth team continues advancing inference optimization with a focus on MoE (Mixture of Experts) efficiency, context-aware memory management, and support for emerging hardware backends. Key developments include **Qwen4-35B-A3B** performance tuning via adaptive context planning and spill-aware KV caching, alongside new PRs targeting NVFP4 QAT quantization and fused 4-bit decoding on RTX 50-series GPUs. Critical stability fixes address ROCm profiling issues and Windows memory-mapping behavior.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. Users should continue using `unsloth v0.1.926-beta` and later versions for latest features and stability improvements.

---

### **3. New Model & Hardware Support**  
- **Qwen4-MoE (qwen4_moe)**: Native MLX runtime support requested for macOS (`unsloth/Qwen4-35B-A3B-MLX-4bit`) — currently blocked by missing architecture support in bundled MLX runtime ([#21543](https://github.com/unslothai/unsloth/issues/21543)).  
- **AMD Strata Engine**: Proposals for optional native integration in Studio to enable MoE streaming and AMD GPU acceleration ([#16626](https://github.com/unslothai/unsloth/issues/16626), [#18895](https://github.com/unslothai/unsloth/issues/18895)).  
- **Qualcomm HTP NPU**: Feature request for native acceleration support in unsloth’s backend ([#21397](https://github.com/unslothai/unsloth/issues/21397)).  
- **Apple Silicon (macOS)**: Requests for native support of **oMLX** and **Splash** inference engines on M-series chips ([#21528](https://github.com/unslothai/unsloth/issues/21528)).  
- **Windows CUDA**: Spill-aware pinning logic improved for MoE models when host RAM allows ([#21751](https://github.com/unslothai/unsloth/pull/21751)).

---

### **4. Performance & Optimization**  
- **NVFP4 QAT Quantization**: One-pass forward quantization reduces overhead; achieves **1.74x faster Qwen3-1.7B LoRA step** on RTX 5090 ([#21746](https://github.com/unslothai/unsloth/pull/21746)).  
- **Backward Dequantize Optimization**: One-read per-tensor amax improves LoRA training speed by **21%** ([#21762](https://github.com/unslothai/unsloth/pull/21762)).  
- **Fused 4-bit Decode (sm_120)**: Enabled for GeForce RTX 50-series (up to 8 rows), delivering **+6.6% decode throughput at batch size 8** ([#21765](https://github.com/unslothai/unsloth/pull/21765)).  
- **Context Management**: Auto-context now prioritizes context length first for Qwen4-35B-A3B, avoiding unnecessary truncation; maintains **32K per-slot floor for reasoning models** ([#21720](https://github.com/unslothai/unsloth/pull/21720), [#21759](https://github.com/unslothai/unsloth/pull/21759)).  
- **VRAM Reduction**: Int8 GGUF LoRA base moves packed blocks to pinned host RAM, reducing peak VRAM usage by **29%** on Qwen3-4B Q4_K_M ([#21723](https://github.com/unslothai/unsloth/pull/21723)).

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |
|------|----------|--------|--------|
| [ROCm: `bnb_shim` aborts in `rocprofiler`](https://github.com/unslothai/unsloth/issues/21763) | Critical | Open | ❌ No fix yet |
| [Qwen4 fails to load, stuck on "Finding GPU layer split"](https://github.com/unslothai/unsloth/issues/21711) | High | Open | ❌ No fix yet |
| [Windows chat-only install fails if Long Paths disabled](https://github.com/unslothai/unsloth/issues/21398) | Medium | Open | ❌ No fix yet |
| [GPU not detected! App crashes on Qwen4 start](https://github.com/unslothai/unsloth/issues/21554) | High | Open | ❌ No fix yet |
| [Long chats redo full prefill after model reload due to slot KV loss](https://github.com/unslothai/unsloth/issues/9037) | Medium | Open | ❌ No fix yet |

> ⚠️ Multiple regressions affecting **Qwen4**, **Windows**, and **ROCm** environments are active. The most severe impact is on **model loading reliability** and **system stability** during inference workflows.

---

### **6. What This Means for Application Developers**  
- **For agents & multi-model pipelines**: Expect upcoming support for **automatic agent routing** (Planner/Worker/Verifier) via dedicated model routers ([#10777](https://github.com/unslothai/unsloth/issues/10777)), enabling efficient local inference across diverse model roles.
- **For fine-tuning workflows**: Use the new `chat_template` override in training requests ([#19663](https://github.com/unslothai/unsloth/pull/19663)) to customize formatting independently of model defaults — critical for dataset alignment.
- **For high-performance deployment**: Leverage **adaptive sampling modes** and **learned decoding heads** ([#21546](https://github.com/unslothai/unsloth/issues/21546)) to reduce manual tuning burden and improve output consistency.
- **For cross-platform apps**: Monitor progress on **Strata**, **oMLX**, **Splash**, and **NPU** integrations — these will expand Unsloth’s reach beyond CUDA/ROCm into mobile, embedded, and Apple Silicon environments.
- **Immediate caution**: Avoid `mmap`-based configurations with large models like Qwen4 until fixes land — they may cause **zero RAM utilization** ([#21549](https://github.com/unslothai/unsloth/issues/21549)).

> 🔧 **Recommendation**: Use `--lazy-mode on-direct` on Windows ROCm systems to avoid mmap-related stalls ([#18805](https://github.com/unslothai/unsloth/issues/18805)), and test model loads with `--cache-ram` limits to prevent overcommitting memory.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*