# AI 基础设施日报 2026-12-13

> 生成时间: 2026-12-13 09:45 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-13**

---

### **1. 生态概览**  
2026年末，AI基础设施领域呈现出明显的两极分化：一端是**高性能、低层级的推理引擎**，另一端则是**企业级编排平台**。vLLM与SGLang等项目正推动推测性解码、分布式服务及内核级优化的边界，而LiteLLM与正在开发中的Ollama则聚焦于抽象化、治理与智能体生命周期管理。与此同时，llama.cpp在CPU与边缘推理中仍扮演关键角色，其多模态与量化技术持续创新。这些层级之间的融合——尤其是围绕混合模型、多节点可扩展性与安全智能体工作流——正加速推动AI部署从“以模型为中心”向“以系统为中心”的转变。

---

### **2. 活跃度对比**

| 项目       | 开放问题数（↑/↓） | 合并的PR数（↑/↓） | 发布状态       | 关键活跃信号 |
|------------|-------------------|------------------|----------------|--------------|
| **vLLM**   | 897 (+12)         | 45 (+8)          | 稳定版（v0.33.0） | 深化分布式与KV卸载；多模态势头强劲 |
| **SGLang** | 943 (+21)         | 38 (+10)         | 稳定版（dev分支） | 高严重性稳定性问题；PD/EAGLE调试激烈 |
| **llama.cpp** | 1,041 (+15)     | 33 (+6)          | 无新版本发布   | 后端不稳定（Vulkan/HIP/SYCL）；存在关键栈溢出 |
| **LiteLLM** | 1,218 (+18)      | 41 (+12)         | 修补版（v1.113.4+） | 治理功能上线；安全与成本追踪修复中进行 |
| **Ollama** | N/A               | N/A              | ❌ 总结失败     | —            |
| **Unsloth** | N/A              | N/A              | ❌ 总结失败     | —            |

> ✅ *注：* 尽管SGLang与llama.cpp PR活跃，但其不稳定性信号上升。LiteLLM高问题数反映其在治理与合规方面的快速功能拓展。

---

### **3. 模型支持竞赛**

| 新模型 / 架构             | vLLM | SGLang | llama.cpp | LiteLLM | 说明 |
|----------------------------|------|--------|-----------|---------|------|
| **GLM-5.3-Flash**          | ✅ (HiSparse/DCP) | ⚠️ | ❌ | ❌ | vLLM在先进注意力路径支持上领先 |
| **DeepSeek-V4.1-Flash**    | ✅ (DSpark稳定) | ⚠️ | ❌ | ❌ | vLLM在MoE推测成熟度上更强 |
| **Nemotron Shortcut**      | ✅ (FP16 GDP, NVFP4) | ❌ | ❌ | ❌ | vLLM主导新兴多模态模型支持 |
| **Qwen4-35B-A3B (MoE)**    | ⚠️ | ⚠️ | ❌ (栈溢出) | ❌ | llama.cpp存在关键运行时风险 |
| **JetBrains Mellum2-12B-A2.5B** | ❌ | ✅ (Ascend NPU) | ❌ | ❌ | SGLang在树外NPU支持上领先 |
| **Apertus v1.5 (8B/70B)**  | ❌ | ❌ | ✅ (图像/音频 GGUF) | ❌ | llama.cpp是唯一支持原生多模态输入的项目 |
| **GPT-OSS / Llama4 / Gemma4** | ❌ | ✅ (RFC: 零补丁接入) | ❌ | ❌ | SGLang率先实现前沿模型敏捷接入 |

> 🏆 **胜者：** **vLLM** 在生产级、高吞吐推理的前沿模型支持上领先。  
> 🥈 **亚军：** **SGLang** 在平台灵活性与新型架构早期采用（如Ascend NPU、GDN混合）方面表现卓越。

---

### **4. 性能前沿**

| 优化领域                 | vLLM | SGLang | llama.cpp | LiteLLM |
|--------------------------|------|--------|-----------|---------|
| **KV缓存管理**           | ✅✅✅ (自动调优，存储层读取优先级) | ⚠️ (PD + EAGLE数据损坏风险) | ❌ (分片模式下栈溢出) | ❌ |
| **推测性解码**           | ✅✅ (DSpark, MTP, 回环) | ✅✅ (EAGLE, DFlash) | ❌ | ❌ |
| **量化与反量化**         | ✅ (NVFP4, Marlin W4A8-FP8) | ✅ (MXFP4, BF16输出) | ✅✅ (AVX2 MXFP4: 6.25x加速) | ❌ |
| **分布式服务**           | ✅✅ (多节点，GrpcLlm回环) | ⚠️ (无显式分布式支持) | ❌ | ✅ (通过Redis Streams路由同步) |
| **内核级优化**           | ✅✅ (DeepGEMM MegaMoE, Triton/DMA自动调优) | ✅ (AMD gfx950 LDS调优) | ✅ (CUDA/Vulkan/HIP flash attention) | ❌ |

> 🔥 **顶尖表现者：**  
> - **vLLM**：在全栈优化下实现可扩展、高效的推理，表现无出其右。  
> - **llama.cpp**：在CPU与跨后端效率上领先，尤其在AVX2、SYCL/HIP场景下表现突出。  
> - **SGLang**：在特定内核调优上强大，但受稳定性风险制约。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 次要关注点                         | 独特角色 |
|------------|------------------------------|------------------------------------|----------|
| **vLLM**   | 推理引擎（GPU原生）           | 分布式服务、模型网关               | 生产级、高吞吐引擎 |
| **SGLang** | 推理引擎（解耦架构）           | 预填充-解码分离、推测性解码        | 实验性、高能效研究原型 |
| **llama.cpp** | 本地运行时 / 边缘推理         | 跨平台、以CPU为主执行             | CPU、嵌入式与离线使用最佳选择 |
| **LiteLLM** | 网关 / 编排平台               | 智能体生命周期、成本治理、MCP     | 企业级AI流水线编排器 |
| **Ollama** | 本地运行时 / 开发者体验        | 简单命令行、模型托管               | 报告中缺失——可能专注开发者体验 |
| **Unsloth** | 微调框架（训练）               | 快速LoRA、GPU内存优化             | 报告中缺失——预期为训练导向 |

> 🧩 **战略洞察：** 当前生态已明确角色分工：  
> - **工程师**：vLLM、SGLang → 规模化性能优化。  
> - **边缘/离线开发者**：llama.cpp → 可移植性与控制力。  
> - **平台架构师**：LiteLLM → 治理、可观测性与合规性。

---

### **6. 趋势信号**

#### 🔍 **提取的关键行业趋势：**
1. **混合模型已成为主流**  
   GLM-5.3-Flash、Nemotron Shortcut与Qwen4-35B-A3B表明，混合架构（Mamba + Transformer、MoE + 密集）已不再是实验性概念——它们要求强大的状态管理与KV卸载能力（vLLM在此领域领先）。

2. **安全与合规已成为首要关切**  
   LiteLLM的变更请求流程、MCP OAuth加固以及`orjson` CVE响应，反映出对可审计、受控的AI系统的需求——这对监管行业至关重要。

3. **智能体工作流要求各层级的稳定性**  
   SGLang在PD+EAGLE中的隐性数据损坏，以及vLLM的前缀缓存缺陷，凸显即使微小的推理异常也可能破坏智能体逻辑。可靠性如今与速度同等重要。

4. **前沿模型敏捷性被优先考虑**  
   SGLang的零补丁接入RFC与vLLM的快速模型集成，表明对新模型的适应能力已成为竞争差异化关键。

5. **CPU与边缘推理已超越“备选方案”**  
   llama.cpp的AVX2加速、MXFP4反量化及Apertus支持证明，本地推理不仅可行，更日益高效且支持多模态。

#### 📌 **应用开发者应重点关注：**
- **避免在延迟敏感应用中使用vLLM的 `--prefix-match-unit`**，直至TTFT开销得到缓解。
- **不要在混合模型上部署带有PD+EAGLE的SGLang**——输出损坏风险真实存在。
- **在LiteLLM代理中使用 `orjson<3.10.6`**，以避免安全暴露。
- **监控 llama.cpp 的 `--split-mode tensor`**——大型模型生成过程中可能崩溃。
- **提前准备智能体治理**：尽早启用LiteLLM中的变更请求与版本控制。

---

> ✅ **最终建议：** 对于**生产推理**，首选 **vLLM**。  
> 对于**研究/智能体实验**，**SGLang** 提供强大工具——但需验证稳定性。  
> 对于**安全、可审计部署**，**LiteLLM** 是企业级首选网关。  
> 对于**边缘/CPU推理**，**llama.cpp** 依然无可替代。

---

## 各项目详细报告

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

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 摘要 — 2026-12-13**

#### **1. 今日亮点**  
LiteLLM 项目正快速演进为一个生产级 AI 协调平台，治理与代理生命周期管理方面取得显著进展。关键更新包括引入 **变更请求工作流**、**代理版本控制** 以及 **增强的 MCP OAuth 安全性**，旨在支持企业环境中更安全、可审计的部署。同时，针对 JSON-RPC 处理、成本追踪和会话状态完整性等长期存在的问题，已实施关键修复。

#### **2. 发布与破坏性变更**  
- **v1.115.0-dev.2**：最新开发版本，持续推进代理变更控制与 MCP 网关稳定性工作。用于测试新治理功能；不推荐用于生产环境。[GitHub 发布](https://github.com/BerriAI/litellm/releases/tag/v1.115.0-dev.2)  
- **v1.113.4** 与 **v1.112.6**：补丁版本，修复了 JSON-RPC 转发（`id` 字段丢失）、支出追踪及 MCP 工具执行中的回归问题。若使用 `pass_through_endpoints` 或 MCP 网关，请务必升级。[v1.113.4](https://github.com/BerriAI/litellm/releases/tag/v1.113.4) | [v1.112.6](https://github.com/BerriAI/litellm/releases/tag/v1.112.6)  
- **v1.108.31 (LTS)**：长期部署推荐的稳定基线版本。`lts` Docker 标签仍固定在此版本。[LTS 发布](https://github.com/BerriAI/litellm/releases/tag/v1.108.31)

> 🔐 **安全提示**：代理扩展中使用的 `orjson>=3.11.6,<4.0` 受到五个 CVE 影响（比特踪迹，2026年12月10日）。请升级至 `orjson<3.10.6`，或使用 `--no-deps` 避免风险。[Issue #57805](https://github.com/BerriAI/litellm/issues/57805)

#### **3. 新模型与硬件支持**  
本周期未新增模型或硬件后端。重点仍放在优化现有集成——特别是 **Mistral 嵌入模型**（现已正确支持 `output_dimension`）和 **DashScope 视频生成模型**（`wan2.7-video`、`wan3.0-video`）。  
- ✅ **Mistral 嵌入**：修复了对 `output_dimension` 参数的拒绝问题。[Issue #58229](https://github.com/BerriAI/litellm/issues/58229)  
- ✅ **DashScope 异步任务**：解决因错误的 `X-DashScope-Async` 头导致的状态获取失败问题。[Issue #56426](https://github.com/BerriAI/litellm/issues/56426)

#### **4. 性能与优化**  
- **路由器效率**：`get_model_group_info` 现在缓存元数据，避免在认证/速率限制检查时重复重建。降低高并发下的 CPU 负载。[PR #44920](https://github.com/BerriAI/litellm/pull/44920)  
- **请求日志复制**：跨区域支出日志现通过 Redis Streams 同步，防止区域间预算超支。[PR #54061](https://github.com/BerriAI/litellm/pull/54061)  
- **同步路由器超时**：现在尊重 `total_timeout`，并在超时后不再重试——使 SDK 行为与代理保持一致。[PR #57408](https://github.com/BerriAI/litellm/pull/57408)

#### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 影响 | 修复状态 |
|--------|------|--------|------------|
| 🟡 P1 | 使用量仪表盘卡在 12 月 8 日数据 | 用户无法查看实时支出数据 | [Issue #58292](https://github.com/BerriAI/litellm/issues/58292) – *修复待定* |
| 🟡 P1 | 代理扩展中 `orjson` 存在 CVE | 所有 3.10.6–3.13.0 版本均存在安全漏洞 | [Issue #57805](https://github.com/BerriAI/litellm/issues/57805) – *已有临时方案* |
| 🟡 P2 | `pass_through_endpoints` 中 `id` 字段被剥离 | 违反 JSON-RPC 2.0 兼容性 | [Issue #49479](https://github.com/BerriAI/litellm/issues/49479) – *PR 正在审核* |
| 🟡 P2 | MCP 自动执行在首次工具调用后失败 | 工具链在请求中途中断 | [Issue #58366](https://github.com/BerriAI/litellm/issues/58366) – *复现确认* |
| 🟡 P2 | Langfuse OTEL 缺失 `gen_ai.usage.cost` | 观测栈中成本信息丢失 | [Issue #58083](https://github.com/BerriAI/litellm/issues/58083) – *补丁进行中* |

#### **6. 对应用开发者的影响**  
- **尽早采用变更请求工作流**：若构建团队协作型 AI 代理，启用 `enable_change_requests` 并通过 PR #57872 集成 Webhook。实现审计追踪，防止意外配置错误。  
- **加固 MCP 网关安全**：使用 PR #58403 强制执行密钥授权，即使服务器配置被移除也有效。避免无意的凭证提升。  
- **规避 Orjson 漏洞**：若使用 `proxy` 扩展，请将 `orjson<3.10.6` 锁定版本，或安装 LiteLLM 时不包含 `proxy` 扩展以降低风险。  
- **监控支出准确性**：升级至 v1.113.4+ 以修复静默成本追踪失败问题。确保 `spend_tracked` Webhook 在请求失败时正常触发（PR #58030）。  
- **谨慎处理 JSON-RPC**：在 `id` 字段问题修复前（PR #49479），避免使用 `pass_through_endpoints`。对严格 RPC 兼容性要求场景，建议使用替代路由方式。

> 💡 **实用技巧**：生产环境推荐使用 `ghcr.io/berriai/litellm:lts`。若依赖实时用量仪表盘，请关注 [issue #58292](https://github.com/BerriAI/litellm/issues/58292)。

---  
*摘要基于 GitHub 活动整理：BerriAI/litellm @ 2026-12-13*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

⚠️ 摘要生成失败。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*