# AI 基础设施日报 2026-12-25

> 生成时间: 2026-12-25 02:44 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-12-25**

---

### **1. 生态概览**

截至2026年末，AI基础设施格局由高性能推理服务、原生代理工作流以及跨平台硬件加速的融合所定义。各项目不再仅关注推理速度，而是更注重**运行时稳定性**、**实时重配置能力**以及对多模态、长上下文和混合模型的**端到端代理支持**。物理级AI流水线（如SGLang Diffusion）、弹性循环机制（Ollama Dory2.0）以及以代理为中心的用户体验（Unsloth Git-in-Chat）的出现，标志着从单纯的模型服务向**集成式应用平台**的转变。尽管关键稳定性问题依然存在——尤其是FP4/FP8量化、内存损坏和KV缓存完整性方面——但持续的补丁发布反映出该生态系统在高压环境下正日趋成熟并具备生产可用性。

---

### **2. 活动对比**

| 项目       | 开放问题数（24小时） | 合并的PR数（24小时） | 发布状态      |
|------------|----------------------|---------------------|---------------|
| **vLLM**   | 17                   | 12                  | 无（稳定）     |
| **SGLang** | 21                   | 9                   | 无（稳定）     |
| **llama.cpp** | 15                | 7                   | 无新版本发布   |
| **Ollama** | 13                   | 5                   | v0.40.26（已打补丁） |
| **LiteLLM** | 18                 | 6                   | v1.115.1 / v1.114.3 |
| **Unsloth** | 24                | 8                   | v0.1.942-beta（测试版） |

> ✅ **洞察**：Unsloth在活动量上领先，反映出其快速迭代以实现“代理优先”用户体验的势头。LiteLLM与Ollama展现出最稳定的发布节奏，且定期发布关键补丁。vLLM在不引入破坏性变更的前提下保持了高质量工程推进。

---

### **3. 模型支持竞赛**

| 新模型 / 架构             | 支持项目                         | 备注 |
|----------------------------|----------------------------------|------|
| **Qwen4**                  | vLLM（原生分词器开发中）         | 消除 `--trust-remote-code` 依赖 |
| **Kimi K3/K2.5 (ViT + PDL)** | vLLM, SGLang（RFC进行中）        | 全面集成ViT架构中 |
| **Nemotron 3.5 ASR 流式传输** | vLLM                            | 通过 Issue #47455 添加 |
| **Dory2.0-4B (循环门控Delta)** | Ollama                          | 弹性潜在循环；支持最高256K上下文 |
| **Muse-Glimmer 1.5 (FP4 MoE)** | vLLM, SGLang, Unsloth            | 重点用于推测解码与代理场景 |
| **TQ1_G 量化格式**         | llama.cpp                        | 用于 Loyal Puli / Muse-Glimmer 模型 |
| **DeepSeek-V4.1-Flash-1214 GSQ** | Unsloth（报告崩溃）           | 检测到GPU崩溃；尚未完全稳定 |

> 🏆 **领先者**：**Ollama** 在**新架构支持**方面领先（如Dory2.0），而 **vLLM** 在**多模态**和**量化模型就绪度**方面占优。**Unsloth** 尽管存在不稳定性，但在**代理专用模型可用性**方面正不断突破边界。

---

### **4. 性能前沿**

优化工作正日益集中在**系统层级**与**内核层级**，各项目呈现明确分工：

- **KV缓存与卸载**：vLLM（HiSparse + KV卸载）、SGLang（FP4回归修复）、Ollama（非连续槽位修复）正在为代理工作负载优化缓存管理。
- **量化与内核效率**：
  - **vLLM**：FP8 Triton调优，MXFP4 MoE内核
  - **SGLang**：SM90 FP8注意力，Ascend NPU上的FlashKDA
  - **llama.cpp**：GMEM内核（OpenCL），IQ4_NL（Metal/CUDA），CUDA稀疏Flash attn
- **批处理与并行化**：
  - **vLLM**：实时引擎重配置，统一准入逻辑
  - **SGLang**：延迟解码分配，后期DP放置
  - **Unsloth**：多核视频解码（提速3倍），工具输出流式传输
- **分布式推理**：LiteLLM（基于延迟的路由）、SGLang（多节点PD）、vLLM（PCIe IPC）

> 🔥 **趋势**：性能前沿正从单节点优化转向**分布式、自适应且具备容错能力的系统**——尤其针对需要推测解码、长上下文和实时反馈的代理场景。

---

### **5. 层级定位**

| 项目       | 主要层级                  | 次要角色                     | 独特差异化优势 |
|------------|----------------------------|------------------------------|----------------|
| **vLLM**   | 推理引擎                   | 模型服务、网关集成           | CUDA图掌握，实时重配置 |
| **SGLang** | 物理级AI栈                 | 多模态服务、扩散模型         | 统一的LLM + 扩散流水线 |
| **llama.cpp** | 本地运行时 / 嵌入式      | 跨平台推理                   | SYCL/Vulkan/WebGPU支持，底层内核 |
| **Ollama** | 开发者网关 / CLI           | 代理编排、工具调用           | 自动上下文扩展，MLX运行器 |
| **LiteLLM** | API网关 / 成本代理       | 路由、供应商抽象             | 实时成本追踪，计费准确性 |
| **Unsloth** | 代理工作流平台           | UI/UX、本地开发环境          | Git-in-Chat，持久侧边栏 |

> 🎯 **定位洞察**：vLLM与SGLang正演变为全栈引擎；Ollama与Unsloth正成为**代理开发平台**；LiteLLM则继续保持作为**多供应商环境中的通用粘合层**地位。

---

### **6. 趋势信号**

基于当前活动，以下趋势正在加速：

1. **以代理为中心的优化**：所有项目均优先考虑工具调用、推测解码与有状态推理。vLLM的自适应准入逻辑与Unsloth的Git-in-Chat表明，**代理不再是事后补充功能——它们已成为核心使用场景**。

2. **硬件无关性已终结**：各项目正深度优化特定芯片：**AMD RX 9000**（Unsloth）、**Blackwell RTX PRO 6000**（SGLang）、**Ascend 950**（SGLang）、**Intel Arc XPU**（vLLM）。这要求采用**芯片感知部署策略**。

3. **量化稳定性至关重要**：SGLang与vLLM的FP4/FP8回归问题，以及SGLang的隐性数据损坏现象表明，**量化已从性能杠杆转变为可靠性瓶颈**。

4. **内存损坏 = 生产风险**：SGLang（`HiCache`）、vLLM（`CUDA非法访问`）、llama.cpp（`服务器泄漏`）中的高危内存问题表明，**内存安全已成为顶级关注点**——远超延迟或吞吐量。

5. **网关级责任意识增强**：LiteLLM的成本地图更新与Bedrock计费修复显示，**成本透明度已成为核心需求**——对企业级采纳而言已非可选项。

> 🛠️ **开发者行动建议**：  
> - 在部署代理前，密切关注vLLM/SGLang的**FP4/FP8稳定性**。  
> - 利用**自动上下文扩展**（Ollama）和**Git-in-Chat**（Unsloth）实现更快的代理迭代。  
> - 在修复落地前，避免使用 `SimpleCPUOffload`（vLLM）与 `GGML_VK_DISABLE_FUSION`（llama.cpp）。  
> - 在多供应商环境中，使用**LiteLLM成本地图**防止预算超支。

---

**结论**：AI基础设施栈已超越原始推理速度。今日的领先者，是那些提供**稳定、代理就绪、硬件优化且成本透明**平台的项目。下一前沿并非更多FLOPs——而是**可预测、可扩展、可组合的AI执行能力**。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-25**

#### **1. 今日亮点**
vLLM 项目在多模态推理与运行时韧性方面进展迅速，关键进展集中在 **ViT CUDA 图支持**、**Rust 前端功能对齐** 和 **实时引擎重配置**。**KV 离线优化** 的核心工作持续推进，包括请求级提升策略、面向智能体工作负载的统一准入逻辑，以及零开销连接器设计。越来越多的 PR 聚焦于 **跨平台稳定性**，尤其在 ROCm 与 Intel GPU 上。

#### **2. 发布与破坏性变更**
过去 24 小时内未报告任何发布或破坏性变更。无新版本发布，亦无 API/配置的破坏性更改。

#### **3. 新模型与硬件支持**
- ✅ **Qwen4**：正通过 [Issue #72851](https://github.com/vllm-project/vllm/issues/72851) 推进原生 tokenizer 实现，以消除对 `--trust-remote-code` 的依赖。
- ✅ **Kimi K3/K2.5**：正在进行的 RFC ([#38175](https://github.com/vllm-project/vllm/issues/38175), [#77681](https://github.com/vllm-project/vllm/pull/77681)) 目标是实现完整的 ViT + PDL 集成及竞态条件修复。
- ✅ **NVIDIA Nemotron 3.5 ASR 流式（0.6b）**：已添加支持追踪 via [Issue #47455](https://github.com/vllm-project/vllm/issues/47455)。
- ✅ **ROCm (gfx1201)**：正在推进通过 [PR #77314](https://github.com/vllm-project/vllm/pull/77314) 在 R9700 显卡上运行 Mistral 5 Nano，基于 MXFP4 MoE 内核支持。
- ✅ **Intel Arc (XPU)**：针对 Qwen3.6-35B-A3B MXFP4 在结构化输出场景下的问题持续修复 ([Issue #70127](https://github.com/vllm-project/vllm/issues/70127))。

#### **4. 性能与优化**
- 🔥 **ViT 完全 CUDA 图**：[RFC #38175](https://github.com/vllm-project/vllm/issues/38175) 目标是通过 CUDA 图将完整 ViT 前向计算移至 GPU，消除多模态 prefill 中的 CPU 开销——预计显著提升 Qwen3-VL 与 GLM-V 等模型的吞吐量。
- 🚀 **HiSparse + KV 离线**：混合模型验证正在进行中；[PR #73859](https://github.com/vllm-project/vllm/pull/73859) 确保在逐出后前缀缓存依然完整。
- ⚙️ **FlashInfer PCIe IPC**：[RFC #71638](https://github.com/vllm-project/vllm/issues/71638) 提议在单节点 PCIe 主机上自动启用小规模 all-reduce 优化——某些场景下可使 MTP 性能提升高达 3 倍。
- 💡 **GDN Prefill 优化**：[PR #74026](https://github.com/vllm-project/vllm/pull/74026) 为 Triton/FLA GDN 后端启用就地 SSM 状态访问——避免在非 FlashInfer 设备上 prefill 时产生昂贵的内存拷贝。
- 📈 **MoE 调优**：[PR #74607](https://github.com/vllm-project/vllm/pull/74607) 引入针对 RTX PRO 5000 72GB 的设备特定 FP8 Triton 调优，在中等 prefill 大小下降低融合专家延迟。

#### **5. 稳定性与回归**
- ⚠️ **CUDA 非法内存访问（Xid 13/43）**：在 Qwen4-35B-A3B-FP8 + nvfp4 KV + MTP + SimpleCPUOffloadConnector 场景下报告 ([Issue #74789](https://github.com/vllm-project/vllm/issues/74789))。可能与激进的离线策略 + FP8 精度有关；暂无修复方案。
- ⚠️ **Lazy SimpleCPUOffload 复制循环**：[Bug #76426](https://github.com/vllm-project/vllm/issues/76426) 导致在 #74537 后空闲引擎出现无限复制——对长期运行服务至关重要。
- ⚠️ **DFlash-2 规划解码回归**：在 Muse Glimmer 1.5 上禁用了滑动窗口 KV 淘汰，导致 1M 上下文容量从 14.2x 降至约 2x ([Issue #75894](https://github.com/vllm-project/vllm/issues/75894))。
- 🛠️ **修复补丁可用**：
  - [PR #77702](https://github.com/vllm-project/vllm/pull/77702)：修复混合请求中的 Mooncake 本地嵌入问题。
  - [PR #77611](https://github.com/vllm-project/vllm/pull/77611)：处理 EC 生产者中的编码器绕过边缘情况。
  - [PR #75854](https://github.com/vllm-project/vllm/pull/75854)：在 Qwen3-VL 中保留剪枝视频块间的 M-RoPE 位置。

#### **6. 对应用开发者意味着什么**
- **多模态应用** 应准备利用 CUDA 图加速 ViT 处理和 `mm_device_do_normalize`——预期延迟更低、并发能力更强。
- **使用规划解码或强化学习回放的智能体** 将受益于即将推出的自适应准入逻辑 ([#68546](https://github.com/vllm-project/vllm/issues/68546)) 和改进的 KV 离线策略 ([#76227](https://github.com/vllm-project/vllm/issues/76227))。
- **生产部署** 必须监控 Qwen4 FP8 + 离线崩溃问题 ([#74789](https://github.com/vllm-project/vllm/issues/74789))，并考虑在修复前禁用 `SimpleCPUOffload`。
- **基于 Rust 的前端** 正快速成熟——[RFC #44280](https://github.com/vllm-project/vllm/issues/44280) 表明其功能即将与 Python API 对齐，支持低延迟、高吞吐的智能体应用。
- **实时重配置** ([#73184](https://github.com/vllm-project/vllm/issues/73184)) 即将支持热加载而无需服务中断——对模型服务化平台而言是颠覆性升级。

---  
*数据来源：[vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 简报 – 2026-12-25**

---

### **1. 今日重点**  
SGLang 继续积极推进全栈物理智能（Physical AI）与多模态服务，正式发布 *SGLang Diffusion* 在机器人、仿真及后训练工作负载中的集成路线图（#53203）。在基础设施方面，多个关键性能与稳定性修复已合并，包括对 Blackwell GPU（RTX PRO 6000）的优化、AMD MI355X/MI45x 支持，以及解决 HiCache 与 KV 传输路径中的高严重性内存损坏问题。值得注意的是，此前被发现的 FP4 KV 缓存解码重大性能退化问题（约慢 200 倍）已得到承认并修复。

---

### **2. 发布与破坏性变更**  
无。过去 24 小时内未发布新版本或破坏性 API/配置变更。

---

### **3. 新模型与硬件支持**  
- **NPU 支持**：通过 MegaMoE 融合与 FlashKDA 技术，在 Ascend 950 NPU 上扩展了 GLM-5.3-Flash 预填充优化支持（#60361）。  
- **AMD ROCm**：GLM-5.3 MXFP4 解码现已支持 gfx950（MI355X）架构，并提升了内核效率（#60283）。  
- **Apple Silicon**：正在基于 Torch 自有 SRT 与导出的 MLX 模型区域，重构 Apple Silicon 的推理路径（#32321）。  
- **扩散模型**：将 `miles_diffusion` 与 `multimodal_gen` 集成至核心服务栈，支持视觉-语言生成与机器人策略执行（#53203）。

---

### **4. 性能与优化**  
- **Blackwell GPU**：持续追踪并调优 RTX PRO 6000 Blackwell（SM120），重点关注最优内核设置与 PCIe 拓扑处理（#60660）。  
- **FP8 Attention**：可选启用 SM90 FP8 Attention 支持，用于缓存预填充/解码阶段，以降低内存带宽压力（#60897）。  
- **内核级优化**：  
  - 通过 JIT top-k v2 在 HiSparse 中使用逻辑索引，减少解码步耗时（#56328）。  
  - 通过优化专家选择与融合投影，提升 MoE 路由效率（#60361, #60639）。  
  - 在 Triton 内核中消除冗余的 gated-norm 统计写入（#60278）。  
- **内存效率**：  
  - 修复高并发 VLM 服务下的显存增长问题（例如在 96GiB Blackwell 上观察到 +9.29 GiB 显存下降）（#61148）。  
  - 解决 MiniCPM-V/o 在处理宽屏/竖屏图像时出现的大幅位置嵌入缓存膨胀问题（#58823）。

---

### **5. 稳定性与回归问题**  
今日报告多项高优先级稳定性问题：  
1. **严重内存损坏**：`HiCache` 在并发执行 KV 备份与 `ignore_eos` 请求时，因内存不足而崩溃，提示“即使收回所有其他请求仍内存不足”（#60581）。  
2. **严重解码崩溃**：`GDN 融合解码` 在首次使用时因 `conv_state_indices` 形状不匹配触发 `AssertionError`（#61178）。  
3. **静默数据损坏**：`zero_experts_compute_triton` 在 `hidden_dim % 256 != 0` 时静默丢弃尾列，影响 LongcatFlashMoE 等 MoE 模型（#56394）。  
4. **FP4 KV 缓存回归**：FP4 解码速度相较 BF16 降低约 200 倍，原因为每次读取均需完整池反量化（#55477）。  
5. **CUDA IMA 漏洞**：`hash_topk` 读取超出 `tid2eid` 边界，导致静默错误路由（#61250）。  

*大多数问题已有修复 PR 或正在等待合并；详见下方链接。*

---

### **6. 对应用开发者的影响**  
- **智能体与机器人**：开始为基于 SGLang 统一 LLM + 扩散模型栈构建端到端物理智能流水线——预期将获得更快、更可靠的机器人策略推理与仿真反馈循环。  
- **模型服务**：优先在 Blackwell 和 AMD GPU 上测试 FP4/FP8 量化模型——注意已知性能退化问题，直到补丁上线前需谨慎评估。  
- **高并发应用**：谨慎使用 `--mm-feature-transport cuda_ipc`；在负载下可能引发显存飙升——请监控并考虑限制并发量。  
- **自定义集成**：避免在工具名称含连字符时使用 `tool-call-parser lfm2`（如 `get-weather`）——当前会返回空响应（#60422）。  
- **部署策略**：对于多节点 PD 部署，关注延迟解码 KV 分配与后期 DP 放置的进展（#58699），以最小化预填充队列延迟。  

> 🔗 [问题 #53203](https://github.com/sgl-project/sglang/issues/53203) | [PR #60361](https://github.com/sgl-project/sglang/pull/60361) | [PR #61148](https://github.com/sgl-project/sglang/pull/61148)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **1. 今日亮点**  
最新更新聚焦于多个后端的关键性能与稳定性改进，尤其针对 SYCL（Intel Arc）和 Vulkan（AMD/NVIDIA），修复了闪光注意力（flash attention）核函数及内存处理中的关键问题。重要新增功能包括：Metal 支持 `IQ4_NL`，为 FastWan 集成优化的 OpenCL GMEM 核函数，以及对 WebGPU 和 Vulkan 中非连续输入的更好处理。

---

### **2. 发布与不兼容变更**  
过去 24 小时内未发布新版本。但多个 PR 引入了向后不兼容的变更：  
- **#35786**：在 `mtmd_model_loader` 中，当检测到不支持的 `subsampling_factor` 时，将 `GGML_ASSERT` 替换为 `std::runtime_error` —— 可能影响下游模型加载器中期望立即终止的行为。  
- **#35839**：现在将可选消息字段（如 `reasoning_content`、`tool_call_id` 等）中的 `null` 值视为缺失而非抛出 HTTP 500 错误 —— 这是对 `/v1/chat/completions` 的行为变更。  
- **#35838**：对 MTMD 图像批处理强制要求形状一致 —— 之前允许形状不匹配，可能导致静默错误。  

👉 [PR #35786](https://github.com/ggml-org/llama.cpp/pull/35786) | [PR #35839](https://github.com/ggml-org/llama.cpp/pull/35839) | [PR #35838](https://github.com/ggml-org/llama.cpp/pull/35838)

---

### **3. 新模型与硬件支持**  
- **新量化格式**：用于 Loyal Puli / Muse-Glimmer 模型的三元量化格式 `TQ1_G` 现已支持 CPU、Metal 与 CUDA（通过 **#35832**）。  
- **模型支持**：通过 **#33875** 新增对 ERNIE 5.5 的支持，取代此前的草稿 PR。  
- **硬件/后端**：  
  - **SYCL**：为 `FLASH_ATTN_EXT` 添加 `kv_rows` 支持（**#33487**），并优化了 DPAS 解码核函数中的 K/V 阶段调度（**#34832**）。  
  - **OpenCL**：新增基于 GMEM 的 `FLASH_ATTN_EXT`、`MUL_MAT` 与 `CONV_3D` 核函数（**#32302**、**#32286**、**#32269**）—— 对 FastWan 场景至关重要。  
  - **WebGPU**：通过点积前的 Q 缩放修复了闪光注意力中的 F16 溢出问题（**#35064**）。  
  - **Haiku OS**：通过 **#33168** 添加构建支持。

👉 [PR #35832](https://github.com/ggml-org/llama.cpp/pull/35832) | [PR #33875](https://github.com/ggml-org/llama.cpp/pull/33875) | [PR #33487](https://github.com/ggml-org/llama.cpp/pull/33487) | [PR #35064](https://github.com/ggml-org/llama.cpp/pull/35064)

---

### **4. 性能与优化**  
- **SYCL**：在 DPAS 解码核函数中重叠调度 K/V 数据与计算，降低延迟；预计在 Xe2 设备上获得显著提升（**#34832**）。  
- **OpenCL**：GMEM 核函数减少内存流量，提升大规模操作吞吐量（专为 FastWan 优化）。  
- **Metal**：`IQ4_NL` 支持扩展了 Apple Silicon 推理中的低比特量化选项（**#35826**）。  
- **CPU (RISC-V)**：在 `quantize_row_q8_0/1` 中显式启用 RMM 舍入，确保与标量参考实现一致（**#35399**）。  
- **CUDA**：稀疏闪光注意力解码现可通过行转换器支持 `q4_0` K/V 缓存（**#34075**），实现高效的 MoE 推理。  
- **闪光注意力**：SYCL 与 Vulkan 的优化避免了不必要的回退路径（例如，通过 **#34272** 修复长提示下 MKL 无故中止的问题）。

👉 [PR #34832](https://github.com/ggml-org/llama.cpp/pull/34832) | [PR #34075](https://github.com/ggml-org/llama.cpp/pull/34075) | [PR #35064](https://github.com/ggml-org/llama.cpp/pull/35064)

---

### **5. 稳定性与回归问题**  
今日报告高严重性问题：  
1. **Vulkan 回归**：自 `b13151` 版本起，Qwen4-35B-A3B 在 Intel iGPU 上解码速度下降 2.5 倍 —— 通过禁用融合（`GGML_VK_DISABLE_FUSION=1`）可临时解决（**#35715**）。  
2. **SYCL 闪光注意力崩溃**：当 `GGML_SYCL_FA_ONEDNN_MAX_KV > 0` 且提示长度达 14k 时，MKL 回退触发中止（**#34272**）。  
3. **服务器内存泄漏**：长时间嵌入请求在取消后未释放，导致服务无响应，尽管 `/health` 接口仍报告正常（**#31704**）。  
4. **设备状态报告错误**：`llama-server --list-devices` 即使 GPU 空闲也显示零内存占用（**#34271**）。  
5. **上下文检查点失效**：混合/递归模型在推理过程中丢失上下文完整性（**#24055**）。  

修复进行中：  
- **#35715**：正在调查 Vulkan 内核选择逻辑。  
- **#34272**：修补内核调度路径，避免在高 KV 负载下触发 MKL 回退。  

👉 [Issue #35715](https://github.com/ggml-org/llama.cpp/issues/35715) | [Issue #34272](https://github.com/ggml-org/llama.cpp/issues/34272) | [Issue #31704](https://github.com/ggml-org/llama.cpp/issues/31704)

---

### **6. 对应用开发者的影响**  
- 若在 Intel iGPU 上运行 Qwen4-35B-A3B，建议使用 `GGML_VK_DISABLE_FUSION=1`，直到 **#35715** 修复。  
- 使用 ROCm 上的 Mistral 5 Nano Flash 时，避免设置 `ubatch > 64`，直至 **#35129** 解决。  
- 更新聊天客户端以正确处理可选字段中的 `null` 值（如 `tool_call_id`）—— 应预期为优雅降级而非 500 错误（**#35839**）。  
- 若在 Intel Arc Pro B70 上使用长上下文模型，请启用 `GGML_SYCL_FA_ONEDNN_MAX_KV=0` 或修补 SYCL 后端。  
- 在 MTMD 流水线中验证图像批次形状 —— 系统现已拒绝形状不匹配的图像（**#35838**）。  
- 考虑在 CPU/Metal/CUDA 平台使用 `TQ1_G` 量化格式以适配 Muse-Glimmer 类模型（**#35832**）。  

> ✅ **实用提示**：密切关注 **#35715** 与 **#34272** 的紧急修复进展 —— 两者均显著影响生产环境的推理性能。

---  
*数据来源：截至 2026-12-25 的 GitHub 信息*  
🔗 [llama.app](https://llama.app) | [认证记录](https://github.com/ggml-org/llama.cpp/attestations)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

### **Ollama Digest — 2026-12-25**

#### **1. 今日亮点**  
Ollama v0.40.26 在 Muse Glimmer 1.0/1.5 的工具调用可靠性方面实现关键改进，并通过兼容 OpenAI 接口的端点提供更快的流式响应。性能提升包括：在 Claude Code（MLX 运行时）中优化提示缓存，以及支持自动内存自适应加载的上下文处理。一项重大合并请求（#20883）现已默认让模型加载可容纳于 GPU 内存的最大上下文，显著提升高上下文工作流的可用性。

#### **2. 发布与破坏性变更**  
- **v0.40.26**：  
  - 改进 `muse-glimmer` 1.0 和 1.5 的工具调用可靠性（#20728, #20855）。  
  - 因客户端编辑期间保持提示缓存，Claude Code on MLX runner 响应速度加快（#20855）。  
  - 通过兼容 OpenAI API 的端点提升流式传输效率。  
  - *未报告破坏性变更*；向后兼容性已保留。

#### **3. 新模型与硬件支持**  
- **Dory2.0-4B (NVIDIA-Nemotron-Labs-Dory2.0-4B)**：  
  新增对 **Dory2.0 架构** 的支持，该架构为循环混合门控-增量-乘积语言模型，具备弹性潜在递归（`dory2.num_loops`），最大支持 256K 上下文。  
  → [Issue #20873](https://github.com/ollama/ollama/issues/20873) | [PR #20873](https://github.com/ollama/ollama/pull/20873)  
- **ROCm 与 Metal (MLX)**：  
  持续优化 Apple Silicon 平台上的 MLX 运行时，修复因果媒体扩展过程中前缀缓存损坏问题（#20859）。

#### **4. 性能与优化**  
- **上下文自动缩放**：  
  PR #20883 引入动态上下文加载机制——模型现在将使用 **当前 GPU 内存中可容纳的最大上下文**（最高可达其理论上限），而非固定限制（如 4k/32k）。这提升了吞吐量并减少了手动调优需求。  
  → [PR #20883](https://github.com/ollama/ollama/pull/20883)  
- **分词器加速**：  
  将分词器移至根目录并优化 BPE 编码，使每次热会话的内存分配减少 **95%**，每次热代码提示减少 **98.8%**。冷会话的 p99 延迟从 **60µs 降至 46µs**。  
  → [PR #20737](https://github.com/ollama/ollama/pull/20737)  
- **KV 缓存效率**：  
  修复多请求场景下非连续槽位的问题（PR #20398），解决了并发情况下约 43% 的解码吞吐量下降问题——对智能体工作负载至关重要。

#### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复合并请求 |  
|------|----------|--------|--------|  
| `ollama ps` 显存报告错误（与 `rocm-smi` 对比） | 高 | 开放 (#17251) | [PR #20886](https://github.com/ollama/ollama/pull/20886) *(修复内存计数不足)* |  
| Windows 自启动路径未加引号导致登录提示 | 中 | 开放 (#20671) | 尚无修复 |  
| Glimmer 解析器在键名含空格时丢弃工具调用 | 高 | 开放 (#18390) | [PR #20239](https://github.com/ollama/ollama/pull/20239) *(语法约束工具调用)* |  
| DFlash2 模型在小幅度回退时丢失前缀缓存 | 高 | 开放 (#20517) | 尚无修复 |  
| `/v1/chat/completions` 流静默终止，由 Glimmer 解析器错误引发 | 高 | 已关闭 (#19792) | 最新版本已打补丁 |

> ⚠️ **重要提示**：多个问题影响工具调用正确性和内存统计——依赖精确推理控制的开发者应关注 PR #20886 与 #20239。

#### **6. 对应用开发者的影响**  
- **智能体构建者**：预计 Glimmer 1.5 的工具调用更可靠，且上下文保留能力增强（尤其适用于视觉模型）。当 `OLLAMA_NUM_PARALLEL > 1` 时，请使用 `--kv-unified` 避免吞吐量下降（#20398）。  
- **模型托管与边缘应用**：自动上下文功能（#20883）消除了手动上下文调优的需求，非常适合动态、高上下文智能体。  
- **API 客户端**：需关注 `/v1/messages` 行为——现对过长提示返回 HTTP 400（PR #20774），可实现对话内容主动压缩。  
- **运维与部署**：可通过 `server.json` 启用 `envconfig`（PR #20887），简化 systemd、launchd 及 CI 环境管理。  
- **能耗监控**：建议参与 #19789 —— 暴露每响应的 GPU 能耗数据，有助于成本建模与可持续性追踪。

> 🔗 **关键链接**：  
> - [v0.40.26 发布说明](https://github.com/ollama/ollama/releases/tag/v0.40.26)  
> - [Dory2.0 支持问题](https://github.com/ollama/ollama/issues/20873)  
> - [自动上下文合并请求 #20883](https://github.com/ollama/ollama/pull/20883)  
> - [显存报告修复合并请求 #20886](https://github.com/ollama/ollama/pull/20886)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 简报 — 2026-12-25**

#### **1. 今日亮点**
LiteLLM v1.115.1 和 v1.114.3 版本已发布，修复了速率限制、流式工具调用重建以及内存泄漏等关键问题。主要更新包括：将 Mistral Large 4 的输出令牌数上限设为 262,144，防止出现 400 错误；修复图像处理（`auto` 细节模式）中静默的令牌计数不足问题。代理现在能正确根据基础模型对 Bedrock 应用推理配置文件进行计费，解决了长期存在的费用误报问题。

#### **2. 发布与破坏性变更**
- **v1.115.1** 和 **v1.114.3** 为最新稳定版本。  
  🔐 验证方式：  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.115.1
  ```
- **关键修复**：`mistral-large-4` 现在强制设置 262,144 输出令牌上限（PR #61582），避免上游服务触发 400 错误。
- **计费准确性**：Bedrock 配置文件的 ARN 现在基于其解析出的基础模型进行计费（PR #61323）。
- **令牌脱敏**：文档已修正——`redact_tokens_in_spend_logs` 为**可选启用**，默认不开启（问题 #61520）。

#### **3. 新模型与硬件支持**
- ✅ **新增 SerpWiz 搜索服务提供商**（PR #61579）：通过 `litellm.search(search_provider="serpwiz")` 实现低成本谷歌搜索集成（每 1K 次查询仅 $0.1125）。
- ✅ **BetterToken 服务提供商支持**（PR #61578）：新增支持基于 JSON 配置的 OpenAI 兼容服务提供商，适用于预付费或月度访问。
- ✅ **华为 MaaS DeepSeek-V4.1-Flash-1214 成本映射条目**（PR #61578）：官方定价现已纳入成本映射表。
- ✅ **BeatAPI 集成**（PR #61001）：完整支持 OpenAI 兼容服务提供商，包含凭证验证和成本追踪功能。

#### **4. 性能与优化**
- 📈 **基于延迟的路由修复**：工作节点不再互相覆盖 Redis 中的延迟采样数据（PR #61479），显著提升分布式环境下的路由准确性。
- ⚡ **图像令牌计数修复**：`calculate_img_tokens()` 现在正确将 `"auto"` 细节模式视为等同于 `"high"`，防止静默的令牌计数不足（PR #33790）。
- 🔄 **流式工具调用 ID 保留**：Ollama 原始工具调用 ID 在流式传输中得以保留（PR #61578），修复了 UUID 替换错误。
- 🧠 **成本引擎探索**：Python 成本逻辑初步迁移到 Rust（`litellm/cost`）中（PR #61178），有望实现更快的定价解析速度。

#### **5. 稳定性与回归问题**
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|------|--------|--------|
| P0 | 升级至 v1.105.1 → v1.106.4 后，每分钟约产生 100 MB 内存泄漏 | 已关闭 | [PR #48678](https://github.com/BerriAI/litellm/issues/48678) |
| P1 | `/v1/messages`（Bedrock Converse）在断开连接时按缓存无关估算计费 | 开放 | [Issue #56850](https://github.com/BerriAI/litellm/issues/56850) |
| P1 | 检测到越狱后内容过滤器永久阻断 | 开放 | [Issue #47248](https://github.com/BerriAI/litellm/issues/47248) |
| P2 | 异步输入回调未被分发 | 开放 | [Issue #43494](https://github.com/BerriAI/litellm/issues/43494) |
| P2 | `/v1/systemone` 的预算预留远超实际成本 | 开放 | [Issue #61208](https://github.com/BerriAI/litellm/issues/61208) |
| P2 | 流式工具调用名称/ID 仅从最后一个片段重建 | 开放 | [Issue #44392](https://github.com/BerriAI/litellm/issues/44392) |

> 🔍 **注意**：多个高严重性问题仍处于开放状态；用户应持续关注更新。

#### **6. 对应用开发者的意义**
- **避免费用意外**：确保成本映射表及时更新（尤其是华为 MaaS 与 BeatAPI），若日志中涉及敏感数据，请显式启用 `redact_tokens_in_spend_logs`。
- **流式安全注意**：谨慎使用护栏机制——当前实现可能在检测到越狱后永久阻断所有后续请求（PR #47248）。
- **使用稳定版本**：因已知内存泄漏问题，生产环境请避免使用 v1.106.4 及以上版本（建议回滚）。
- **充分利用新服务提供商**：使用 SerpWiz 实现低成本搜索，使用 BetterToken 获得灵活的 API 访问能力。
- **未来兼容性配置**：关注即将推出的 UI 与 SDK 改进中关于 i18n（问题 #19730）和异步回调分发（问题 #43494）的变动。

---  
*简报生成时间：2026-12-25 | 来源：[GitHub - BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-25**

---

### **1. 今日亮点**  
最新发布的 `v0.1.942-beta` 版本带来重大用户体验升级，新增聊天内集成 Git 功能、项目文件夹支持以及统一的侧边栏以管理文件、变更记录和辅助聊天——显著优化了多文件代理工作流。与此同时，针对 GPU 推理（特别是 AMD RX 9000 系列）的关键性能修复，以及对大上下文窗口更优的处理能力已合并，大幅提升了长会话中代理的实时响应速度。

---

### **2. 发布与破坏性变更**  
- **`v0.1.942-beta`（发布于 2026 年 12 月 24 日）**：  
  - 新增 **聊天内 Git 支持**，可在聊天界面内直接进行文件版本控制、提交、推送及浏览。  
  - 增加 **项目文件夹** 和 **持久化侧边栏**，确保文件、变更记录和辅助聊天始终与对话并列可见。  
  - **活动视图** 将所有与某次聊天相关的事件集中展示在一处。  
  🔗 [GitHub Release v0.1.942-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.942-beta)

> ⚠️ **迁移提示**：从 `0.1.940` 或更早版本升级的用户可能因时间戳解析回归问题（`e.createdAt?.getTime is not a function`）导致保存的辅助聊天无法正常加载 —— 详见 Issue #25927。

---

### **3. 新模型与硬件支持**  
- **AMD Radeon RX 9000 系列（RX 9060 XT, R9700）**：  
  - 通过优化内核实现生成与 GRPO 步骤的完整支持；**生成速度最高提升至 4 倍**（例如 12.0 秒 → 4.2 秒）。  
  - LoRA 适配器现在可完全利用可用显存，不再被截断。  
  🔗 PR #26192

- **Mistral 5 Flash 422B-A24B (MoE) GGUF**：  
  - 已提交功能请求以支持 MXFP4 专家卸载（Issue #25566），待实现。

- **Ryzen AI Max（128GB）**：  
  - Studio 错误报告 MiniMax-H3 模型过大，尽管内存充足；修复 PR #26191 已解决误判问题。

- **NVIDIA RTX Spark N1X（ARM64 Windows）**：  
  - 因未签名的 `.pyd` 文件仍受 Smart App Control 阻拦（见 Issue #20702）。

---

### **4. 性能与优化**  
- **GPU 推理加速**：  
  - **RX 9000 显卡**：LTX-2.5 视频步骤生成时间从约 38 秒降至约 18 秒/步（PR #26153）。  
  - **GRPO 训练步骤**：在 RX 9060 XT 上最高提速 **4 倍**（12.0 秒 → 4.2 秒），在 R9700 上提速 **1.3–4 倍**（PR #26192）。  
  - **图像模型加载**：不再阻塞其他请求的原生引擎响应（PR #25730）。

- **系统级优化**：  
  - **模型选择器刷新**：当无新模型时，脚本执行时间减少约 40%（PR #25804）。  
  - **视频片段加载**：使用多核解码，H.264/VP9 片段加载速度提升 **3 倍**（4.2 秒 → 1.1 秒）（PR #25755）。  
  - **大型角色库**：标签返回不再导致回复暂停（PR #25718）。  
  - **工具输出流式传输**：高输出工具不再冻结 UI（延迟从 20 秒降至 2 秒）（PR #25803）。

- **内存与负载效率**：  
  - 在 Vulkan 上构建的 `llama.cpp` 相比上游版本出现**显著性能下降**（`q4_0` KV 缓存）——正在调查中（Issue #25596）。  
  - 在 iGPU 上强制 mmap 超大模型会导致解码速率从约 22 tok/s 降至约 3 tok/s —— 现在通过 `--load-mode none` 覆盖已失效（Issue #25647）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 影响 | 修复 PR |
|---------|------|--------|--------|--------|
| 严重 | 代理在最终工具调用后重复回答（Issue #25766） | 开放 | 长代理链中陷入无限循环 | 尚无 PR |
| 严重 | DeepSeek-V4.1-Flash-1214 GSQ-RCO IQ1_S/IQ1_M 模型在 GPU 上推理崩溃（b13559） | 开放 | 模型在 GPU 上不可用 | PR #25491 |
| 高 | Studio 在缓存模型含空标签时崩溃（Issue #26095） | 已关闭 | 本地设备中心不稳定 | PR #26095 |
| 高 | Defender 将安装包标记为木马（Wacatac.H!ml） | 已关闭 | 导致 Win11 上无法安装 | PR #25581 |
| 中 | macOS 上回车键失效（Issue #25364） | 已关闭 | 用户体验障碍 | 已在 0.1.942-beta 中修复 |
| 中 | 工具调用接近压缩阈值时触发上下文预算耗尽（Issue #25533） | 开放 | 过早截断 | 尚无修复 |
| 低 | 安装程序重启 314 MiB 下载（无 HTTP Range 恢复支持） | 开放 | 更新体验缓慢 | PR #25759 |

> 🔥 **最高优先级**：代理重复回答循环（Issue #25766）和 DeepSeek 模型在 GPU 上的崩溃（Issue #25491）正阻碍核心代理工作流。

---

### **6. 对应用开发者的意义**  
- **构建具备本地 Git 集成的健壮代理**：利用新推出的聊天内 Git 与文件夹系统，可在代理会话中直接管理代码、配置和日志——非常适合用于 CI/CD 自动化和可复现研究。  
- **针对 AMD GPU 优化**：若面向高吞吐推理场景，优先部署于 RX 9000 系列——预计 **生成与 GRPO 步骤最高提速 4 倍**。在上游修复前，请避免在 Vulkan 上使用 `q4_0` KV 缓存。  
- **谨慎处理上下文**：注意自动压缩阈值可能导致即使仍有空间也提前丢弃上下文（Issue #25533）。建议显式设置 `max_tokens` 并监控令牌预算。  
- **避免不稳定的构建**：不要在安全策略较弱的系统（如 Microsoft Defender + Smart App Control）上部署 `0.1.941-beta` 或 `0.1.942-beta`，因其已被标记为木马。目前建议使用 `0.1.940`。  
- **利用新接口**：`/v1/audio/transcriptions` 路由现已正确使用下载的 Whisper 模型（PR #26190），支持可靠的离线语音转写流水线。

👉 **建议**：关注 PR #25774（更好基于文件的回答）和 #26191（正确模型尺寸判定），以获取知识驱动代理行为的即将改进。

---  
*数据来源：GitHub 项目 unslothai/unsloth — 2026 年 12 月 25 日*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*