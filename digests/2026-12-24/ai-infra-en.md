# AI Infrastructure Digest 2026-12-24

> Generated: 2026-12-24 03:12 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-24**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem in late 2026 is rapidly maturing into a high-performance, heterogeneous, and agent-centric landscape. Projects are converging on production-grade stability while aggressively targeting next-gen hardware—especially NVIDIA Blackwell (SM12x), AMD MI355X/gfx1201, and Huawei Ascend NPU—driven by MoE models, multi-modal workloads, and speculative decoding. A clear divide has emerged between low-level inference engines (vLLM, llama.cpp) focused on kernel efficiency and runtime systems (SGLang, Ollama, LiteLLM) optimizing for developer experience and multi-provider orchestration. The rise of live reconfiguration, PD disaggregation, and physical AI integration signals a shift toward dynamic, real-time deployment pipelines.

---

### **2. Activity Comparison**

| Project       | Issues Open (Today) | PRs Merged (Today) | Release Status       |
|---------------|---------------------|--------------------|-----------------------|
| vLLM          | 8                   | 7                  | Stable (no new release) |
| SGLang        | 12                  | 6                  | Stable (`v1.0.1.dev2623`) |
| llama.cpp     | 5                   | 5                  | Stable (no new release) |
| Ollama        | 9                   | 3                  | Stable (`v0.40.25`)   |
| LiteLLM       | 6                   | 4                  | `v1.108.35` (LTS), `v1.116.0-rc.1` (RC) |
| Unsloth       | 10                  | 5                  | Beta (`v0.1.941-beta`) |

> *Note: SGLang and vLLM show highest engineering velocity; LiteLLM leads in release cadence with RC and LTS tracks.*

---

### **3. Model Support Race**

| Project       | New Models / Architectures Supported (Dec 24, 2026)                                                                 | Key Differentiator |
|---------------|----------------------------------------------------------------------------------------------------------------------|--------------------|
| **vLLM**      | Qwen4 (native), Qwen-Audio-3.1-Jev, Muse Glimmer (GPU normalization), DeepSeek-V4-Flash (SM12x)                      | First to ship native Qwen4 support & SM12x kernels |
| **SGLang**    | DeepSeek-V4.1-Flash (Ascend, ROCm, SM120), Wan2.2-T2V (diffusion), FLUX.2 (via FlashInfer)                           | Strongest diffusion + cross-architecture support |
| **llama.cpp** | NemoChonk MTP draft models (`d2t` trimming), Ascend 910B/310P (AscendC), HGGC backend (multi-vendor)                | Broadest backend diversity (NPU, SYCL, Vulkan) |
| **Ollama**    | Strands Decider v2 (Gemma 4-based), Qwen3.8-mlx, Muse-Glimmer-1.5:30b (MLX)                                           | Focus on cloud-local hybrid model integration |
| **LiteLLM**   | Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6 (token counting fixed)                                            | Best-in-class provider-specific model coverage |
| **Unsloth**   | Gemma 3 GGUF (token corruption fix), Z-Image Base (INT8 speedup), long-chat load optimization                          | UI-driven local dev focus; weaker hardware support |

> ✅ **Leaderboard**: **vLLM** leads in next-gen model readiness (Qwen4, SM12x); **SGLang** dominates in diffusion and cross-platform execution; **LiteLLM** excels in enterprise provider parity.

---

### **4. Performance Frontier**

| Optimization Focus         | Leading Projects                                  | Key Advances |
|----------------------------|---------------------------------------------------|--------------|
| **KV Cache Efficiency**    | vLLM, SGLang                                      | FP8 throughput boost (vLLM), PD disaggregation (SGLang), deferred GDN stores (vLLM) |
| **Speculative Decoding**   | SGLang, vLLM                                      | Bounded prompt indexing (SGLang), DCP size tuning (SGLang), batch-invariance (vLLM) |
| **Kernel-Level Tuning**    | vLLM, SGLang, llama.cpp                           | SM12x tiling (vLLM), fused `FC1+SwiGLU` (SGLang), MoE non-PoT support (llama.cpp) |
| **Multi-Modal Throughput** | vLLM, SGLang                                      | `mm_device_do_normalize` (vLLM), fused attention (SGLang) |
| **Distributed Serving**    | LiteLLM, SGLang                                   | MCP tool consistency (LiteLLM), HiCache race fixes (SGLang) |
| **Quantization & Memory**  | llama.cpp, Unsloth                                  | INT8 GGUF speedups (Unsloth), NVFP4/Q8_0 expansion (Ollama) |

> 🔥 **Hotspot**: **Blackwell (SM12x)** is now the dominant target for kernel optimizations—vLLM and SGLang lead here with full coverage.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Role Summary |
|---------------|-----------------------------------|--------------|
| **vLLM**      | **Inference Engine**              | High-throughput, low-latency engine for large-scale LLM serving; optimized for MoE, batching, and GPU kernels |
| **SGLang**    | **Runtime + Orchestrator**        | Hybrid execution engine enabling physical AI, diffusion, and heterogeneous inference via PD disaggregation |
| **llama.cpp** | **Local Runtime / Backend Aggregator** | Cross-platform CPU/GPU/NPU inference layer with strong low-level control and portability |
| **Ollama**    | **Model Gateway / Developer CLI** | Unified interface for local and cloud models; focuses on usability and rapid iteration |
| **LiteLLM**   | **LLM Gateway / Orchestration Layer** | Multi-provider routing, cost tracking, guardrails, and RBAC for production API gateways |
| **Unsloth**   | **Local Agent Development Platform** | UI-first environment for local model development, Git-integrated, with side-panel UX |

> 📊 **Strategic Divide**:  
> - **Engineers** → vLLM, SGLang, llama.cpp (performance, control)  
> - **Developers** → Ollama, Unsloth (ease of use)  
> - **Ops/Platform Teams** → LiteLLM (routing, governance)

---

### **6. Trend Signals**

#### 🔍 **Emergent Industry Trends**:
1. **Hardware Convergence**: Projects are racing to support Blackwell (SM12x), AMD gfx1201, and Ascend NPU—indicating that infrastructure must be hardware-agnostic or risk obsolescence.
2. **Agent-Centric Optimization**: Live reconfiguration (vLLM), prefix cache isolation (Ollama), and speculative decoding stabilization (SGLang) reflect a shift from static inference to dynamic, stateful agent workflows.
3. **Physical AI Integration**: SGLang’s NIXL PD disaggregation and HiCache memory management signal growing interest in robot policy execution and vision-language planning.
4. **Stability Over Novelty**: Despite aggressive feature pushes, most projects report high-severity regressions—highlighting that correctness in structured output, KV caching, and JSON schema enforcement is now a top-tier concern.
5. **Supply Chain Security**: LiteLLM’s introduction of cosign verification underscores rising demand for verifiable, secure deployments.

#### 🚨 **What Developers Should Watch**:
- **Avoid deploying Qwen4-35B-A3B on AMD gfx1100/gfx1201** until unsloth fixes land (#24619, #23735).
- **Monitor `OLLAMA_FLASH_ATTENTION=0` on RTX 5060 laptops**—crashes persist despite disabling Flash Attention.
- **Validate all JSON outputs from cloud models**—schema enforcement failures remain unresolved in Ollama.
- **Use `v1.108.35+` for LiteLLM** to avoid silent token count and cost tracking bugs.
- **Leverage live reconfiguration (vLLM RFC #73184)** and `--async-scheduling` cautiously until async warmup bug is fixed.

---

> ✅ **Final Takeaway**: The AI infrastructure stack is no longer just about speed—it's about **correctness, adaptability, and operational resilience**. Choose your stack based on whether you're building agents (vLLM/SGLang), local apps (Unsloth/Ollama), or enterprise gateways (LiteLLM). Prioritize stability over novelty, especially when scaling beyond prototype.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-24**

---

#### **1. Today's Highlights**  
vLLM continues its aggressive push toward production-grade inference for next-gen models and hardware, with critical work on **batch-invariant inference**, **live engine reconfiguration**, and **multi-modality optimization**. Key PRs today focus on reducing JIT overhead, improving KV cache efficiency across hybrid architectures, and enabling full support for Qwen4 and emerging Blackwell (SM12x) GPUs.

---

#### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The project remains stable with ongoing refinements to core inference engines and connector logic.

---

#### **3. New Model & Hardware Support**  
- ✅ **Qwen-Audio-3.1-Jev** now supported via `/v1/systemone` (PR #77316).  
- ✅ **Qwen4** tokenizer added as native support—eliminating `--trust-remote-code` dependency (Issue #72851, tracked in PRs).  
- ✅ **Muse Glimmer** now supports `mm_device_do_normalize`, offloading image normalization from CPU to GPU (PR #76657).  
- ✅ **DeepSeek-V4-Flash** gains full SM12x coverage on RTX 50/GB10 via DeepGEMM kernel fixes (Issue #41063, PR #72623 for XPU SP).  
- ✅ **Intel Arc B70 (XPU)** now supports HC Sequence Parallelism with AG-GEMM fusions (PR #72623).

---

#### **4. Performance & Optimization**  
- 🔥 **FP8 KV Cache DRAM Throughput Boost**: Optimizations in `reshape_and_cache_flash_kernel` improve throughput from **15.6%–30.2% to near peak** on SM120 (PR #74134).  
- 🚀 **Inkling 2 SM12x Tiling**: PR #77357 skips empty subtiles and generalizes NVFP4 tiling—critical for efficient MoE execution on Blackwell.  
- ⚙️ **Kernel Consolidation**: Smoothing fragmented fused-MoE backends on SM120 (PR #71480) aims to reduce config complexity and improve performance consistency.  
- 💡 **Live Engine Reconfiguration**: RFC #73184 targets zero-downtime restarts—avoiding minutes-long warm-up delays during model updates (e.g., quantization, schema changes).  
- 📈 **KV Offload Efficiency**: Unified admission logic (RFC #76227) and deferred GDN state stores (Issue #71747) aim to optimize CPU-tier usage in agentic workflows.

---

#### **5. Stability & Regressions**  
- ❌ **Qwen4-35B-A3B-FP8 Infinite Tool Call Loop** (Issue #72149): A regression in reasoning path causes infinite tool calls under low/high `reasoning_effort`. Fix pending.  
- ❌ **Qwen3.6-35B-A3B MXFP4 JSON Schema Output Drop** (Issue #70127): Post-#64687 update, long structured outputs drop input items due to incorrect buffer handling.  
- ❌ **Async Warmup Output Discard Bug** (Issue #77350): Async outputs discarded before sync in warmup with `--async-scheduling`. Fixed in PR #77352.  
- ❌ **GPU-NIC Mapping Invalidation of Compile Cache** (Issue #77356): PCIe topology differences break cached graphs; fix prevents cross-host compilation mismatch.  

> *All bugs are actively being addressed; PRs exist for most (see links above).*

---

#### **6. What This Means for Application Developers**  
- **Build more robust agents**: With batch-invariance (Issue #27433) and speculative decoding improvements (Issue #71747), deterministic output behavior is becoming production-ready.  
- **Deploy faster with less downtime**: Live reconfiguration (RFC #73184) will enable hot reloads of models and configs—critical for LLM gateways and fine-tuning pipelines.  
- **Optimize multi-modal workloads**: `mm_device_do_normalize` (PR #76657) cuts bandwidth by half for vision encoders—ideal for high-throughput image/audio systems.  
- **Future-proof your stack**: Adopting Qwen4 natively (PR #77316) and SM12x kernels (PR #77357) ensures compatibility with upcoming Blackwell hardware and MoE-heavy models.  
- **Avoid regressions**: Monitor `--async-scheduling` and `reasoning_effort` settings closely until fixes land—especially for agentic or tool-using applications.

> 🔗 [GitHub Issues & PRs](https://github.com/vllm-project/vllm/issues) | [vLLM Project Board](https://github.com/orgs/vllm-project/projects/29/views/1)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-24**

---

### **1. Today's Highlights**  
The SGLang project continues its aggressive push into physical AI and heterogeneous infrastructure support, with key PRs enabling **NIXL PD disaggregation for paged DRAFT_RING KV shards** and **SM120 Blackwell GPU optimizations** across diffusion models (e.g., FLUX.2, Wan2.2). Critical stability improvements were merged to fix **HiCache memory corruption**, **KV transfer race conditions**, and **FlashInfer attention backend crashes** under high-load speculative decoding scenarios.

---

### **2. Releases & Breaking Changes**  
*None*  
No new releases or breaking API/config changes were published in the last 24 hours. The latest stable version remains `v1.0.1.dev2623+g3fc24ddae`.

---

### **3. New Model & Hardware Support**  
- **Ascend NPU Support**:  
  - Added image input support for `deepseek-ai/DeepSeek-V4.1-Flash` on Ascend (`PR #59860`)  
  - Expanded M3.1 Flash support with MXFP8 quantization and DSpark on arch35 (`PR #58567`)  
- **ROCm/AMD**:  
  - Performance tracking and optimization for MI355X (gfx950) with DeepSeek-V4.1-Flash (`Issue #49327`)  
- **CUDA/Blackwell (SM120)**:  
  - Full support for RTX PRO 6000 Blackwell series (`Issue #60660`)  
  - Enabled `--dcp-size 2` + NGRAM speculation on MLA models via improved kernel dispatch (`PR #61091`)  

---

### **4. Performance & Optimization**  
- **Diffusion Acceleration**:  
  - Achieved **bit-exact output parity** on `Wan2.2-T2V-A14B` running in 80 GiB GPUs (`PR #60901`)  
  - Reduced denoising step overhead by **eliminating 166 CUDA kernel launches** and **1.1+ GB HBM traffic** per step for `ZImageTransformer2DModel` (`PR #60898`)  
  - Enabled fused `QK-Norm+RoPE` and `CuTe-DSL zero-copy attention` for MiniMax-H3 on SM100 (`PR #60899`)  
- **Kernel-Level Optimizations**:  
  - Added 2D L2-resident tiled attention for KL VAE bottlenecks on SM100+ (`PR #60915`)  
  - Enabled in-place vectorized conv-bias epilogue for SM100+ (`PR #60914`)  
  - Fused `FC1 + SwiGLU` via SM10x CuTe-DSL epilogue (`PR #60904`)  
- **Speculative Decoding**:  
  - Introduced bounded per-request prompt index for long-context NGRAM drafting (`PR #61091`)  
  - Fixed DCP merge issues across heterogeneous attention TP sizes (`PR #61089`)  

---

### **5. Stability & Regressions**  
- **Critical Crashes**:  
  - `flashinfer` + `--dcp-size 2` + NGRAM on MLA models crashes at startup due to query shape mismatch (`#60965`, **PR pending**)  
  - `Phi-3-mini-4k-instruct` returns garbage text on MI300X with aiter attention backend (`#59561`, **PR pending**)  
- **Memory Corruption / Data Race**:  
  - HiCache aborts active `ignore_eos` requests due to concurrent host backup (`#60581`, **PR pending**)  
  - HF3FS read returns wrong page if evicted and reused before access (`#60935`, **PR pending**)  
- **Logic Bugs**:  
  - `radix_eviction_policy=priority` incorrectly evicts highest-priority prefixes (`#52423`, **PR pending**)  
  - Tool-call parser (`lfm2`) strips content when tool name contains hyphen (`#60422`, **PR pending**)  
  - Dots/Xing4_0 parsers strip leading/trailing whitespace from string args (`#60423`, **PR pending**)  

---

### **6. What This Means for Application Developers**  
- **Use Case Guidance**:  
  - For agentic workloads with long cached prefixes, prioritize **optimistic prefill**, **early KV transfer**, and **PD disaggregation** (`Issue #60553`) to reduce latency.  
  - If using **speculative decoding** with large context lengths, avoid `--dcp-size 2` + NGRAM on MLA models until `#60965` is resolved.  
- **Hardware-Specific Tuning**:  
  - On **Blackwell (SM120)**, expect significant gains in diffusion inference; use `--performance-mode speed` for dual-expert video models like Wan2.2.  
  - On **MI355X**, validate model loading and performance with `DeepSeek-V4.1-Flash`—known regressions exist in aiter attention.  
- **Stability Precautions**:  
  - Avoid `ignore_eos` with HiCache until `#60581` is fixed—active requests may be aborted unexpectedly.  
  - Use `--tool-call-parser dots` or `xing4_0` only if you control argument formatting; otherwise, prefer `lfm2`.  
- **Future-Proofing**:  
  - Monitor `#21302` (AITER Upgrade Readiness) and `#53203` (Physical AI Roadmap) for upcoming integration of robot policies and vision-language planning pipelines.  

> 🔗 [View Issues](https://github.com/sgl-project/sglang/issues) | [View PRs](https://github.com/sgl-project/sglang/pulls)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-24**

---

### **1. Today's Highlights**  
The latest round of commits focuses on backend stability and performance tuning across Vulkan, WebGPU, SYCL, and CPU backends—particularly around Flash Attention correctness, tensor alignment, and MoE expert handling. Key improvements include a fix for WebGPU device cleanup at exit, better support for non-power-of-two expert counts in CUDA MoE kernels, and enhanced precision in small-K matrix operations.

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, several critical fixes were merged that may affect behavior:

- **WebGPU**: Devices are now properly destroyed at exit (`#35703`) — essential for long-running servers or containers.
- **Vulkan**: Fixed misalignment in shared arrays when `kvsh`/`Qf` are unused (`#35717`), preventing potential `coopmat` load/store corruption.
- **OpenCL**: Added support for `PAD_REFLECT_1D` padding (`#35692`) and improved compatibility with older Android drivers (`#35515`).
- **CUDA**: Trimmed unused `ncols2` instantiations for niche head sizes (e.g., DKQ=40, 72, 112) to reduce compile time and binary size (`#35697`).

> 🔗 [PR #35703](https://github.com/ggml-org/llama.cpp/pull/35703) | [PR #35717](https://github.com/ggml-org/llama.cpp/pull/35717) | [PR #35692](https://github.com/ggml-org/llama.cpp/pull/35692)

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - Added optional `d2t` (draft-to-target) vocabulary trimming for standalone NemoChonk MTP draft models (`--spec-type draft-mtp`) via PR [#35744](https://github.com/ggml-org/llama.cpp/pull/35744).  
  - Feature request filed for `mistralai/NemoChonk-Nano-95B-A7B-Preview` support ([#35027](https://github.com/ggml-org/llama.cpp/issues/35027)).

- **Hardware & Backends**:  
  - **Ascend NPU**: Added AscendC kernel build support and `GGML_OP_GATED_DELTA_NET` implementation for Ascend 910B/310P (`#34803`).  
  - **HGGC Backend**: Introduced experimental HGGC backend leveraging existing multi-vendor infrastructure (`#34899`).  
  - **RISC-V SpacemiT K3**: Ongoing evaluation of stack smashing issues on A100/IME2 path (`#35341`).

---

### **4. Performance & Optimization**  
- **CPU**:  
  - Faster Q6_K × Q8_K dot product on AArch64 NEON with bit-identical results (`#35745`).  
  - Optimized single-row dot products in CPU reference matmul for ARM i8mm (`#35742`).  
  - Preserved RVV BF16 dot product accumulator tail handling (`#35743`).

- **GPU**:  
  - **CUDA**: Enabled fused MoE top-k for 40 experts (non-power-of-2 case), with test coverage added (`#35734`).  
  - **WebGPU**: Implemented `cpy_tensor` for device-to-device copies (`#35549`), eliminating unnecessary CPU staging.  
  - **SYCL**: Fixed local memory sizing in `SOFT_MAX` kernel to avoid incorrect results (`#35708`).  
  - **Metal**: Fixed stride bug in `kernel_diag_f32` and short loop counter overflow in `gated_delta_net` (`#34211`).

- **Memory**:  
  - Skipped mmap prefetching when MoE experts are host-resident (`#35518`), reducing startup overhead.

---

### **5. Stability & Regressions**  
Top severity issues reported today:

| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#35701](https://github.com/ggml-org/llama.cpp/issues/35701) | ⚠️ High | Vulkan `codegen` drops greedy DFlash2 acceptance by ~16.7% on RDNA2 while speeding up no-draft decode | Open |
| [#34760](https://github.com/ggml-org/llama.cpp/issues/34760) | ⚠️ High | Vulkan coopmat1 flash attention produces output changes by 1 fp16 ulp when masked KV cell V is negative | Open |
| [#35689](https://github.com/ggml-org/llama.cpp/issues/35689) | ⚠️ Medium | DFlash2 + `--split-mode tensor`: `GGML_ASSERT` crash in `ggml-backend-meta.cpp` | Open |
| [#35537](https://github.com/ggml-org/llama.cpp/issues/35537) | ⚠️ Medium | SYCL: Several ops abort or return wrong values on non-contiguous inputs | Open |
| [#35219](https://github.com/ggml-org/llama.cpp/issues/35219) | ⚠️ Medium | Vulkan shaders use 8-bit storage without checking `storageBuffer8BitAccess`, causing wrong results on Adreno 6xx | Open |

> 📌 Note: Multiple high-severity issues involve Vulkan Flash Attention and DFlash2 integration — users should monitor for regressions if using these features.

---

### **6. What This Means for Application Developers**  
- **Use caution with DFlash2 + `--split-mode tensor`**: The `GGML_ASSERT` crash suggests this combination is unstable—stick to `--split-mode layer` until resolved.
- **Optimize MoE deployments**: With `--moe-cache-mib` now under-reporting VRAM when draft models are loaded (`#31911`), consider manually tuning cache size or using `scripts/moe-cache-tune.py` with updated logic.
- **Leverage new backends**: The HGGC and Ascend NPU backends open doors for deployment on Huawei hardware; WebGPU’s `cpy_tensor` will improve multimodal input throughput.
- **Expect instability on AMD RDNA2/Vega GPUs**: Regression in DFlash2 acceptance and flash attention precision suggest performance trade-offs—benchmark your workload before production.
- **Enable `GGML_SYCL_FA_ONEDNN_MAX_KV > 0` cautiously**: MKL fallbacks can abort on long prompts on Intel Arc Pro B70 (`#34272`); disable if encountering crashes.

> ✅ **Actionable Tip**: For stable inference with large models, prefer `--split-mode layer` over `tensor` until DFlash2 stability improves. Use `--cache-disk` (feature request [#20697](https://github.com/ggml-org/llama.cpp/issues/20697)) to offload context if RAM is constrained.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-24**

---

### **1. Today's Highlights**  
Critical stability issues emerged for users on RTX 5060 (Blackwell) GPUs, with intermittent CUDA crashes linked to `fattn-mma-f16.cuh` despite disabling Flash Attention via `OLLAMA_FLASH_ATTENTION=0`. Concurrently, multiple high-severity bugs were reported in cloud and MLX backends—specifically around JSON schema validation, KV cache overprediction, and structured output degradation due to prefix cache reuse. These highlight ongoing challenges in maintaining correctness across hybrid model architectures and heterogeneous hardware.

---

### **2. Releases & Breaking Changes**  
*None.* No new releases were published in the past 24 hours. The latest stable version remains **0.40.25**, with no breaking changes announced.

---

### **3. New Model & Hardware Support**  
- **MLX Engine**: Active work continues to improve support for Apple M-series Ultra (256GB RAM) and vision models like `muse-glimmer-1.5:30b`, including better handling of prefix caching and tokenization normalization (`PR #20862`, `#20859`).  
- **New Model Integration**: Support is being extended for **Strands Decider v2** (Gemma 4-based), with a feature request open to add native parsing for this tool-calling format (`Issue #20738`).  
- **Quantization**: Official builds continue to expand NVFP4 and Q8_0 support, particularly for Qwen3.8 series (`qwen3.8:27b-mlx`, `#20848`).

---

### **4. Performance & Optimization**  
- **Prompt Speed**: A small patch in `llama.cpp` (`PR #20866`) reduces prompt processing latency by over **50% on RDNA2 cards** under AMD Windows drivers.  
- **Test Suite**: Go test suite CI speed improved dramatically—macOS jobs now complete in **~3.5 minutes vs. 15+ minutes previously** (`PR #20730`).  
- **Speculative Decoding**: A new environment variable `OLLAMA_DRAFT_NUM_PREDICT` was proposed to globally control speculative decoding depth (`PR #20857`), enabling consistent tuning across deployments without per-model configuration.

---

### **5. Stability & Regressions**  
Ranked by severity:

1. **CUDA Crash on RTX 5060 Laptop** (`#20655`)  
   - *Symptom*: Intermittent kernel crash in `fattn-mma-f16.cuh` during inference with `gemma4:12b` (multimodal).  
   - *Root Cause*: Flash Attention not reliably disabled even with `OLLAMA_FLASH_ATTENTION=0`.  
   - *Impact*: High-risk for developers using Blackwell-era laptops; workaround may require full CPU fallback.  
   - *Status*: Open; no fix PR yet.

2. **KV Cache Overprediction (Hybrid Models)** (`#19463`)  
   - *Symptom*: VRAM prediction inflated 4–8x for Qwen3.5/3.8-style models due to incorrect f16 billing regardless of `OLLAMA_KV_CACHE_TYPE`.  
   - *Impact*: Causes premature eviction of models with `keep_alive=-1`, leading to performance degradation.  
   - *Status*: Open; affects large-scale inference deployment planning.

3. **JSON Schema Ignored in Cloud Models** (`#12362`)  
   - *Symptom*: Cloud-backed models (e.g., `qwen3-coder:480b-cloud`) return raw JSON strings instead of adhering to `jsonschema`-defined structure.  
   - *Impact*: Breaks automated downstream processing pipelines relying on schema validation.  
   - *Status*: Open; critical for API-first applications.

4. **Prefix Cache Corruption in MLX Vision Models** (`#20858`, `#20859`)  
   - *Symptom*: Cached prefix state reused across causal media expansions, resulting in **worse structured outputs** compared to fresh evaluation.  
   - *Fix*: `PR #20859` proposes strict isolation between causal media paths—already merged into development branch.  

---

### **6. What This Means for Application Developers**  
- **Avoid `OLLAMA_FLASH_ATTENTION=0` on RTX 5060 laptops** until `#20655` is resolved—expect instability. Use CPU or non-flash backends for production.  
- **Validate all JSON responses from cloud models**—the schema enforcement failure (`#12362`) breaks automation workflows; consider pre-processing or client-side validation.  
- **Be cautious with large hybrid models (Qwen3.5/3.8)**: VRAM estimation is unreliable (`#19463`); monitor actual memory usage and avoid `keep_alive=-1` unless absolutely necessary.  
- **Leverage `OLLAMA_DRAFT_NUM_PREDICT`** once available (`PR #20857`) for consistent speculative decoding behavior across environments.  
- **Use `--hidethinking` cautiously with `qwen4exp`**—entire output is labeled as reasoning (`#20854`), so it may break agent logic expecting clear `<think>` boundaries.

> 🔗 [GitHub Issues](https://github.com/ollama/ollama/issues) | [Pull Requests](https://github.com/ollama/ollama/pulls)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-12-24**

#### **1. Today's Highlights**  
The LiteLLM project continues to stabilize around its LTS release (`v1.108.35`) while advancing core reliability in routing, cost tracking, and guardrail logic. Critical fixes were merged for Bedrock’s `ultrafast` tier handling, MCP tool execution consistency, and silent token count failures—addressing long-standing gaps in multi-provider inference pipelines. A new role-based access control (RBAC) system is being introduced behind a private flag, signaling deeper governance capabilities.

#### **2. Releases & Breaking Changes**  
- **`v1.116.0-rc.1`** (Release Candidate): Introduces early changes for upcoming features including enhanced guardrail scanning and improved proxy memory persistence. Not recommended for production use.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.116.0-rc.1)  
- **`v1.108.35` (LTS)**: Patch release focused on stability and security. All users on `lts` tag should upgrade immediately.  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.35)  

> ✅ **Migration Note**: If using `ghcr.io/berriai/litellm:lts`, no action required—the latest patch is auto-updated. For custom deployments, verify compatibility with existing configs via the changelog.

#### **3. New Model & Hardware Support**  
No new model or hardware backends were added today. However:
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**: Now properly supported in `count_tokens` endpoint after fixing missing `token_count_model` entries in cost map.  
  🔗 [Issue #60296](https://github.com/BerriAI/litellm/issues/60296)  
- **Ollama Chat Models**: Global `ollama_key` now respected during model info lookups, enabling secure access to protected endpoints.  
  🔗 [PR #60998](https://github.com/BerriAI/litellm/pull/60998)

#### **4. Performance & Optimization**  
- **Latency Improvements**:  
  - Lemonade/Ollama context limit detection now waits beyond 2 seconds if needed, preventing premature 400 errors from overlong prompts.  
    🔗 [PR #61284](https://github.com/BerriAI/litellm/pull/61284)  
  - Azure Storage sign-in waits reduced from per-read to per-request, cutting potential delays by up to 150s in degraded scenarios.  
    🔗 [PR #60743](https://github.com/BerriAI/litellm/pull/60743)  
- **Throughput & Concurrency**:  
  - Fixed issue where `max_parallel_requests` returned 429 despite staying under limit when multiple proxies share Redis.  
    🔗 [Issue #60721](https://github.com/BerriAI/litellm/issues/60721)  
  - MCP tool calls now respect key-level parallel request limits even after tool completion.  
    🔗 [PR #61302](https://github.com/BerriAI/litellm/pull/61302)

#### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|------|--------|--------|
| ⚠️ High | `count_tokens` 404s for Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6 | Closed | [PR #60296](https://github.com/BerriAI/litellm/pull/60296) |
| ⚠️ High | Silent loss of tools in JSON-defined providers when model not in catalog | Open | [Issue #48145](https://github.com/BerriAI/litellm/issues/48145) |
| ⚠️ Medium | MCP auto-execute hijacks client-side tool_use (e.g., Claude Code) | Closed | [Issue #37031](https://github.com/BerriAI/litellm/issues/37031) |
| ⚠️ Medium | Azure Flex pricing incorrectly uses Standard rates for GPT-6 Astra/Sol | Closed | [Issue #60742](https://github.com/BerriAI/litellm/issues/60742) |
| ⚠️ Medium | `artifacts_enabled: false` still lists built-in MCP tools | Closed | [Issue #60970](https://github.com/BerriAI/litellm/issues/60970) |

> 💡 **Note**: Several regressions stem from misaligned parameter handling across providers (e.g., `drop_params`, `service_tier`). These are common in multi-provider environments.

#### **6. What This Means for Application Developers**  
- **Avoid `count_tokens` on Bedrock models like Fable 5.1/5.2 unless using `v1.108.35+`** — earlier versions will fail silently.
- **Ensure `tool_use` payloads aren’t overridden by server-side MCP auto-execution**, especially when integrating agentic clients like Claude Code.
- **Verify your cost logs** — if you see `$0.00 spend` on sub-routed Bedrock models, it may be due to `/health` check rewriting model strings. Use `v1.108.35` or later.
- **Use `lts` image tag** for production systems; it ensures you’re on the most stable, audited version with automatic patching.
- **Watch for RBAC rollout**: The new `roles` feature (hidden behind private switch) will allow granular permissions for MCP servers and guardrails — expect future documentation updates.

> 📌 **Pro Tip**: Always run `cosign verify` on releases to ensure supply-chain integrity:  
> ```bash
> cosign verify \
>   --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
>   --certificate-oidc-issuer https://token.actions.githubusercontent.com \
>   ghcr.io/berriai/litellm:v1.108.35
> ```

---  
*Digest generated: 2026-12-24 | Source: [BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-24**

---

### **1. Today's Highlights**  
The **v0.1.941-beta** release introduces a major UX overhaul with Git-in-Chat, persistent folders, and a unified side panel for files, changes, and side chats—streamlining local development workflows. On the infrastructure front, critical ROCm (AMD) stability issues persist on gfx1201 (R9700) and gfx1100 (RX 7900 XTX), including non-finite logits and hangs during Qwen4-35B-A3B inference, while performance regressions are reported across RDNA3/4 GPUs.

---

### **2. Releases & Breaking Changes**  
- **v0.1.941-beta**:  
  - Integrated **Git in Chat** with full commit/push/history support without leaving the interface.  
  - Introduced **Folders**, **Side Panel** (files, changes, side chats), and **Activity View** to centralize chat context.  
  - *GitHub*: [unslothai/unsloth v0.1.941-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.941-beta)

---

### **3. New Model & Hardware Support**  
- **ROCm (gfx1201)**: Qwen4-35B-A3B GGUF fails to load or hangs on Radeon AI PRO R9700 (RDNA4); reproducible across multiple builds.  
- **ROCm (gfx1100)**: Performance regression of **−18–22%** in prompt processing for Qwen4-35B-A3B on RX 7900 XT/XTX since `b13121-mix-3cb2ae4`.  
- **Vulkan (AMD iGPU)**: RX 5700 XT fails to initialize on Windows 10; no known workaround yet.  
- **MLX (Apple Silicon)**: Gemma 3 GGUF export corrupts chat control tokens (`<start_of_turn>` treated as normal token).  
- *GitHub*:  
  - #24619 ([ROCm gfx1201 non-finite logits](https://github.com/unslothai/unsloth/issues/24619))  
  - #23735 ([Performance regression on gfx1100](https://github.com/unslothai/unsloth/issues/23735))  
  - #16395 ([Vulkan on RX 5700 XT](https://github.com/unslothai/unsloth/issues/16395))  
  - #24930 ([Gemma 3 MLX token corruption](https://github.com/unslothai/unsloth/issues/24930))

---

### **4. Performance & Optimization**  
- **Gemma 4-26B-A4B**: Maintains same context but keeps **273 MiB free on 12 GB NVIDIA cards** (up from 95 MiB), reducing OOM risk.  
- **Z-Image Base GGUF**: Now runs **1.9× faster on NVIDIA** via INT8 kernels after PR #25690 (previously only Z-Image-Turbo supported).  
- **Vision Models (MiniMax-H3)**: On high-RAM Windows systems, clips now avoid CUDA OOM by freeing **~17 GB RAM** due to improved memory management (PR #25689).  
- **Long Chat Load**: Reduces double history fetch → **~2× faster startup** for long conversations (PR #25244).  
- *GitHub*:  
  - #25615 ([Gemma 4 memory savings](https://github.com/unslothai/unsloth/pull/25615))  
  - #25690 ([Z-Image speedup](https://github.com/unslothai/unsloth/pull/25690))  
  - #25689 ([MiniMax-H3 memory optimization](https://github.com/unslothai/unsloth/pull/25689))  
  - #25244 ([Chat load optimization](https://github.com/unslothai/unsloth/pull/25244))

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Notes |
|------|----------|--------|-------|
| #24619: Non-finite logits on ROCm gfx1201 (Qwen4-35B-A3B) | Critical | Open | Affects R9700; model resets mid-request. Related to MTP/CUDA 13 issue. |
| #21520: Qwen4-35B-A3B GGUF hangs on R9700 (gfx1201) | Critical | Open | GPU freezes; works on Strix Halo (gfx1151). |
| #23735: −18–22% prompt latency regression on RX 7900 XT/X (gfx1100) | High | Open | Cliff isolated to `libllama` + CUDA-pin interaction. |
| #24597: llama.cpp fails to load Qwen4-35B-A3B on ROCm | High | Open | Blocking model use on AMD. |
| #24844: Compiled models ignore `past_key_values` silently | High | Closed | Incorrect logits with no error — **critical correctness bug**. |
| #25388: Theme preview not available on hover | Low | Open | UI polish issue. |

*Note: Several critical ROCm bugs lack fix PRs. The desktop installer is falsely flagged as Trojan by Microsoft Defender (issue #25581), blocking deployment.*

---

### **6. What This Means for Application Developers**  
- **Avoid ROCm (gfx1201/gfx1100) for production inference** until fixes land — expect instability with Qwen4-35B-A3B and speculative decoding.  
- Use **INT8 GGUFs** for vision models (e.g., Z-Image) on NVIDIA for up to **1.9× speedup** without extra downloads.  
- Be cautious with **custom model pipelines** involving `past_key_values` — silent incorrect outputs are possible (fix in #24844).  
- For **local agent development**, leverage the new Git-in-Chat and side panel features to manage code/model state directly within the chat UI.  
- **Docker users must mount data volumes** — otherwise, all training and chat data is lost on update (PR #25638).  
- Expect **increasing complexity in multi-GPU and memory-heavy workloads** — optimizations like memory pinning and streaming are now active but require careful tuning.

> ✅ **Actionable Takeaway**: Prioritize testing on CUDA (NVIDIA) for stability. Monitor ROCm issues (#24619, #23735) and avoid deploying Qwen4-35B-A3B on AMD gfx1201 until confirmed fixed.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*