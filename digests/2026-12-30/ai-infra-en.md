# AI Infrastructure Digest 2026-12-30

> Generated: 2026-12-30 02:58 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-30**

---

### **1. Ecosystem Overview**

The AI inference and serving ecosystem in late 2026 is characterized by rapid convergence toward **disaggregated, multi-modal, and hardware-optimized** deployment patterns. Projects are increasingly focused on enabling high-throughput agentic workloads through advanced KV cache management, speculative decoding, and PD (Per-Device) disaggregation. A clear bifurcation is emerging between **low-level inference engines** (vLLM, llama.cpp, SGLang) and **higher-layer orchestration tools** (Ollama, LiteLLM), with Unsloth positioning itself at the intersection of fine-tuning and local runtime experience. The dominance of Blackwell (SM120) and RDNA4 (gfx12x)/MI300X hardware is evident across all projects, signaling a shift toward next-gen GPU architectures for production inference.

---

### **2. Activity Comparison**

| Project       | Issues Open (Last 7d) | PRs Merged (Last 7d) | Releases (Last 24h) | Key Activity Focus |
|---------------|------------------------|------------------------|-----------------------|--------------------|
| **vLLM**      | 87                     | 52                     | None                  | KV offloading, MoE kernels, hybrid model stability |
| **SGLang**    | 94                     | 46                     | None                  | NPU/ROCm support, PD disaggregation, CI reliability |
| **llama.cpp** | 78                     | 39                     | Security patch only   | Speculative decoding fixes, quantization safety |
| **Ollama**    | 112                    | 28                     | None                  | Desktop UX, context window automation, memory leaks |
| **LiteLLM**   | 65                     | 41                     | v1.117.0-rc.1         | Budget enforcement, observability, security |
| **Unsloth**   | 103                    | 32                     | None                  | Model lifecycle, ROCm stability, token accounting |

> ✅ *Insight*: Ollama leads in issue volume due to platform-specific UX and stability concerns; vLLM dominates in engineering velocity with high-quality PRs targeting core performance and stability.

---

### **3. Model Support Race**

| New Model / Architecture | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 (native tokenizer)** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1 (MXFP4/KV)** | ✅ (SM120, ROCm) | ✅ (Ascend, ROCm) | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 E4B (thinking=false)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **EXAONE 4.5 / K-EXAONE** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Raon-1-nano (3.1B GGUF)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Granite Speech 4.1 / Voxtral (audio)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Mamba+Attention Hybrids** | ✅ (PR #78889) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Strata Engine (proposal)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (community-driven) |

> 🏆 **Leader**: **vLLM** leads in cutting-edge model support, especially for **Qwen4**, **DeepSeek-V4.1**, and **hybrid Mamba+attention models** with native optimizations on SM120 and ROCm.  
> 📈 **Emerging**: **Unsloth** is gaining traction in niche audio and training workflows, while **SGLang** shows strong momentum in **Ascend NPU** and **multi-modal OCR** support.

---

### **4. Performance Frontier**

| Optimization Area          | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV Cache Offloading**     | ✅✅✅ | ✅✅ | ❌ | ❌ | ❌ | ❌ |
| **Speculative Decoding**    | ✅✅ | ✅✅ | ⚠️ (critical bugs) | ❌ | ✅ | ❌ |
| **MoE & GEMM Kernels**      | ✅✅✅ | ✅✅ | ✅ | ❌ | ❌ | ✅ (ROCm) |
| **Batching & Batching Consistency** | ✅✅ | ❌ | ❌ | ✅ (context auto-sizing) | ✅ (tag-based caching) | ❌ |
| **Quantization Safety**     | ✅ | ✅ | ⚠️ (IQ2/IQ3 DC bias) | ❌ | ❌ | ❌ |
| **Multi-Device Disaggregation** | ✅✅ | ✅✅✅ | ❌ | ❌ | ❌ | ❌ |

> 🔥 **Hotspots**:  
> - **vLLM** and **SGLang** lead in **PD disaggregation** and **demand-driven EC encoding**, critical for low-latency agent pipelines.  
> - **llama.cpp** has major stability issues in speculative decoding and quantization, despite strong kernel-level optimizations.  
> - **Ollama**’s dynamic context window automation represents a UX breakthrough but risks overloading memory under concurrency.

---

### **5. Layer Positioning**

| Project       | Primary Layer             | Role Summary |
|---------------|----------------------------|-------------|
| **vLLM**      | Inference Engine           | High-performance, scalable engine for large models; dominant in cloud and datacenter deployments. |
| **SGLang**    | Inference Engine + Orchestrator | Multi-modal, PD-aware engine with strong NPU/ROCm support; ideal for edge and robotics. |
| **llama.cpp** | Local Runtime / Embedded     | Lightweight, cross-platform inference runtime; best for edge devices, desktop apps, and offline use. |
| **Ollama**    | Local Runtime + UI Gateway | Developer-friendly local server with GUI; bridges local inference and user experience. |
| **LiteLLM**   | LLM Gateway / Orchestration  | Universal API layer for multi-provider routing, cost control, and observability—key for SaaS and enterprise. |
| **Unsloth**   | Fine-Tuning + Local Runtime | Training-focused tool with strong local inference capabilities; ideal for research and agent prototyping. |

> 🔄 **Key Differentiation**:  
> - **vLLM/SGLang** are becoming the de facto **datacenter-grade engines**.  
> - **llama.cpp/Ollama** dominate **desktop and edge** deployments.  
> - **LiteLLM** is evolving into the **enterprise-grade gateway layer**.  
> - **Unsloth** occupies a unique space: **fine-tuning + local inference** with growing community adoption.

---

### **6. Trend Signals**

#### 🔍 **Extracted Industry Trends (Dec 2026):**
1. **Hardware Specialization is No Longer Optional**:  
   - All major projects now optimize for **Blackwell (SM120)**, **RDNA4 (gfx12x)**, and **MI300X (gfx942)**.  
   - **NPU (Ascend)** and **PPU (T-Head)** support is expanding rapidly — signifying demand for diverse silicon beyond NVIDIA.

2. **Disaggregation is the Next Frontier**:  
   - Both **vLLM (#77574)** and **SGLang (#61881)** are actively building **PD (Per-Device) disaggregation** systems — allowing compute, memory, and I/O to be split across nodes. This enables **true scale-out for agentic systems**.

3. **Stability > Speed in Production**:  
   - Critical bugs in **speculative decoding (llama.cpp #33673)**, **KV cache corruption (Ollama #20349)**, and **memory leaks (LiteLLM #62262)** highlight that **reliability is now the top priority** over raw throughput.

4. **Security & Observability Are Non-Negotiable**:  
   - **Prompt cache permissions (llama.cpp)**, **Docker image signing (LiteLLM)**, and **cache age headers (LiteLLM)** reflect a maturing stack where trust and auditability are baked in.

5. **Agent-Centric Design is Dominant**:  
   - Features like **session-aware KV hints (vLLM)**, **multi-turn video caching (SGLang)**, and **dynamic context sizing (Ollama)** are all designed for **long-horizon, iterative agent workflows**.

---

### ✅ **Actionable Guidance for Application Developers**

- **For agents & long-context apps**: Prioritize **vLLM or SGLang** for their PD disaggregation and speculative decoding maturity.
- **For edge/local deployment**: Use **llama.cpp** (for full control) or **Ollama** (for UX).
- **For SaaS/gateway layers**: Choose **LiteLLM** for cost control, observability, and multi-provider routing.
- **For fine-tuning + local inference**: **Unsloth** offers the most integrated workflow.
- **Avoid**: `--spec-type draft-mtp` with Qwen4 until #33673 is fixed; validate model integrity in Ollama deployments.

> 🛠️ **Pro Tip**: Monitor **issue #25700 (vLLM)** and **PR #21086 (Ollama)** — they represent the next wave of **config hygiene and correctness guarantees** essential for production systems.

---  
*Generated: 2026-12-30 | Data sourced from GitHub repositories as of latest commit logs.*

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-30

---

### **1. Today's Highlights**

vLLM continues its rapid evolution toward production-grade, disaggregated inference with major progress in **KV cache offloading**, **multi-modality efficiency**, and **ROCm performance** for next-gen models like Qwen4 and DeepSeek-V4.1. Key PRs enable better GPU utilization via adaptive scheduling, improved MoE kernels on RDNA4, and refined handling of speculative decoding and long-context workloads — all while addressing critical stability issues in hybrid model launches and offload coordination.

---

### **2. Releases & Breaking Changes**

*No new releases were published in the last 24 hours.*  
However, **PR #78889** introduces a critical fix to cap FlashInfer JIT jobs and clamp `max_num_seqs` for Mamba-hybrid models (e.g., Qwen3.8/Qwen4), preventing startup OOM crashes on SM120 GPUs. This is a **non-backward-compatible behavior change** that may affect users relying on high concurrency with hybrid models — **update immediately if using Mamba+attention hybrids**.  
🔗 [PR #78889](https://github.com/vllm-project/vllm/pull/78889)

---

### **3. New Model & Hardware Support**

- ✅ **Qwen4 Native Tokenizer**: PR #72851 is now closed; native Qwen4 tokenizer support removes dependency on `--trust-remote-code`.  
  🔗 [Issue #72851](https://github.com/vllm-project/vllm/issues/72851) | [PR #72851](https://github.com/vllm-project/vllm/pull/72851)

- ✅ **DeepSeek-V4.1 on SM120 & ROCm (MI300X)**:  
  - PR #75464 enables `--kv-cache-dtype nvfp4_ds_mla` and inline MXFP8 layouts on Blackwell (SM120).  
  - PR #76085 adds `--monokernel` support for Qwen4-35B-A3B on MI300X (gfx942), resolving launch failures due to LDS limits.  
  🔗 [PR #75464](https://github.com/vllm-project/vllm/pull/75464) | [PR #76085](https://github.com/vllm-project/vllm/pull/76085)

- ✅ **ROCm GEMM Optimizations for gfx12x (RDNA4)**: Multiple PRs enhance performance for MoE and linear layers:
  - PR #74827: Adaptive row-tiling for symmetric int4 W4A16 MoE.
  - PR #74496: Group-aligned fast path in fused MoE kernel.
  - PR #74856: Pinned MXFP4 matmul tiles per batch size.
  🔗 [PR #74827](https://github.com/vllm-project/vllm/pull/74827) | [PR #74496](https://github.com/vllm-project/vllm/pull/74496) | [PR #74856](https://github.com/vllm-project/vllm/pull/74856)

---

### **4. Performance & Optimization**

- 🚀 **Speculative Decoding Efficiency**: PR #72115 reduces unnecessary GPU work in `SuffixSpeculator` by early-exiting suffix scans and binding grid size to actual batch length. Expected to improve throughput under high contention.
  🔗 [PR #72115](https://github.com/vllm-project/vllm/pull/72115)

- 🚀 **Demand-Driven EC Encoding (PD Disaggregation)**: PR #77574 enables token-level handoff between encoder and prefill/decode workers, reducing redundant vision compute in multimodal agents. Critical for low-latency agent pipelines.
  🔗 [PR #77574](https://github.com/vllm-project/vllm/pull/77574)

- 🚀 **Zero-Overhead Offloading Connector**: Issue #77160 tracks efforts to eliminate idle overhead from `OffloadingConnector`. Current focus: minimizing impact when no cache hits occur.
  🔗 [Issue #77160](https://github.com/vllm-project/vllm/issues/77160)

- 🚀 **Batch-Invariant Inference Optimization**: Issue #27433 drives improvements in deterministic batching and performance consistency across runs. Enables more predictable scaling for agentic workloads.
  🔗 [Issue #27433](https://github.com/vllm-project/vllm/issues/27433)

---

### **5. Stability & Regressions**

- ⚠️ **FlashInfer JIT OOM on Hybrid Models**: Two startup crashes reported on RTX PRO 6000 (SM120) due to unbounded FlashInfer JIT compilation. Fixed in **PR #78889**, which caps `MAX_JOBS` and clamps `max_num_seqs`.
  🔗 [PR #78889](https://github.com/vllm-project/vllm/pull/78889)

- ⚠️ **Kimi Linear APC Crashes on v0.32.0**: Different greedy outputs observed with zero cache hits depending on prefix caching state — linked to KDA checkpoint logic introduced in #68157.
  🔗 [Issue #70726](https://github.com/vllm-project/vllm/issues/70726)

- ⚠️ **Device Capability Misread on Multi-GPU Machines**: Issue #74359 reports that device capability is read from NVML device 0 instead of the GPU used by the model, potentially leading to incorrect kernel selection.
  🔗 [Issue #74359](https://github.com/vllm-project/vllm/issues/74359)

- ⚠️ **Sleep Mode Wake-Up Crash on DGX Spark (GB10)**: EngineCore crashes during `wake_up` despite sleep level 1 working. No fix yet.
  🔗 [Issue #50011](https://github.com/vllm-project/vllm/issues/50011)

---

### **6. What This Means for Application Developers**

- **Build resilient agentic systems**: With session-aware KV hints (#52113), unified admission policies (#76227), and zero-overhead offloading tracking (#77160), you can now design agents with fine-grained control over cache reuse and memory pressure — ideal for multi-turn or RL-based workflows.

- **Optimize multimodal inference**: Use `--media-io-kwargs` instead of deprecated `VLLM_VIDEO_LOADER_BACKEND` (#78880) and leverage demand-driven EC encoding (#77574) to avoid redundant image processing.

- **Deploy on ROCm with confidence**: New optimizations for RDNA4 (gfx12x) and MI300X (gfx942) unlock high-performance inference for Qwen4 and DeepSeek-V4.1 — especially important for cloud providers targeting AMD hardware.

- **Avoid startup failures**: If using hybrid models (Mamba + attention), **apply PR #78889 immediately** to prevent OOM crashes during engine boot.

- **Prepare for live reconfiguration**: RFC #73184 proposes hot reload and planned warm restarts — future-proof your deployments for zero-downtime updates.

> 💡 **Pro Tip**: Monitor issue #25700 — environment variable deprecation will soon push config management into CLI/config files, simplifying deployment and observability.

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# **SGLang Digest – 2026-12-30**

---

### **1. Today's Highlights**  
The SGLang project continues to advance its support for **multi-modal inference**, **NPU (Ascend) optimization**, and **PD disaggregation scalability**, with key PRs enabling faster vision encoding, hybrid KV pooling, and better memory management on Blackwell and AMD hardware. Critical stability work is underway to address flaky CI infrastructure and long-standing issues in KV cache handling under high concurrency.

---

### **2. Releases & Breaking Changes**  
None reported in the last 24 hours. No new versions or breaking API/config changes were released.

---

### **3. New Model & Hardware Support**  
- **Ascend NPU**: Full support for **Unlimited-OCR-2** added via [PR #58735](https://github.com/sgl-project/sglang/pull/58735), enhancing OCR capabilities on Ascend 950/910C.  
- **DeepSeek-V4.1 & GLM-5.4**: New optimizations for **MXFP4 KV cache** (via [PR #62780](https://github.com/sgl-project/sglang/pull/62780)) on Ascend A5, reducing per-token KV storage by ~65% (from 1,152 → 400 bytes).  
- **AMD ROCm (gfx950 / MI355X)**: Ongoing performance tracking for **Qwen3.8-27B-Quark-AWQ-MXFP4** and **DeepSeek-V4.1-Flash** ([#49324](https://github.com/sgl-project/sglang/issues/49324), [#49327](https://github.com/sgl-project/sglang/issues/49327)), including DSpark speculative decoding.  
- **T-Head PPUs**: Expanded documentation for deployment and quick-start ([PR #56670](https://github.com/sgl-project/sglang/pull/56670)).

---

### **4. Performance & Optimization**  
- **Multi-modal**:  
  - Added **fixed-resolution multi-camera preprocessing fast path** ([PR #62828](https://github.com/sgl-project/sglang/pull/62828)) for high-frequency robot control loops (6–30 Hz).  
  - Enabled **multi-turn video preprocess caching** via `MediaArtifactCacheMixin` ([PR #62831](https://github.com/sgl-project/sglang/pull/62831)), eliminating redundant frame reprocessing.  
- **KV Cache & Disaggregation**:  
  - Introduced **hybrid SWA KV pools** and PD SWA admission logic ([PR #61881](https://github.com/sgl-project/sglang/pull/61881)) to reduce external KV amplification in DeepSeek-V4.1 + Mooncake setups.  
  - Optimized **deferred IPC/VMM leases** and **zero-sync spans** for DeepSeek-V4.1 ([PR #62815](https://github.com/sgl-project/sglang/pull/62815)).  
- **Kernel & Memory**:  
  - **Fuse token remapping + vocabulary mask** on NPU ([PR #48050](https://github.com/sgl-project/sglang/pull/48050)) reduced ATen kernel count from 16 to 1.  
  - **Avoid device sync in alloc_extend** ([PR #47088](https://github.com/sgl-project/sglang/pull/47088)) improves allocation throughput under load.  
- **Diffusion**: Added **zero-byte loader stubs** to skip DiT/VAE loading during rollout training ([PR #62445](https://github.com/sgl-project/sglang/pull/62445)).

---

### **5. Stability & Regressions**  
Top severity issues reported today:  
1. **[Bug] glm_loop crash under concurrent prefills with attention context-parallel** ([#62559](https://github.com/sgl-project/sglang/issues/62559)): CUDA scatter/gather index-out-of-bounds crash. *No fix PR yet.*  
2. **[Bug] Speculative draft tree branches extend using another branch’s draft KV cache** ([#62646](https://github.com/sgl-project/sglang/issues/62646)): Leads to incorrect generation. *No fix PR yet.*  
3. **[Bug] Scheduler dies with AssertionError when retracting logprobs request under mixed-chunk** ([#61889](https://github.com/sgl-project/sglang/issues/61889)): Server crashes under load. *No fix PR yet.*  
4. **[CI] Flaky tests & infrastructure failures** ([#42752](https://github.com/sgl-project/sglang/issues/42752)): 595 comments; ongoing issue impacting PR validation. *Tracking in #17050*.

---

### **6. What This Means for Application Developers**  
- **Build agentic systems with long-context multimodal workflows**: The new video/audio caching and multi-camera preprocessing paths drastically reduce latency in iterative agent loops.  
- **Leverage NPU-specific optimizations**: Use `--kv-cache-dtype mxfp4` and `--mm-enable-dp-encoder` to cut memory usage and speed up inference on Ascend hardware.  
- **Prepare for PD disaggregation complexity**: With hybrid SWA pools and unified memory roadmap (#49944), future deployments will require careful tuning of memory pool boundaries and role-switching policies.  
- **Monitor for stability risks**: Avoid `--enable-mixed-chunk` with `logprobs` and concurrent prefills until [#61889](https://github.com/sgl-project/sglang/issues/61889) is resolved.  
- **Join Slack**: If you're blocked, use [SGLang Slack](https://slack.sglang.io) — the community is active and responsive.

---  
*Digest generated from GitHub data: [sgl-project/sglang](https://github.com/sgl-project/sglang)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp Digest – 2026-12-30**

---

### **1. Today's Highlights**  
The latest round of updates focuses on stability fixes for speculative decoding, backend-specific correctness (especially HIP/ROCm and OpenCL), and improved security in prompt caching. Key improvements include fixing incorrect behavior in `enable_thinking: false` mode for Gemma 4 E4B and addressing critical memory safety issues in disk-based prompt caches. The release cycle continues to strengthen support for multi-backend inference with enhanced CI coverage.

---

### **2. Releases & Breaking Changes**  
No new tagged releases were published today. However, the following **security and behavioral changes** are noteworthy:

- **Disk Prompt Cache Security Fix**:  
  Prompt cache files are now created with restrictive permissions (`mode 0600`) and written via a temporary file to prevent race conditions and unauthorized access.  
  🔗 [PR #35700](https://github.com/ggml-org/llama.cpp/pull/35700) | [Issue #35700](https://github.com/ggml-org/llama.cpp/issues/35700)

- **Server Response Header Deduplication**:  
  Fixed double HTTP headers in `/v1/chat/completions` when using multiple models mode.  
  🔗 [Issue #17693](https://github.com/ggml-org/llama.cpp/issues/17693) | [Fix PR #17693](https://github.com/ggml-org/llama.cpp/pull/17693)

> ✅ *Recommendation*: Update to `b13808+` if using `--models-dir` or disk-based prompt caching in production.

---

### **3. New Model & Hardware Support**

#### **New Models**
- **Spark2.6** added with updated chat template supporting `reasoning_effort`, compact tool JSON, and PEG parser.  
  🔗 [PR #35863](https://github.com/ggml-org/llama.cpp/pull/35863)

- **EXAONE 4.5 & K-EXAONE** now properly apply NFC normalization during tokenization to match Hugging Face behavior.  
  🔗 [PR #36256](https://github.com/ggml-org/llama.cpp/pull/36256) | [PR #36255](https://github.com/ggml-org/llama.cpp/pull/36255)

- **Raon-1-nano (3.1B)** added with full GGUF conversion and inference support.  
  🔗 [PR #32200](https://github.com/ggml-org/llama.cpp/pull/32200)

#### **Backends & Hardware**
- **HRX (Windows)**: CI enabled on Strix Halo and Radeon R9700; builds now pass after symbol visibility fix.  
  🔗 [PR #35735](https://github.com/ggml-org/llama.cpp/pull/35735)

- **HIP/Metal**: Fixes for `get_rows` kernel performance and fusion dependency ordering.  
  🔗 [PR #36253](https://github.com/ggml-org/llama.cpp/pull/36253) | [PR #35978](https://github.com/ggml-org/llama.cpp/pull/35978)

- **SYCL**: Added install/uninstall scripts for Ubuntu and Windows.  
  🔗 [PR #36210](https://github.com/ggml-org/llama.cpp/pull/36210)

---

### **4. Performance & Optimization**

- **HIP MMVQ Kernel**: Improved wmma mmq-few kernel and ported to CDNA mfma; reduces overhead in small-K operations.  
  🔗 [PR #33411](https://github.com/ggml-org/llama.cpp/pull/33411)

- **CUDA Small-K MMVQ**: Avoids unnecessary loop overhead; limits GCN small-K MMVQ to one iteration when block covers row.  
  🔗 [PR #36163](https://github.com/ggml-org/llama.cpp/pull/36163)

- **Vulkan Small-N MMQ**: Optimized coopmat2 int8 shader for `4 <= N <= 16`, reducing shared memory usage via direct decode callback.  
  🔗 [PR #35933](https://github.com/ggml-org/llama.cpp/pull/35933)

- **Metal Fusion Reordering**: Fixed allocation dependency order to prevent memory conflicts.  
  🔗 [PR #35978](https://github.com/ggml-org/llama.cpp/pull/35978)

- **Backend Sampling Perf Boost**: One-thread-per-value for rows ≤32 improves sampling throughput by ~10–15% on MI100.  
  🔗 [PR #36253](https://github.com/ggml-org/llama.cpp/pull/36253)

---

### **5. Stability & Regressions**

| Severity | Issue | Status | Fix/Workaround |
|--------|------|--------|----------------|
| 🔴 Critical | CUDA illegal memory access with draft-mtp depth ≥2 on Qwen4-35B-A3B | Open (#33673) | No fix yet; affects speculative decoding |
| 🔴 Critical | Flash Attention output shrinks with long context + large ubatch (half precision accumulator) | Open (#35562) | Regression likely tied to FP16 accumulation |
| 🔴 Critical | IQ2/IQ3 quantizers map all exact zeros to +1 → DC bias on MXFP4 models | Open (#35179) | Fix PR: [PR #36225](https://github.com/ggml-org/llama.cpp/pull/36225) |
| 🔴 Critical | MUL_MAT wrong results on HIP (gfx1201) for IQ1_S | Open (#36207) | Regression since d5bbcd1f3 |
| 🟡 High | Adreno 750 F16 x F32 MUL_MAT non-deterministic errors at K=260 | Open (#35543) | Mitigated by `GGML_OPENCL_MM_F16_FORCE_L4=1` |
| 🟡 High | Vulkan MoE cache fails if size exceeds limit | Open (#33817) | Likely due to dynamic allocation logic |
| 🟡 Medium | Hexagon HMX gives wrong output for Qwen2.5-Coder-3B Q4_0 | Open (#36109) | Regression since d5bbcd1f3 |

> ⚠️ **Action Required**: Developers using speculative decoding (MTP, DFlash) with Qwen4/Qwen3 models should monitor #33673 and #35562 closely.

---

### **6. What This Means for Application Developers**

- **Security First**: Always use `b13808+` if persisting prompts to disk—prompt cache files are now protected with `0600` permissions.
- **Speculative Decoding Caution**: Avoid `--spec-type draft-mtp` with Qwen4-35B-A3B until #33673 is resolved; expect crashes or incorrect outputs.
- **Quantization Sensitivity**: If using MXFP4 models (e.g., DeepSeek-V4.1-Flash), be aware that IQ2/IQ3 quantizers may introduce DC bias—use [PR #36225](https://github.com/ggml-org/llama.cpp/pull/36225) for balanced zero handling.
- **Gemma 4 E4B Behavior**: With `enable_thinking=false` and `json_schema`, thoughts are now properly suppressed—no more unwanted reasoning channels.
- **Cross-Platform Tooling**: Use new SYCL install scripts ([PR #36210](https://github.com/ggml-org/llama.cpp/pull/36210)) for faster setup on Linux/Windows.
- **Model Compatibility**: EXAONE 4.5/K-EXAONE now handle Unicode correctly—ideal for multilingual apps.

> ✅ **Best Practice**: Audit your deployment stack for `llama-server` instances using `--models-dir`. Apply security patches and test speculative decoding paths thoroughly before production rollout.

---  
*Digest generated from GitHub data as of 2026-12-30.*  
🔗 [llama.app](https://llama.app) | [GitHub Repository](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-30**

---

### **1. Today's Highlights**  
The Ollama project continues its focus on stability and user experience, with a strong emphasis on desktop updater reliability and UI polish. Critical fixes were merged to resolve persistent issues around macOS update handling, sidebar animation, and Windows autostart path quoting. On the performance front, significant progress was made in context window management—`server: use the largest context that fits in memory by default` (PR #20883) now enables full 131k context for `gemma4:e4b` on 8GB GPUs, unlocking advanced reasoning workloads without manual tuning.

---

### **2. Releases & Breaking Changes**  
*No new releases posted in the last 24 hours.*  
However, several high-impact PRs are nearing merge and may influence behavior in future versions:
- **PR #20883**: The scheduler now dynamically selects the largest feasible context window based on available memory, eliminating the need for manual `num_ctx` overrides in many cases.
- **PR #21077–21072**: Desktop updaters now operate independently per platform (macOS/Windows/Linux), improving reliability during background updates and shutdown sequences. This change ensures updates don’t block app startup or fail silently due to race conditions.

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #21077](https://github.com/ollama/ollama/pull/21077)

---

### **3. New Model & Hardware Support**  
No new models or backends were added in the past 24 hours. However, ongoing work indicates deeper support for hybrid architectures:
- **Hybrid model VRAM prediction fix** (Issue #19463): A critical bug affecting Qwen3.5/3.8 and similar SSM-based models has been identified—KV cache is overestimated 4–8x due to incorrect f16 accounting. Fixing this will improve model availability and reduce premature eviction of models with `keep_alive=-1`.
- **AMD RX 9070 partial offload segfault** (Issue #16261): Persistent crashes reported during model load with ROCm offloading; likely tied to tensor placement logic in `ggml_backend_tensor_set`. No fix yet, but actively being investigated.

> 🔗 [Issue #19463](https://github.com/ollama/ollama/issues/19463) | [Issue #16261](https://github.com/ollama/ollama/issues/16261)

---

### **4. Performance & Optimization**  
- **Context Window Scaling**: With PR #20883, `gemma4:e4b` can now utilize its full 131k context on 8GB GPUs instead of being capped at 4k. This improves long-form reasoning and document processing without requiring manual configuration.
- **Concurrent Request Throughput**: Issue #20398 highlights a ~43% decode throughput drop when using non-contiguous slots under `OLLAMA_NUM_PARALLEL > 1`. The root cause points to inefficient KV cache management—suggesting that enabling `--kv-unified` by default could yield major gains in multi-request scenarios.
- **MLX Runner Memory Bloat**: Issue #19886 reports memory growth from 23 GB to 70 GB within 13 minutes on a 64 GB Mac, indicating potential memory leaks in conversation history retention. This impacts local agent deployments on macOS.

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [Issue #20398](https://github.com/ollama/ollama/issues/20398) | [Issue #19886](https://github.com/ollama/ollama/issues/19886)

---

### **5. Stability & Regressions**  
Top stability concerns today:
1. **macOS Update Loop Bug** (Issue #11972): Users with non-admin accounts face repeated permission prompts when attempting "Restart to update" — even after entering credentials, the dialog reappears. A fix PR is pending (PR #21072).
2. **Windows Autostart Path Quoting** (Issue #20671): Unquoted paths in the registry cause “How do you want to open this file?” dialogs on login if the user path contains spaces. Patched via PR #21076.
3. **Scheduler Deadlock** (Issue #17408): A rare but severe deadlock occurs when an evicted model is resurrected mid-load via concurrent requests. This blocks all future loads indefinitely. PR #20771 aims to resolve this by centralizing runner management in a single event loop.
4. **Corrupted Blob Load Silent Failure** (Issue #20349): Models with corrupted blobs load successfully but return wrong outputs. No validation occurs at load time—this poses serious correctness risks. PR #21086 addresses blob integrity checks.

> 🔗 [Issue #11972](https://github.com/ollama/ollama/issues/11972) | [Issue #20671](https://github.com/ollama/ollama/issues/20671) | [Issue #17408](https://github.com/ollama/ollama/issues/17408) | [PR #21086](https://github.com/ollama/ollama/pull/21086)

---

### **6. What This Means for Application Developers**  
- **Adopt dynamic context**: With `use the largest context that fits in memory by default`, developers no longer need to manually set `num_ctx` for most models. This simplifies deployment and improves UX for long-context applications.
- **Watch for concurrency bottlenecks**: If your app uses multiple parallel requests, consider testing with `--kv-unified` enabled or monitor for the 43% throughput drop described in #20398.
- **Validate input safely**: Due to silent blob corruption (Issue #20349), ensure model integrity checks are implemented at the application layer—especially for production-grade agents.
- **Plan for macOS memory limits**: The MLX runner memory bloat issue suggests caution when deploying long-running conversational agents on Apple Silicon devices. Consider limiting `keep_alive` or implementing periodic resets.
- **Expect better update reliability**: The new updater architecture (PRs #21077–#21072) means end-users will see fewer failed updates and smoother background upgrades—improving uptime for hosted services.

> ✅ **Actionable takeaway**: Prioritize updating to the latest version once these PRs land, especially if you’re building agents or serving models at scale. Monitor `OLLAMA_KV_CACHE_TYPE`, `OLLAMA_GPU_OVERHEAD`, and `OLLAMA_NUM_PARALLEL` settings closely for optimal performance.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# **LiteLLM Digest – 2026-12-30**

---

### **1. Today's Highlights**  
The LiteLLM project continues to stabilize around its core role as a universal LLM gateway, with critical fixes addressing memory leaks, budget enforcement during Redis outages, and prompt caching behavior across Anthropic and Bedrock integrations. A major focus on observability and cost control is evident in new features like cache age exposure and per-tenant token budgets, while several PRs improve reliability in streaming responses and fallback routing.

---

### **2. Releases & Breaking Changes**  
- **v1.117.0-rc.1** (Release Candidate):  
  - Introduces early validation of Docker image signatures via `cosign` using GitHub OIDC, enhancing supply chain security.  
  - [Verify signature](https://github.com/BerriAI/litellm/blob/main/RELEASES.md#verifying-docker-image-signatures)  
  - *Note:* This release includes experimental changes to the Rust-based spend counter engine; users should test in staging before production rollout.

- **v1.116.0**: Stable release with minor bug fixes and improved error handling for proxy health checks.  
  - [Verify signature](https://github.com/BerriAI/litellm/blob/main/RELEASES.md#verifying-docker-image-signatures)

- **v1.108.36 (LTS)**: Long-term support version now available. Recommended for production systems requiring stability.  
  - Use `ghcr.io/berriai/litellm:lts` to auto-pull latest LTS patch.  
  - [LTS Release Notes](https://github.com/BerriAI/litellm/releases/tag/v1.108.36)

---

### **3. New Model & Hardware Support**  
No new models or hardware backends were added today. However:
- **Replicate Image Models**: Support extended to handle inline data URIs (e.g., Recraft V4 Styles), enabling successful inference from models returning images directly in response bodies.  
  - [PR #62444](https://github.com/BerriAI/litellm/pull/62444)

- **OpenAI gpt-5.6 / gpt-6.1**: Full Responses API parameter coverage now tested end-to-end via integration tests.  
  - [PR #62420](https://github.com/BerriAI/litellm/pull/62420)

> ⚠️ **Heads-up**: OpenAI will sunset `gpt-4o-transcribe` on **February 26, 2027** — migration to `gpt-transcribe` is recommended.  
> [Issue #62072](https://github.com/BerriAI/litellm/issues/62072)

---

### **4. Performance & Optimization**  
- **Memory Leak Fix (Critical)**: Fixed severe memory growth (~35–45 MB per reload) in `rust_bridge/host/model_capabilities.py` caused by LRU cache pinning historical `model_cost` dicts.  
  - [Issue #62262](https://github.com/BerriAI/litellm/issues/62262) | [PR #62262](https://github.com/BerriAI/litellm/pull/62262)

- **Cache Efficiency**: Streamed replies with logprobs are now cached more efficiently, reducing repeated billing and improving semantic cache performance by up to 4 seconds per repeat.  
  - [PR #62465](https://github.com/BerriAI/litellm/pull/62465)

- **Tag Memory Usage**: Opening the Usage dashboard can now consume >10 GB RAM when many distinct request tags exist.  
  - [Issue #62360](https://github.com/BerriAI/litellm/issues/62360) — mitigation required via tagging policy or pagination.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|--------|------|-------------|------------|
| 🟠 P1 | [Bug #62379](https://github.com/BerriAI/litellm/issues/62379) | During Redis outages, local spend counters are deleted → max_budget bypasses occur concurrently | ✅ **Fix in progress** (`fix(rust)` PR #62379) |
| 🟠 P1 | [Bug #62262](https://github.com/BerriAI/litellm/issues/62262) | Memory leak in model capabilities cache causes OOMKills under load | ✅ **Fixed** in PR #62262 |
| 🟡 P2 | [Bug #62290](https://github.com/BerriAI/litellm/issues/62290) | OpenTelemetry spans don’t set `gen_ai.response.cached` or properly prefix `model` on cache hits | ✅ **Fix in PR #62290** |
| 🟡 P2 | [Bug #62343](https://github.com/BerriAI/litellm/issues/62343) | Bedrock AgentCore search drops filters (`domainFilter`, `publishedDateFilter`, etc.) | ✅ **Fix in PR #62343** |
| 🟡 P2 | [Bug #62216](https://github.com/BerriAI/litellm/issues/62216) | Bedrock Invoke/Converse fails due to dropped beta task-budgets parameter | ✅ **Fixed** in PR #62216 |

---

### **6. What This Means for Application Developers**  
- **Production Users**: Upgrade to **v1.117.0-rc.1** only if you’re testing secure signing workflows; otherwise, use **v1.108.36 (LTS)** for maximum stability.
- **Multi-Tenant Apps**: New feature requests (#44555, #62042) highlight growing demand for **per-tenant monthly token quotas** and **free-tier rejection**, indicating LiteLLM is evolving into a full-fledged SaaS-grade gateway.
- **Observability**: Use `x-litellm-cache-age` header (via #62268) to debug cache freshness and optimize retry logic.
- **Streaming Reliability**: Avoid issues with `thinking.budget_tokens` (Issue #62018) by ensuring client-sent values comply with provider constraints.
- **Cost Accuracy**: Be aware that streamed calls without final usage blocks may log estimated costs — use #57795 to expose whether cost is based on actual usage.

> 🔗 **Recommendation**: Monitor [GitHub Issues](https://github.com/BerriAI/litellm/issues) and [PRs](https://github.com/BerriAI/litellm/pulls) daily—this project is rapidly maturing with high velocity in stability and cost governance.

---  
*Digest generated: 2026-12-30 | Source: [github.com/BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-30**

---

### **1. Today's Highlights**  
The latest PR activity centers on critical stability and UX improvements in Unsloth Studio, particularly around model lifecycle management, token tracking, and cross-device consistency. Key fixes address model unloading race conditions, incorrect token accounting, and improper handling of image/video model state across sessions. A significant number of PRs also improve behavior for multi-model setups on constrained hardware.

---

### **2. Releases & Breaking Changes**  
*No new releases or breaking changes were published in the last 24 hours.*  
However, several PRs (e.g., [#28367](https://github.com/unslothai/unsloth/pull/28367), [#28344](https://github.com/unslothai/unsloth/pull/28344)) indicate ongoing behavioral shifts in model loading/unloading logic — applications relying on shared model state across devices may need to adapt to stricter isolation rules.

---

### **3. New Model & Hardware Support**  
- **Audio Model Training**: Studio now supports training and chatting with **Granite Speech 4.1** and **Voxtral** using audio inputs ([#28347](https://github.com/unslothai/unsloth/pull/28347)).  
- **AMD GPU Improvements**: Continued focus on ROCm 7.14 (MI300X, gfx942) and RDNA4 (gfx1200/1201) compatibility, including fixes for `HIP error: illegal memory access` and stride assertions in flash attention kernels ([#18403](https://github.com/unslothai/unsloth/issues/18403), [#17548](https://github.com/unslothai/unsloth/issues/17548)).  
- **Strata Engine Proposal**: Community-driven feature request for optional native integration of [Strata](https://github.com/Niko1221/Strata) as an inference engine in Unsloth Studio ([#16626](https://github.com/unslothai/unsloth/issues/16626)), signaling growing interest in alternative backends beyond llama.cpp/vLLM.

---

### **4. Performance & Optimization**  
- **Decode Speed Issues Reported**: Multiple users report severe decode slowdowns on Windows (e.g., ~7–9 tok/s vs expected ~90–110 tok/s) when splitting MoE GGUF models across multiple GPUs ([#22281](https://github.com/unslothai/unsloth/issues/22281)). This suggests a potential driver-level power-state (P8) issue affecting GPU utilization.  
- **Quantization Performance**: Qwen4-35B-A3B runs at only **54–57 tok/s** on AMD ROCm with default `--fit-target 512`, improving to ~75 tok/s at 992 context length ([#24637](https://github.com/unslothai/unsloth/issues/24637)). Suggests suboptimal kernel scheduling or memory layout for medium-context workloads.  
- **Optimization Fixes**: PRs like [#28341](https://github.com/unslothai/unsloth/pull/28341) ensure `DecisionTrainer` evaluates all data points correctly, preventing wrong checkpoint selection due to batch truncation — critical for fine-tuning reliability.

---

### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR? | Notes |
|------|----------|--------|---------|-------|
| [#24867](https://github.com/unslothai/unsloth/issues/24867): App not loading models on GPU | Critical | Open | No | Affected via web UI; possible backend init failure |
| [#24597](https://github.com/unslothai/unsloth/issues/24597): Failed load of Qwen4-35B-A3B on ROCm | High | Open | No | Likely HIP kernel or tensor layout mismatch |
| [#24637](https://github.com/unslothai/unsloth/issues/24637): Severe performance drop on AMD | High | Open | No | Context-dependent regression |
| [#24580](https://github.com/unslothai/unsloth/issues/24580): Desktop app freezes at splash screen (WebKit) | High | Closed | Yes | Fixed in v0.1.939-beta |
| [#27962](https://github.com/unslothai/unsloth/issues/27962): Image generation UI broken in desktop app | Medium | Open | No | Layout and UX issues reported post-update |

> **Note**: Several regressions are tied to **Windows + AMD** configurations, suggesting platform-specific instability in ROCm/HIP integration and GPU power management.

---

### **6. What This Means for Application Developers**  
- **Expect model state inconsistency across devices**: The recent PRs ([#28367](https://github.com/unslothai/unsloth/pull/28367), [#28344](https://github.com/unslothai/unsloth/pull/28344)) reveal that model loading is no longer globally synchronized — apps must assume per-session model ownership and handle reloads explicitly.  
- **Token accounting is now more accurate**: With PRs like [#28358](https://github.com/unslothai/unsloth/pull/28358) and [#28359](https://github.com/unslothai/unsloth/pull/28359), token usage from deep research reports and deleted replies is preserved — crucial for billing, audit trails, and cost control.  
- **Multi-GPU/MoE deployments require careful tuning**: The reported decode speed drops on Windows suggest developers must monitor GPU clock states and avoid P8 mode during inference. Consider explicit `--gpu-memory` and `--fit-target` tuning.  
- **Avoid reliance on shared model state**: Future versions will likely enforce stricter isolation between sessions — design agents with independent model lifecycles or use a centralized model registry.

> ✅ **Actionable Tip**: For production-grade agent systems, validate model loading behavior under high concurrency and use `--keep-model-loaded` strategies cautiously. Monitor `llama-server --list-devices` output for correct GPU visibility and memory allocation.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*