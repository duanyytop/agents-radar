# AI Infrastructure Digest 2026-12-25

> Generated: 2026-12-25 02:44 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

# **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-25**

---

### **1. Ecosystem Overview**

The AI infrastructure landscape in late 2026 is defined by a convergence of high-performance serving, agent-native workflows, and cross-platform hardware acceleration. Projects are no longer focused solely on inference speed—they now prioritize **runtime resilience**, **live reconfiguration**, and **end-to-end agent support** across multimodal, long-context, and hybrid models. The emergence of physical AI pipelines (e.g., SGLang Diffusion), elastic recurrence (Ollama Dory2.0), and agent-centric UX (Unsloth Git-in-Chat) signals a shift from pure model serving to **integrated application platforms**. Critical stability issues persist—especially around FP4/FP8 quantization, memory corruption, and KV cache integrity—but active patching reflects a maturing, production-grade ecosystem under intense pressure.

---

### **2. Activity Comparison**

| Project       | Issues Open (24h) | PRs Merged (24h) | Release Status      |
|---------------|-------------------|------------------|---------------------|
| **vLLM**      | 17                | 12               | None (stable)       |
| **SGLang**    | 21                | 9                | None (stable)       |
| **llama.cpp** | 15                | 7                | No new release      |
| **Ollama**    | 13                | 5                | v0.40.26 (patched)  |
| **LiteLLM**   | 18                | 6                | v1.115.1 / v1.114.3 |
| **Unsloth**   | 24                | 8                | v0.1.942-beta (beta) |

> ✅ **Insight**: Unsloth leads in activity volume, reflecting its rapid iteration toward agent-first UX. LiteLLM and Ollama show the most stable release cadence, with critical patches issued regularly. vLLM maintains high-quality engineering momentum without breaking changes.

---

### **3. Model Support Race**

| New Model / Architecture        | Supported By                     | Notes |
|----------------------------------|----------------------------------|-------|
| **Qwen4**                        | vLLM (native tokenizer in progress) | Eliminating `--trust-remote-code` dependency |
| **Kimi K3/K2.5 (ViT + PDL)**     | vLLM, SGLang (RFCs ongoing)       | Full ViT integration underway |
| **Nemotron 3.5 ASR Streaming**   | vLLM                              | Added via Issue #47455 |
| **Dory2.0-4B (looped Gated-Delta)** | Ollama                            | Elastic latent recurrence; up to 256K context |
| **Muse-Glimmer 1.5 (FP4 MoE)**   | vLLM, SGLang, Unsloth             | Key focus for speculative decoding & agents |
| **TQ1_G Quantization**           | llama.cpp                         | Used in Loyal Puli / Muse-Glimmer models |
| **DeepSeek-V4.1-Flash-1214 GSQ** | Unsloth (crash reported)          | GPU crash detected; not fully stable |

> 🏆 **Leader**: **Ollama** is ahead in *new architecture* support (Dory2.0), while **vLLM** leads in *multimodal* and *quantized model* readiness. **Unsloth** is pushing boundaries in *agent-specific* model usability despite instability.

---

### **4. Performance Frontier**

Optimization efforts are increasingly concentrated at the **system-level** and **kernel-level**, with distinct specialization per project:

- **KV Cache & Offloading**: vLLM (HiSparse + KV offloading), SGLang (FP4 regression fix), and Ollama (non-contiguous slot fixes) are refining cache management for agentic workloads.
- **Quantization & Kernel Efficiency**:  
  - **vLLM**: FP8 Triton tuning, MXFP4 MoE kernels  
  - **SGLang**: SM90 FP8 attention, FlashKDA on Ascend NPU  
  - **llama.cpp**: GMEM kernels (OpenCL), IQ4_NL (Metal/CUDA), sparse flash attn (CUDA)
- **Batching & Parallelism**:  
  - **vLLM**: Live engine reconfiguration, unified admission logic  
  - **SGLang**: Deferred decode allocation, late DP placement  
  - **Unsloth**: Multi-core video decoding (3x faster), tool output streaming
- **Distributed Serving**: LiteLLM (latency-based routing), SGLang (multi-node PD), vLLM (PCIe IPC)

> 🔥 **Trend**: The frontier is shifting from single-node optimization to **distributed, adaptive, and resilient systems**—especially for agents requiring speculative decoding, long context, and real-time feedback.

---

### **5. Layer Positioning**

| Project       | Primary Layer                  | Secondary Role                     | Distinctive Differentiator |
|---------------|-------------------------------|------------------------------------|----------------------------|
| **vLLM**      | Inference Engine              | Model Serving, Gateway Integration | CUDA graph mastery, live reconfig |
| **SGLang**    | Physical AI Stack             | Multimodal Serving, Diffusion      | Unified LLM + diffusion pipeline |
| **llama.cpp** | Local Runtime / Embedded      | Cross-platform inference           | SYCL/Vulkan/WebGPU support, low-level kernels |
| **Ollama**    | Developer Gateway / CLI       | Agent Orchestration, Tool Calling  | Auto-context scaling, MLX runner |
| **LiteLLM**   | API Gateway / Cost Proxy      | Routing, Provider Abstraction      | Real-time cost tracking, billing accuracy |
| **Unsloth**   | Agent Workflow Platform       | UI/UX, Local Dev Environment       | Git-in-Chat, persistent side panel |

> 🎯 **Positioning Insight**: vLLM and SGLang are evolving into full-stack engines; Ollama and Unsloth are becoming **agent development platforms**; LiteLLM remains the **universal glue layer** for multi-provider environments.

---

### **6. Trend Signals**

Based on today’s activity, the following trends are accelerating:

1. **Agent-Centric Optimization**: All projects now prioritize tools, speculative decoding, and stateful reasoning. vLLM’s adaptive admission logic and Unsloth’s Git-in-Chat signal that **agents are no longer an afterthought**—they’re the primary use case.
   
2. **Hardware Agnosticism is Dead**: Projects are deeply optimizing for specific chips: **AMD RX 9000** (Unsloth), **Blackwell RTX PRO 6000** (SGLang), **Ascend 950** (SGLang), **Intel Arc XPU** (vLLM). This demands **chip-aware deployment strategies**.

3. **Quantization Stability is Paramount**: FP4/FP8 regressions (SGLang, vLLM) and silent data corruption (SGLang) reveal that **quantization is now a reliability bottleneck**, not just a performance lever.

4. **Memory Corruption = Production Risk**: High-severity memory issues in SGLang (`HiCache`), vLLM (`CUDA illegal access`), and llama.cpp (`server leak`) indicate that **memory safety is a top-tier concern**—not just latency or throughput.

5. **Gateway-Level Accountability**: LiteLLM’s cost map updates and Bedrock billing fixes show that **cost transparency is now a core requirement**—no longer optional for enterprise adoption.

> 🛠️ **Developer Action Items**:  
> - Monitor **FP4/FP8 stability** in vLLM/SGLang before deploying agents.  
> - Leverage **auto-context** (Ollama) and **Git-in-Chat** (Unsloth) for faster agent iteration.  
> - Avoid `SimpleCPUOffload` (vLLM) and `GGML_VK_DISABLE_FUSION` (llama.cpp) until fixes land.  
> - Use **LiteLLM cost maps** to prevent budget overruns in multi-provider setups.

---

**Conclusion**: The AI infrastructure stack has matured beyond raw inference speed. Today’s leaders are those who deliver **resilient, agent-ready, hardware-optimized, and cost-transparent** platforms. The next frontier isn’t more FLOPs—it’s **predictable, scalable, and composable AI execution**.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-25**

#### **1. Today's Highlights**
The vLLM project is advancing rapidly in multimodal inference and runtime resilience, with key momentum around **ViT CUDA graph support**, **Rust frontend parity**, and **live engine reconfiguration**. Critical work continues on **KV offloading optimizations**, including request-level promotions, unified admission logic for agentic workloads, and zero-overhead connector design. A growing number of PRs focus on **cross-platform stability**, particularly on ROCm and Intel GPUs.

#### **2. Releases & Breaking Changes**
None reported in the last 24 hours. No new releases or breaking API/config changes.

#### **3. New Model & Hardware Support**
- ✅ **Qwen4**: Native tokenizer implementation now in progress via [Issue #72851](https://github.com/vllm-project/vllm/issues/72851) to eliminate `--trust-remote-code` dependency.
- ✅ **Kimi K3/K2.5**: Ongoing RFCs ([#38175](https://github.com/vllm-project/vllm/issues/38175), [#77681](https://github.com/vllm-project/vllm/pull/77681)) target full ViT + PDL integration and race condition fixes.
- ✅ **NVIDIA Nemotron 3.5 ASR Streaming (0.6b)**: Added support tracking via [Issue #47455](https://github.com/vllm-project/vllm/issues/47455).
- ✅ **ROCm (gfx1201)**: Progress on running Mistral 5 Nano on R9700 cards via [PR #77314](https://github.com/vllm-project/vllm/pull/77314), building on MXFP4 MoE kernel support.
- ✅ **Intel Arc (XPU)**: Bugfixes ongoing for Qwen3.6-35B-A3B MXFP4 under structured output scenarios ([Issue #70127](https://github.com/vllm-project/vllm/issues/70127)).

#### **4. Performance & Optimization**
- 🔥 **ViT Full CUDA Graph**: [RFC #38175](https://github.com/vllm-project/vllm/issues/38175) aims to eliminate CPU overhead in multimodal prefill by moving full ViT forward pass to GPU via CUDA graphs — expected to improve throughput for models like Qwen3-VL and GLM-V.
- 🚀 **HiSparse + KV Offloading**: Validation underway for hybrid models; [PR #73859](https://github.com/vllm-project/vllm/pull/73859) ensures prefix caching remains intact post-eviction.
- ⚙️ **FlashInfer PCIe IPC**: [RFC #71638](https://github.com/vllm-project/vllm/issues/71638) proposes auto-enabling small all-reduce optimizations on single-node PCIe hosts — could boost MTP performance by up to 3x in some cases.
- 💡 **GDN Prefill Optimization**: [PR #74026](https://github.com/vllm-project/vllm/pull/74026) enables in-place SSM state access for Triton/FLA GDN backend — avoids costly memory copies during prefill on non-FlashInfer devices.
- 📈 **MoE Tuning**: [PR #74607](https://github.com/vllm-project/vllm/pull/74607) introduces device-specific FP8 Triton tuning for RTX PRO 5000 72GB, reducing fused-expert latency at mid-range prefill sizes.

#### **5. Stability & Regressions**
- ⚠️ **CUDA Illegal Memory Access (Xid 13/43)**: Reported on Qwen4-35B-A3B-FP8 + nvfp4 KV + MTP + SimpleCPUOffloadConnector ([Issue #74789](https://github.com/vllm-project/vllm/issues/74789)). Likely tied to aggressive offloading + FP8 precision; no fix yet.
- ⚠️ **Lazy SimpleCPUOffload Copy Loop**: [Bug #76426](https://github.com/vllm-project/vllm/issues/76426) causes infinite copying on idle engines after #74537 — critical for long-lived services.
- ⚠️ **DFlash-2 Speculative Decoding Regression**: Disables sliding-window KV eviction on Muse Glimmer 1.5, dropping capacity from 14.2x to ~2x at 1M context ([Issue #75894](https://github.com/vllm-project/vllm/issues/75894)).
- 🛠️ **Fix PRs Available**:
  - [PR #77702](https://github.com/vllm-project/vllm/pull/77702): Fixes Mooncake local embeddings in mixed requests.
  - [PR #77611](https://github.com/vllm-project/vllm/pull/77611): Handles encoder-bypass edge cases in EC producers.
  - [PR #75854](https://github.com/vllm-project/vllm/pull/75854): Preserves M-RoPE positions across pruned video chunks in Qwen3-VL.

#### **6. What This Means for Application Developers**
- **Multimodal apps** should prepare for faster ViT processing via CUDA graphs and `mm_device_do_normalize` — expect lower latency and higher concurrency.
- **Agents using speculative decoding or RL rollouts** will benefit from upcoming adaptive admission logic ([#68546](https://github.com/vllm-project/vllm/issues/68546)) and improved KV offloading policies ([#76227](https://github.com/vllm-project/vllm/issues/76227)).
- **Production deployments** must monitor for the Qwen4 FP8 + offloading crash ([#74789](https://github.com/vllm-project/vllm/issues/74789)) and consider disabling `SimpleCPUOffload` until fixed.
- **Rust-based frontends** are maturing fast — [RFC #44280](https://github.com/vllm-project/vllm/issues/44280) signals imminent feature parity with Python API, enabling low-latency, high-throughput agents.
- **Live reconfiguration** ([#73184](https://github.com/vllm-project/vllm/issues/73184)) will soon allow hot reloads without service downtime — a game-changer for model-serving platforms.

---  
*Data source: [vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-25**

---

### **1. Today's Highlights**  
SGLang continues its aggressive push toward full-stack Physical AI and multimodal serving with the launch of a formal roadmap for *SGLang Diffusion* integration across robotics, simulation, and post-training workloads (#53203). On the infrastructure front, multiple critical performance and stability fixes were merged, including optimizations for Blackwell GPUs (RTX PRO 6000), AMD MI355X/MI45x support, and resolution of high-severity memory corruption issues in HiCache and KV transfer paths. Notably, a major regression in FP4 KV cache decoding (~200× slowdown) was acknowledged and addressed.

---

### **2. Releases & Breaking Changes**  
None. No new releases or breaking API/config changes were published in the last 24 hours.

---

### **3. New Model & Hardware Support**  
- **NPU Support**: Expanded Ascend NPU support with GLM-5.3-Flash prefill optimization via MegaMoE fusion and FlashKDA on Ascend 950 NPUs (#60361).  
- **AMD ROCm**: GLM-5.3 MXFP4 decode now supported on gfx950 (MI355X) with improved kernel efficiency (#60283).  
- **Apple Silicon**: Ongoing redesign of Apple Silicon serving path using Torch-owned SRT + exported MLX model regions (#32321).  
- **Diffusion**: Integration of `miles_diffusion` and `multimodal_gen` into core serving stack for vision-language generation and robotic policy execution (#53203).

---

### **4. Performance & Optimization**  
- **Blackwell GPU**: Active tracking and tuning for RTX PRO 6000 Blackwell (SM120), focusing on optimal kernel settings and PCIe topology handling (#60660).  
- **FP8 Attention**: Opt-in SM90 FP8 attention support for cached prefill/decode to reduce memory bandwidth pressure (#60897).  
- **Kernel-Level Optimizations**:  
  - Reduced decode step time via JIT top-k v2 for logical indices in HiSparse (#56328).  
  - Improved MoE routing efficiency with optimized expert selection and fused projections (#60361, #60639).  
  - Eliminated redundant gated-norm statistics writes in Triton kernels (#60278).  
- **Memory Efficiency**:  
  - Fixed VRAM growth under high-concurrency VLM serving (e.g., +9.29 GiB reduction observed on 96GiB Blackwell) (#61148).  
  - Addressed massive positional embedding cache bloat in MiniCPM-V/o when processing wide/tall images (#58823).

---

### **5. Stability & Regressions**  
High-priority stability issues reported today:  
1. **Critical Memory Corruption**: `HiCache` aborts with "Out of memory even after retracting all other requests" due to concurrent KV backup and running `ignore_eos` request (#60581).  
2. **Severe Decode Crash**: `GDN fused decode` fails with `AssertionError` on first use due to shape mismatch in `conv_state_indices` (#61178).  
3. **Silent Data Corruption**: `zero_experts_compute_triton` silently drops tail columns when `hidden_dim % 256 != 0`, affecting MoE models like LongcatFlashMoE (#56394).  
4. **FP4 KV Cache Regression**: Decoding at FP4 is ~200× slower than BF16 due to full pool dequantization per read (#55477).  
5. **CUDA IMA Vulnerability**: `hash_topk` reads past `tid2eid` boundary, causing silent wrong routing (#61250).  

*Fix PRs exist or are pending for most issues; see linked PRs below.*

---

### **6. What This Means for Application Developers**  
- **Agents & Robotics**: Begin preparing for end-to-end Physical AI pipelines using SGLang’s unified LLM + diffusion stack — expect faster, more reliable robot policy inference and simulation feedback loops.  
- **Model Serving**: Prioritize testing with FP4/FP8 quantized models on Blackwell and AMD GPUs — be aware of known performance regressions until patches land.  
- **High-Concurrency Apps**: Use `--mm-feature-transport cuda_ipc` cautiously; it may cause VRAM spikes under load — monitor and consider limiting concurrency.  
- **Custom Integrations**: Avoid `tool-call-parser lfm2` with hyphenated tool names (`get-weather`) — this currently returns empty responses (#60422).  
- **Deployment Strategy**: For multi-node PD setups, track progress on deferred decode KV allocation and late DP placement (#58699) to minimize prefill queue latency.  

> 🔗 [Issue #53203](https://github.com/sgl-project/sglang/issues/53203) | [PR #60361](https://github.com/sgl-project/sglang/pull/60361) | [PR #61148](https://github.com/sgl-project/sglang/pull/61148)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

---

### **1. Today's Highlights**  
The latest updates focus on critical performance and stability improvements across multiple backends, particularly for SYCL (Intel Arc) and Vulkan (AMD/NVIDIA), with key fixes to flash attention kernels and memory handling. Notable additions include `IQ4_NL` support for Metal, enhanced OpenCL GMEM kernels for FastWan integration, and improved handling of non-contiguous inputs in WebGPU and Vulkan.

---

### **2. Releases & Breaking Changes**  
No new releases were published in the last 24 hours. However, several PRs introduce backward-incompatible changes:  
- **#35786**: Replaces `GGML_ASSERT` with `std::runtime_error` in `mtmd_model_loader` when unsupported `subsampling_factor` is detected — this may affect downstream model loaders expecting immediate aborts.  
- **#35839**: Now treats `null` values in optional message fields (`reasoning_content`, `tool_call_id`, etc.) as absent rather than failing with HTTP 500 — a behavioral change for `/v1/chat/completions`.  
- **#35838**: Enforces shape consistency in image batching for MTMD — previously allowed mismatched shapes, which could lead to silent errors.  

👉 [PR #35786](https://github.com/ggml-org/llama.cpp/pull/35786) | [PR #35839](https://github.com/ggml-org/llama.cpp/pull/35839) | [PR #35838](https://github.com/ggml-org/llama.cpp/pull/35838)

---

### **3. New Model & Hardware Support**  
- **New quantization format**: `TQ1_G` (ternary quantization used by Loyal Puli / Muse-Glimmer models) now supported on CPU, Metal, and CUDA via **#35832**.  
- **Model support**: ERNIE 5.5 added via **#33875**, superseding previous draft PR.  
- **Hardware/backends**:  
  - **SYCL**: Added `kv_rows` support for `FLASH_ATTN_EXT` (**#33487**) and optimized K/V staging in DPAS decode kernel (**#34832**).  
  - **OpenCL**: New GMEM-based kernels for `FLASH_ATTN_EXT`, `MUL_MAT`, and `CONV_3D` (**#32302**, **#32286**, **#32269**) — critical for FastWan use cases.  
  - **WebGPU**: F16 overflow fix in Flash Attention via Q scaling before dot product (**#35064**).  
  - **Haiku OS**: Added build support via **#33168**.

👉 [PR #35832](https://github.com/ggml-org/llama.cpp/pull/35832) | [PR #33875](https://github.com/ggml-org/llama.cpp/pull/33875) | [PR #33487](https://github.com/ggml-org/llama.cpp/pull/33487) | [PR #35064](https://github.com/ggml-org/llama.cpp/pull/35064)

---

### **4. Performance & Optimization**  
- **SYCL**: Overlapping K/V staging with compute in DPAS decode kernel reduces latency; expected gains on Xe2 devices (**#34832**).  
- **OpenCL**: GMEM kernels reduce memory traffic and improve throughput for large-scale operations (FastWan-focused).  
- **Metal**: `IQ4_NL` support expands low-bit quantization options for Apple Silicon inference (**#35826**).  
- **CPU (RISC-V)**: Explicit RMM rounding in `quantize_row_q8_0/1` ensures consistency with scalar reference (**#35399**).  
- **CUDA**: Sparse flash attention decode now supports `q4_0` K/V cache via row converter (**#34075**), enabling efficient MoE inference.  
- **Flash Attention**: Optimizations in SYCL and Vulkan avoid unnecessary fallback paths (e.g., MKL aborts on long prompts fixed via **#34272**).

👉 [PR #34832](https://github.com/ggml-org/llama.cpp/pull/34832) | [PR #34075](https://github.com/ggml-org/llama.cpp/pull/34075) | [PR #35064](https://github.com/ggml-org/llama.cpp/pull/35064)

---

### **5. Stability & Regressions**  
High-severity issues reported today:  
1. **Vulkan regression**: Qwen4-35B-A3B decode 2.5× slower on Intel iGPU since `b13151` — resolved by disabling fusion (`GGML_VK_DISABLE_FUSION=1`) (**#35715**).  
2. **SYCL flash attention crash**: MKL fallback aborts on 14k prompts when `GGML_SYCL_FA_ONEDNN_MAX_KV > 0` (**#34272**).  
3. **Memory leak in server**: Long embedding requests not released after cancellation, causing server unresponsiveness despite `/health` reporting OK (**#31704**).  
4. **Incorrect device reporting**: `llama-server --list-devices` shows zero memory usage even on empty GPU (**#34271**).  
5. **Context checkpoint invalidation**: Hybrid/recurrent models lose context integrity during inference (**#24055**).  

Fixes underway:  
- **#35715**: Investigating Vulkan kernel selection logic.  
- **#34272**: Patching kernel dispatch path to avoid MKL fallback under high KV load.  

👉 [Issue #35715](https://github.com/ggml-org/llama.cpp/issues/35715) | [Issue #34272](https://github.com/ggml-org/llama.cpp/issues/34272) | [Issue #31704](https://github.com/ggml-org/llama.cpp/issues/31704)

---

### **6. What This Means for Application Developers**  
- **Use `GGML_VK_DISABLE_FUSION=1`** if you're running Qwen4-35B-A3B on Intel iGPU until **#35715** is patched.  
- **Avoid `ubatch > 64`** with Mistral 5 Nano Flash on ROCm until **#35129** is resolved.  
- **Update your chat clients** to handle `null` in optional fields (e.g., `tool_call_id`) — expect graceful handling instead of 500 errors (**#35839**).  
- **Enable `GGML_SYCL_FA_ONEDNN_MAX_KV=0`** or patch SYCL backend if using long-context models on Intel Arc Pro B70.  
- **Validate image batch shapes** in MTMD pipelines — the system now rejects mismatched images (**#35838**).  
- **Consider TQ1_G quantization** for Muse-Glimmer-style models on CPU/Metal/CUDA platforms (**#35832**).  

> ✅ **Pro tip**: Monitor **#35715** and **#34272** for urgent Vulkan/SYCL fixes — both impact production inference performance significantly.

---  
*Digest generated from GitHub data as of 2026-12-25.*  
🔗 [llama.app](https://llama.app) | [Attestations](https://github.com/ggml-org/llama.cpp/attestations)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **Ollama Digest — 2026-12-25**

#### **1. Today's Highlights**  
Ollama v0.40.26 delivers critical improvements in tool calling reliability for Muse Glimmer 1.0/1.5 and faster streaming via OpenAI-compatible endpoints. Key performance gains include optimized prompt caching in Claude Code (MLX runner) and enhanced context handling with automatic memory-adaptive loading. A major PR (#20883) now enables models to load the largest context that fits in GPU memory by default, significantly improving usability for high-context workflows.

#### **2. Releases & Breaking Changes**  
- **v0.40.26**:  
  - Improved reliability in tool calling with `muse-glimmer` 1.0 and 1.5 (#20728, #20855).  
  - Faster responses in **Claude Code on MLX runner** due to persistent prompt cache during client edits (#20855).  
  - Enhanced streaming efficiency over OpenAI API-compatible endpoints.  
  - *No breaking changes reported*; backward compatibility preserved.

#### **3. New Model & Hardware Support**  
- **Dory2.0-4B (NVIDIA-Nemotron-Labs-Dory2.0-4B)**:  
  Added support for the new **Dory2.0 architecture**, a looped hybrid Gated-Delta-Product LM with elastic latent recurrence (`dory2.num_loops`) and up to 256K context.  
  → [Issue #20873](https://github.com/ollama/ollama/issues/20873) | [PR #20873](https://github.com/ollama/ollama/pull/20873)  
- **ROCm & Metal (MLX)**:  
  Continued optimization for MLX runner on Apple Silicon, including fixes for prefix cache corruption across causal media expansions (#20859).

#### **4. Performance & Optimization**  
- **Context Auto-Scaling**:  
  PR #20883 introduces dynamic context loading—models now use the **largest context that fits in GPU memory**, up to their maximum, instead of fixed limits (e.g., 4k/32k). This improves throughput and reduces manual tuning.  
  → [PR #20883](https://github.com/ollama/ollama/pull/20883)
- **Tokenizer Speedup**:  
  Moving tokenizer to root and optimizing BPE encoding reduces memory allocation by **95% per warm chat** and **98.8% per warm code prompt**. Cold chat p99 latency drops from **60µs to 46µs**.  
  → [PR #20737](https://github.com/ollama/ollama/pull/20737)
- **KV Cache Efficiency**:  
  Fix for non-contiguous slots in multi-request scenarios (PR #20398) addresses ~43% decode throughput drop under concurrency—critical for agent workloads.

#### **5. Stability & Regressions**  
| Issue | Severity | Status | Fix PR |  
|------|----------|--------|--------|  
| `ollama ps` VRAM misreporting (vs `rocm-smi`) | High | Open (#17251) | [PR #20886](https://github.com/ollama/ollama/pull/20886) *(fixes memory undercounting)* |  
| Unquoted Windows autostart path causes login prompt | Medium | Open (#20671) | No fix yet |  
| Glimmer parser drops tool calls with spaces in keys | High | Open (#18390) | [PR #20239](https://github.com/ollama/ollama/pull/20239) *(grammar-constrained tool calls)* |  
| DFlash2 model loses prefix cache on small rewind | High | Open (#20517) | No fix yet |  
| Silent stream termination in `/v1/chat/completions` due to Glimmer parser error | High | Closed (#19792) | Patched in latest release |

> ⚠️ **Critical Note**: Multiple issues impact tool call correctness and memory accounting—developers relying on precise inference control should monitor PRs #20886 and #20239.

#### **6. What This Means for Application Developers**  
- **Agent Builders**: Expect more reliable tool calling with Glimmer 1.5 and improved context retention (especially with vision models). Use `--kv-unified` when `OLLAMA_NUM_PARALLEL > 1` to avoid throughput drops (#20398).  
- **Model Hosting & Edge Apps**: The auto-context feature (#20883) eliminates manual context tuning—ideal for dynamic, high-context agents.  
- **API Clients**: Monitor `/v1/messages` behavior—now returns HTTP 400 on oversized prompts (PR #20774), enabling proactive conversation compaction.  
- **DevOps & Deployment**: Enable `envconfig` via `server.json` (PR #20887) to simplify environment management across systemd, launchd, and CI.  
- **Energy Monitoring**: Consider contributing to #19789—exposing GPU energy per response will aid cost modeling and sustainability tracking.

> 🔗 **Key Links**:  
> - [v0.40.26 Release Notes](https://github.com/ollama/ollama/releases/tag/v0.40.26)  
> - [Dory2.0 Support Issue](https://github.com/ollama/ollama/issues/20873)  
> - [Auto-Context PR #20883](https://github.com/ollama/ollama/pull/20883)  
> - [VRAM Reporting Fix PR #20886](https://github.com/ollama/ollama/pull/20886)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

---

### **LiteLLM Digest — 2026-12-25**

#### **1. Today's Highlights**
LiteLLM v1.115.1 and v1.114.3 were released with critical fixes for rate limiting, streaming tool call reconstruction, and memory leaks. Key PRs include capping Mistral Large 4’s output tokens at 262,144 to prevent 400 errors, and fixing silent token undercounting in image processing (`auto` detail mode). The proxy now correctly bills Bedrock application inference profiles by their base model, resolving long-standing cost misreporting.

#### **2. Releases & Breaking Changes**
- **v1.115.1** and **v1.114.3** are the latest stable releases.  
  🔐 Verify via:  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.115.1
  ```
- **Critical Fix**: `mistral-large-4` now enforces a 262,144 output token limit (PR #61582) to avoid 400 errors from upstream.
- **Cost Accuracy**: Bedrock profile ARNs are now billed based on their resolved base model (PR #61323).
- **Token Redaction**: Documentation corrected — `redact_tokens_in_spend_logs` is **opt-in**, not enabled by default (Issue #61520).

#### **3. New Model & Hardware Support**
- ✅ **SerpWiz Search Provider Added** (PR #61579): Enables low-cost Google search integration ($0.1125 per 1K queries) via `litellm.search(search_provider="serpwiz")`.
- ✅ **BetterToken Provider Support** (PR #61578): JSON-configured OpenAI-compatible provider added for prepaid/monthly access.
- ✅ **Huawei MaaS DeepSeek-V4.1-Flash-1214 Cost Map Entry** (PR #61578): Official pricing now tracked in cost map.
- ✅ **BeatAPI Integration** (PR #61001): Full OpenAI-compatible provider support with credential validation and cost tracking.

#### **4. Performance & Optimization**
- 📈 **Latency-Based Routing Fix**: Workers no longer overwrite each other’s latency samples in Redis (PR #61479), improving routing accuracy in distributed environments.
- ⚡ **Image Token Counting Fixed**: `calculate_img_tokens()` now correctly treats `"auto"` detail as equivalent to `"high"`, preventing silent undercounting (PR #33790).
- 🔄 **Streaming Tool Call ID Preservation**: Ollama’s original tool call IDs are preserved during streaming (PR #61578), fixing UUID replacement bug.
- 🧠 **Cost Engine Exploration**: Initial port of Python cost logic into Rust (`litellm/cost`) underway (PR #61178), promising faster pricing resolution.

#### **5. Stability & Regressions**
| Severity | Issue | Status | Fix PR |
|--------|------|--------|--------|
| P0 | Memory leak (~100 MB/min/pod) after upgrade v1.105.1 → v1.106.4 | Closed | [PR #48678](https://github.com/BerriAI/litellm/issues/48678) |
| P1 | `/v1/messages` (Bedrock Converse) bills cache-blind estimate on disconnect | Open | [Issue #56850](https://github.com/BerriAI/litellm/issues/56850) |
| P1 | Content filter permanently blocks after jailbreak detection | Open | [Issue #47248](https://github.com/BerriAI/litellm/issues/47248) |
| P2 | Async input callbacks not dispatched | Open | [Issue #43494](https://github.com/BerriAI/litellm/issues/43494) |
| P2 | Budget reservation for `/v1/systemone` far exceeds real cost | Open | [Issue #61208](https://github.com/BerriAI/litellm/issues/61208) |
| P2 | Streamed tool call names/ids rebuilt from last fragment only | Open | [Issue #44392](https://github.com/BerriAI/litellm/issues/44392) |

> 🔍 **Note**: Several high-severity issues remain open; users should monitor for updates.

#### **6. What This Means for Application Developers**
- **Avoid Cost Surprises**: Ensure your cost maps are up-to-date (especially Huawei MaaS and BeatAPI), and use `redact_tokens_in_spend_logs` explicitly if sensitive data is logged.
- **Stream Safety**: Be cautious with guardrails — current implementation may block all future requests after a jailbreak detection (PR #47248).
- **Use Stable Versions**: Avoid v1.106.4+ in production due to known memory leaks (rollback recommended).
- **Leverage New Providers**: Use SerpWiz for low-cost search and BetterToken for flexible API access.
- **Future-Proof Configs**: Monitor for changes around i18n (Issue #19730) and async callback dispatch (Issue #43494) in upcoming UI and SDK improvements.

---  
*Digest generated: 2026-12-25 | Source: [GitHub - BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-25**

---

### **1. Today's Highlights**  
The latest `v0.1.942-beta` release introduces a major UX overhaul with Git-in-Chat, persistent folders, and a unified side panel for managing files, changes, and side chats—streamlining multi-file agent workflows. Meanwhile, critical performance fixes for GPU inference (especially on AMD RX 9000 series) and improved handling of large context windows have been merged, significantly boosting real-time responsiveness in long-agent sessions.

---

### **2. Releases & Breaking Changes**  
- **`v0.1.942-beta` (Released Dec 24, 2026)**:  
  - Introduced **Git-in-Chat**, enabling file versioning, commits, pushes, and browsing within the chat UI.  
  - Added **project folders** and a **persistent side panel** to keep files, changes, and side chats visible alongside conversations.  
  - **Activity view** consolidates all events related to a chat in one place.  
  🔗 [GitHub Release v0.1.942-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.942-beta)

> ⚠️ **Migration Note**: Users upgrading from `0.1.940` or earlier may encounter issues with saved side chats due to a regression in timestamp parsing (`e.createdAt?.getTime is not a function`) — see Issue #25927.

---

### **3. New Model & Hardware Support**  
- **AMD Radeon RX 9000 Series (RX 9060 XT, R9700)**:  
  - Full support for generation and GRPO steps via optimized kernels; **generation speedups up to 4×** (e.g., 12.0s → 4.2s).  
  - LoRA adapter usage now fully leverages available VRAM instead of truncating.  
  🔗 PR #26192

- **Mistral 5 Flash 422B-A24B (MoE) GGUF**:  
  - Feature request filed for MXFP4 expert offloading support (Issue #25566), pending implementation.  

- **Ryzen AI Max (128GB)**:  
  - Studio incorrectly reports MiniMax-H3 models as too large despite sufficient memory; fix PR #26191 addresses misclassification.

- **NVIDIA RTX Spark N1X (ARM64 Windows)**:  
  - Still blocked by Smart App Control due to unsigned `.pyd` files (see Issue #20702).

---

### **4. Performance & Optimization**  
- **GPU Inference Speedups**:  
  - **RX 9000 cards**: LTX-2.5 video step generation reduced from ~38s to ~18s per step (PR #26153).  
  - **GRPO training steps**: Up to **4× faster** on RX 9060 XT (12.0s → 4.2s), and **1.3–4× faster** on R9700 (PR #26192).  
  - **Image model loading**: No longer freezes other requests during native engine responses (PR #25730).

- **System-Level Optimizations**:  
  - **Model picker refreshes**: ~40% less script time when no new models exist (PR #25804).  
  - **Video clip loading**: H.264/VP9 clips load **3x faster** (4.2s → 1.1s) using multi-core decoding (PR #25755).  
  - **Large character libraries**: Tab return no longer pauses replies (PR #25718).  
  - **Tool output streaming**: High-output tools no longer freeze the UI (20s → 2s latency) (PR #25803).

- **Memory & Load Efficiency**:  
  - `llama.cpp` build on Vulkan shows **significant slowdown vs upstream** (`q4_0` KV cache); under investigation (Issue #25596).  
  - Forced mmap on oversized models on iGPU causes decode drop from ~22 tok/s to ~3 tok/s — override via `--load-mode none` now ignored (Issue #25647).

---

### **5. Stability & Regressions**  
| Severity | Issue | Status | Impact | Fix PR |
|---------|------|--------|--------|--------|
| Critical | Agent re-answers after final tool call (Issue #25766) | Open | Infinite loop in long agent chains | No PR yet |
| Critical | GPU inference crash on DeepSeek-V4.1-Flash-1214 GSQ-RCO IQ1_S/IQ1_M (b13559) | Open | Model unusable on GPU | PR #25491 |
| High | Studio crashes when cached model has null tags (Issue #26095) | Closed | On-device hub instability | PR #26095 |
| High | Defender flags installers as Trojan (Wacatac.H!ml) | Closed | Prevents installation on Win11 | PR #25581 |
| Medium | Enter key broken on macOS (Issue #25364) | Closed | UX blocker | Fixed in 0.1.942-beta |
| Medium | Tool calls hit context budget near compaction threshold (Issue #25533) | Open | Premature truncation | No fix yet |
| Low | Installer restarts 314 MiB download from zero (no HTTP Range resume) | Open | Slow update experience | PR #25759 |

> 🔥 **Top Priority**: The agent re-answer loop (Issue #25766) and GPU crash on DeepSeek models (Issue #25491) are blocking core agentic workflows.

---

### **6. What This Means for Application Developers**  
- **Build robust agents with local Git integration**: Leverage the new Git-in-Chat and folder system to manage code, config, and logs directly inside agent sessions—ideal for CI/CD automation and reproducible research.  
- **Optimize for AMD GPUs**: If targeting high-throughput inference, prioritize RX 9000-series deployments—expect **up to 4× faster** generation and GRPO steps. Avoid `q4_0` KV cache on Vulkan until upstream fix is adopted.  
- **Handle context carefully**: Be aware that auto-compaction thresholds may trigger premature context drops even with available space (Issue #25533). Use explicit `max_tokens` and monitor token budgets.  
- **Avoid unstable builds**: Do not deploy `0.1.941-beta` or `0.1.942-beta` on systems with weak security policies (e.g., Microsoft Defender + Smart App Control), as they’re flagged as trojans. Use `0.1.940` for now.  
- **Leverage new APIs**: The `/v1/audio/transcriptions` route now correctly uses downloaded Whisper models (PR #26190), enabling reliable offline STT pipelines.

👉 **Recommendation**: Monitor PRs #25774 (better file-based answers) and #26191 (correct model sizing) for upcoming improvements in knowledge-grounded agent behavior.

---  
*Digest compiled from GitHub data: unslothai/unsloth — December 25, 2026*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*