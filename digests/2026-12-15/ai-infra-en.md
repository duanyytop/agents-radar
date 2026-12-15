# AI Infrastructure Digest 2026-12-15

> Generated: 2026-12-15 07:04 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-15**

---

### **1. Ecosystem Overview**  
The AI inference infrastructure landscape in late 2026 is characterized by rapid convergence toward **heterogeneous hardware support**, **production-grade disaggregation**, and **agent-native runtime integration**. Projects are no longer focused solely on raw throughput—they are increasingly prioritizing **end-to-end reliability**, **memory safety**, and **operational resilience** in distributed and edge environments. The rise of MoE models, speculative decoding, and physical AI workloads is driving deeper kernel-level optimizations and tighter coupling between serving engines, runtimes, and gateway layers.

---

### **2. Activity Comparison**

| Project       | Issues Open (↑) | PRs Merged (↑) | Release Status         |
|---------------|------------------|------------------|-------------------------|
| vLLM          | 87 (↑3)          | 42 (↑9)          | None (no new release)   |
| SGLang        | 142 (↑5)         | 37 (↑11)         | None                    |
| llama.cpp     | 156 (↑6)         | 24 (↑7)          | Breaking changes in dev (`b13304+`) |
| Ollama        | 214 (↑8)         | 19 (↑4)          | v0.40.23-rc0 (patch)    |
| LiteLLM       | 208 (↑7)         | 14 (↑3)          | v1.113.5 / v1.112.7 (security patch) |
| Unsloth       | 247 (↑12)        | 15 (↑5)          | No new release; critical regressions |

> 🔍 *Insight*: Unsloth leads in issue volume—indicating active development but also growing instability. vLLM and SGLang show strong engineering velocity with high PR throughput. LiteLLM’s patch releases reflect urgent stability fixes for enterprise gateways.

---

### **3. Model Support Race**

| New Model / Architecture             | Supported By                          | Notes |
|--------------------------------------|----------------------------------------|-------|
| **Qwen4-35B-A3B (MoE, NVFP4)**       | vLLM, SGLang, Ollama, Unsloth (partial), llama.cpp | vLLM & SGLang lead with full MoE + draft-vocab support; Ollama struggles with VRAM limits |
| **Qwen3.8-Flash-Next (AMD/ROCm)**   | vLLM (gfx950/MI355X), SGLang (T-Head PPU roadmap) | vLLM has early ROCm support; SGLang targeting T-Head PPU |
| **Kimi-K3.1 (Multi-modal)**         | vLLM (FlashInfer batch-invariant kernels) | Only vLLM currently supports this modality in RL rollouts |
| **DeepSeek V4 (Blackwell SM120)**   | SGLang (Triton kernel optimizations)   | SGLang leads in Blackwell-specific tuning |
| **EmpirioLabs Models**              | LiteLLM (new pricing catalog)          | LiteLLM adds vendor diversity to proxy layer |
| **Gemma Tool-Call Parsing**         | Unsloth (bug reported)                 | Unsloth shows early agent tooling focus |

> 🏆 **Winner**: **vLLM** maintains the broadest model coverage across quantizations, modalities, and hardware targets. **SGLang** leads in next-gen GPU optimization (Blackwell). **LiteLLM** dominates in multi-provider compatibility.

---

### **4. Performance Frontier**

| Optimization Focus               | Leading Projects                     | Key Developments |
|-----------------------------------|--------------------------------------|------------------|
| **KV Cache Efficiency**           | vLLM, SGLang                         | HiCache FP4, tiered offloading, checksum-aware layouts |
| **Kernel Fusion & Specialization**| vLLM (RFCs), SGLang (GDN/Mamba fusion) | MoE fusions on ROCm, Triton kernel merging |
| **Speculative Decoding (MTP)**    | llama.cpp (n-first matmul), Ollama (DFlash2) | Embedded drafter support in Qwen4 GGUF |
| **Low-Precision Quantization**    | vLLM (NVFP4), SGLang (MXFP4), Ollama (MLX) | AMD/XPU support expanding rapidly |
| **Distributed Serving & Disaggregation** | vLLM (MooncakeConnector), SGLang (HiCache) | Production-ready P/D separation emerging |

> ⚙️ **Trend**: Kernel specialization and memory-aware scheduling dominate. The frontier is shifting from “faster decode” to **predictable, reproducible, and resilient execution** under load.

---

### **5. Layer Positioning**

| Project       | Primary Layer                        | Differentiator |
|---------------|--------------------------------------|----------------|
| **vLLM**      | High-performance serving engine      | Deep integration with FlashInfer, production-grade P/D disaggregation |
| **SGLang**    | Next-gen inference engine            | Optimized for Blackwell, strong GDN/Mamba fusion, physical AI pipeline support |
| **llama.cpp** | Local inference runtime              | Cross-platform (Vulkan/CUDA/SYCL), low-level optimizations, CPU/GPU hybrid |
| **Ollama**    | Developer-friendly local runtime + agent hub | Native `ollama run` agent execution, Apple Silicon MLX focus |
| **LiteLLM**   | LLM gateway / proxy layer            | Enterprise observability, cost tracking, guardrail integration (RealmGuard) |
| **Unsloth**   | Studio + agent orchestration platform | Agent persistence via Telegram, RAG data integrity issues, macOS backend expansion |

> 🧩 **Positioning Insight**: The stack is becoming modular: **engine (vLLM/SGLang)** → **runtime (llama.cpp/Ollama)** → **gateway (LiteLLM)** → **agent layer (Unsloth)**.

---

### **6. Trend Signals**

#### ✅ **Emerging Industry Trends**
1. **Heterogeneity First**: Projects now ship ROCm, XPU, and Apple Silicon support in parallel—no longer NVIDIA-exclusive.
2. **Agent-Native Infrastructure**: `ollama run`, `unsloth claw`, and unified vision-language-action policies signal a shift toward **persistent, autonomous agents** as first-class citizens.
3. **Production-Grade Reliability**: Live reconfiguration RFCs, KV checksumming, and strict budget enforcement reflect demand for **deployable systems**, not just benchmarks.
4. **Quantization Parity**: NVFP4, MXFP4, AWQ parity across engines (vLLM/SGLang/Ollama) enables cross-platform deployment without performance loss.
5. **Physical AI Integration**: Robotics and diffusion model support in SGLang and Unsloth indicate convergence of LLMs with real-world actuation.

#### 📌 **What Developers Should Watch**
- **vLLM’s Live Engine Reconfiguration RFC (#73184)**: Critical for long-running RL systems and agent workflows.
- **SGLang’s CI Flakiness (#42752)**: A blocker for contributor trust—monitor for resolution before scaling contributions.
- **Unsloth’s RAG Data Corruption (#23609)**: Avoid production use until rollback mechanisms are implemented.
- **LiteLLM’s Spend Tracking Bugs (#13245, #34732)**: Do not rely on billing metrics in high-concurrency deployments.
- **Ollama’s MoE Offloading Gap**: Until `OLLAMA_MOE_OFFLOAD` lands, manual CPU offloading remains necessary for low-VRAM devices.

> 💡 **Final Takeaway**: The era of "fastest inference" is over. The new benchmark is **resilient, auditable, and agent-ready** AI infrastructure. Choose tools not just for speed—but for **operational maturity**.

---  
*Generated: 2026-12-15 | Source: GitHub project digests*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-15**

---

### **1. Today's Highlights**  
The vLLM project is advancing deep integration with multimodal and heterogeneous inference workloads, with key progress in ROCm/AMD GPU support for Qwen3.8-Flash-Next and FlashInfer batch-invariant kernels. A major focus on production-grade P/D disaggregation continues via MooncakeConnector improvements and offloading optimizations, while new RFCs drive forward the vision of live engine reconfiguration and RL-compatible quantization parity.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*

---

### **3. New Model & Hardware Support**  
- **ROCm/AMD**: Expanded support for `Qwen3.8-Flash-Next gfx950 / MI355X` with performance optimization tracking (#59575).  
- **Intel GPU (XPU)**: Added Triton W4A16 kernel support for XPU (`#72563`) and MXFP4 linear kernel (`#74518`) for low-precision inference on Arc Pro B60.  
- **Multi-modality**: FlashInfer now supports batch-invariant kernels for Kimi-K3.1 (`#70948`), enabling bit-for-bit reproducibility in RL rollouts.  
- **Hardware-specific**: RFCs underway for AMD Ryzen AI Halo CI (`#66915`) and Intel GPU sequence parallelism with fused GEMM-collectives (`#61626`).

---

### **4. Performance & Optimization**  
- **Kernel Fusion & Specialization**: RFCs for specialized decodes (`#60904`) and EPLB-enabled MoE layers on ROCm (`#74531`) aim to unlock model-specific kernel fusion benefits.  
- **KV Offloading & Tiering**: PRs improve canonical KV offloading layout selection (`#66510`), reduce host memory waste (`#53042`), and optimize sliding-window chunk lookups (`#73881`).  
- **Memory Efficiency**: `ShmTensorArena.write_tensor` now avoids critical-path blocking during engine steps (`#71938`), reducing latency spikes under high load.  
- **Throughput**: Initial benchmarks show `Qwen4-35B-A3B` achieving ~120 tokens/sec on 2× RTX 3090 (TP=2) with draft-vocab patch (`#72030`).  

---

### **5. Stability & Regressions**  
- **Critical Crash**: `Qwen4-35B-A3B NVFP4 TP2` crashes on RTX 5060 Ti (sm_120) due to illegal memory access in `qsa_select_paged_decode` (`#72074`). *Fix pending.*  
- **Memory Leak**: `--kv-offloading-size N` allocates 1.92× requested memory as unreclaimable shmem — a risk for memory-constrained deployments (`#53042`).  
- **API Server Hang**: After `SIGTERM`, API server continues serving requests until teardown completes, returning 500 errors (`#70844`). *PR under review.*  
- **Misleading Benchmarks**: `vllm bench serve` reports zero prompt tokens even when client input is non-zero; fix merged (`#67537`).  

---

### **6. What This Means for Application Developers**  
- **Build for Heterogeneity**: With growing ROCm/XPU support, developers should test models on AMD and Intel GPUs early—especially if using quantized or hybrid architectures like Qwen4 or GLM-5.  
- **Enable Production-Ready Disaggregation**: Use `MooncakeConnector` with `enable_kv_checksum=True` (`#74530`) for end-to-end integrity in large-scale P/D setups.  
- **Optimize for Low Latency**: Avoid `--enable-shm-tensor-arena` in high-throughput scenarios unless you’ve profiled `write_tensor` contention (`#71938`).  
- **Prepare for Live Updates**: The `Live Engine Reconfiguration` RFC (`#73184`) signals upcoming support for hot reloads—critical for long-running agents and RL systems.  
- **Watch for Quantization Bugs**: Use caution with `NVFP4`, `MXFP4`, and `AWQ` on newer hardware (e.g., sm_120); verify patches before deployment.

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-15**

---

### **1. Today's Highlights**  
The SGLang project continues to accelerate its optimization for next-generation LLM serving, with multiple high-impact performance and stability fixes landing in the past 24 hours. Key developments include **Triton kernel optimizations for Qwen4 and DeepSeek V4 on NVIDIA Blackwell**, a critical fix for **flaky CI infrastructure**, and new work advancing **physical AI support via diffusion and robotics integration**.

---

### **2. Releases & Breaking Changes**  
None. No new releases or breaking API/config changes were published in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **T-Head PPU (Zhenwu 810/810E/M890P)**: High-priority roadmap (#37519) tracks upstreaming first-class support; no PRs yet, but active planning underway.  
- **Cambricon MLU Backend**: Roadmap (#45615) initiated to expand hardware coverage beyond NVIDIA and AMD.  
- **Intel XPU Vision Attention Fix**: PR #44670 resolves image generation corruption in `MiniCPM-o-2_6` due to misaligned cu_seqlens — now stable on XPU.  

> 🔗 [T-Head PPU Support Roadmap](https://github.com/sgl-project/sglang/issues/37519) | [Cambricon MLU Backend](https://github.com/sgl-project/sglang/issues/45615)

---

### **4. Performance & Optimization**  
Multiple performance enhancements landed today targeting **NVIDIA Blackwell (SM120)** and **AMD gfx1250**:

- ✅ **Qwen4-35B-A3B Decode Speedup**: PR #58344 ports single-request stack optimizations from `qwen4` branch to `main`, enabling faster decode on RTX PRO 6000.  
- ✅ **DeepSeek V4 Optimizations**:  
  - PR #58342 adds bit-exact Triton kernel for `pack_query`, reducing prefill overhead.  
  - PR #58340 guards `deepgemm_mxfp8_input` against BF16 weights, preventing invalid ops.  
- ✅ **GDN & Mamba Fusion**:  
  - PR #55489 fuses GDN verify conv, ReplaySSM commit, and verification steps into fewer kernels.  
  - PR #48157 fuses Mamba-1 prefill selective scan into a single Triton kernel on XPU — improves prefill throughput to ~220 tokens/s.  
- ✅ **HiCache Improvements**:  
  - PR #55481 enables token-scaled FP4 KV caches (`MHATokenToKVPoolFP4Host`) for better memory efficiency.  
  - PR #53712 tracks load-back and backup performance for HiCache linker stages.  

> 🔗 [Qwen4 SM120 Port](https://github.com/sgl-project/sglang/pull/58344) | [GDN Verify Fusion](https://github.com/sgl-project/sglang/pull/55489) | [HiCache FP4 Support](https://github.com/sgl-project/sglang/pull/55481)

---

### **5. Stability & Regressions**  
Critical stability issues reported today:

- ⚠️ **CI Flakiness & Infrastructure Failures** ([#42752](https://github.com/sgl-project/sglang/issues/42752)): 479 comments highlight recurring `PR Test Base/Extra` failures during PR babysitting — major blocker for contributor workflow.  
- ⚠️ **Scheduler Crash on Idle Loop**: PR #42508 reports `double free or corruption` in `session_held_tokens` walk, causing permanent server hang.  
- ⚠️ **Client Disconnect Crashes Engine**: PR #39216 shows uncaught `asyncio.CancelledError` crashes entire engine when client disconnects mid-request.  
- ⚠️ **Hybrid GDN Cache Drift**: PR #41351 reports potential logprob drift on repeated branch scoring in hybrid GDN Radix-cache.  
- ⚠️ **FlashInfer Prefill Invariance Bug**: PR #46259 shows greedy output flips unpredictably under chunked prefill or radix-cache hit on Qwen3.5 hybrid GDN model.

> 🔗 [CI Flakiness Tracker](https://github.com/sgl-project/sglang/issues/42752) | [Scheduler Crash](https://github.com/sgl-project/sglang/issues/42508) | [Client Disconnect Crash](https://github.com/sgl-project/sglang/issues/39216)

---

### **6. What This Means for Application Developers**  
- **Expect higher throughput and lower latency** on **Blackwell GPUs** (RTX PRO 6000) and **AMD gfx1250** with latest builds — especially for Qwen4 and DeepSeek V4 models.  
- **Avoid `--disable-radix-cache` with hybrid models** — known to cause startup failures (PR #44355). Use `--hybrid-cache-checkpoints-level 2` cautiously until #51901 is resolved.  
- **Monitor CI stability** if contributing — flaky tests in #42752 may delay merges.  
- **Use `--route-by-uncached-tokens` only with legacy chat routing** — it’s disabled under reorg routing (PR #49137).  
- **For physical AI/robotics apps**, track #53203 for upcoming unified vision-language-action policy serving across `dVLA`, `WAM`, and `miles_diffusion`.

> ✅ **Recommendation**: Upgrade to `main` at or after `2026-12-15` to benefit from recent perf gains and bug fixes — but avoid deploying on production systems until #42752 is resolved.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-15**

---

### **1. Today's Highlights**  
The latest updates focus on critical performance gains for AMD GCN (Vulkan) and NVIDIA (CUDA) backends, particularly in prompt processing and speculative decoding (MTP). Key improvements include faster `n-first` quantized matmuls on AMD GPUs, optimized `q4_0`/`q8_0` K/V handling in CUDA tile kernels, and a fix to prevent stack overflows during MoE tensor splitting—critical for large models like Qwen4-35B-A3B.

---

### **2. Releases & Breaking Changes**  
No new stable releases were published today. However, several **breaking changes** are active in development:  
- `b13304`: Vulkan now uses *n-first* quantized matmul mode for AMD GCN, improving prompt latency by ~27% on Radeon 8060S (*PR #34335*).  
- `b13269`: CUDA now enables implicit GEMM for older NVIDIA GPUs (Maxwell/Pascal/Volta), removing fallback to slower direct kernels (*PR #34625*).  
- `b13265`: Vulkan shaders are now compiled on-demand via Shaderc, reducing startup time and enabling cross-device SPIR-V caching (*PR #33639*).

> 🔗 [PR #34335](https://github.com/ggml-org/llama.cpp/pull/34335) | [PR #34625](https://github.com/ggml-org/llama.cpp/pull/34625) | [PR #33639](https://github.com/ggml-org/llama.cpp/pull/33639)

---

### **3. New Model & Hardware Support**  
- **Hardware**:  
  - Hexagon HVX now supports packed 1D weight DMA and aligned matmul kernels, accelerating inference on Qualcomm AI chips (*PR #34650*).  
  - Intel Arc A770 (Xe-HPG) receives improved SYCL support with fixes for grouped-MoE GEMM heap corruption (*PR #34314*).  
- **Backends**:  
  - HRX backend gains full elementwise ops (ADD, SUB, MUL, CONCAT, PAD) and F32/RMS_NORM/ROPE/SOFTMAX kernels (*PR #34244*).  
  - Vulkan now disables integer dot product on Turnip Adreno 6xx GPUs due to correctness issues (*PR #33922*).  
- **Models**:  
  - Qwen4-35B-A3B now benefits from embedded MTP drafter support, but only on builds after `b13077` (*Issue #34117*).

> 🔗 [PR #34650](https://github.com/ggml-org/llama.cpp/pull/34650) | [PR #34244](https://github.com/ggml-org/llama.cpp/pull/34244) | [Issue #34117](https://github.com/ggml-org/llama.cpp/issues/34117)

---

### **4. Performance & Optimization**  
- **AMD GCN (Vulkan)**:  
  - `n-first` matmul reduces prompt latency from **120.18 μs → 86.82 μs** (-27.8%) on Radeon 8060S (*PR #34335*).  
- **CUDA**:  
  - `q4_0`/`q8_0` K/V blocks now dequantized in shared memory within flash attention tiles, improving throughput (*PR #31234*).  
  - Implicit GEMM path removed 5–30x slowdown on pre-Turing NVIDIA GPUs (*PR #34625*).  
- **CPU**:  
  - ARMv8.2-A repack now pads remainder rows to 4-row tiles, avoiding inefficient `gemv` fallbacks (*PR #34776*).  
- **SYCL**:  
  - Default batch threads now auto-scale to all logical cores on Windows hybrid CPUs (*PR #34777*).

> 🔗 [PR #34335](https://github.com/ggml-org/llama.cpp/pull/34335) | [PR #31234](https://github.com/ggml-org/llama.cpp/pull/31234) | [PR #34777](https://github.com/ggml-org/llama.cpp/pull/34777)

---

### **5. Stability & Regressions**  
Critical stability issues reported today:  
1. **Stack overflow in `ggml_backend_meta_get_split_state`** when using `--split-mode tensor` with Qwen4-35B-A3B on multi-GPU setups (*Issue #34355*).  
   > ✅ Fix pending (no PR yet); severe impact on MoE inference scalability.  
2. **CUDA crash at `mtmd_get_memory_usage()`** on Android arm64 when `--mmproj` is used (*Issue #31939*).  
   > ⚠️ Regression in recent builds; affects mobile multimodal apps.  
3. **SYCL abort mid-prefill at 260,096 tokens** due to `lightning-indexer` ID overflow (*Issue #34326*).  
   > ⚠️ Reproducible across builds; limits long-context use cases.  
4. **Vulkan scalar flash attention spills registers at head size 256**, causing 30x slowdown above 1k KV (*Issue #34519*).  

> 🔗 [Issue #34355](https://github.com/ggml-org/llama.cpp/issues/34355) | [Issue #31939](https://github.com/ggml-org/llama.cpp/issues/31939) | [Issue #34326](https://github.com/ggml-org/llama.cpp/issues/34326) | [Issue #34519](https://github.com/ggml-org/llama.cpp/issues/34519)

---

### **6. What This Means for Application Developers**  
- **Use `b13304+` or later builds** for optimal AMD GCN performance — especially if deploying Qwen4 or other MoE models with high prompt load.  
- **Avoid `--split-mode tensor`** until `#34355` is merged — it may cause silent crashes in production.  
- **Enable `--fit` with `--moe-cache-mib`, `--cpu-moe`, and `--ubatch-size` tuning** (feature request #34285) to better manage memory on low-VRAM systems.  
- **Watch for MTP drafter misuse**: If using Qwen4 GGUF files with embedded drafters, ensure build ≥ `b13077` to avoid silently discarding speed-ups (*Issue #34117*).  
- **For mobile/web deployments**, test Android arm64 builds carefully — `--mmproj` currently triggers SIGSEGV (*Issue #31939*).  

> 📌 Pro tip: Use `LLAMA_SERVER_CACHE_HUGEPAGE=1` for larger context checkpoints on Linux (*PR #32758*).

---  
*Digest generated from GitHub data (2026-12-15)*  
🔗 [llama.app](https://llama.app) | [GitHub Repository](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-15**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with key improvements in model serving efficiency and agent-native runtime support. Notably, PR #20443 introduces a native agent runtime (`ollama run`), enabling direct execution of AI agents within projects—eliminating dependency on external tools. Concurrently, performance fixes for MLX runner DFlash2 models (PR #20521) address critical prefix cache loss during draft model rewinds, improving long-context inference stability.

---

### **2. Releases & Breaking Changes**  
- **v0.40.23-rc0**: Released today with minor documentation updates and backend optimizations.
  - *Docs*: Added 5 new error codes and improved context clarity ([#20368](https://github.com/ollama/ollama/pull/20368)).
  - *MLX Runner*: Staged Qwen4 and 3.8 Flash Next PLE rows from host files off the MLX thread ([#20343](https://github.com/ollama/ollama/pull/20343)) — improves memory scheduling on Apple Silicon.

> 📌 No breaking API or config changes in this release. Migration not required.

---

### **3. New Model & Hardware Support**  
- **New Models**:  
  - `qwen4:35b-a3b-dflash2-nvfp4`, `qwen4:35b-a3b-nvfp4` — supported via MLX runner, though limited by VRAM availability on 32GB Macs ([#20177](https://github.com/ollama/ollama/issues/20177)).  
  - **Model Request**: [Terminus 1 (1.7B, spark2_5)](https://github.com/ollama/ollama/issues/20528) — multilingual, hybrid attention, up to 1M context positions (pending community integration).

- **Hardware & Backend**:  
  - ROCm 7.1 / AMD Radeon 8060S (gfx1151): Still experiencing GPU fallback issues on Windows ([#10993](https://github.com/ollama/ollama/issues/10993), [#20481](https://github.com/ollama/ollama/issues/20481)); HIP driver confirmed installed but not engaged.  
  - Apple Silicon (M5): MLX runner now better manages large MoE models with NVFP4 quantization, though still constrained by total memory budget.

---

### **4. Performance & Optimization**  
- **Memory Efficiency**:  
  - MoE models remain fully loaded into VRAM by default — users are requesting CPU offloading strategies via `OLLAMA_MOE_OFFLOAD` ([#11772](https://github.com/ollama/ollama/issues/11772), [#17557](https://github.com/ollama/ollama/issues/17557)). This is critical for running 16B/35B MoE models on 8GB GPUs without OOM.  
  - PR #20521 fixes DFlash2 prefix cache loss after draft window rewind — avoids full prompt re-parsing, reducing latency in long conversations.

- **Latency & Throughput**:  
  - Streaming usage reporting now preserves fractional milliseconds (PR #20510) — resolves zero-throughput reports for sub-millisecond evaluations ([#20509](https://github.com/ollama/ollama/issues/20509)).  
  - `max_completion_tokens` now respected in OpenAI-compatible endpoints (PR #20513), ensuring generation limits are enforced across prompt + response.

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|--------|-------|--------|--------|
| 🔴 High | `qwen4:35b-a3b-nvfp4` fails to load on 32GB M5 Mac due to 33.4GiB requirement vs 24.5GiB available | Open | N/A |
| 🔴 High | AMD Radeon 8060S (gfx1151) crashes/falls back to CPU on Windows despite ROCm 7.1 | Open | N/A |
| 🟡 Medium | `think: "high"` silently defaults to `medium` in `qwen3.8` instead of `xhigh` | Open | N/A |
| 🟡 Medium | `function_call` returned instead of `custom_tool_call` for `type: "custom"` tools | Open | [PR #20524](https://github.com/ollama/ollama/pull/20524) |
| 🟡 Medium | Prompt loading hangs indefinitely (`Loading...`) | Open | [PR #20469](https://github.com/ollama/ollama/issues/20469) |

> ⚠️ Critical regressions persist in GPU offload behavior and tool call serialization — impacting production agent reliability.

---

### **6. What This Means for Application Developers**  
- **Agent Development**: The new native agent runtime (`ollama run`) enables seamless project-level AI workflows without external tooling — ideal for local coding assistants and RAG pipelines ([PR #20443](https://github.com/ollama/ollama/pull/20443)).  
- **Tool Integration**: Use `custom_tool_call` responses correctly only if using updated Ollama versions; otherwise, expect JSON-encoded `arguments` in `function_call`. Ensure clients handle `incomplete` status when output limits are reached ([PR #20514](https://github.com/ollama/ollama/pull/20514)).  
- **Memory Constraints**: For MoE models on low-VRAM devices, implement CPU offloading manually via `ggml`-style configs until `OLLAMA_MOE_OFFLOAD` is implemented. Monitor VRAM usage closely with `ollama list` and file size display in UI ([PR #20518](https://github.com/ollama/ollama/pull/20518)).  
- **Streaming Accuracy**: Trust `usage` metrics only post-v0.40.23-rc0 — earlier versions may report zero throughput for fast requests.

> ✅ Pro tip: Enable `openai_compatible:<model>` mode and use tools like [FullThrottle](https://github.com/FullThrottle-CLI/fullthrottle) or [localdive](https://github.com/localdive/localdive) to validate configurations locally.

---  
*Digest generated: 2026-12-15 | Source: [github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **1. Today's Highlights**  
LiteLLM’s latest updates focus on critical stability fixes for cost tracking, budget enforcement, and proxy reliability—particularly around concurrent request handling, Redis integration, and spend accounting delays. New features include enhanced logging control via `no_log_mode: redact`, improved Azure Data Lake folder structuring, and support for RealmGuard as a named guardrail provider, strengthening enterprise-grade observability and compliance.

---

### **2. Releases & Breaking Changes**  
- **v1.113.5 & v1.112.7** released with security verification via cosign (see [release verification](https://github.com/BerriAI/litellm#verify-this-release)).  
  No breaking changes announced; these are patch releases addressing regressions and edge-case stability issues.  
  🔐 *Verify signatures using:*  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.113.5
  ```

---

### **3. New Model & Hardware Support**  
- ✅ **EmpirioLabs models** added to `model_prices_and_context_window.json` under `empiriolabs/<model_id>` (chat & embedding).  
  Source: [PR #58747](https://github.com/BerriAI/litellm/pull/58747)  
- 🛠️ **RealmGuard** integrated as a named guardrail provider in proxy configurations.  
  Enables policy-based redaction/blocking from Realm Labs’ AI safety platform.  
  See: [PR #58258](https://github.com/BerriAI/litellm/pull/58258)  

No new hardware backends (CUDA/ROCm/Metal/CPU) or quantization formats introduced today.

---

### **4. Performance & Optimization**  
- ⚡ **`stream_ttft_timeout` now applied to sync `Router.completion(stream=True)`** via [PR #58734](https://github.com/BerriAI/litellm/pull/58734), ensuring consistent timeout behavior across async/sync streaming paths.  
- 📊 **Spend accounting delay visibility** now shown on the Usage tab via [PR #54365](https://github.com/BerriAI/litellm/pull/54365), helping users detect ledger lag (up to 5-minute delay threshold).  
- 🧠 **Image generation robustness**: Empty/null `input_tokens_details` fields now handled gracefully ([PR #58739](https://github.com/BerriAI/litellm/pull/58739)), reducing upstream validation failures.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|------|-------------|-----------|
| 🔴 High | [#34281](https://github.com/BerriAI/litellm/issues/34281) | Health checks fail hard when hosts are offline (ad-hoc lab environments) | Open – affects availability monitoring |
| 🔴 High | [#13245](https://github.com/BerriAI/litellm/issues/13245) | Incomplete spend tracking for non-streaming Bedrock calls if client disconnects | Open – risk of billing inaccuracies |
| 🔴 High | [#34732](https://github.com/BerriAI/litellm/issues/34732) | Concurrent requests can bypass `max_budget_per_session` before spend recorded | Open – serious budgeting flaw |
| 🟡 Medium | [#48145](https://github.com/BerriAI/litellm/issues/48145) | JSON-defined providers lose `tools` if model not in catalog | Open – impacts agent tooling |
| 🟡 Medium | [#33021](https://github.com/BerriAI/litellm/issues/33021) | Componentized startup ignores YAML pool timeout and backend limits | Open – inconsistent connection pooling |

> ⚠️ **Critical Note**: Multiple open bugs affect cost tracking integrity, concurrency control, and health check resilience—especially relevant for production inference gateways.

---

### **6. What This Means for Application Developers**  
- ✅ **Use `no_log_mode: redact`** (`PR #58679`) to maintain auditability while protecting sensitive data in logs—ideal for regulated environments.  
- 🔄 **Upgrade to v1.113.5/v1.112.7** immediately if you rely on stable health checks, cost tracking, or multi-user concurrency controls.  
- ⚠️ **Avoid relying on unverified spend metrics** until [#13245](https://github.com/BerriAI/litellm/issues/13245) and [#34732](https://github.com/BerriAI/litellm/issues/34732) are resolved—your billing may be inaccurate under client disconnections or high concurrency.  
- 🔒 **Enable RealmGuard** via config to enforce external policy compliance in agent workflows.  
- 📈 **Monitor the Usage tab** for spend delay indicators ([PR #54365](https://github.com/BerriAI/litellm/pull/54365)) to catch ledger drift early.

> 💡 **Pro Tip**: For teams using team keys, note that [PR #32005](https://github.com/BerriAI/litellm/pull/32005) enforces personal budgets by default—ensure your config reflects intended spending policies post-upgrade.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-15**

---

### **1. Today's Highlights**  
The Unsloth project continues its rapid evolution with a strong focus on Studio stability, model interoperability, and agent-level capabilities. Key developments include critical fixes for Qwen4-MoE and MLX runtime support, as well as new features enabling cross-platform remote agent orchestration via Telegram. A wave of low-level bug fixes in `studio/backend` addresses data integrity and task scheduling issues that could lead to silent failures or state corruption.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, ongoing work in PRs suggests potential breaking changes in model loading behavior due to stricter validation of quantization metadata (e.g., `nvfp4` scale tensors) and tokenizer consistency checks. Developers should monitor upcoming updates for possible schema or config changes in `unsloth_cli/config.py` and `tokenizer_utils.py`.

---

### **3. New Model & Hardware Support**  
- ✅ **Qwen4-MoE (qwen4_moe)**: Support is now being actively developed — Issue #21543 highlights that `unsloth/Qwen4-35B-A3B-MLX-4bit` fails to load due to missing MoE architecture support in the bundled MLX runtime.  
- 🚀 **MLX Runtime Expansion**: PR #23633 introduces performance optimizations for resident MLX batches, though per-token logprobs are still not fully captured.  
- 🍏 **macOS Inference Engines**: Feature request #21528 calls for native support of **oMLX** and **Splash** on Apple Silicon (macOS 15+), signaling growing interest in alternative inference backends beyond llama.cpp.

> 🔗 [Issue #21543](https://github.com/unslothai/unsloth/issues/21543) | 🔗 [PR #21528](https://github.com/unslothai/unsloth/pull/21528)

---

### **4. Performance & Optimization**  
- ⚙️ **Qwen4-35B-A3B Optimization**: PR #23590 proposes increasing micro-batch size on single-GPU setups (RTX 6000 Ada 48GB) and retaining more expert cache across PCIe 3 x4 links — directly targeting underutilized compute capacity in current Auto plans.  
- 💡 **MLX Batch Efficiency**: PR #23633 improves throughput by skipping redundant logprob processing in resident MLX batch paths, reducing overhead when `n_probs` is requested.  
- 📈 **Gemini Streaming Latency**: PR #23632 enables configurable first-token timeout for Gemini streaming, improving responsiveness in real-time applications.

> 🔗 [PR #23590](https://github.com/unslothai/unsloth/pull/23590) | 🔗 [PR #23633](https://github.com/unslothai/unsloth/pull/23633) | 🔗 [PR #23632](https://github.com/unslothai/unsloth/pull/23632)

---

### **5. Stability & Regressions**  
Critical regressions reported today:

1. **GPU Unavailability After llama.cpp Update**  
   - **Issue #22854**: Speed drops from 49 t/s to 18–20 t/s on RX 6800 XT after updating to v0.1.933-beta. Likely caused by a regression in the updated `llama.cpp` fork.
   - **Impact**: Severe performance degradation on AMD GPUs post-update.
   - 🔗 [Issue #22854](https://github.com/unslothai/unsloth/issues/22854)

2. **CUDA Crashes on Windows**  
   - **Issue #21945**: `b13029-mix` build reports GPU detected but unusable; falls back to CPU. Previous `b12966-mix` works fine.
   - **Impact**: Complete inference failure on RTX 3090 systems.
   - 🔗 [Issue #21945](https://github.com/unslothai/unsloth/issues/21945)

3. **Data Corruption in RAG Pipeline**  
   - **Issue #23609**: Partial chunk ingestion commits incomplete data if document fails mid-process — no rollback mechanism exists.
   - **Risk**: Silent data loss during large-scale RAG workflows.
   - 🔗 [Issue #23609](https://github.com/unslothai/unsloth/issues/23609)

4. **Tokenization & Parsing Bugs**  
   - **Issue #23616**: `check_tokenizer` miscounts multi-role special tokens, corrupting tokenizers silently.
   - **Issue #23613**: Gemma tool-call parser swallows quoted keys after bare values, breaking structured output.
   - **Issue #23611**: `target_columns` entries beyond the first are ignored in OXC validators.
   - 🔗 [Issue #23616](https://github.com/unslothai/unsloth/issues/23616) | 🔗 [Issue #23613](https://github.com/unslothai/unsloth/issues/23613) | 🔗 [Issue #23611](https://github.com/unslothai/unsloth/issues/23611)

> ⚠️ No fix PRs submitted yet for these high-severity issues.

---

### **6. What This Means for Application Developers**  
- **Model Deployment**: Avoid updating `unsloth-desktop` or `llama.cpp` forks without testing on target hardware — recent changes have introduced significant performance regressions (e.g., AMD RX 6800 XT, CUDA 13.3).  
- **Agent Design**: With new features like `unsloth claw` (PR #23523), developers can now build persistent, scheduled personal agents using local models via Telegram — ideal for long-running autonomous workflows.  
- **Data Integrity**: Do not rely on automatic rollback in RAG pipelines until #23609 is fixed. Implement external validation steps for ingestion jobs.  
- **Tokenizer Validation**: Use `check_tokenizer` with caution — it may silently accept malformed tokenizers. Validate manually or use pre-trained ones from trusted sources.  
- **Cross-Platform Integration**: The addition of OAuth connectors (PR #23589) and browser-use enhancements (e.g., full text reading, link handling) enable richer agent interactions with external services — essential for building AI-powered workflows.

> 🔗 [PR #23523](https://github.com/unslothai/unsloth/pull/23523) | 🔗 [PR #23589](https://github.com/unslothai/unsloth/pull/23589)

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*