# AI Infrastructure Digest 2026-11-30

> Generated: 2026-11-30 03:40 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-11-30**

---

### **1. Ecosystem Overview**  
The AI inference and serving ecosystem is entering a phase of *high specialization and hardware convergence*, with projects increasingly diverging by target workload: high-throughput cloud inference (vLLM, SGLang), edge-local execution (llama.cpp, Ollama), and unified multi-provider orchestration (LiteLLM). Critical stability issues persist on cutting-edge hardware (SM120, H200, RDNA4), signaling that performance gains are not yet matched by production readiness. Meanwhile, the rise of hybrid models (Mamba+DFlash, MoE+GDN) and structured output workflows is driving deep architectural innovation in batching, cache management, and kernel-level optimizations.

---

### **2. Activity Comparison**

| Project       | Open Issues | Open PRs | Release Status     | Notes |
|---------------|-------------|----------|--------------------|-------|
| **vLLM**      | 78          | 121      | Stable (`v0.33.0`) | High-severity regressions on Blackwell SM120; active refactoring |
| **SGLang**    | 93          | 156      | Stable             | 391-comment CUDA coredump issue indicates systemic instability |
| **llama.cpp** | 54          | 98       | Patched (`b12855`) | Vulkan/WebGPU fixes critical for QAT/Gemma performance |
| **Ollama**    | 67          | 89       | Patched (`v0.40.18`) | Tool-call regressions on Windows/ROCm & MLX over-eviction |
| **LiteLLM**   | 104         | 132      | Breaking changes in `main` | A2A gateway, cost policy, and routing changes imminent |
| **Unsloth**   | 76          | 118      | Beta (`v0.1.925-beta`) | nvfp4 crash and RAG corruption impact usability |

> ✅ **Insight**: LiteLLM and SGLang show highest activity volume but also the most systemic instability. vLLM leads in maturity and feature depth despite key hardware bugs.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Kimi K2.5 / Qwen3.8-Flash-Next** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **MiniCPM5 MoE** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Spark2.5 DSpark Drafts** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **GigaChat 4 (708B)** | ❌ | ❌ | ✅ (exp.) | ❌ | ❌ | ❌ |
| **Qwen3-1.7B + Ascend** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Inkling 2 Mini (CUDA)** | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Video Input (OpenAI API)** | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |

> 🏆 **Leaderboard**:  
> - **llama.cpp** leads in **emerging model support**, particularly MoE and draft models.  
> - **Ollama** dominates **local agent tooling** with video input and improved Mac UX.  
> - **Unsloth** holds niche advantage in **Huawei Ascend integration** and RAG fidelity.

---

### **4. Performance Frontier**

| Optimization Focus               | vLLM                          | SGLang                         | llama.cpp                      | Ollama                     | LiteLLM                    | Unsloth                   |
|----------------------------------|-------------------------------|--------------------------------|--------------------------------|----------------------------|----------------------------|---------------------------|
| **KV Cache Efficiency**          | ✅ 37.5% reduction proposal   | ✅ HND FP8 layout support      | ❌                              | ✅ ~19K context on Mac       | ❌                        | ❌                        |
| **Batching & Inference**         | ✅ Batch-invariant, BMM pad   | ✅ Sliding-window skip         | ✅ AVX-VNNI, VBMI kernels      | ✅ Metal threadgroup tiling  | ✅ Router pre-config skip | ✅ AsyncGRPO concurrency  |
| **Quantization & Kernels**       | ✅ FP8 MLPs (SM100/SM103)     | ✅ BF16 preservation (NPU)     | ✅ NVFP4, ESIMD DMMV (Intel Arc)| ✅ CUDA NVFP4 (RTX 50xx)    | ❌                        | ✅ FSDP2 float16 autocast  |
| **Distributed Serving**          | ✅ Multi-node RL fault tolerance | ✅ HiCache dynamic attach     | ❌                             | ❌                         | ✅ A2A gateway, MCP        | ✅ FSDP2 sharding         |
| **Memory & Offloading**          | ✅ KV cache offloading        | ✅ MoE memory corruption fix   | ✅ GPU memory alignment        | ✅ Persistent cache retention| ✅ Redis namespace caching | ✅ Zero-copy optimizer offload |

> 🔥 **Frontier Leaders**:  
> - **vLLM** — leading in *batch-invariant inference* and *distributed RL*.  
> - **Unsloth** — pioneering *FSDP2 sharding efficiency* and *zero-copy offloading*.  
> - **SGLang** — strongest in *MoE memory integrity* and *NPU kernel fusion*.

---

### **5. Layer Positioning**

| Project       | Primary Layer              | Secondary Role                     | Key Differentiator |
|---------------|----------------------------|------------------------------------|--------------------|
| **vLLM**      | **Serving Engine**         | Inference optimization             | Best-in-class throughput on NVIDIA GPUs |
| **SGLang**    | **Serving Engine**         | Distributed inference & MHA tuning | Deep hardware-specific kernel tuning |
| **llama.cpp** | **Local Runtime**          | Cross-platform inference           | Most diverse backend support (CPU, Vulkan, WebGPU) |
| **Ollama**    | **Local Runtime + Gateway**| Agent UX, tool calling, video I/O | Best-in-class Apple Silicon and local agent experience |
| **LiteLLM**   | **LLM Gateway / Orchestrator** | Multi-provider routing, cost control | Unified API layer with A2A and MCP infrastructure |
| **Unsloth**   | **Fine-tuning Framework**  | Studio UI, RAG, training acceleration | Highest focus on *training efficiency* and *agent UX* |

> 💡 **Positioning Insight**:  
> - **vLLM/SGLang** = Cloud-scale inference engines  
> - **llama.cpp/Ollama** = Edge/local inference leaders  
> - **LiteLLM** = The "traffic cop" for multi-cloud stacks  
> - **Unsloth** = Training-first platform with growing agent capabilities

---

### **6. Trend Signals**

#### 🔍 **Emerging Industry Trends**
1. **Hybrid Architectures Are Mainstream**: Mamba+DFlash, MoE+GDN, and Sparse Attention (DSA) are no longer experimental — all six projects now support at least one variant.
2. **Hardware-Specific Kernel Tuning Is Non-Negotiable**: Projects like SGLang (Ascend), llama.cpp (SYCL/ESIMD), and Unsloth (FSDP2) are optimizing at the kernel level for specific architectures — indicating that generic inference is being replaced by tuned paths.
3. **Structured Output Workflows Are Prioritized**: JSON schema, tool calling, and streaming correctness are now core concerns — with multiple regressions tied to these features.
4. **Multi-Node Fault Tolerance Is Now a Must-Have**: vLLM’s RL fault tolerance and SGLang’s HiCache resilience reflect the shift toward distributed, long-running agent workloads.
5. **Agent-Centric UX Is Driving Innovation**: Ollama’s video input, Unsloth’s RAG date parsing, and LiteLLM’s cost tracking show that developer experience is as critical as raw performance.

#### 🛠️ **Actionable Guidance for Developers**
- **Avoid `--enforce-eager` on SM120** until vLLM fixes #56892 — it cripples throughput.
- **Use `--json-schema` cautiously** — validate output shape across LiteLLM, Ollama, and llama.cpp due to known regressions.
- **Pin versions until `v0.34.0` or `b12855+`** if using high-end hardware or MoE models.
- **Monitor LiteLLM breaking changes** — especially around routing, pricing, and `a2a` gateways.
- **Leverage Unsloth’s zero-copy optimizer offload** for large-scale fine-tuning on memory-constrained systems.

> ✅ **Bottom Line**: The infrastructure layer is maturing rapidly — but **stability still lags behind feature velocity**. Choose your stack based on *your hardware, workload type, and reliability requirements*, not just benchmarks.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-11-30**

---

#### **1. Today's Highlights**  
The vLLM project continues to advance its support for **batch-invariant inference**, with significant progress on deterministic behavior and performance optimization, including a new test suite for Kimi Linear models. Critical stability improvements were merged for **MoE expert load balancing (EPLB)** and **KV cache offloading**, while ongoing work targets **Blackwell SM120 GPU compatibility** and **multi-node fault tolerance in RL workflows**.

---

#### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The latest stable version remains `v0.33.0`, with active development focused on internal refactoring and feature stabilization.

---

#### **3. New Model & Hardware Support**  
- ✅ **Kimi K2.5 / Qwen3.8-Flash-Next**: Added support for fused draft metadata updates in speculative decoding via #58449.  
- ✅ **Intel GPU (XPU)**: MoE and GDN support updated with kernel bump to `0.1.18` and improved weight prepacking (#69826).  
- 🔧 **SM120 (Blackwell)**: Ongoing fixes for DeepSeek-V4.1-Flash decode throughput issues under `--enforce-eager` (#56892); CUDA graph capture remains unusable.  
- 📌 **Hybrid Mamba + DFlash**: Work underway to align prefix-cache boundaries with Mamba block size (4544), fixing 0% hit rate in #68779.

---

#### **4. Performance & Optimization**  
- 🚀 **Batch Invariance**: Optimized small-M padding for BMM kernels on CUDA, reducing wasted computation for short sequences (#69655).  
- ⚙️ **DFlash2 Best-First Tree Verification**: Opt-in support for Qwen3.5/GDN on Model Runner V2 with greedy decoding and fixed 16-node budget (#70525).  
- 💡 **Gemma 4 KV Cache Reduction**: Proposed 37.5% reduction in global KV cache storage by storing only key-derived values (#68778).  
- 🛠️ **MoE Expert Load Balancing (EPLB)**: Stabilized Humming expert scale layouts across ranks to prevent imbalanced memory usage (#70728).  
- 🔥 **FP8 MLPs on SM100/SM103**: Block-FP8 models now leverage QuACK’s MXFP8 kernels for batches ≥128 tokens (#70711).

---

#### **5. Stability & Regressions**  
| Severity | Issue | Status | Fix PR |
|---------|------|--------|--------|
| 🔴 High | **Illegal memory access with Qwen3.5 MTP on H200 under CUDA MPS** (`method=mtp, k=3`) | Open | #69047 |
| 🔴 High | **DeepSeek-V4.1-Flash: Extremely low decode throughput on SM120 (Blackwell)** with `--enforce-eager`; CUDA graphs unusable | Open | #56892 |
| 🟡 Medium | **Gemma4 streaming: `content` empty when `reasoning` is open** | Open | #49717 |
| 🟡 Medium | **Hybrid Mamba + DFlash splits at 64 instead of Mamba block (4544)** → 0% prefix-cache hits | Open | #68779 |
| 🟡 Medium | **Qwen3.5-0.8B too slow on AVX2 CPU** | Open | #67598 |
| 🟢 Low | **Streaming SSE: no keep-alive during idle periods** | Open | #47647 |

> *Note: Several critical bugs affect high-end hardware (SM120, H200) and production use cases. No fix PRs have been merged yet for the top-tier regressions.*

---

#### **6. What This Means for Application Developers**  
- If you're using **speculative decoding with Qwen3.8 or Kimi models**, ensure you’re on recent mainline to benefit from fused draft metadata updates (#58449).  
- For **high-throughput Blackwell deployments**, avoid `--enforce-eager` until #56892 is resolved; consider disabling CUDA graphs temporarily.  
- **Batch-invariant inference** is maturing—use `--enable-batch-invariance` with confidence, but monitor for floating-point divergence in precision-sensitive apps (#65962).  
- **Multi-node RL workloads** should prepare for fault tolerance via `/health_generate` and RPC queue monitoring (#69590).  
- **KV cache-heavy workloads** (e.g., long-context agents) should validate prefix-cache alignment on Mamba-based models—misalignment leads to 0% reuse (#68779).  

👉 **Recommendation**: Pin your vLLM version until `v0.34.0` stabilizes SM120 and EPLB fixes are released. Use `--dump-config` to preserve runtime settings (#70265).

---

*All links refer to GitHub issues/PRs in [vllm-project/vllm](https://github.com/vllm-project/vllm).*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang Digest – 2026-11-30

---

### **1. Today's Highlights**  
The SGLang project continues to prioritize stability and performance across diverse hardware, with critical fixes for CUDA coredumps (#26340), memory corruption in MoE offloading (#53934), and high-severity crashes in multimodal serving (#53918). Key optimizations are advancing on NVIDIA (FP8 KV layout support, sliding-window skip in TRTLLM MHA) and NPU platforms (Ascend 950 kernel fusions), while roadmap momentum grows around dLLM serving (#39499) and agentic cache scheduling (#43098).

---

### **2. Releases & Breaking Changes**  
*None* — No new releases or breaking API/config changes reported in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **NVIDIA**: Full support for `HND` FP8 KV layout in MHA writers and HiCache via PR #53186.
- **AMD**: Added fixed-length serving benchmarks for MI35x models in CI (#53139); improved DCP communicator reuse (#51894).
- **Ascend (NPU)**: Optimizations for DeepSeek-V4.1 compressed attention (#53835), draft path BF16 preservation (#53836), and gate fusion (#53837).
- **Metal**: Build failure reported for `sglang-kernel` (#53958); no active support confirmed yet.

> 🔗 [PR #53186](https://github.com/sgl-project/sglang/pull/53186) | [PR #53139](https://github.com/sgl-project/sglang/pull/53139) | [PR #53835](https://github.com/sgl-project/sglang/pull/53835)

---

### **4. Performance & Optimization**  
- **NVIDIA**:  
  - Skip decode seq-len split on sliding-window layers → reduces CTAs and improves batching efficiency (#53943).  
  - Prefer Triton backend over eager for GDN prefill graphs when eligible → better utilization on SM90 (#51815).  
  - Opt-in table-gated CUDA verify for Frozen-KV MTP → avoids serial prefix walks (#44830).  
- **NPU**:  
  - Fuse Engram gate operations → eliminates redundant FP32 materialization (#53837).  
  - Skip unused TopK recorder masks → reduces overhead in expert routing (#53815).  
  - Avoid double masking in HashTopK → removes redundant zeroing (#53838).  
- **AMD**:  
  - Fewer DSA k-pool indexer launches in MTP verify → cuts small-launch overhead (#44417).  
  - Reuse TP communicators in DCP → reduces ROCm memory duplication (#51894).

> 🔗 [PR #53943](https://github.com/sgl-project/sglang/pull/53943) | [PR #51815](https://github.com/sgl-project/sglang/pull/51815) | [PR #53837](https://github.com/sgl-project/sglang/pull/53837)

---

### **5. Stability & Regressions**  
| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#26340](https://github.com/sgl-project/sglang/issues/26340) | Critical | Auto-collected CUDA coredumps from CI; frequent crashes under load | In progress |
| [#53918](https://github.com/sgl-project/sglang/issues/53918) | High | Native multimodal `/generate` batch returns wrong image description despite correct `meta_info.id` | Open |
| [#53934](https://github.com/sgl-project/sglang/issues/53934) | High | Startup crash with `ERNIE-4.5-VL` when using `--enable-return-routed-experts` due to missing config field | Open |
| [#53849](https://github.com/sgl-project/sglang/issues/53849) | Medium | Dynamic HiCache storage attach hangs healthy ranks if any rank fails | Open |
| [#53766](https://github.com/sgl-project/sglang/issues/53766) | Low | `--completion-template` inserts `"None"` literal into prompt without suffix | Open |

> ⚠️ Note: The top issue (#26340) has 391 comments and indicates systemic instability in GPU kernels under stress testing.

---

### **6. What This Means for Application Developers**  
- **Use caution with `--enable-return-routed-experts`** — it’s currently unstable on models like ERNIE-4.5-VL (#53934).
- **Avoid `--page-size <= 0`** — this bypasses validation and causes startup crashes (#53828).
- **Expect intermittent multimodal output errors** — image descriptions may be swapped across requests in batches (#53918).
- **For production inference**, prefer stable backends: avoid `breakable` prefill graphs on AMD unless validated, and use `--cuda-graph-max-bs-prefill` carefully (rounds down silently, #41923).
- **Performance gains are real**: enabling HND layout (PR #53186) and skipping decode splits (PR #53943) can significantly improve throughput on long-context workloads.

> ✅ Pro Tip: Monitor CI status via #17050 — 11 broken, 16 flaky tests detected as of 2026-11-30. Use `--max-total-tokens` cautiously with hybrid models (#41654).

---  
*Digest generated: 2026-11-30 | Source: [sgl-project/sglang GitHub](https://github.com/sgl-project/sglang)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-11-30**

---

### **1. Today's Highlights**  
The latest updates focus on enhancing server-side compatibility with Anthropic’s API via timing metadata in `/v1/messages` responses, while improving support for emerging MoE models like MiniCPM5 and Spark2.5 DSpark drafts. Critical performance fixes have been landed for Vulkan and WebGPU backends, including a fix for scaled MUL_MAT_ID handling that was causing up to 70% slowdowns in Gemma 4 QAT inference.

---

### **2. Releases & Breaking Changes**  
- **`b12855`**: Added `timings` object to Anthropic `/v1/messages` non-streaming and final stream response — aligns with OpenAI spec for tooling interoperability ([PR #30244](https://github.com/ggml-org/llama.cpp/pull/30244)).  
- **`b12853`**: Introduced `--json-schema` support through chat templates for structured output parsing ([PR #31862](https://github.com/ggml-org/llama.cpp/pull/31862)).  
- **`b12845`**: Fixed weight scale application for `MUL_MAT`/`MUL_MAT_ID` ops in WebGPU — critical for correct execution of NVFP4 experts and Q8_0 Gemma 4 models ([PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266)).

> ✅ *No breaking changes to public APIs or configuration.*  

---

### **3. New Model & Hardware Support**  
- **MiniCPM5 MoE**: Full support added for the Mixture-of-Experts variant, including HF BOS preservation and documentation clarifications ([PR #32644](https://github.com/ggml-org/llama.cpp/pull/32644)).  
- **Spark2.5 DSpark Drafts**: Added conversion and runtime support for Spark-X2.6 DSpark draft models via shared Spark2.5 architecture ([PR #31372](https://github.com/ggml-org/llama.cpp/pull/31372)).  
- **GigaChat 4 (708B)**: Experimental support introduced for this hybrid MoE model using DeepSeek Sparse Attention (DSA), Gated DeltaNet (GDN), and clipped SwiGLU activation ([PR #32767](https://github.com/ggml-org/llama.cpp/pull/32767)).  
- **HIP**: GCN HIP sparse fattn support added for AMD GPUs ([PR #30370](https://github.com/ggml-org/llama.cpp/pull/30370)).

---

### **4. Performance & Optimization**  
- **WebGPU**: Prefill speedup for flash_attn via optimized prefill kernel ([PR #33192](https://github.com/ggml-org/llama.cpp/pull/33192)).  
- **SYCL**: Added ESIMD DMMV kernels for reordered IQ3_S decode, showing **1.15x–2.3x speedup** over AVX2 on Intel Arc GPUs ([PR #33154](https://github.com/ggml-org/llama.cpp/pull/33154)).  
- **CPU**: AVX-VNNI path enabled for Q4_K_8x8 repack GEMM on Alder Lake+ CPUs, improving throughput without AVX-512 ([PR #33343](https://github.com/ggml-org/llama.cpp/pull/33343)).  
- **AVX-512**: Added VBMI/VNNI `vec_dot` kernels for IQ2/IQ3 types — **1.15x–2.3x faster** than AVX2 with bit-identical results ([PR #33331](https://github.com/ggml-org/llama.cpp/pull/33331)).  
- **Vulkan**: Matmul tile clamping applied for Intel Xe2 under ANV to prevent compute engine stalls ([PR #33076](https://github.com/ggml-org/llama.cpp/pull/33076)).

---

### **5. Stability & Regressions**  
- **Critical Regression (High Severity)**:  
  - **Vulkan/Gemma 4 QAT**: Scaled `MUL_MAT_ID` not supported since #28898 → **~60% drop in prefill**, ~37% decode slowdown ([Issue #33263](https://github.com/ggml-org/llama.cpp/issues/33263), [PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266) now fixed).  
- **Medium Severity**:  
  - **Vulkan/MoE Decode**: RDNA4 GPU shows only ~25% memory bandwidth utilization despite high GPU busy rate (~50–67 tok/s vs theoretical ~260–280 tok/s) ([Issue #33270](https://github.com/ggml-org/llama.cpp/issues/33270)).  
- **Low Severity**:  
  - **Intel Arc Vulkan**: 64B alignment assertion failure during Inkling-2-Mini DSpark offload (`-ngld 99`) ([Issue #33228](https://github.com/ggml-org/llama.cpp/issues/33228)).  
  - **CUDA**: `ggml_unary_inplace` overwrites padding and skips strided rows across 21 ops ([Issue #33199](https://github.com/ggml-org/llama.cpp/issues/33199)).

> 🔧 Fixes are underway for several regressions; users on affected backends should monitor PRs for patch availability.

---

### **6. What This Means for Application Developers**  
- **Agent Builders**: Use `--json-schema` and `--reasoning-budget` flags reliably with new MiniCPM5 and Spark2.5 DSpark models — ideal for structured reasoning pipelines.  
- **LLM Gateway Developers**: The new `timings` field in Anthropic-style responses enables better latency monitoring and client-side cost estimation.  
- **Performance Tuners**: Leverage AVX-VNNI and AVX-512 VBMI paths on modern Intel CPUs for faster decoding; use SYCL/ESIMD for Intel Arc GPUs.  
- **Multi-GPU Users**: Be cautious with MoE models on multi-GPU setups — current placement logic may pin all weights to device 0 ([Issue #33040](https://github.com/ggml-org/llama.cpp/issues/33040)).  
- **Vulkan Users**: Avoid Gemma 4 QAT models until next release if performance is critical; consider fallback to CPU or CUDA.

👉 *Recommended action*: Update to `b12855`+ and test key workflows with MoE models and structured outputs.

---  
*Source: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-11-30**

---

### **1. Today's Highlights**  
The Ollama ecosystem continues to mature with focused improvements in MLX runner stability and performance for long-context inference, particularly on Apple Silicon. Critical regressions affecting tool calling (e.g., `beam:cloud`, `gemma4`) and memory management on Macs have been identified and are being addressed via targeted PRs. Meanwhile, community integrations like Trek and Desktop LLM Helper are expanding the developer ecosystem.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking changes observed. Users should remain cautious of recent regressions in v0.40.18 (notably Windows/ROCm JSON schema failures and MLX over-eviction), which may require temporary downgrades or patching.

---

### **3. New Model & Hardware Support**  
- **CUDA Backend for Inkling 2 Mini**: PR [#19909](https://github.com/ollama/ollama/pull/19909) introduces a CUDA backend with NVFP4 activation and tensor-core optimization, enabling efficient execution on NVIDIA RTX 50xx series GPUs.  
- **MLX Runner Enhancements**: Continued optimization for Metal (Apple Silicon), including support for larger context retention and reduced threadgroup synchronization in Inkling 2 Mini ([#19995](https://github.com/ollama/ollama/pull/19995)).  
- **Video Input Support**: PR [#12962](https://github.com/ollama/ollama/pull/12962) adds native video input via `videos` field and `video_url` in OpenAI-compatible API — now available for multimodal GGUF models.

---

### **4. Performance & Optimization**  
- **Inkling 2 Mini**: Optimizations in PRs [#19995](https://github.com/ollama/ollama/pull/19995) and [#20016](https://github.com/ollama/ollama/pull/20016) reduce threadgroup barriers and speed up batched target verification on Metal by reusing expert route metadata and tiling dispatches.  
- **Gemma 4 MTP Warm-up**: PR [#20004](https://github.com/ollama/ollama/pull/20004) explores speculative decoding to reduce time-to-first-response during warm chat sessions.  
- **Memory Efficiency**: PRs [#20023](https://github.com/ollama/ollama/pull/20023) and [#19964](https://github.com/ollama/ollama/pull/19964) improve persistent cache retention and prevent double-counting of live cache growth, increasing effective context retention from ~8K to ~19K tokens on 64GB Macs.

---

### **5. Stability & Regressions**  
**High Severity:**  
- **Tool Calling Failures (Windows, ROCm)**: `0.40.18` regression causes `json_schema` requests to fail mid-load with `Unexpected empty grammar stack after accepting piece: @ (31)` and return HTTP 200 + empty body ([#19918](https://github.com/ollama/ollama/issues/19918)).  
- **Cloud `beam` Tool Call Regression**: Since ~Nov 20, `beam:cloud` returns empty content and no `tool_calls` even when tools are present ([#19804](https://github.com/ollama/ollama/issues/19804)). A regression test has been added ([#20014](https://github.com/ollama/ollama/pull/20014)).

**Medium Severity:**  
- **MLX Runner Over-Eviction**: On 64GB Macs, prefix cache is fully evicted past ~64K tokens due to relative-attention prefill peak growth ([#19819](https://github.com/ollama/ollama/issues/19819), fixed by [#20023](https://github.com/ollama/ollama/pull/20023)).  
- **Memory Reporting Bug**: `ollama ps` under-reports model size and shows "100% GPU" for models spilling to system RAM ([#19996](https://github.com/ollama/ollama/issues/19996), fixed by [#20013](https://github.com/ollama/ollama/pull/20013)).

**Low Severity:**  
- **Malformed JSON in `phi4-mini`**: Multi-turn `tool_calls` history renders missing closing braces ([#19997](https://github.com/ollama/ollama/issues/19997)).  
- **CRLF Line Ending Handling**: CLI speech streaming fails to emit paragraph breaks when input uses `\r\n` ([#20020](https://github.com/ollama/ollama/issues/20020), fixed by [#20026](https://github.com/ollama/ollama/pull/20026)).

---

### **6. What This Means for Application Developers**  
- **Avoid `0.40.18` on Windows/ROCm and Mac MLX** if using tool calling or long-context workflows — downgrade or apply patches until fixes land.  
- **Use `gemma4:latest` with caution**: Tool calls wrapped as `call:name({})` are dropped; use PR [#20025](https://github.com/ollama/ollama/pull/20025) to handle parenthesized syntax.  
- **Leverage new video and batch embedding features** for multimodal agents and high-throughput pipelines.  
- **Design for memory-aware batching**: Use `server: limit embedding batch concurrency` ([#20027](https://github.com/ollama/ollama/pull/20027)) to avoid resource exhaustion.  
- **Integrate with new community tools**: Explore [Trek](https://github.com/ollama/ollama/pull/20029) and [Desktop LLM Helper](https://github.com/ollama/ollama/pull/20017) for enhanced local agent UX.  

> 🔗 *For real-time updates, monitor issues #19918, #19804, #19819, and PRs #20023, #20025, #20027.*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-11-30**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem continues to mature with significant work on the A2A gateway and MCP (Model Control Plane) infrastructure, including enhanced security around OAuth reauthentication, bounded event streaming, and improved agent routing. Critical fixes address long-standing issues in model translation (e.g., Gemini reasoning leaks), caching namespace handling, and Bedrock tool schema validation — all crucial for production stability in multi-provider inference stacks.

---

### **2. Releases & Breaking Changes**  
*No new releases were published in the last 24 hours.*  
However, several **breaking changes are imminent or already live** in the `main` branch:  
- **PR #55077**: The gateway now routes *all* unpriced calls to Python by default, which may impact performance for high-throughput clients not using budgets. [Link](https://github.com/BerriAI/litellm/pull/55077)  
- **PR #55087**: Cost discount configurations are now applied to natively priced calls — runtime updates require a config reload. [Link](https://github.com/BerriAI/litellm/pull/55087)  
- **PR #54964**: Deployment `model_info.mode` (chat/completion) is now respected — previously ignored, potentially causing misrouting. [Link](https://github.com/BerriAI/litellm/pull/54964)

> ⚠️ Teams using custom model routing or cost policies should test these changes in staging before upgrading.

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends were added in the past 24h.*  
However, ongoing work includes:  
- **Mistral Large 4** pricing support: Missing cache input token costs have been reported ([Issue #55103](https://github.com/BerriAI/litellm/issues/55103)), but the model is now recognized in the registry via PR #54742.  
- **Azure AI Foundry** model registry updates: Full price, endpoint, and lifecycle sync across providers (including Databricks, Groq, Nebius). [PR #54742](https://github.com/BerriAI/litellm/pull/54742)

---

### **4. Performance & Optimization**  
- **Caching Optimization**: PR #55138 ensures `cache_params.namespace` is passed through to RedisCache, preventing namespace collisions and enabling isolated per-tenant caching. This improves scalability in multi-tenancy setups. [Link](https://github.com/BerriAI/litellm/pull/55138)  
- **Prometheus Metrics**: PR #55118 enables Rust-based metric collection for the Python proxy, reducing overhead and improving observability precision. [Link](https://github.com/BerriAI/litellm/pull/55118)  
- **Router Efficiency**: PR #42737 skips unnecessary `/v1/models` discovery when token limits are pre-configured, avoiding cold-starts on scale-to-zero GPU backends. Saves compute cost and latency. [Link](https://github.com/BerriAI/litellm/pull/42737)

---

### **5. Stability & Regressions**  
**Critical Issues Reported Today:**  
1. **Gemini reasoning content leaks into output_text** when `reasoning.effort=medium|high`, breaking strict `json_schema` outputs ([#36929](https://github.com/BerriAI/litellm/issues/36929)). No fix yet.  
2. **Azure AI models exceed context window** when used via OpenWebUI due to incorrect parameter handling ([#53716](https://github.com/BerriAI/litellm/issues/53716)). High priority; affects downstream UI tools.  
3. **Proxy fails to start with Prisma 0.15+** due to missing `prisma.builder.dumps` module in v1.111.0 ([#54951](https://github.com/BerriAI/litellm/issues/54951)). Patch available via backport of #54416.  

**Other Notable Bugs:**  
- Streaming tool-call arguments collapse into end-of-stream burst ([#38926](https://github.com/BerriAI/litellm/issues/38926))  
- Non-streaming `/v1/messages` drops provider headers and reorders `anthropic-beta` ([#55035](https://github.com/BerriAI/litellm/issues/55035))

---

### **6. What This Means for Application Developers**  
- **Use caution with `use_chat_completions_api: true`** — it can drop `content` from responses when translating between OpenAI and Anthropic formats ([#27492](https://github.com/BerriAI/litellm/issues/27492)). Validate response shapes in production workflows.  
- **Enable explicit model routing** — avoid relying on fallbacks during rate-limited events (e.g., Gemini 3 Preview 429 errors), as they currently fail silently ([#20870](https://github.com/BerriAI/litellm/issues/20870)).  
- **Monitor cost and spend counters** — stale cached spend can cause overbilling or under-budgeting ([#35538](https://github.com/BerriAI/litellm/issues/35538)). Ensure durable DB reseeding is enabled.  
- **Upgrade carefully**: Avoid `v1.111.0` if using Prisma 0.15+ until the fix is backported. Use `pip install litellm==1.110.3` as a workaround.  

👉 **Recommendation**: Audit your deployment’s use of `gemini-*`, `bedrock`, and `a2a` endpoints — several regressions affect core functionality in multi-provider environments.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-11-30**

---

### **1. Today's Highlights**  
Unsloth continues to advance its Studio UI and backend performance with key improvements in model loading stability, RAG parsing accuracy, and real-time chat experience. Notably, PRs #20352 and #20350 address long-standing user pain points around time zone visibility in chat timestamps and improper handling of PowerPoint chart dates in RAG workflows. Meanwhile, low-level optimizations for Qwen3 token generation (PR #20357) and FSDP2 sharding (PR #20340) signal deeper infrastructure tuning for high-throughput training and inference.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The project remains stable at v0.1.925-beta, though users are advised to monitor ongoing issues related to `nvfp4` quantization (Issue #20277) and model picker behavior (Issue #20045).

---

### **3. New Model & Hardware Support**  
- **Qwen3-1.7B with Ascend support**: PR #20357 introduces an opt-in `generate_tokens` entry point for Qwen3-1.7B using W8A16 base + FP32 LoRA on Ascend, enabling specialized inference pipelines for Huawei’s ecosystem.  
- **MiniMax-H3 Video Models**: Confirmed functional on Apple Silicon despite prior mislabeling; PR #20345 improves cold-start performance via preloading text encoder into page cache, reducing startup latency by **17.9% on L4**.  
- **PowerPoint Chart Parsing**: Fixed in PR #20350, which now correctly preserves date labels by respecting Excel serial-date epochs (1900/1904) during RAG indexing.

> 🔗 [PR #20357](https://github.com/unslothai/unsloth/pull/20357) | [PR #20345](https://github.com/unslothai/unsloth/pull/20345) | [PR #20350](https://github.com/unslothai/unsloth/pull/20350)

---

### **4. Performance & Optimization**  
- **FSDP2 Sharding Efficiency**: PR #20340 enables float16 autocast during all-gather of decoder Linear shards, reducing memory bandwidth usage and improving throughput: **-23% s/step on Qwen3-1.7B**, **-12% on 0.6B** (Kaggle 2x T4), with bitwise identical results.  
- **AsyncGRPO Concurrency**: PR #20342 restructures reward grading to run concurrently within rollout loops, eliminating sequential blocking—critical for slow environment graders like OpenAI APIs.  
- **Cold Start Acceleration**: PR #20345 leverages idle disk I/O during int8 GEMM execution to preload H3 video encoders, cutting cold start times by **17.9% on Colab L4**.  
- **Optimizer State Offload**: PR #20348 adds zero-copy offloading via `UNSLOTH_OFFLOAD_OPTIMIZER_STATE_ZERO_COPY=1`, reducing host-device transfer overhead during large-scale fine-tuning.

> 🔗 [PR #20340](https://github.com/unslothai/unsloth/pull/20340) | [PR #20342](https://github.com/unslothai/unsloth/pull/20342) | [PR #20345](https://github.com/unslothai/unsloth/pull/20345) | [PR #20348](https://github.com/unslothai/unsloth/pull/20348)

---

### **5. Stability & Regressions**  
- **Critical Regression**: Issue #20277 reports a crash when loading `nvfp4` GGUF models due to missing `scale` tensor (`blk.0.attn_qkv.scale`). This breaks backward compatibility post-v0.1.919-beta and requires model re-conversion. *Fix pending.*  
- **Context Loss Bug**: Issue #20305 describes a context compaction flaw that can erase entire conversations during very long message turns in Studio. High severity; no fix yet.  
- **RAG Indexing Corruption**: Issue #20349 shows PowerPoint charts being indexed as numeric serial numbers instead of formatted dates. Resolved via PR #20350.  
- **Model Picker Misbehavior**: Issue #20045 reveals Studio incorrectly applies 4-bit runtime quantization to unquantized FP16 checkpoints, leading to precision loss. *Workaround: use Python loader explicitly.*

> 🔗 [Issue #20277](https://github.com/unslothai/unsloth/issues/20277) | [Issue #20305](https://github.com/unslothai/unsloth/issues/20305) | [Issue #20349](https://github.com/unslothai/unsloth/issues/20349) | [Issue #20045](https://github.com/unslothai/unsloth/issues/20045)

---

### **6. What This Means for Application Developers**  
Developers building autonomous agents or AI-powered apps should:
- **Avoid `nvfp4` GGUF models** until PR #20277 is patched—use `q4_k_m` or `f16` alternatives.
- **Leverage `UNSLOTH_OFFLOAD_OPTIMIZER_STATE_ZERO_COPY=1`** for faster full fine-tuning on systems with limited GPU memory.
- **Use `generate_tokens` (opt-in)** for Qwen3 on Ascend hardware to unlock optimized inference paths.
- **Validate RAG input data**—especially PowerPoint files—with the updated parser (PR #20350) to prevent date corruption.
- **Design for non-determinism in MoE/TP/EP setups**: PR #20346 fixes non-repeatable runs; ensure consistent layouts in distributed training jobs.

> 🛠️ Pro Tip: For remote access stability, use PR #20240’s proposed restart + VPN-aware refresh mechanism to avoid LAN connectivity deadlocks after boot.

---  
*Digest compiled from GitHub activity (2026-11-30). Monitor [Unsloth Issues](https://github.com/unslothai/unsloth/issues) and [PRs](https://github.com/unslothai/unsloth/pulls) for real-time updates.*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*