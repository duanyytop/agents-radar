# AI 基础设施日报 2026-12-30

> 生成时间: 2026-12-30 02:58 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-30**

---

### **1. 生态概览**

截至2026年末，AI推理与服务生态正迅速向**解耦化、多模态化、硬件优化型**部署模式收敛。各项目日益聚焦于通过先进的KV缓存管理、推测性解码以及PD（每设备）解耦技术，实现高吞吐的智能体工作负载。在底层推理引擎（vLLM、llama.cpp、SGLang）与上层编排工具（Ollama、LiteLLM）之间，已形成清晰的分野，而Unsloth则处于微调与本地运行时体验的交汇点。Blackwell（SM120）和RDNA4（gfx12x）/MI300X硬件在所有项目中占据主导地位，表明生产环境推理正加速向新一代GPU架构迁移。

---

### **2. 活动对比**

| 项目       | 近7日开放问题数 | 近7日合并PR数 | 近24小时发布数 | 核心活动焦点 |
|---------------|------------------------|------------------------|-----------------------|--------------------|
| **vLLM**      | 87                     | 52                     | 无                    | KV卸载、MoE核函数、混合模型稳定性 |
| **SGLang**    | 94                     | 46                     | 无                    | NPU/ROCm支持、PD解耦、CI可靠性 |
| **llama.cpp** | 78                     | 39                     | 仅安全补丁            | 推测性解码修复、量化安全性 |
| **Ollama**    | 112                    | 28                     | 无                    | 桌面端用户体验、上下文窗口自动化、内存泄漏 |
| **LiteLLM**   | 65                     | 41                     | v1.117.0-rc.1         | 预算控制、可观测性、安全性 |
| **Unsloth**   | 103                    | 32                     | 无                    | 模型生命周期、ROCm稳定性、令牌计费 |

> ✅ *洞察*：Ollama因平台特定的用户体验与稳定性问题导致问题数量领先；vLLM以高质量的PR在工程迭代速度上占据优势，聚焦核心性能与稳定性。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 (原生分词器)** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1 (MXFP4/KV)** | ✅ (SM120, ROCm) | ✅ (Ascend, ROCm) | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 E4B (thinking=false)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **EXAONE 4.5 / K-EXAONE** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Raon-1-nano (3.1B GGUF)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Granite Speech 4.1 / Voxtral (音频)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Mamba+Attention 混合模型** | ✅ (PR #78889) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Strata Engine (提案)** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (社区驱动) |

> 🏆 **领跑者**：**vLLM** 在前沿模型支持上领先，尤其在 **Qwen4**、**DeepSeek-V4.1** 和 **混合Mamba+Attention模型** 上，基于SM120与ROCm实现原生优化。  
> 📈 **新锐力量**：**Unsloth** 在音频及训练工作流等细分领域快速崛起，而 **SGLang** 在 **Ascend NPU** 与 **多模态OCR** 支持方面展现强劲势头。

---

### **4. 性能前沿**

| 优化方向          | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存卸载**     | ✅✅✅ | ✅✅ | ❌ | ❌ | ❌ | ❌ |
| **推测性解码**    | ✅✅ | ✅✅ | ⚠️ (严重缺陷) | ❌ | ✅ | ❌ |
| **MoE & GEMM核函数**      | ✅✅✅ | ✅✅ | ✅ | ❌ | ❌ | ✅ (ROCm) |
| **批处理与批处理一致性** | ✅✅ | ❌ | ❌ | ✅ (上下文自动缩放) | ✅ (标签缓存) | ❌ |
| **量化安全性**     | ✅ | ✅ | ⚠️ (IQ2/IQ3 DC偏移) | ❌ | ❌ | ❌ |
| **多设备解耦** | ✅✅ | ✅✅✅ | ❌ | ❌ | ❌ | ❌ |

> 🔥 **热点分析**：  
> - **vLLM** 与 **SGLang** 在 **PD解耦** 与 **按需触发的EC编码** 方面领先，这对低延迟智能体流水线至关重要。  
> - **llama.cpp** 尽管内核级优化强大，但在推测性解码与量化方面存在重大稳定性问题。  
> - **Ollama** 的动态上下文窗口自动化代表了用户体验的重大突破，但并发场景下存在内存过载风险。

---

### **5. 层级定位**

| 项目       | 主要层级             | 角色摘要 |
|---------------|----------------------------|-------------|
| **vLLM**      | 推理引擎           | 高性能、可扩展的大模型推理引擎；在云与数据中心部署中占据主导地位。 |
| **SGLang**    | 推理引擎 + 编排器 | 多模态、支持PD感知的引擎，具备强大的NPU/ROCm支持；适用于边缘与机器人场景。 |
| **llama.cpp** | 本地运行时 / 嵌入式     | 轻量级、跨平台推理运行时；适用于边缘设备、桌面应用及离线使用。 |
| **Ollama**    | 本地运行时 + UI网关 | 开发者友好的本地服务器，带图形界面；连接本地推理与用户体验。 |
| **LiteLLM**   | LLM网关 / 编排层  | 支持多厂商路由、成本控制与可观测性的通用API层——对SaaS与企业应用至关重要。 |
| **Unsloth**   | 微调 + 本地运行时 | 以训练为核心，兼具强本地推理能力；适合研究与智能体原型开发。 |

> 🔄 **关键差异**：  
> - **vLLM/SGLang** 正逐步成为事实上的**数据中心级引擎**。  
> - **llama.cpp/Ollama** 在**桌面与边缘部署**中占据主导。  
> - **LiteLLM** 正演变为**企业级网关层**。  
> - **Unsloth** 占据独特位置：**微调 + 本地推理**，社区采纳率持续上升。

---

### **6. 趋势信号**

#### 🔍 **提取的行业趋势（2026年12月）：**
1. **硬件专业化不再是可选项**：  
   - 所有主要项目均针对 **Blackwell (SM120)**、**RDNA4 (gfx12x)** 与 **MI300X (gfx942)** 进行优化。  
   - **NPU (Ascend)** 与 **PPU (T-Head)** 支持正在快速扩展——表明对非NVIDIA芯片的多样化硅片需求日益增长。

2. **解耦是下一前沿**：  
   - **vLLM (#77574)** 与 **SGLang (#61881)** 正积极构建 **PD (Per-Device) 解耦系统**，允许计算、内存与I/O在节点间拆分。这为**智能体系统的真正横向扩展**铺平道路。

3. **生产环境中稳定性高于速度**：  
   - **推测性解码中的严重缺陷 (llama.cpp #33673)**、**KV缓存损坏 (Ollama #20349)** 与 **内存泄漏 (LiteLLM #62262)** 等问题凸显：**可靠性已成为比原始吞吐量更高的优先级**。

4. **安全与可观测性不容妥协**：  
   - **提示缓存权限 (llama.cpp)**、**Docker镜像签名 (LiteLLM)** 与 **缓存年龄头信息 (LiteLLM)** 等特性反映出生态系统日趋成熟，信任与审计能力已深度集成。

5. **以智能体为中心的设计占主导**：  
   - 如 **会话感知的KV提示 (vLLM)**、**多轮视频缓存 (SGLang)** 与 **动态上下文缩放 (Ollama)** 等功能，均专为**长周期、迭代式智能体工作流**而设计。

---

### ✅ **面向应用开发者的行动建议**

- **针对智能体与长上下文应用**：优先选择 **vLLM 或 SGLang**，因其在PD解耦与推测性解码方面成熟度更高。
- **针对边缘/本地部署**：使用 **llama.cpp**（追求完全控制）或 **Ollama**（追求用户体验）。
- **针对SaaS/网关层**：选择 **LiteLLM** 实现成本控制、可观测性与多提供商路由。
- **针对微调 + 本地推理**：**Unsloth** 提供最集成的工作流。
- **避免**：在 #33673 修复前使用 `--spec-type draft-mtp` 与 Qwen4；在Ollama部署中验证模型完整性。

> 🛠️ **实用技巧**：关注 **issue #25700 (vLLM)** 与 **PR #21086 (Ollama)** —— 它们代表了下一代 **配置规范性与正确性保障**，对生产系统至关重要。

---  
*生成时间：2026-12-30 | 数据来源：截至最新提交日志的GitHub仓库*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-30

---

### **1. 今日亮点**

vLLM 正在快速演进，朝着生产级、解耦式推理方向迈进，在 **KV 缓存卸载**、**多模态效率优化** 以及 **ROCm 性能提升** 方面取得显著进展，支持 Qwen4 和 DeepSeek-V4.1 等下一代模型。关键 PR 实现了通过自适应调度提升 GPU 利用率，优化 RDNA4 上的 MoE 内核，并改进推测解码与长上下文负载的处理——同时解决了混合模型启动时的关键稳定性问题及卸载协调难题。

---

### **2. 发布与破坏性变更**

*过去 24 小时内未发布新版本。*  
然而，**PR #78889** 引入了一个关键修复：限制 FlashInfer JIT 作业数量，并对 Mamba 混合模型（如 Qwen3.8/Qwen4）的 `max_num_seqs` 进行钳制，防止在 SM120 GPU 上启动时发生 OOM 崩溃。此为 **非向后兼容的行为变更**，可能影响依赖高并发混合模型的用户——**若使用 Mamba+Attention 混合模型，请立即更新**。  
🔗 [PR #78889](https://github.com/vllm-project/vllm/pull/78889)

---

### **3. 新模型与硬件支持**

- ✅ **原生 Qwen4 Tokenizer**：PR #72851 已关闭；原生 Qwen4 tokenizer 支持已移除对 `--trust-remote-code` 的依赖。  
  🔗 [Issue #72851](https://github.com/vllm-project/vllm/issues/72851) | [PR #72851](https://github.com/vllm-project/vllm/pull/72851)

- ✅ **DeepSeek-V4.1 支持 SM120 与 ROCm（MI300X）**：  
  - PR #75464 启用 `--kv-cache-dtype nvfp4_ds_mla` 及 Blackwell（SM120）上的内联 MXFP8 布局。  
  - PR #76085 为 MI300X（gfx942）上的 Qwen4-35B-A3B 添加 `--monokernel` 支持，解决因 LDS 限制导致的启动失败问题。  
  🔗 [PR #75464](https://github.com/vllm-project/vllm/pull/75464) | [PR #76085](https://github.com/vllm-project/vllm/pull/76085)

- ✅ **ROCm GEMM 优化（gfx12x，RDNA4）**：多项 PR 提升 MoE 与线性层性能：  
  - PR #74827：对对称 int4 W4A16 MoE 采用自适应行切片。  
  - PR #74496：融合 MoE 内核中的分组对齐快速路径。  
  - PR #74856：按批次大小固定 MXFP4 矩阵乘法块。  
  🔗 [PR #74827](https://github.com/vllm-project/vllm/pull/74827) | [PR #74496](https://github.com/vllm-project/vllm/pull/74496) | [PR #74856](https://github.com/vllm-project/vllm/pull/74856)

---

### **4. 性能与优化**

- 🚀 **推测解码效率提升**：PR #72115 通过提前退出后缀扫描并根据实际批大小绑定网格尺寸，减少 `SuffixSpeculator` 中不必要的 GPU 工作。预计在高竞争场景下可提升吞吐量。  
  🔗 [PR #72115](https://github.com/vllm-project/vllm/pull/72115)

- 🚀 **按需驱动的 EC 编码（PD 解耦）**：PR #77574 实现编码器与预填充/解码工作进程之间的逐 token 手动移交，减少多模态代理中的冗余视觉计算，对低延迟代理流水线至关重要。  
  🔗 [PR #77574](https://github.com/vllm-project/vllm/pull/77574)

- 🚀 **零开销卸载连接器**：Issue #77160 跟踪消除 `OffloadingConnector` 中空闲开销的努力。当前重点：当无缓存命中时最小化影响。  
  🔗 [Issue #77160](https://github.com/vllm-project/vllm/issues/77160)

- 🚀 **批处理无关的推理优化**：Issue #27433 推动确定性批处理与跨运行性能一致性的改进，使代理型工作负载的扩展更可预测。  
  🔗 [Issue #27433](https://github.com/vllm-project/vllm/issues/27433)

---

### **5. 稳定性与回归问题**

- ⚠️ **混合模型上 FlashInfer JIT OOM**：在 RTX PRO 6000（SM120）上报告两次启动崩溃，源于 FlashInfer JIT 编译未受控。已在 **PR #78889** 中修复，通过限制 `MAX_JOBS` 并钳制 `max_num_seqs`。  
  🔗 [PR #78889](https://github.com/vllm-project/vllm/pull/78889)

- ⚠️ **v0.32.0 版本中 Kimi Linear APC 崩溃**：在前缀缓存状态不同时，观察到不同贪婪输出（零缓存命中情况）——与 #68157 引入的 KDA 检查点逻辑相关。  
  🔗 [Issue #70726](https://github.com/vllm-project/vllm/issues/70726)

- ⚠️ **多卡机器上设备能力读取错误**：Issue #74359 报告设备能力从 NVML 设备 0 读取，而非模型实际使用的 GPU，可能导致错误的内核选择。  
  🔗 [Issue #74359](https://github.com/vllm-project/vllm/issues/74359)

- ⚠️ **DGX Spark（GB10）睡眠唤醒崩溃**：尽管睡眠等级 1 正常，但 EngineCore 在 `wake_up` 时仍崩溃。暂无修复。  
  🔗 [Issue #50011](https://github.com/vllm-project/vllm/issues/50011)

---

### **6. 对应用开发者的意义**

- **构建鲁棒的代理系统**：借助会话感知的 KV 提示（#52113）、统一准入策略（#76227）和零开销卸载追踪（#77160），现在可精细控制缓存复用与内存压力——非常适合多轮对话或强化学习型工作流。

- **优化多模态推理**：请使用 `--media-io-kwargs` 替代已弃用的 `VLLM_VIDEO_LOADER_BACKEND`（#78880），并利用按需驱动的 EC 编码（#77574）避免冗余图像处理。

- **在 ROCm 上部署更安心**：针对 RDNA4（gfx12x）和 MI300X（gfx942）的新优化，为 Qwen4 与 DeepSeek-V4.1 解锁高性能推理——对面向 AMD 硬件的云服务商尤为重要。

- **避免启动失败**：若使用混合模型（Mamba + attention），**请立即应用 PR #78889**，防止引擎启动时发生 OOM 崩溃。

- **准备支持实时重配置**：RFC #73184 提出热重载与计划内热重启功能——未来将部署升级实现零停机。

> 💡 **实用提示**：关注 issue #25700 —— 环境变量弃用即将推动配置管理迁移至 CLI/配置文件，简化部署与可观测性。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# **SGLang 摘要 – 2026-12-30**

---

### **1. 今日亮点**  
SGLang 项目持续推进对**多模态推理**、**NPU（Ascend）优化**以及**PD 分离式可扩展性**的支持，关键的 PR 实现了更快的视觉编码、混合 KV 缓存池化以及在 Blackwell 和 AMD 硬件上的更优内存管理。目前正进行关键稳定性工作，以解决不稳定的 CI 基础设施及高并发场景下 KV 缓存处理中的长期问题。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未报告任何发布或破坏性变更。未发布新版本或破坏性 API/配置更改。

---

### **3. 新模型与硬件支持**  
- **Ascend NPU**：通过 [PR #58735](https://github.com/sgl-project/sglang/pull/58735) 完整支持 **Unlimited-OCR-2**，显著提升 Ascend 950/910C 上的 OCR 能力。  
- **DeepSeek-V4.1 与 GLM-5.4**：针对 Ascend A5 的 **MXFP4 KV 缓存**引入新优化（[PR #62780](https://github.com/sgl-project/sglang/pull/62780)），将每标记的 KV 存储量减少约 65%（从 1,152 字节降至 400 字节）。  
- **AMD ROCm (gfx950 / MI355X)**：持续跟踪 **Qwen3.8-27B-Quark-AWQ-MXFP4** 与 **DeepSeek-V4.1-Flash** 的性能表现（[#49324](https://github.com/sgl-project/sglang/issues/49324), [#49327](https://github.com/sgl-project/sglang/issues/49327)），包括 DSpark 试探性解码功能。  
- **T-Head PPUs**：扩展部署与快速入门文档（[PR #56670](https://github.com/sgl-project/sglang/pull/56670)）。

---

### **4. 性能与优化**  
- **多模态**：  
  - 新增 **固定分辨率多摄像头预处理快速路径**（[PR #62828](https://github.com/sgl-project/sglang/pull/62828)），适用于高频机器人控制回路（6–30 Hz）。  
  - 通过 `MediaArtifactCacheMixin` 实现 **多轮视频预处理缓存**（[PR #62831](https://github.com/sgl-project/sglang/pull/62831)），消除冗余帧重复处理。  
- **KV 缓存与分离式架构**：  
  - 引入 **混合 SWA KV 池** 与 PD SWA 入驻逻辑（[PR #61881](https://github.com/sgl-project/sglang/pull/61881)），降低 DeepSeek-V4.1 + Mooncake 配置下的外部 KV 放大效应。  
  - 优化 **延迟 IPC/VMM 租赁** 与 **零同步跨度**，适用于 DeepSeek-V4.1（[PR #62815](https://github.com/sgl-project/sglang/pull/62815)）。  
- **内核与内存**：  
  - 在 NPU 上实现 **令牌重映射 + 词汇掩码融合**（[PR #48050](https://github.com/sgl-project/sglang/pull/48050)），将 ATen 内核数量从 16 降至 1。  
  - **避免在 alloc_extend 中触发设备同步**（[PR #47088](https://github.com/sgl-project/sglang/pull/47088)），提升高负载下的分配吞吐量。  
- **扩散模型**：新增 **零字节加载桩**，用于跳过滚动训练期间 DiT/VAE 的加载（[PR #62445](https://github.com/sgl-project/sglang/pull/62445)）。

---

### **5. 稳定性与回归问题**  
今日报告的最高严重性问题：  
1. **[缺陷] 在启用注意力上下文并行的并发预填充场景下，glm_loop 崩溃**（[#62559](https://github.com/sgl-project/sglang/issues/62559)）：CUDA scatter/gather 索引越界崩溃。*尚未提交修复 PR*。  
2. **[缺陷] 试探性草稿树分支错误使用其他分支的草稿 KV 缓存**（[#62646](https://github.com/sgl-project/sglang/issues/62646)）：导致生成结果错误。*尚未提交修复 PR*。  
3. **[缺陷] 在混合分块场景下回退 logprobs 请求时调度器因 AssertionError 崩溃**（[#61889](https://github.com/sgl-project/sglang/issues/61889)）：高负载下服务器崩溃。*尚未提交修复 PR*。  
4. **[CI] 不稳定测试与基础设施故障**（[#42752](https://github.com/sgl-project/sglang/issues/42752)）：595 条评论；持续影响 PR 验证。*正在 #17050 中跟踪*。

---

### **6. 对应用开发者的意义**  
- **构建具备长上下文多模态工作流的智能体系统**：新的视频/音频缓存机制与多摄像头预处理路径显著降低了迭代智能体循环中的延迟。  
- **利用 NPU 特定优化**：使用 `--kv-cache-dtype mxfp4` 与 `--mm-enable-dp-encoder` 可有效降低内存占用并加速 Ascend 硬件上的推理。  
- **为 PD 分离式架构的复杂性做好准备**：随着混合 SWA 池与统一内存路线图（#49944）推进，未来的部署需仔细调优内存池边界与角色切换策略。  
- **关注稳定性风险**：在 [#61889](https://github.com/sgl-project/sglang/issues/61889) 修复前，请避免在 `logprobs` 与并发预填充场景中使用 `--enable-mixed-chunk`。  
- **加入 Slack**：如遇阻塞，欢迎使用 [SGLang Slack](https://slack.sglang.io) — 社区活跃且响应迅速。

---  
*摘要由 GitHub 数据生成：[sgl-project/sglang](https://github.com/sgl-project/sglang)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 消息简报 – 2026-12-30**

---

### **1. 今日重点**  
最新一轮更新聚焦于推测解码的稳定性修复、后端特定正确性（尤其是 HIP/ROCm 和 OpenCL）以及提示缓存中的安全增强。关键改进包括修复 Gemma 4 E4B 在 `enable_thinking: false` 模式下的异常行为，以及解决基于磁盘的提示缓存中的关键内存安全问题。发布周期持续强化对多后端推理的支持，并提升了 CI 覆盖率。

---

### **2. 发布与破坏性变更**  
今日未发布新的标签版本。但以下**安全与行为变更**值得特别关注：

- **磁盘提示缓存安全修复**：  
  提示缓存文件现在以限制权限（`mode 0600`）创建，并通过临时文件写入，防止竞态条件和未授权访问。  
  🔗 [PR #35700](https://github.com/ggml-org/llama.cpp/pull/35700) | [Issue #35700](https://github.com/ggml-org/llama.cpp/issues/35700)

- **服务器响应头去重**：  
  修复在使用多模型模式时 `/v1/chat/completions` 接口出现的重复 HTTP 头部问题。  
  🔗 [Issue #17693](https://github.com/ggml-org/llama.cpp/issues/17693) | [修复 PR #17693](https://github.com/ggml-org/llama.cpp/pull/17693)

> ✅ *建议*：若在生产环境中使用 `--models-dir` 或基于磁盘的提示缓存，请升级至 `b13808+` 版本。

---

### **3. 新模型与硬件支持**

#### **新增模型**
- **Spark2.6** 已添加，更新了聊天模板，支持 `reasoning_effort`、紧凑工具 JSON 以及 PEG 解析器。  
  🔗 [PR #35863](https://github.com/ggml-org/llama.cpp/pull/35863)

- **EXAONE 4.5 与 K-EXAONE** 现已正确在分词阶段应用 NFC 正规化，以匹配 Hugging Face 的行为。  
  🔗 [PR #36256](https://github.com/ggml-org/llama.cpp/pull/36256) | [PR #36255](https://github.com/ggml-org/llama.cpp/pull/36255)

- **Raon-1-nano (3.1B)** 已添加，支持完整的 GGUF 转换与推理。  
  🔗 [PR #32200](https://github.com/ggml-org/llama.cpp/pull/32200)

#### **后端与硬件**
- **HRX (Windows)**：已在 Strix Halo 与 Radeon R9700 上启用 CI；符号可见性修复后构建已通过。  
  🔗 [PR #35735](https://github.com/ggml-org/llama.cpp/pull/35735)

- **HIP/Metal**：修复 `get_rows` 内核性能及融合依赖顺序问题。  
  🔗 [PR #36253](https://github.com/ggml-org/llama.cpp/pull/36253) | [PR #35978](https://github.com/ggml-org/llama.cpp/pull/35978)

- **SYCL**：为 Ubuntu 与 Windows 添加安装/卸载脚本。  
  🔗 [PR #36210](https://github.com/ggml-org/llama.cpp/pull/36210)

---

### **4. 性能与优化**

- **HIP MMVQ 内核**：优化 wmma mmq-few 内核并移植至 CDNA mfma；减少小 K 运算的开销。  
  🔗 [PR #33411](https://github.com/ggml-org/llama.cpp/pull/33411)

- **CUDA 小 K MMVQ**：避免不必要的循环开销；当块覆盖行时，将 GCN 小 K MMVQ 限制为单次迭代。  
  🔗 [PR #36163](https://github.com/ggml-org/llama.cpp/pull/36163)

- **Vulkan 小 N MMQ**：针对 `4 <= N <= 16` 优化 coopmat2 int8 着色器，通过直接解码回调降低共享内存使用。  
  🔗 [PR #35933](https://github.com/ggml-org/llama.cpp/pull/35933)

- **Metal 融合重排序**：修复分配依赖顺序，防止内存冲突。  
  🔗 [PR #35978](https://github.com/ggml-org/llama.cpp/pull/35978)

- **后端采样性能提升**：对行数 ≤32 的情况采用每值一线程策略，在 MI100 上提升采样吞吐量约 10–15%。  
  🔗 [PR #36253](https://github.com/ggml-org/llama.cpp/pull/36253)

---

### **5. 稳定性与回归问题**

| 严重程度 | 问题 | 状态 | 修复/规避方案 |
|--------|------|--------|----------------|
| 🔴 严重 | Qwen4-35B-A3B 在 CUDA 上使用 draft-mtp 深度 ≥2 时出现非法内存访问 | 开放 (#33673) | 尚无修复；影响推测解码 |
| 🔴 严重 | 长上下文 + 大 ubatch 时 Flash Attention 输出缩小（半精度累加器） | 开放 (#35562) | 可能与 FP16 累加相关 |
| 🔴 严重 | IQ2/IQ3 量化器将所有精确零映射为 +1 → 导致 MXFP4 模型出现直流偏置 | 开放 (#35179) | 修复 PR：[PR #36225](https://github.com/ggml-org/llama.cpp/pull/36225) |
| 🔴 严重 | HIP (gfx1201) 上 IQ1_S 的 MUL_MAT 出现错误结果 | 开放 (#36207) | 自 d5bbcd1f3 起出现回归 |
| 🟡 高 | Adreno 750 F16 x F32 MUL_MAT 在 K=260 时出现非确定性错误 | 开放 (#35543) | 可通过 `GGML_OPENCL_MM_F16_FORCE_L4=1` 缓解 |
| 🟡 高 | Vulkan MoE 缓存大小超过限制时失败 | 开放 (#33817) | 可能由动态分配逻辑导致 |
| 🟡 中等 | Hexagon HMX 对 Qwen2.5-Coder-3B Q4_0 输出错误 | 开放 (#36109) | 自 d5bbcd1f3 起出现回归 |

> ⚠️ **需采取行动**：使用 Qwen4/Qwen3 模型进行推测解码（MTP、DFlash）的开发者应密切关注 #33673 与 #35562。

---

### **6. 对应用开发者的意义**

- **安全优先**：若将提示持久化至磁盘，请始终使用 `b13808+` 版本——提示缓存文件现受 `0600` 权限保护。
- **推测解码谨慎使用**：在 #33673 修复前，请避免对 Qwen4-35B-A3B 使用 `--spec-type draft-mtp`；预计会出现崩溃或错误输出。
- **量化敏感度注意**：若使用 MXFP4 模型（如 DeepSeek-V4.1-Flash），请注意 IQ2/IQ3 量化器可能引入直流偏置——请使用 [PR #36225](https://github.com/ggml-org/llama.cpp/pull/36225) 实现均衡的零值处理。
- **Gemma 4 E4B 行为更新**：当 `enable_thinking=false` 且启用 `json_schema` 时，思维内容现已正确抑制——不再出现意外的推理通道。
- **跨平台工具支持**：使用新发布的 SYCL 安装脚本（[PR #36210](https://github.com/ggml-org/llama.cpp/pull/36210)）可在 Linux/Windows 上实现更快部署。
- **模型兼容性提升**：EXAONE 4.5/K-EXAONE 现已正确处理 Unicode——适用于多语言应用场景。

> ✅ **最佳实践**：审计使用 `--models-dir` 的 `llama-server` 实例部署栈。应用安全补丁，并在上线前彻底测试推测解码路径。

---  
*本简报数据截至 2026-12-30，源自 GitHub 信息。*  
🔗 [llama.app](https://llama.app) | [GitHub 仓库](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-30**

---

### **1. 今日亮点**  
Ollama 项目持续聚焦稳定性与用户体验，重点提升桌面更新器的可靠性及界面精致度。关键修复已合并，解决了 macOS 更新处理、侧边栏动画以及 Windows 自启动路径引号等问题。性能方面，上下文窗口管理取得显著进展——`server: use the largest context that fits in memory by default`（PR #20883）现已支持在 8GB 显卡上为 `gemma4:e4b` 全面启用 131k 上下文，无需手动调参即可解锁高级推理任务。

---

### **2. 版本发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
但多项高影响 PR 即将合并，可能影响未来版本的行为：
- **PR #20883**：调度器现在可根据可用内存动态选择最大可行的上下文窗口，大多数情况下不再需要手动设置 `num_ctx`。
- **PR #21077–21072**：桌面更新器现按平台独立运行（macOS/Windows/Linux），提升了后台更新和关机序列中的可靠性。此变更确保更新不会因竞争条件导致应用启动被阻塞或静默失败。

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #21077](https://github.com/ollama/ollama/pull/21077)

---

### **3. 新模型与硬件支持**  
过去 24 小时内未新增模型或后端支持。但持续工作表明对混合架构的支持正在深化：
- **混合模型显存预测修复**（Issue #19463）：已识别出影响 Qwen3.5/3.8 等基于 SSM 的模型的关键缺陷——由于错误的 f16 计算，KV 缓存被高估了 4–8 倍。修复此问题将提升模型可用性，并减少 `keep_alive=-1` 模型的过早驱逐。
- **AMD RX 9070 部分卸载段错误**（Issue #16261）：在使用 ROCm 卸载加载模型时报告持续崩溃；可能与 `ggml_backend_tensor_set` 中的张量放置逻辑有关。暂无修复方案，但正在积极排查。

> 🔗 [Issue #19463](https://github.com/ollama/ollama/issues/19463) | [Issue #16261](https://github.com/ollama/ollama/issues/16261)

---

### **4. 性能与优化**  
- **上下文窗口扩展**：通过 PR #20883，`gemma4:e4b` 现可在 8GB 显卡上充分利用其完整的 131k 上下文，而非被限制在 4k。这提升了长文本推理与文档处理能力，无需手动配置。
- **并发请求吞吐量**：Issue #20398 指出，当 `OLLAMA_NUM_PARALLEL > 1` 且使用非连续槽位时，解码吞吐量下降约 43%。根本原因指向低效的 KV 缓存管理——建议默认启用 `--kv-unified` 可在多请求场景中带来显著性能提升。
- **MLX 运行器内存膨胀**：Issue #19886 报告，在 64GB Mac 上，13 分钟内内存从 23 GB 增至 70 GB，表明对话历史保留机制可能存在内存泄漏。这对 macOS 上本地代理部署造成影响。

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [Issue #20398](https://github.com/ollama/ollama/issues/20398) | [Issue #19886](https://github.com/ollama/ollama/issues/19886)

---

### **5. 稳定性与回归问题**  
今日主要稳定性问题：
1. **macOS 更新循环漏洞**（Issue #11972）：非管理员账户用户在尝试“重启以更新”时反复弹出权限提示——即使输入凭证后对话框仍会重现。修复 PR 正在等待（PR #21072）。
2. **Windows 自启动路径引号问题**（Issue #20671）：注册表中未加引号的路径会导致用户路径含空格时登录出现“如何打开此文件？”提示。已通过 PR #21076 修复。
3. **调度器死锁**（Issue #17408）：当一个被驱逐的模型通过并发请求中途复活时，极罕见但严重的死锁发生，导致所有后续加载永久阻塞。PR #20771 旨在通过将运行器管理集中到单一事件循环来解决。
4. **损坏 blob 加载静默失败**（Issue #20349）：含损坏 blob 的模型可成功加载，但输出结果错误。加载阶段未进行验证——存在严重正确性风险。PR #21086 将引入 blob 完整性检查。

> 🔗 [Issue #11972](https://github.com/ollama/ollama/issues/11972) | [Issue #20671](https://github.com/ollama/ollama/issues/20671) | [Issue #17408](https://github.com/ollama/ollama/issues/17408) | [PR #21086](https://github.com/ollama/ollama/pull/21086)

---

### **6. 对应用开发者的启示**  
- **采用动态上下文**：随着 `use the largest context that fits in memory by default` 的引入，开发者无需再为多数模型手动设置 `num_ctx`。这简化了部署流程，提升了长上下文应用的用户体验。
- **关注并发瓶颈**：若您的应用使用多个并行请求，建议测试开启 `--kv-unified`，或留意 Issue #20398 描述的 43% 吞吐量下降问题。
- **安全地验证输入**：由于存在静默 blob 损坏问题（Issue #20349），请在应用层实现模型完整性校验——尤其在生产级代理中至关重要。
- **规划 macOS 内存限制**：MLX 运行器内存膨胀问题提示，在 Apple Silicon 设备上部署长时间运行的对话代理需谨慎。考虑限制 `keep_alive` 或实施周期性重置。
- **期待更可靠的更新**：新更新器架构（PRs #21077–#21072）意味着终端用户将遇到更少的更新失败，后台升级更顺畅——有助于提升托管服务的可用性。

> ✅ **可操作建议**：一旦这些 PR 上线，请优先升级至最新版本，尤其是构建代理或大规模服务模型的场景。密切监控 `OLLAMA_KV_CACHE_TYPE`、`OLLAMA_GPU_OVERHEAD` 与 `OLLAMA_NUM_PARALLEL` 等设置，以获得最佳性能。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# **LiteLLM 摘要 – 2026-12-30**

---

### **1. 今日亮点**  
LiteLLM 项目持续巩固其作为通用大模型网关的核心定位，关键修复解决了内存泄漏、Redis 故障期间的预算控制问题，以及 Anthropic 和 Bedrock 集成中的提示词缓存行为。新功能如缓存年龄暴露和按租户的令牌预算，凸显了对可观测性和成本控制的重点投入；多个 PR 还提升了流式响应和降级路由的可靠性。

---

### **2. 发布与破坏性变更**  
- **v1.117.0-rc.1**（发布候选版）：  
  - 通过 GitHub OIDC 使用 `cosign` 引入 Docker 镜像签名的早期验证，增强供应链安全。  
  - [验证签名](https://github.com/BerriAI/litellm/blob/main/RELEASES.md#verifying-docker-image-signatures)  
  - *注意*：此版本包含对基于 Rust 的支出计数引擎的实验性改动；用户应在生产部署前于测试环境充分验证。

- **v1.116.0**：稳定版，包含少量错误修复及代理健康检查的错误处理优化。  
  - [验证签名](https://github.com/BerriAI/litellm/blob/main/RELEASES.md#verifying-docker-image-signatures)

- **v1.108.36 (LTS)**：长期支持版本现已可用。推荐用于对稳定性要求高的生产系统。  
  - 使用 `ghcr.io/berriai/litellm:lts` 可自动拉取最新的 LTS 补丁。  
  - [LTS 发布说明](https://github.com/BerriAI/litellm/releases/tag/v1.108.36)

---

### **3. 新模型与硬件支持**  
今日未新增模型或硬件后端。但：
- **Replicate 图像模型**：支持扩展以处理内联数据 URI（例如 Recraft V4 风格），实现从直接在响应体中返回图像的模型成功进行推理。  
  - [PR #62444](https://github.com/BerriAI/litellm/pull/62444)

- **OpenAI gpt-5.6 / gpt-6.1**：通过集成测试完成端到端的完整 Responses API 参数覆盖验证。  
  - [PR #62420](https://github.com/BerriAI/litellm/pull/62420)

> ⚠️ **提醒**：OpenAI 将于 **2027年2月26日** 停止支持 `gpt-4o-transcribe` —— 推荐迁移至 `gpt-transcribe`。  
> [Issue #62072](https://github.com/BerriAI/litellm/issues/62072)

---

### **4. 性能与优化**  
- **内存泄漏修复（严重）**：修复了 `rust_bridge/host/model_capabilities.py` 中因 LRU 缓存固定历史 `model_cost` 字典导致的严重内存增长问题（每次重载约增加 35–45 MB）。  
  - [Issue #62262](https://github.com/BerriAI/litellm/issues/62262) | [PR #62262](https://github.com/BerriAI/litellm/pull/62262)

- **缓存效率提升**：带有 logprobs 的流式回复现在缓存更高效，减少重复计费，并使语义缓存性能提升最高达每重复一次 4 秒。  
  - [PR #62465](https://github.com/BerriAI/litellm/pull/62465)

- **标签内存占用**：当存在大量不同请求标签时，打开用量仪表盘可能消耗超过 10 GB 内存。  
  - [Issue #62360](https://github.com/BerriAI/litellm/issues/62360) —— 需通过标签策略或分页机制缓解。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|-------------|------------|
| 🟠 P1 | [Bug #62379](https://github.com/BerriAI/litellm/issues/62379) | Redis 故障期间，本地支出计数器被删除 → 导致最大预算绕过同时发生 | ✅ **修复中**（`fix(rust)` PR #62379） |
| 🟠 P1 | [Bug #62262](https://github.com/BerriAI/litellm/issues/62262) | 模型能力缓存中的内存泄漏在高负载下引发 OOMKills | ✅ **已修复** 在 PR #62262 |
| 🟡 P2 | [Bug #62290](https://github.com/BerriAI/litellm/issues/62290) | OpenTelemetry span 未设置 `gen_ai.response.cached`，且缓存命中时未正确前缀 `model` | ✅ **修复中** 在 PR #62290 |
| 🟡 P2 | [Bug #62343](https://github.com/BerriAI/litellm/issues/62343) | Bedrock AgentCore 搜索会丢失过滤器（如 `domainFilter`、`publishedDateFilter` 等） | ✅ **修复中** 在 PR #62343 |
| 🟡 P2 | [Bug #62216](https://github.com/BerriAI/litellm/issues/62216) | Bedrock Invoke/Converse 因 beta 任务预算参数被丢弃而失败 | ✅ **已修复** 在 PR #62216 |

---

### **6. 对应用开发者的意义**  
- **生产环境用户**：仅在测试安全签名流程时才升级至 **v1.117.0-rc.1**；否则建议使用 **v1.108.36 (LTS)** 以获得最大稳定性。
- **多租户应用**：新功能请求 (#44555, #62042) 显示对 **按租户月度令牌配额** 和 **免费层级拒绝** 的需求日益增长，表明 LiteLLM 正演变为真正的 SaaS 级网关。
- **可观测性**：使用 `x-litellm-cache-age` 头（通过 #62268）调试缓存新鲜度并优化重试逻辑。
- **流式可靠性**：避免 `thinking.budget_tokens`（Issue #62018）相关问题，确保客户端发送的值符合提供商约束。
- **成本准确性**：注意流式调用若无最终用量块，可能记录估算成本——使用 #57795 可暴露成本是否基于实际用量。

> 🔗 **建议**：每日监控 [GitHub Issues](https://github.com/BerriAI/litellm/issues) 与 [PRs](https://github.com/BerriAI/litellm/pulls) —— 该项目正以极快速度成熟，稳定性与成本治理能力持续增强。

---  
*摘要生成时间：2026-12-30 | 来源：[github.com/BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-30**

---

### **1. 今日亮点**  
最新 PR 活动聚焦于 Unsloth Studio 的关键稳定性与用户体验改进，尤其集中在模型生命周期管理、令牌追踪以及跨设备一致性方面。核心修复解决了模型卸载竞争条件、错误的令牌计数以及图像/视频模型状态在会话间处理不当的问题。大量 PR 还优化了在资源受限硬件上的多模型部署行为。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本或破坏性变更。*  
然而，多个 PR（如 [#28367](https://github.com/unslothai/unsloth/pull/28367)、[#28344](https://github.com/unslothai/unsloth/pull/28344)）表明模型加载/卸载逻辑正经历行为调整——依赖跨设备共享模型状态的应用程序可能需要适应更严格的隔离规则。

---

### **3. 新模型与硬件支持**  
- **音频模型训练**：Studio 现已支持使用音频输入对 **Granite Speech 4.1** 和 **Voxtral** 进行训练与对话 ([#28347](https://github.com/unslothai/unsloth/pull/28347))。  
- **AMD GPU 改进**：持续关注 ROCm 7.14（MI300X, gfx942）和 RDNA4（gfx1200/1201）兼容性，包括修复 `HIP error: illegal memory access` 以及 Flash Attention 内核中的步长断言问题 ([#18403](https://github.com/unslothai/unsloth/issues/18403)、[#17548](https://github.com/unslothai/unsloth/issues/17548))。  
- **Strata 引擎提案**：社区驱动的功能请求，建议可选原生集成 [Strata](https://github.com/Niko1221/Strata) 作为 Unsloth Studio 的推理引擎 ([#16626](https://github.com/unslothai/unsloth/issues/16626))，表明对 llama.cpp/vLLM 之外替代后端的兴趣日益增长。

---

### **4. 性能与优化**  
- **解码速度问题报告**：多名用户报告在 Windows 上将 MoE GGUF 模型拆分至多张 GPU 时出现严重解码延迟（例如 ~7–9 tok/s，远低于预期的 ~90–110 tok/s）([#22281](https://github.com/unslothai/unsloth/issues/22281))。这暗示可能存在影响 GPU 利用率的驱动级电源状态（P8）问题。  
- **量化性能表现**：在 AMD ROCm 上，默认 `--fit-target 512` 下，Qwen4-35B-A3B 仅运行于 **54–57 tok/s**，在 992 上下文长度下提升至约 75 tok/s ([#24637](https://github.com/unslothai/unsloth/issues/24637))。表明中等上下文负载下的内核调度或内存布局存在不足。  
- **优化修复**：如 PR [#28341](https://github.com/unslothai/unsloth/pull/28341) 等修复确保 `DecisionTrainer` 正确评估所有数据点，防止因批处理截断导致错误检查点选择——这对微调可靠性至关重要。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR？ | 备注 |
|------|----------|--------|---------|-------|
| [#24867](https://github.com/unslothai/unsloth/issues/24867): 应用无法在 GPU 上加载模型 | 严重 | 开放 | 否 | 通过 Web UI 受影响；可能为后端初始化失败 |
| [#24597](https://github.com/unslothai/unsloth/issues/24597): Qwen4-35B-A3B 在 ROCm 上加载失败 | 高 | 开放 | 否 | 很可能为 HIP 内核或张量布局不匹配 |
| [#24637](https://github.com/unslothai/unsloth/issues/24637): AMD 上严重性能下降 | 高 | 开放 | 否 | 与上下文相关的回归 |
| [#24580](https://github.com/unslothai/unsloth/issues/24580): 桌面应用在启动界面卡死（WebKit） | 高 | 已关闭 | 是 | 已在 v0.1.939-beta 修复 |
| [#27962](https://github.com/unslothai/unsloth/issues/27962): 桌面应用中图像生成界面损坏 | 中 | 开放 | 否 | 更新后报告布局与用户体验问题 |

> **注意**：多个回归问题与 **Windows + AMD** 配置相关，表明 ROCm/HIP 集成及 GPU 电源管理在该平台存在特定不稳定性。

---

### **6. 对应用开发者的启示**  
- **预期设备间模型状态不一致**：近期 PR（[#28367](https://github.com/unslothai/unsloth/pull/28367)、[#28344](https://github.com/unslothai/unsloth/pull/28344)）表明模型加载不再全局同步——应用程序必须假设每会话独立拥有模型，并显式处理重载逻辑。  
- **令牌计数现更精确**：随着 PR [#28358](https://github.com/unslothai/unsloth/pull/28358) 与 [#28359](https://github.com/unslothai/unsloth/pull/28359) 的引入，深度研究报告与已删除回复的令牌使用量得以保留——这对计费、审计日志与成本控制至关重要。  
- **多 GPU/MoE 部署需精细调优**：Windows 上报告的解码速度下降提示开发者必须监控 GPU 时钟状态，推理期间避免进入 P8 模式。建议显式配置 `--gpu-memory` 与 `--fit-target`。  
- **避免依赖共享模型状态**：未来版本很可能强化会话间隔离——设计智能体时应采用独立模型生命周期，或使用集中式模型注册表。

> ✅ **可操作建议**：对于生产级代理系统，在高并发环境下验证模型加载行为，并谨慎使用 `--keep-model-loaded` 策略。通过监控 `llama-server --list-devices` 输出确认正确识别 GPU 与内存分配。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*