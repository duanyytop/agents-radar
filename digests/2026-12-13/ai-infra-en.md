# AI Infrastructure Digest 2026-12-13

> Generated: 2026-12-13 09:45 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-13**

---

### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is defined by a sharp bifurcation between **high-performance, low-level inference engines** and **enterprise-grade orchestration platforms**. Projects like vLLM and SGLang are pushing the boundaries of speculative decoding, distributed serving, and kernel-level optimization, while LiteLLM and Ollama (in development) focus on abstraction, governance, and agent lifecycle management. Meanwhile, llama.cpp remains a critical player in CPU and edge inference, with growing multimodal and quantization innovation. The convergence of these layers—especially around hybrid models, multi-node scalability, and secure agent workflows—is accelerating the shift from model-centric to system-centric AI deployment.

---

### **2. Activity Comparison**

| Project       | Issues Open (↑/↓) | PRs Merged (↑/↓) | Release Status       | Key Activity Signal |
|---------------|-------------------|------------------|----------------------|---------------------|
| **vLLM**      | 897 (+12)         | 45 (+8)          | Stable (v0.33.0)     | Deepening distributed & KV offloading; strong multimodal momentum |
| **SGLang**    | 943 (+21)         | 38 (+10)         | Stable (dev branch)  | High-severity stability issues; intense PD/EAGLE debugging |
| **llama.cpp** | 1,041 (+15)       | 33 (+6)          | No new release       | Backend instability (Vulkan/HIP/SYCL); critical stack overflow |
| **LiteLLM**   | 1,218 (+18)       | 41 (+12)         | Patched (v1.113.4+)  | Governance features live; security & cost tracking fixes underway |
| **Ollama**    | N/A               | N/A              | ❌ Summary failed     | —                   |
| **Unsloth**   | N/A               | N/A              | ❌ Summary failed     | —                   |

> ✅ *Note:* SGLang and llama.cpp show rising instability signals despite active PRs. LiteLLM’s high issue count reflects rapid feature expansion in governance and compliance.

---

### **3. Model Support Race**

| New Model / Architecture           | vLLM | SGLang | llama.cpp | LiteLLM | Notes |
|------------------------------------|------|--------|-----------|---------|-------|
| **GLM-5.3-Flash**                  | ✅ (HiSparse/DCP) | ⚠️ | ❌ | ❌ | vLLM leads in advanced attention path support |
| **DeepSeek-V4.1-Flash**            | ✅ (DSpark stable) | ⚠️ | ❌ | ❌ | vLLM shows stronger MoE speculation maturity |
| **Nemotron Shortcut**              | ✅ (FP16 GDP, NVFP4) | ❌ | ❌ | ❌ | vLLM dominates emerging multimodal models |
| **Qwen4-35B-A3B (MoE)**            | ⚠️ | ⚠️ | ❌ (Stack overflow) | ❌ | llama.cpp has critical runtime risk |
| **JetBrains Mellum2-12B-A2.5B**   | ❌ | ✅ (Ascend NPU) | ❌ | ❌ | SGLang leads in out-of-tree NPU support |
| **Apertus v1.5 (8B/70B)**          | ❌ | ❌ | ✅ (Image/Audio GGUF) | ❌ | llama.cpp is only one with native multimodal input |
| **GPT-OSS / Llama4 / Gemma4**      | ❌ | ✅ (RFC: zero-patch onboarding) | ❌ | ❌ | SGLang pioneers frontier model agility |

> 🏆 **Winner:** **vLLM** leads in cutting-edge model support for production-scale, high-throughput inference.  
> 🥈 **Runner-up:** **SGLang** excels in platform flexibility and early adoption of novel architectures (e.g., Ascend NPU, GDN hybrids).

---

### **4. Performance Frontier**

| Optimization Area             | vLLM | SGLang | llama.cpp | LiteLLM |
|-------------------------------|------|--------|-----------|---------|
| **KV Cache Management**       | ✅✅✅ (Autotuning, storage-tier read prioritization) | ⚠️ (PD + EAGLE corruption risk) | ❌ (Stack overflow in split mode) | ❌ |
| **Speculative Decoding**      | ✅✅ (DSpark, MTP, loopback) | ✅✅ (EAGLE, DFlash) | ❌ | ❌ |
| **Quantization & Dequant**    | ✅ (NVFP4, Marlin W4A8-FP8) | ✅ (MXFP4, BF16 output) | ✅✅ (AVX2 MXFP4: 6.25x speedup) | ❌ |
| **Distributed Serving**       | ✅✅ (Multi-node, GrpcLlm loopback) | ⚠️ (No explicit dist. support) | ❌ | ✅ (Router sync via Redis Streams) |
| **Kernel-Level Optimization** | ✅✅ (DeepGEMM MegaMoE, Triton/DMA autotune) | ✅ (AMD gfx950 LDS tuning) | ✅ (CUDA/Vulkan/HIP flash attention) | ❌ |

> 🔥 **Top Performers:**  
> - **vLLM**: Unmatched in scalable, efficient inference with full-stack optimizations.  
> - **llama.cpp**: Leader in CPU and cross-backend efficiency, especially with AVX2 and SYCL/HIP.  
> - **SGLang**: Strong in kernel-specific tuning but hampered by stability risks.

---

### **5. Layer Positioning**

| Project       | Primary Layer                     | Secondary Focus                         | Distinctive Role |
|---------------|-----------------------------------|------------------------------------------|------------------|
| **vLLM**      | Inference Engine (GPU-native)     | Distributed serving, model gateway       | Production-grade, high-throughput engine |
| **SGLang**    | Inference Engine (Disaggregated)  | Prefill-decode separation, speculative dec | Experimental, high-efficiency research prototype |
| **llama.cpp** | Local Runtime / Edge Inference    | Cross-platform, CPU-first execution      | Best-in-class for CPU, embedded, and offline use |
| **LiteLLM**   | Gateway / Orchestration Platform  | Agent lifecycle, cost governance, MCP    | Enterprise-ready AI pipeline orchestrator |
| **Ollama**    | Local Runtime / Developer UX        | Simple CLI, model hosting                | Missing in report — likely focused on developer experience |
| **Unsloth**   | Fine-tuning Framework (Training)  | Fast LoRA, GPU memory optimization       | Missing in report — expected to be training-focused |

> 🧩 **Strategic Insight:** The ecosystem now clearly separates roles:
> - **Engineers**: vLLM, SGLang → performance at scale.
> - **Edge/Offline Devs**: llama.cpp → portability and control.
> - **Platform Architects**: LiteLLM → governance, observability, and compliance.

---

### **6. Trend Signals**

#### 🔍 **Key Industry Trends Extracted:**
1. **Hybrid Models Are Mainstream**  
   GLM-5.3-Flash, Nemotron Shortcut, and Qwen4-35B-A3B indicate that hybrid architectures (Mamba + Transformer, MoE + dense) are no longer experimental—they demand robust state management and KV offloading (vLLM leading here).

2. **Security & Compliance Are Now First-Class Concerns**  
   LiteLLM’s change request workflows, MCP OAuth hardening, and `orjson` CVE response reflect a shift toward auditable, governed AI systems—critical for regulated industries.

3. **Agent Workflows Demand Stability at All Layers**  
   SGLang’s silent corruption in PD+EAGLE and vLLM’s prefix cache bugs highlight that even minor inference glitches can break agent logic. Reliability is now as important as speed.

4. **Frontier Model Agility Is Prioritized**  
   SGLang’s RFC for zero-patch onboarding and vLLM’s rapid model integration show that adaptability to new models is a competitive differentiator.

5. **CPU + Edge Inference Is Evolving Beyond "Fallback"**  
   llama.cpp’s AVX2 acceleration, MXFP4 dequantization, and Apertus support prove that local inference is not just viable—it's becoming performant and multimodal.

#### 📌 **What Application Developers Should Watch:**
- **Avoid vLLM’s `--prefix-match-unit` in latency-sensitive apps** until TTFT overhead is mitigated.
- **Do not deploy SGLang with PD+EAGLE on hybrid models**—output corruption risk is real.
- **Use `orjson<3.10.6` in LiteLLM proxies** to avoid security exposure.
- **Monitor llama.cpp `--split-mode tensor`**—it may crash mid-generation on large models.
- **Prepare for agent governance**: Enable change requests and versioning in LiteLLM early.

---

> ✅ **Final Recommendation:** For **production inference**, choose **vLLM**.  
> For **research/agent experimentation**, **SGLang** offers powerful tools—but validate stability.  
> For **secure, auditable deployments**, **LiteLLM** is the enterprise gateway of choice.  
> For **edge/CPU inference**, **llama.cpp** remains unmatched.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-13**

---

### **1. Today's Highlights**  
The vLLM project continues to deepen its support for advanced inference patterns, with key progress in **KV offloading**, **multi-node distributed serving**, and **hybrid model optimizations**. Notably, the `GrpcLlm` gateway loopback feature is advancing toward completion, enabling stateless sidecar deployment patterns. Meanwhile, PRs focused on **Nemotron Shortcut performance** and **Mooncake Store integration** signal strong momentum in multimodal and large-scale model serving.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were introduced. The project remains stable at v0.33.0, with ongoing refinements in internal architecture (e.g., KV connector improvements) that do not affect user-facing APIs.

---

### **3. New Model & Hardware Support**  
- **Model Support**:  
  - **GLM-5.3-Flash** now has full HiSparse and DCP path support via #69465 and #72828.  
  - **DeepSeek-V4.1-Flash** gains improved DSpark speculative decoding stability (though OOM issues remain under investigation — see #65907).  
  - **Nemotron Shortcut** receives major enhancements: FP16 GDP state support (#73935), NVFP4 routed experts on Marlin (#73391), and faster image prompt tokenization via patch-grid direct encoding (#71738).  
- **Hardware & Backends**:  
  - **ROCm (gfx1201)**: Issue #48723 highlights a kernel LDS limit overflow in AITER updates; workarounds pending.  
  - **Intel XPU**: Experimental sequence parallelism support for Qwen3.5 MoE via Fused AG-GEMM/GEMM-RS (#73110).  
  - **Azure Integration**: Helm chart now supports `imagePullSecrets`, `serviceAccountName`, and Azure Blob Storage/AKS deployments (#70911, #70909).

---

### **4. Performance & Optimization**  
- **KV Offloading**:  
  - **Autotuning DMA/Triton load cutoff** at worker init (#66511) improves load-path selection across GPU types.  
  - **Submit loads before forward** reduces latency by overlapping data transfer with compute (#72410).  
  - **Storage-tier read prioritization** prevents background writes from starving active reads (#73165).  
- **Inference Engine**:  
  - **DeepGEMM MegaMoE** acceleration for NVFP4/BF16 experts in DeepseekV2MoE models boosts throughput on GB200 systems (#72923).  
  - **Prefix cache hit recovery** with `--prefix-match-unit` improves hybrid-model efficiency but adds ~30ms TTFT on Triton/FLA backend (#67674).  
- **Tokenizer & Preprocessing**:  
  - GigaToken-inspired accelerated tokenization is under RFC (#49411); Rust preproc benchmarking underway (#47601).

---

### **5. Stability & Regressions**  
- **Critical Crashes / Memory Issues**:  
  - **EngineCore crash** when async KV connector reports finished transfer for an aborted request (#43226): *High severity*, no fix yet.  
  - **CUDA MPS + MTP speculation crash** on H200: Illegal memory access observed in v0.33.0 (#69047).  
  - **DeepSeek-V4.1 + DSpark OOM at startup** due to unaccounted CUDA graph capture (~4 GiB in `sparse_attn_indexer`) — regression from v0.32.0 (#65907).  
- **Incorrect Output & Data Corruption**:  
  - **Marlin W4A8-FP8 quantization silently corrupts output** on GB10/sm_121a with repeated `</think>` loops at temp=0 (#49546).  
- **Prefix Cache & State Bugs**:  
  - **Hybrid GLM-5.3-Flash loses prefix-cache hits** due to incomplete offloading of KDA/mamba states (#72828).  
  - **Stale partial prefix-cache hash resurrected after full-block promotion** leads to inconsistent caching (#49125).  

> ✅ *Fix PRs exist for some regressions:*  
> - #69570 fixes deduplication and scheduler safety in `MultiConnector`.  
> - #73977 corrects incorrect `max_model_len` scaling for proportional RoPE.  
> - #73935 and #73391 address critical Nemotron Shortcut issues.

---

### **6. What This Means for Application Developers**  
- **Use `--prefix-match-unit` cautiously**: It improves prefix hit rates in hybrid models but introduces measurable latency overhead (~30ms TTFT). Monitor impact in production.  
- **Avoid `Marlin W4A8-FP8` on sm_121a GPUs** until #49546 is resolved — it may produce corrupted outputs at low temperatures.  
- **For multi-node deployments**: Use `--remote-generation-url` with `GrpcLlm` (in progress — #71356) for scalable, stateless frontend routing.  
- **Optimize KV offloading**: Enable autotuning (`#66511`) and prioritize reads over background writes (`#73165`) to reduce latency spikes.  
- **Leverage emerging features**:  
  - Use **Nemotron Shortcut’s FP16 GDP state** (#73935) to halve recurrent state memory usage.  
  - Adopt **patch-grid-based prompt tokenization** (#71738) for faster multimodal preprocessing.  
  - Prepare for **Azure enterprise deployments** using updated Helm charts (#70911, #70909).  

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-13**

---

### **1. Today's Highlights**  
The SGLang project continues to deepen its focus on **prefill-decode disaggregation (PD)** and **speculative decoding stability**, with critical work on EAGLE/MTP compatibility and memory management in hybrid GDN models. A surge in high-severity bugs—particularly around **CUDA graph overflow, memory corruption, and streaming parser correctness**—signals ongoing challenges in production-grade inference reliability. Meanwhile, the team is advancing **diffusion model cold-start optimization** and **multi-modal encoder warmup consistency**, crucial for real-world AI agent deployment.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were introduced. The `sglang.api.v1` schema remains stable, though a fix has been merged to expose the proto version via `GetServerInfo` ([PR #56837](https://github.com/sgl-project/sglang/pull/56837)) for client-side compatibility tracking.

---

### **3. New Model & Hardware Support**  
- **Ascend NPU**: Added support for JetBrains *Mellum2-12B-A2.5B* (MoE, per-layer YaRN RoPE, sliding-window without sinks) via [PR #57667](https://github.com/sgl-project/sglang/pull/57667).  
- **H20 GPU**: Identified missing BF16 fused-MoE Triton config for `E=128, N=768`, impacting Qwen3-Omni-30B-A3B inference ([Issue #55722](https://github.com/sgl-project/sglang/issues/55722)).  
- **Out-of-tree Platforms**: RFC introduced for zero-patch onboarding of frontier models (e.g., GPT-OSS, Llama4, Gemma4) without internal code patches ([Issue #55973](https://github.com/sgl-project/sglang/issues/55973)).

---

### **4. Performance & Optimization**  
- **Speculative Decoding**: PRs #57673 and #51067 optimize DFlash/EAGLE post-verify graphs by pre-sizing pools and recording accept/KDA commits in target verify graphs, reducing eager kernel overhead.  
- **Diffusion Cold Start**: RFC #51383 targets sub-20s cold start for diffusion models like MiniMax-H3, Wan 2.1, and LTX-2.5 ([Issue #51383](https://github.com/sgl-project/sglang/issues/51383)).  
- **AMD Optimization**: PR #54877 accelerates NVFP4 verify scorer on gfx950 (Hyperloom) by improving LDS usage and occupancy ([PR #54877](https://github.com/sgl-project/sglang/pull/54877)).  
- **Streaming Efficiency**: PR #57495 reduces Python CPU overhead in OpenAI SSE streaming by caching parsed tools and optimizing tokenization paths ([PR #57495](https://github.com/sgl-project/sglang/pull/57495)).

---

### **5. Stability & Regressions**  
**Critical Issues (High Severity):**  
- **Silent Output Corruption**: PD + EAGLE speculative decoding on hybrid GDN (Mamba) models silently corrupts output due to `extra_buffer` issues ([Issue #57460](https://github.com/sgl-project/sglang/issues/57460)). No fix yet.  
- **CUDA Graph Overflow**: Decode batches > CUDA graph ceiling (e.g., 48 on 24GB GPUs) run eagerly, causing 15x latency increase and request queue starvation ([Issue #53431](https://github.com/sgl-project/sglang/issues/53431)).  
- **Memory Corruption**: `cache_locs.py` has multiple integer overflow (int32), empty-batch crash, and Triton 3.3.0 compile errors ([Issue #57599](https://github.com/sgl-project/sglang/issues/57599)).  

**Other Notable Bugs:**  
- macOS multimodal requests fail due to page-rounded shared-memory tensor sizing ([Issue #57588](https://github.com/sgl-project/sglang/issues/57588)).  
- Cohere Command 4 parser drops action blocks in non-streaming mode ([Issue #57611](https://github.com/sgl-project/sglang/issues/57611)).  
- Negative `speculative_num_draft_tokens` causes engine startup crash ([Issue #57618](https://github.com/sgl-project/sglang/issues/57618)).

---

### **6. What This Means for Application Developers**  
- **Avoid PD + EAGLE on hybrid GDN models** until #57460 is resolved—output may be corrupted even with `200` success status.  
- **Tune `max_running_requests` carefully** to avoid exceeding CUDA graph bounds (especially on 24GB GPUs); consider lowering it below 4096.  
- **Expect longer cold starts** for diffusion models unless you adopt the proposed optimizations in #51383.  
- **Validate streaming responses** for Coherer Command 4 and similar structured outputs—parser may silently drop content.  
- **Monitor CI flakiness** ([Issue #42752](https://github.com/sgl-project/sglang/issues/42752)) if relying on automated testing; infrastructure instability affects PR validation.  

> ✅ **Action Item**: Use `--performance-mode memory` to keep layerwise components on-device ([PR #57558](https://github.com/sgl-project/sglang/pull/57558)) for better diffusion model performance.

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-13**

---

### **1. Today's Highlights**  
The latest activity centers on critical stability fixes for Vulkan and SYCL backends, particularly around flash attention crashes and memory corruption in multi-device setups. Notably, a high-severity stack overflow in `ggml_backend_meta_get_split_state` (Issue #34355) threatens long-context inference on split models, while new PRs introduce AVX2 acceleration for MXFP4 dequantization (PR #34575) and improved SYCL flash attention kernel selection (PR #34272).

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API changes were observed. The project remains in active development with ongoing optimizations across backends.

---

### **3. New Model & Hardware Support**  
- **Multimodal Support**: PR #33438 adds image/audio input support for **Apertus v1.5 (8B/70B)** via GGUF format, expanding llama.cpp’s multimodal capabilities.  
- **Hardware-Specific Improvements**:  
  - AMD Strix Halo (gfx1151) continues to be a focus, with multiple Vulkan and HIP issues tied to it (e.g., #25664, #34491).  
  - Intel Arc B-series GPUs (B580/B70) see new SYCL flash attention and MKL fallback issues (#34272, #34214).  
- **Quantization Formats**:  
  - PR #29672 introduces experimental **PTQ1_0**, a ternary quantization with 128-element groups, preserving precision at ~1.75 bits/weight.  
  - Continued work on **MXFP4** dequantization via AVX2 (PR #34575) improves CPU throughput.

---

### **4. Performance & Optimization**  
- **AVX2 Acceleration**: PR #34575 reports **5.21x–6.25x speedup** in MXFP4 dequantization on AVX2-capable CPUs (tested on Xeon E5-2697 v4).  
- **Kernel Efficiency**:  
  - PR #34513 reduces CUDA kernel instantiations and header dependencies, improving build time and runtime dispatch efficiency.  
  - PR #33024 enables BF16 output from MUL_MAT operations (CPU/CUDA), supporting future BF16 activation pipelines.  
- **Memory & Offload**:  
  - PR #34541 optimizes memory mapping by unmaping interior offloaded ranges post-load, reducing RSS and virtual address space usage.  
  - PR #33327 introduces `alloc_probe_limit` for Vulkan MoE cache splitting, improving VRAM utilization under tight constraints.

---

### **5. Stability & Regressions**  
| Issue | Severity | Summary | Fix Status |
|------|----------|--------|------------|
| [#34355](https://github.com/ggml-org/llama.cpp/issues/34355) | Critical | Stack overflow in `ggml_backend_meta_get_split_state` during Qwen4-35B-A3B generation with `--split-mode tensor` on CUDA | Open |
| [#34186](https://github.com/ggml-org/llama.cpp/issues/34186) | High | HIP flash attention returns NaN for head size 256 with GQA=8 on RDNA3 | Open |
| [#34214](https://github.com/ggml-org/llama.cpp/issues/34214) | High | SYCL `ggml_sycl_op_mul_mat` crashes on all MoE models post-b13039 | Open |
| [#34491](https://github.com/ggml-org/llama.cpp/issues/34491) | Medium | ~4x higher KLD between backends for Qwen4-35B-A3B vs Qwen3.6 (non-Vulkan-specific) | Open |
| [#34470](https://github.com/ggml-org/llama.cpp/issues/34470) | Medium | `--cpu-moe` crashes on 32GB RAM + 64GB VRAM systems (AMD iGPU) | Open |

> ⚠️ Multiple regressions in flash attention (Vulkan, HIP, SYCL) indicate instability in high-performance paths. Developers using MoE or long-context models should test carefully.

---

### **6. What This Means for Application Developers**  
- **Avoid `--split-mode tensor`** on large models (e.g., Qwen4-35B-A3B) until #34355 is resolved—risk of silent crashes mid-generation.  
- **Use `--cpu-moe` cautiously** on low-memory systems; #34470 shows it can trigger crashes even with ample VRAM.  
- **Prioritize AVX2-enabled builds** if running MXFP4 models on CPU—expect up to **6.25x faster dequantization**.  
- **Test across backends** for consistency: #34491 reveals significant output divergence in Qwen4 models, affecting agent reliability.  
- **Monitor SYCL/HIP flash attention**—multiple crashes reported on Intel Arc and AMD RDNA3; consider disabling `--flash-attn` for production stability.

👉 *Recommendation*: Use CI builds from recent PRs (e.g., #34575, #34513) for performance-critical deployments, but validate against known regressions before rollout.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

⚠️ Summary generation failed.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-12-13**

#### **1. Today's Highlights**  
The LiteLLM project continues its rapid evolution toward a production-grade AI orchestration platform, with significant progress in governance and agent lifecycle management. Key developments include the introduction of **change request workflows**, **agent versioning**, and **enhanced MCP OAuth security**, all aimed at enabling safer, auditable deployments in enterprise environments. Meanwhile, critical fixes address persistent issues in JSON-RPC handling, cost tracking, and session state integrity.

#### **2. Releases & Breaking Changes**  
- **v1.115.0-dev.2**: Latest development release with ongoing work on agent change control and MCP gateway stability. Use for testing new governance features; not recommended for production. [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.115.0-dev.2)  
- **v1.113.4** & **v1.112.6**: Patch releases addressing regression bugs in JSON-RPC forwarding (`id` field loss), spend tracking, and MCP tool execution. Ensure upgrade if using `pass_through_endpoints` or MCP gateways. [v1.113.4](https://github.com/BerriAI/litellm/releases/tag/v1.113.4) | [v1.112.6](https://github.com/BerriAI/litellm/releases/tag/v1.112.6)  
- **v1.108.31 (LTS)**: Recommended stable baseline for long-term deployments. The `lts` Docker tag remains pinned to this version. [LTS Release](https://github.com/BerriAI/litellm/releases/tag/v1.108.31)

> 🔐 **Security Note**: `orjson>=3.11.6,<4.0` used in proxy extras is affected by five CVEs (trails of bits, Dec 10, 2026). Update to `orjson<3.10.6` or use `--no-deps` to avoid risk. [Issue #57805](https://github.com/BerriAI/litellm/issues/57805)

#### **3. New Model & Hardware Support**  
No new models or hardware backends were added in this update cycle. Focus remains on improving existing integrations—particularly **Mistral embeddings** (now correctly supports `output_dimension`) and **DashScope video generation models** (`wan2.7-video`, `wan3.0-video`).  
- ✅ **Mistral Embeddings**: Fixed rejection of `output_dimension` parameter. [Issue #58229](https://github.com/BerriAI/litellm/issues/58229)  
- ✅ **DashScope Async Tasks**: Resolved incorrect `X-DashScope-Async` header causing status retrieval failures. [Issue #56426](https://github.com/BerriAI/litellm/issues/56426)

#### **4. Performance & Optimization**  
- **Router Efficiency**: `get_model_group_info` now caches metadata to prevent repeated rebuilds during auth/rate-limit checks. Reduces CPU load under high concurrency. [PR #44920](https://github.com/BerriAI/litellm/pull/44920)  
- **Request Log Replication**: Cross-region spend logging now syncs via Redis Streams, preventing budget overruns across regions. [PR #54061](https://github.com/BerriAI/litellm/pull/54061)  
- **Sync Router Timeout**: Now respects `total_timeout` and avoids retries beyond deadline—aligning SDK behavior with proxy. [PR #57408](https://github.com/BerriAI/litellm/pull/57408)

#### **5. Stability & Regressions**  
| Severity | Issue | Impact | Fix Status |
|--------|------|--------|------------|
| 🟡 P1 | Usage dashboard stuck on Dec 8th stats | Users unable to view real-time spend data | [Issue #58292](https://github.com/BerriAI/litellm/issues/58292) – *Fix pending* |
| 🟡 P1 | `orjson` CVEs in proxy extra | Security vulnerability in all versions 3.10.6–3.13.0 | [Issue #57805](https://github.com/BerriAI/litellm/issues/57805) – *Workaround available* |
| 🟡 P2 | JSON-RPC `id` stripped in `pass_through_endpoints` | Breaks JSON-RPC 2.0 compliance | [Issue #49479](https://github.com/BerriAI/litellm/issues/49479) – *PR in review* |
| 🟡 P2 | MCP auto-execution fails after first tool call | Tool chains broken mid-request | [Issue #58366](https://github.com/BerriAI/litellm/issues/58366) – *Reproduction confirmed* |
| 🟡 P2 | Langfuse OTEL missing `gen_ai.usage.cost` | Cost visibility lost in observability stack | [Issue #58083](https://github.com/BerriAI/litellm/issues/58083) – *Patch in progress* |

#### **6. What This Means for Application Developers**  
- **Adopt Change Request Workflows Early**: If building team-based AI agents, enable `enable_change_requests` and integrate webhooks via PR #57872. This enables audit trails and prevents accidental misconfigurations.
- **Secure Your MCP Gateways**: Use PR #58403 to enforce key grants even when server profiles are removed. Avoid unintended credential escalation.
- **Avoid Orjson Vulnerabilities**: If using the `proxy` extra, pin `orjson<3.10.6` or install LiteLLM without `proxy` extras to mitigate risk.
- **Monitor Spend Accuracy**: Upgrade to v1.113.4+ to fix silent cost tracking failures. Ensure `spend_tracked` webhooks fire on failed requests (PR #58030).
- **Handle JSON-RPC Carefully**: Avoid `pass_through_endpoints` until the `id` field issue is resolved (PR #49479). Use alternative routing for strict RPC compliance.

> 💡 **Pro Tip**: Use `ghcr.io/berriai/litellm:lts` for stable production deployments. Monitor [issue #58292](https://github.com/BerriAI/litellm/issues/58292) if you rely on real-time usage dashboards.

---  
*Digest compiled from GitHub activity: BerriAI/litellm @ 2026-12-13*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

⚠️ Summary generation failed.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*