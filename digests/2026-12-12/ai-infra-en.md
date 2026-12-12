# AI Infrastructure Digest 2026-12-12

> Generated: 2026-12-12 11:57 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-12**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem in late 2026 is characterized by hyper-specialization, hardware-aware optimization, and growing convergence between local runtime efficiency and cloud-scale orchestration. Projects are no longer just competing on throughput—they are racing to deliver deterministic behavior, production-grade stability, and seamless integration across hybrid architectures (GPU/MLX/ROCm/AMD NPU). The emergence of speculative decoding at scale, MoE kernel fusion, and multi-modal offloading indicates that the frontier has shifted from raw model size to intelligent resource allocation and cross-layer coherence.

---

### **2. Activity Comparison**

| Project       | Issues Open (High/Critical) | PRs Merged (Last 24h) | Releases | Status |
|---------------|-----------------------------|------------------------|----------|--------|
| **vLLM**      | 4 (1 Critical)              | 9                      | None     | Active development; focus on correctness & SM12x |
| **SGLang**    | 3 (2 High)                  | 7                      | None     | Stability fixes post-PD rollout; strong hardware enablement |
| **llama.cpp** | 6 (3 Critical)              | 8                      | None     | High instability in CUDA/Vulkan backends; critical memory issues |
| **Ollama**    | 3 (2 High)                  | 5                      | None     | MLX/Apple Silicon focus; concurrency regressions dominate |
| **LiteLLM**   | 5 (1 P1)                    | 6                      | v1.114.0-rc.3 | Security patching + proxy refactoring underway |
| **Unsloth**   | 5 (3 High)                  | 6                      | v0.1.934-beta | Beta release with major performance gains; regression risks |

> ✅ *Trend*: **vLLM** leads in engineering rigor, while **llama.cpp** and **Unsloth** face the most stability challenges—especially around GPU backends and model-specific edge cases.

---

### **3. Model Support Race**

| New Model / Architecture         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| Qwen3.8-Flash-Next (FP8)        | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| GLM-5.3-Flash (HiSparse)         | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Qwen4-35B-A3B (MoE, FP8)         | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Inkling 2:small (GGUF)           | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Qwen2.5VL:7b (Vision-Language)   | ❌ | ❌ | ❌ | ✅ (partial) | ❌ | ❌ |
| FLUX.2 / MiniMax-H3 (Diffusion)  | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Strata Engine (.strata files)     | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| AMD Ryzen AI Halo (Strix Halo)   | ✅ (RFC) | ❌ | ❌ | ❌ | ❌ | ❌ |
| ROCm DSA MXFP4 KV Encoding       | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |

> 🏆 **Leader**: **SGLang** and **Unsloth** lead in niche model support (diffusion, GGUF training), while **vLLM** dominates in cutting-edge MoE/FP8/Flash attention model coverage. **Ollama** is ahead for Apple Silicon vision-language models despite partial failures.

---

### **4. Performance Frontier**

| Optimization Focus               | vLLM                          | SGLang                        | llama.cpp                     | Ollama                        | LiteLLM                       | Unsloth                       |
|------------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|
| **KV Cache Efficiency**            | ✅ Cap on usage, tiered offload | ✅ `int64` offsets, overflow fix | ✅ Zero-copy sparse offload   | ⚠️ Non-contiguous slots hurt perf | ✅ Tool cache TTL             | ✅ FP8 MoE expert caching     |
| **Batching & Inference Patterns**  | ✅ Batch-invariant, speculative decoding | ✅ Prefill-Decode disaggregation | ⚠️ Draft-MTP regression       | ⚠️ Concurrent request corruption | ✅ Stream bypass (raw bytes)   | ✅ Live monitor + timing metrics |
| **Quantization & Kernel Fusion**   | ✅ FP8, HiSparse, fused kernels | ✅ MXFP4, FA3 backend          | ✅ BF16, SYCL/XMX optimizations | ✅ Fused MXFP8 projections     | ✅ MCP tool list caching       | ✅ IQ3_XXS, FP8 expert routing |
| **Distributed / Multi-GPU**        | ✅ SM12x, hybrid offloading   | ✅ PD disaggregation, PCIe push | ⚠️ Multi-GPU crashes (Vulkan/CUDA) | ⚠️ Clock throttling (P8 mode) | ✅ Proxy-level routing         | ✅ ROCm AdamW optimization    |
| **Edge & Local Runtime**           | ❌                            | ❌                            | ✅ CPU, Vulkan, Metal, SYCL    | ✅ MLX, Apple Silicon          | ❌                            | ✅ Mac M-series up to 72% faster |

> 🔥 **Frontier Leaders**:  
> - **vLLM**: Hardware-aware batch-invariant inference & speculative decoding  
> - **Unsloth**: Local runtime speed on Mac and low-RAM systems  
> - **SGLang**: Distributed serving scalability via PD + PCIe optimizations

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Secondary Role                         | Key Differentiator |
|---------------|-----------------------------------|----------------------------------------|--------------------|
| **vLLM**      | High-throughput inference engine  | Model serving, speculative decoding   | Optimized for large-scale, high-latency workloads |
| **SGLang**    | Production-grade LLM/diffusion server | PD disaggregation, physical AI stack   | Unified robotics/LLM serving; strongest in distributed design |
| **llama.cpp** | Local runtime / CPU/GPU inference | Cross-platform GGUF execution         | Most accessible for edge/local deployment |
| **Ollama**    | Developer-friendly local gateway   | MLX runner, Apple Silicon optimization | Best UX for local agents and prototyping |
| **LiteLLM**   | LLM gateway / proxy                | Cost control, observability, MCP      | Central hub for multi-provider routing and monitoring |
| **Unsloth**   | Fine-tuning + local inference      | Training acceleration, real-time monitor | Unique blend of training speed + live observability |

> 📊 **Positioning Insight**:  
> - **vLLM/SGLang** → Cloud-scale inference engines  
> - **llama.cpp/Ollama** → Local-first runtime gateways  
> - **LiteLLM** → Agentic infrastructure layer  
> - **Unsloth** → Training+inference convergence platform

---

### **6. Trend Signals**

#### **Emerging Industry Trends (From Today’s Activity):**
1. **Hardware-Specific Optimization Is Now Mandatory**  
   — SM12x (RTX 5090), ROCm gfx1100, AMD RDNA, and Apple M-series are no longer “nice-to-have.” Projects now ship kernel-level fixes per architecture.
   
2. **Speculative Decoding Is Becoming Production-Ready**  
   — vLLM and SGLang are aggressively optimizing drafters like EAGLE/MTP, but also exposing new failure modes (e.g., silent output corruption).

3. **Determinism Is a Non-Negotiable for Agents**  
   — Multiple projects report non-deterministic greedy decoding (vLLM #54521), garbled context (Ollama #20402), and incorrect outputs under beam search — all critical for agentic workflows.

4. **Multi-Modal Offloading Is Still Fragile**  
   — Hybrid models (GLM-5.3-Flash, Qwen2.5VL) suffer from prefix cache loss and state eviction issues — indicating incomplete support for mixed modalities.

5. **Observability Is Embedded in Core Design**  
   — LiteLLM (Langfuse tracing), SGLang (queue_time metric), and Unsloth (live Monitor UI) show that real-time performance visibility is now expected in production.

#### **What Application Developers Should Watch:**
- ✅ **Avoid speculative decoding + PD on hybrid models** until fixes land (SGLang #57460, vLLM #54521).
- ✅ **Pin to beta releases** (Unsloth v0.1.934-beta) if using Qwen4 on AMD/NVIDIA.
- ✅ **Upgrade immediately** to patch `CVE-2025-4565` (LiteLLM v1.113.3+) and avoid unstable backends.
- ✅ **Enable `--kv-unified`** in Ollama when using parallel requests to mitigate slot inefficiency.
- ✅ **Leverage live monitoring tools** (Unsloth, SGLang) to detect subtle performance degradation before production.

> 🔮 **Final Takeaway**: The AI infrastructure stack is maturing beyond pure speed — it's becoming **predictable, observable, and resilient**. The winners will be those who can balance innovation with operational safety.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-12**

---

### **1. Today's Highlights**  
The vLLM project continues its aggressive optimization push for next-generation hardware, with critical work on **batch-invariant inference**, **speculative decoding efficiency**, and **multi-modal offloading**. Key developments include a fix for non-deterministic greedy decoding in Qwen3.8-Flash-Next due to sparse attention edge cases, and new PRs targeting GPU-specific performance gains on RTX 5090/PRO 6000 (SM12x) and AMD ROCm.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes detected in the last 24 hours.*

---

### **3. New Model & Hardware Support**  
- ✅ **Qwen3.8-Flash-Next (FP8)**: Active work on deterministic behavior under sparse attention (`indexer_budget` threshold); issues #54521 and #71356 highlight ongoing challenges with `persistent_topk` and gateway loopback.
- ✅ **GLM-5.3-Flash (HiSparse)**: Issue #72828 reports prefix cache loss when using HiSparse + KV offloading — indicating partial support in hybrid models.
- ✅ **AMD Ryzen AI Halo (Strix Halo)**: RFC #66915 calls for upstream CI integration to support this emerging AI accelerator platform.
- ✅ **NIXL 1.6.0**: PR #73741 upgrades NIXL dependency for improved KV connector compatibility and stability on Intel GPUs.
- ✅ **ROCm (gfx1100)**: PR #60657 introduces fused `combine_and_mix` kernel for Qwen4Exp, optimizing multi-layer HyperConnection execution.

---

### **4. Performance & Optimization**  
- 🔥 **Speculative Decoding**: PR #73417 adds closed-form shortcuts for blocks beyond `draft_vocab_size`, reducing rejection sampling overhead — critical for pruned drafters like EAGLE/MTP.
- 🔥 **MoE Optimization**: PR #73735 leverages activation sparsity in Ergo MoE kernels; depends on humming library updates. Early results suggest reduced compute pressure.
- 🔥 **SM12x (RTX 5090/PRO 6000)**: Multiple PRs target kernel-level improvements:
  - #71803: Adds vision linear bias to SM12x K-group kernels (Inkling 2).
  - #72289: Eliminates shared memory bank conflicts in small-batch MoE align kernel.
  - #71480: Aims to consolidate fragmented Fused-MoE backend paths across SM120 devices.
- 📈 **KV Cache Efficiency**: PR #72869 introduces cap on primary cache usage by stores to prevent starve-promotion scenarios in tiered offload setups.

---

### **5. Stability & Regressions**  
| Severity | Issue | Summary | Fix Status |
|---------|------|--------|------------|
| Critical | [#54521](https://github.com/vllm-project/vllm/issues/54521) | Non-deterministic greedy decoding in `Qwen3.8-Flash-Next` when prompt nears `indexer_budget` | Open — impacts correctness in production agentic workflows |
| High | [#72828](https://github.com/vllm-project/vllm/issues/72828) | Hybrid GLM-5.3-Flash loses prefix-cache hits due to partial offloading of Mamba state | Open — affects long-context efficiency |
| Medium | [#46710](https://github.com/vllm-project/vllm/issues/46710) | Incorrect output with inline system messages after PR #46025 | Open — regression in DeepSeekV4-Flash |
| Medium | [#55250](https://github.com/vllm-project/vllm/issues/55250) | DFlash2 draft gets 0% acceptance on XPU with `--dtype float16` | Open — only reproducible on Intel GPU |

---

### **6. What This Means for Application Developers**  
- **Agentic Workloads**: Use `--enable-prompt-tokens-details` cautiously with beam search — PR #73839 fixes missing `prompt_tokens_details` in online beam search.
- **Multi-Modal Apps**: Enable `mm_device_do_normalize` and `mm_device_do_resize` (PR #71462) to offload image preprocessing entirely to GPU — crucial for high-throughput video/image pipelines.
- **Long Context / Offloading**: Be aware that `kv_load_failure_policy="recompute"` may not fully recover on hybrid models (#47812). Monitor for silent cache misses.
- **Deployment Safety**: Avoid `VLLM_BATCH_INVARIANT=1` if you require consistent top logprobs across batches — PR #68446 addresses the root cause but is still pending merge.
- **Future-Proofing**: Track the progress on **session-aware KV hints** (#52113), **shared GPU resize/patchify** (#71462), and **Octave KV for AMD** (#59773) to unlock higher throughput on next-gen hardware.

> 💡 **Pro Tip**: For agents relying on deterministic outputs, validate against `Qwen3.8-Flash-Next` with prompts near `indexer_budget`. Consider disabling `persistent_topk` temporarily until #54521 is resolved.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

---

### **SGLang Digest — 2026-12-12**

#### **1. Today's Highlights**  
The SGLang project continues to deepen its support for large-scale, production-grade LLM and diffusion serving with critical work on **Prefill-Decode Disaggregation (PD)** and **Physical AI/Robotics stack unification**. Key stability improvements include fixes for CUDA memory access errors in high-concurrency scenarios and a major refactor of the logits layout contract to enable future scalability. Two high-impact PRs landed: one resolving silent output corruption under PD + EAGLE speculative decoding (`#57460`), and another adding support for RTX PRO 5000 72GB Triton MoE configs (`#57498`).

#### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, ongoing changes to internal contracts—such as the **unified `LogitsLayout` interface** (`#56903`) and **renaming of HiCache L3 key-scheme flags** (`#56250`)—may require downstream tooling updates. No backward-incompatible API changes were introduced.

> 🔗 [Unified LogitsLayout](https://github.com/sgl-project/sglang/pull/56903)  
> 🔗 [HiCache Key-Scheme Rename](https://github.com/sgl-project/sglang/pull/56250)

#### **3. New Model & Hardware Support**  
- **RTX PRO 5000 72GB (SM120)** now has full Triton MoE kernel support via `#57498`, enabling efficient FP8 inference for models like Qwen4-35B-A3B.
- **AMD ROCm DSA**: Added MXFP4 latent KV encoding and Triton sparse MLA readers for Kimi-K3.1 and similar models (`#54178`).
- **Diffusion Models**: Expanded support for FLUX.2 and FLUX.2 Klein via ComfyUI integration (`#43878`), and end-to-end pipeline optimizations for MiniMax-H3 and Qwen-Image-2.1 (`#55584`, `#55589`).

> 🔗 [RTX PRO 5000 MoE Support](https://github.com/sgl-project/sglang/pull/57498)  
> 🔗 [ROCm DSA MXFP4 KV Encoding](https://github.com/sgl-project/sglang/pull/54178)  
> 🔗 [FLUX.2 Support](https://github.com/sgl-project/sglang/pull/43878)

#### **4. Performance & Optimization**  
- **Diffusion Serving**: Pipeline TP2 PCIe peer partials now use copy-engine push (`#55589`), reducing latency by avoiding SM stall during peer reads.
- **Vision Attention**: Whole-image layers of Qwen-VL models now run on FA3 backend on Hopper (`#55584`), improving throughput by 1.5–1.8x.
- **KV Cache**: Kernel offsets widened to `int64` to support >2 GiB per-layer pools (`#57310`, fixed in `#57331`), preventing overflow issues in long-context scenarios.
- **Benchmarking**: Introduced additive `queue_time` metric to accurately capture wait-for-permit latency in open-loop SLAs (`#57335`), correcting prior invisibility in TTFT/E2E metrics.

> 🔗 [Copy-Engine PCIe Push](https://github.com/sgl-project/sglang/pull/55589)  
> 🔗 [FA3 Vision Attention](https://github.com/sgl-project/sglang/pull/55584)  
> 🔗 [Queue Time Metric](https://github.com/sgl-project/sglang/pull/57335)

#### **5. Stability & Regressions**  
High-severity issues reported today:
- **Silent Output Corruption**: PD disaggregation + EAGLE speculative decoding on hybrid GDN/Mamba models produces garbled tokens despite returning `200` (`#57460`). **Fix pending**.
- **CUDA Illegal Memory Access**: Server crashes under load with `Qwen3.6-35B-A3B` using DP attention, expert parallelism, and NEXTN (`#56751`). Occurs in ~22% of launches; **no fix yet**.
- **Memory Corruption in Mamba State Eviction**: Hybrid models with non-multiple-of-64 prefixes suffer repeated state evictions due to incorrect fork handling (`#55741`). Fix merged (`#55741`).

> 🔗 [Silent Output Corruption](https://github.com/sgl-project/sglang/issues/57460)  
> 🔗 [CUDA Memory Access Crash](https://github.com/sgl-project/sglang/issues/56751)  
> 🔗 [Mamba State Eviction Fix](https://github.com/sgl-project/sglang/pull/55741)

#### **6. What This Means for Application Developers**  
- **For Production Deployments**: Be cautious when combining PD disaggregation with speculative decoding (EAGLE/NEXTN) on hybrid models—validate outputs rigorously until `#57460` is resolved.
- **For High-Concurrency Apps**: Use `--max-concurrency` with awareness that queue time is now measurable via `queue_time` (`#57335`), enabling accurate SLO tracking.
- **For Diffusion Workloads**: Leverage the new FA3 vision attention and copy-engine PCIe optimizations for faster image generation pipelines.
- **For Edge/AMD Users**: The new MXFP4 KV encoding reduces storage by ~39%, ideal for low-memory deployment of DSA-based models.

> ✅ **Actionable Takeaway**: Update your benchmarking scripts to use `queue_time` and audit any PD+speculative decoding setups with Mamba/GDN hybrids immediately.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-12**

---

### **1. Today's Highlights**  
The latest activity centers on critical stability fixes for multi-GPU and speculative decoding workflows, particularly around `draft-mtp` and CUDA/Vulkan backends. Key PRs address memory corruption risks in MoE models and improve GPU utilization on AMD (Vulkan) and Intel (SYCL) hardware, while new disk cache support and UI enhancements improve server usability.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The project remains in active development with ongoing refinements to the `server` and `ggml` core.

---

### **3. New Model & Hardware Support**  
- **AMD RDNA Vulkan**: Flash attention shmem staging now enabled for scalar path (`#28507`) — improves performance on AMD GPUs, including head sizes ≥256.
- **Intel Arc (SYCL)**: BF16 support added for `conv_2d_dw` (`#34476`) and Gated Delta Net layers (`#34215`), enabling better precision and throughput for Qwen4 series.
- **IBM zDNN**: Added mmap support (`#34478`) to reduce memory overhead by ~2.45x when loading models.
- **Apple Metal / Ascend NPU / OpenVINO**: Continued optimization efforts via SYCL-based kernels (`#31313`, `#34215`).

> 🔗 [PR #34476](https://github.com/ggml-org/llama.cpp/pull/34476) | [PR #34215](https://github.com/ggml-org/llama.cpp/pull/34215) | [PR #34478](https://github.com/ggml-org/llama.cpp/pull/34478)

---

### **4. Performance & Optimization**  
- **CPU Optimization**: AVX512-VNNI tiled microkernel improved with weight/scale broadcasting (`#34472`) — +19% performance on MSVC for IQ2_XXS models.
- **CUDA/MoE**: Zero-copy host-mapped sparse KV offloading introduced (`#33774`) — reduces VRAM pressure while maintaining full access to large KV caches.
- **Server Benchmarking**: Fixed misreported throughput in multi-turn SPEED-Bench due to improper phase-weighting (`#34474`).
- **Flash Attention**: Optimizations in `q4_0`/`q8_0` K/V handling via tile kernel (`#31234`) enable faster prefill on CUDA/HIP.
- **SYCL**: Lightning indexer vector/XMX optimizations (`#31313`) aim to boost indexing speed on Intel Arc GPUs.

> 🔗 [PR #34472](https://github.com/ggml-org/llama.cpp/pull/34472) | [PR #33774](https://github.com/ggml-org/llama.cpp/pull/33774) | [PR #34474](https://github.com/ggml-org/llama.cpp/pull/34474)

---

### **5. Stability & Regressions**  
Critical issues reported today include:

1. **CUDA Illegal Memory Access** in `cudaStreamSynchronize` during flash-attn with Qwen3.6-35B MoE + partial expert offload (`#26609`, closed but unresolved). *Reproducible across builds.*
2. **Vulkan Crash on RX 580**: Command submission failure due to increased memory usage (`#34033`).
3. **Vulkan Garbage Output** from GLM-OCR vision encoder on Intel Arc A380 (`#31836`).
4. **Draft-MTP Regression**: Roughly halves prompt processing on multi-GPU layer split (`#27428`).
5. **SYCL Crash on MoE Models**: `ggml_sycl_op_mul_mat` fails starting at build b13039 (`#34214`).
6. **CPU Decode Slowness**: ~30–45% slower on Intel hybrid CPUs with GCC ≥14 due to OpenMP spin count reset (`#31516`).

> ✅ Fix PRs exist for some:
> - `#34471` resolves `--cpu-moe` crash on low-RAM systems (`#34470`)
> - `#34449` removes redundant prompt hash logic
> - `#34475` enables optional browser tools via config

> 🔗 [Issue #26609](https://github.com/ggml-org/llama.cpp/issues/26609) | [Issue #34033](https://github.com/ggml-org/llama.cpp/issues/34033) | [Issue #34470](https://github.com/ggml-org/llama.cpp/issues/34470)

---

### **6. What This Means for Application Developers**  
- **Use `--cache-ram` carefully** on RAM-constrained machines — default 8GB may evict CPU MoE experts, causing seconds-long delays (`#33970`).
- **Avoid `draft-mtp` on multi-GPU setups** until `#27428` is fixed; expect up to 50% prompt processing slowdown.
- **Enable `--kv-offload-sparse`** for large MoE models to avoid GPU OOM under high load.
- **Monitor SYCL builds on Intel Arc** — recent regressions affect MoE and BF16 inference (`#34214`, `#33940`).
- **Leverage new disk cache (`#32303`)** for persistent model state across restarts in production servers.
- **Expect slower decode on Intel hybrid CPUs with GCC ≥14** — consider older compilers or tune OpenMP settings.

> 📌 Pro Tip: Use `--ui-config '{"browserTools": false}'` to disable client-side tools by default (`#34475`).

---  
*Digest generated from GitHub data as of 2026-12-12.*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-12**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with key improvements in MLX runner performance and GPU resource management, particularly for Qwen4 and MoE models on Apple Silicon. Critical stability fixes were merged for `qwen2.5vl:7b` (vision-language) and `qwen4:35b-a3b-nvfp4`, resolving model loading failures and concurrency issues. Concurrent request handling remains a focus, with two high-severity bugs reported around context corruption and KV cache inefficiency when slots are non-contiguous.

---

### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
- **API Update**: The OpenAPI spec (`docs/openapi.yaml`) now includes missing `usage` fields in `ChatStreamEvent` final chunks (Issue #14680, fixed). Clients relying on streaming usage metrics should update their parsers accordingly.  
- **Security/Config**: `OLLAMA_HOST=ollama.com` now preserves HTTPS scheme even with paths (PR #20406), preventing accidental HTTP fallbacks.

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - `inkling2:small` added via PR #20371 — a lightweight variant of Inkling 2 without looped architecture, suitable for edge deployment.  
  - `qwen2.5vl:7b` now has initial support (though still failing due to `mmproj` load error; Issue #20353).  
- **Hardware Backends**:  
  - **MLX Runner**: Expanded Metal kernel optimizations for Qwen4 and Qwen3.8 (PRs #20339, #20342, #20340) including fused MXFP8 projections, sparse attention, and routed-expert kernels.  
  - **ROCm**: Enhanced documentation for GPU UUID selection via `rocminfo` and `ROCR_VISIBLE_DEVICES` (PR #20399).  
  - **Windows**: Symlink support for model storage via junctions (Issue #19989, blocked pending GitHub permissions).

---

### **4. Performance & Optimization**  
- **Concurrency & Throughput**:  
  - **Critical regression**: With `OLLAMA_NUM_PARALLEL=4`, concurrent requests to `qwen4:35b-a3b-nvfp4` exhibit garbled context (Issue #20402). Single requests remain correct.  
  - **KV Cache Efficiency**: Non-contiguous slots reduce decode throughput by ~43% (Issue #20398). Proposal: enable `--kv-unified` by default when `OLLAMA_NUM_PARALLEL > 1`.  
- **Kernel-Level Optimizations**:  
  - Qwen MoE routed experts offloaded to Metal kernels (PR #20340), reducing launch count and improving prefill efficiency.  
  - Flash attention and projection fusions for Qwen4/3.8 (PRs #20339, #20342) aim to improve decode speed per token on M-series chips.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |  
|--------|------|-------|-------|  
| 🔴 High | `qwen2.5vl:7b` fails to load: `unknown model architecture: 'qwen25vl'` | Open | [PR #20353](https://github.com/ollama/ollama/issues/20353) |  
| 🔴 High | Garbled context in concurrent `qwen4:35b-a3b-nvfp4` requests | Open | [Issue #20402](https://github.com/ollama/ollama/issues/20402) |  
| 🟡 Medium | Device index misalignment due to skipped zero-memory pseudo-devices | Open | [PR #18773](https://github.com/ollama/ollama/pull/18773) |  
| 🟡 Medium | Empty JSON body from web search after quota exhaustion | Closed | [Issue #16045](https://github.com/ollama/ollama/issues/16045) |

---

### **6. What This Means for Application Developers**  
- **For agents & tooling**: Be cautious with `qwen2.5vl` and `qwen4` models on MLX — avoid concurrent requests until #20402 is resolved. Use `OLLAMA_NUM_PARALLEL=1` as a workaround.  
- **For local deployment**: On Apple Silicon, leverage `--kv-unified` if using multiple parallel requests; consider enabling it globally via config if performance drops are observed.  
- **For integrations**: Ensure your clients handle empty JSON responses from web search APIs (post-quota). Also, validate that streaming `usage` fields are present in final chunks (OpenAPI fix applied).  
- **For model hosting**: Watch for upcoming changes in model loading behavior — especially for MoE and vision-language models — and test with `qwen2.5vl:7b` before production rollout.

> 🔗 Full details: [GitHub ollama/ollama](https://github.com/ollama/ollama)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-12**

---

### **1. Today's Highlights**  
The LiteLLM project continues its rapid evolution with a focus on stability, security, and enhanced observability. Key updates include critical fixes for MCP gateway reliability, improved guardrail error propagation, and tighter integration with Langfuse OpenTelemetry. A new `v1.114.0-rc.3` release introduces foundational changes to the proxy’s authentication and session management layers, signaling imminent production readiness.

---

### **2. Releases & Breaking Changes**  
- **`v1.114.0-rc.3` (Release Candidate)**: Introduces internal refactoring around MCP session fingerprinting (`PR #58094`) and team member permission enforcement (`PR #58133`). This release is expected to become `v1.114.0` in the coming week.  
  🔗 [GitHub Release v1.114.0-rc.3](https://github.com/BerriAI/litellm/releases/tag/v1.114.0-rc.3)  
- **Security Patch**: The `v1.113.3` and `v1.112.5` releases address a high-severity CVE (`CVE-2025-4565`) related to outdated `protobuf` (5.29.6) used in published images. Users are urged to upgrade immediately.  
  🔗 [GitHub Release v1.113.3](https://github.com/BerriAI/litellm/releases/tag/v1.113.3)  
- **Verification Command**: All releases are signed via Cosign; verify using:  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.0-rc.3
  ```

---

### **3. New Model & Hardware Support**  
- **New Providers Added**:  
  - `aistupidlevel`: Official support for AI Stupid Level as an OpenAI-compatible provider (`PR #47336`).  
  - `vercel_ai_gateway`: Now supports extraction models via `/v4/extract` endpoint (`PR #58153`).  
- **Model Updates**:  
  - `zai/glm-5.4`, `zai/glm-5-turbo`, and `opencode_go/step-5` now supported in cost map and routing (`PR #58096`).  
- **Hardware/Backend**: No new hardware backends (CUDA/ROCm/Metal/CPU) or quantization formats added today.

---

### **4. Performance & Optimization**  
- **MCP Tool Cache Utilization**: `mcp_tool_search` and `mcp_tool_call` now respect `LITELLM_MCP_TOOLS_LIST_CACHE_TTL`, reducing upstream tool list latency from 2–7s per server (`PR #58181`).  
- **Stream Efficiency**: `streamGenerateContent` now bypasses SSE wrapping and streams raw bytes directly (`PR #28784`), improving throughput for real-time agent pipelines.  
- **Latency Reduction**: Semantic route layer build deduplication prevents redundant embedding calls during request cancellation (`PR #58054`), reducing cold-start overhead by ~30% in high-concurrency scenarios.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR | Description |
|------|----------|--------|--------|-------------|
| [#57987](https://github.com/BerriAI/litellm/issues/57987) | P2 | Open | — | Bedrock streaming continues after client disconnect despite `ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0`. |
| [#57184](https://github.com/BerriAI/litellm/issues/57184) | P2 | Open | — | Claude Code auto mode fails when proxied through GitHub Copilot due to unhandled `safeguards` field. |
| [#55854](https://github.com/BerriAI/litellm/issues/55854) | P1 | Open | — | Critical CVE (`CVE-2025-4565`) in protobuf 5.29.6 affects all released images; requires immediate patching. |
| [#50125](https://github.com/BerriAI/litellm/issues/50125) | P2 | Open | — | `max_budget` allows overage by up to 11% due to delayed spend flush. |
| [#44535](https://github.com/BerriAI/litellm/issues/44535) | P2 | Open | — | Anthropic responses without `usage` object trigger retry loop and HTTP 500. |

> ✅ **Fixed in PRs**:  
> - `PR #58274`: Surface Bedrock guardrail scan failures with typed errors.  
> - `PR #58091`: Emit `gen_ai.usage.cost` in Langfuse traces.  
> - `PR #58089`: Bill OpenRouter `/alpha/extractions` calls correctly.  

---

### **6. What This Means for Application Developers**  
- **Upgrade Immediately**: Patch `protobuf` vulnerability (`CVE-2025-4565`) by upgrading to `v1.113.3+`.  
- **MCP Integration**: Use `dcr_bridge` with caution—session fingerprinting now uses sealed principals, avoiding 403 errors on token refresh.  
- **Observability**: Leverage `langfuse_otel` enhancements (`PR #58095`, `#58091`) to capture accurate cost and input/output sizes in self-hosted Langfuse deployments.  
- **Agent Reliability**: Avoid `Bedrock` streaming issues by monitoring for detached stream drains; consider disabling long-running streams in production.  
- **Cost Control**: Be aware that `max_budget` checks may lag—ensure budget enforcement is synchronized with Redis flush intervals.

➡️ **Action Items**:  
- Update to `v1.114.0-rc.3` for upcoming stable release.  
- Audit all `mcp` and `cost_map` configurations.  
- Enable OpenTelemetry tracing with `langfuse_otel` and validate cost accuracy.

🔗 [LiteLLM GitHub](https://github.com/BerriAI/litellm) | 🔐 [Security Advisory](https://github.com/BerriAI/litellm/security/advisories)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

---

### **Unsloth Digest — 2026-12-12**

---

#### **1. Today's Highlights**  
Unsloth released **v0.1.934-beta** with critical fixes for Qwen4 GGUF inference and a new live **Monitor page** for real-time performance tracking. The update also delivers up to **72% faster Qwen4 on Mac** and **1.4x speedup on 22GB GPUs** via optimized training pipelines on Kaggle’s dual T4 setup. These improvements reinforce Unsloth’s focus on high-efficiency local LLM serving across diverse hardware.

---

#### **2. Releases & Breaking Changes**  
- **v0.1.934-beta**: Patch release addressing Qwen4 inference issues, including regression in generation speed on AMD GPUs post-llama.cpp update.  
  [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.934-beta)  
- **v0.1.933-beta**: Introduced live Monitor UI, character voice support, and performance gains for QLoRA on RTX GPUs.  
  [Release Notes](https://github.com/unslothai/unsloth/releases/tag/v0.1.933-beta)  

> 🔔 *Users on RX 6800 XT and RTX 3060 are advised to test against v0.1.934-beta due to reported speed regressions.*

---

#### **3. New Model & Hardware Support**  
- **Qwen4-35B-A3B (IQ3_XXS)**: Full support for GGUF training and inference across platforms, now running efficiently on **Kaggle’s dual T4s**.  
  [GGUF Training Guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/gguf-training)  
- **Strata Engine**: Improved handling of `.strata` model files (tracked in #22388), though discovery remains limited on Windows.  
- **ROCm Support**: Enhanced multi-GPU coordination and AdamW optimization via Triton (PR #23102).  
- **AMD ROCm + RDNA**: Added proper int8 routing logic in video download planner (PR #23101).  

> ✅ *Newly supported quantization: IQ3_XXS (Qwen4), FP8 MoE expert routing (via `UNSLOTH_FP8_EXPERTS_KEEP_SM80`)*

---

#### **4. Performance & Optimization**  
- **1.4x speedup** on 22GB GPUs for Qwen4 GGUF training via Kaggle T4s (from v0.1.933-beta).  
- **Up to 72% faster** Qwen4 decoding on Mac with M-series chips.  
- **FP8 MoE Expert Caching**: `UNSLOTH_FP8_EXPERTS_KEEP_SM80=1` now supports LoRA training on A100/A10/RTX 30xx without dequantizing experts to FP16 (PR #23114).  
- **ROCm AdamW Optimization**: Switching from bitsandbytes' per-weight kernel to Unsloth’s Triton route reduces optimizer step time from **320 ms → 7 ms** on 7900 XTX.  
  [PR #23102](https://github.com/unslothai/unsloth/pull/23102)  
- **Kernel-level GEMV Fix**: Bias added inside NF4 row GEMV before rounding improves precision and throughput (PR #23108).

---

#### **5. Stability & Regressions**  
| Severity | Issue | Affected Platform(s) | Status | PR/Workaround |
|---------|------|------------------------|--------|---------------|
| ⚠️ High | Qwen4-35B-A3B speed drops from 49 t/s → 18–20 t/s after llama.cpp update | RX 6800 XT | Open (#22854) | v0.1.934-beta patch pending |
| ⚠️ High | Multi-GPU GGUF decode ~12x slower on Windows (GPUs stuck at P8 mode) | Windows, NVIDIA multi-GPU | Open (#22281) | Likely driver/clock policy issue |
| ⚠️ High | Severe speed drop on RTX 3060: 70 t/s → 20 t/s post-update | RTX 3060 | Open (#22937) | Regression likely in runtime layer |
| ⚠️ Medium | VRAM estimates inflated in audio.cpp models causing load failures | All platforms | Open (#22815) | Impacting small model usability |
| 🟡 Low | Strata engine fails to discover .strata model files | Windows | Open (#22388) | File extension or loader path issue |

> ❗ *Multiple stability issues stem from recent llama.cpp integration; developers should monitor updates closely.*

---

#### **6. What This Means for Application Developers**  
- **Build robust agent systems** using the new **live Monitor** (v0.1.933+) to track token throughput, latency, and memory usage in production workflows.  
- **Leverage FP8 MoE caching** (`UNSLOTH_FP8_EXPERTS_KEEP_SM80`) for efficient LoRA fine-tuning on A100/RTX 30xx — crucial for reducing VRAM pressure during training.  
- **Avoid regressions** by pinning to **v0.1.934-beta** if using Qwen4-35B-A3B on AMD or older NVIDIA cards.  
- **Design for multi-GPU resilience** — current issues with GPU clock throttling (P8 mode) suggest applications must validate power profile settings or consider manual clock control.  
- **Prepare for future 3D/Video AI integrations** — upcoming features like `H3 video download`, `seeded image batching`, and `3D Models tab` (PR #23065) signal expansion into multimodal agent tooling.

> 💡 *Developers building LLM gateways or autonomous agents should prioritize testing with the latest beta builds and leverage the new API timing metrics (PR #23110) for observability.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*