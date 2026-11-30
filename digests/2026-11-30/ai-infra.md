# AI 基础设施日报 2026-11-30

> 生成时间: 2026-11-30 03:40 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-11-30**

---

### **1. 生态概览**  
AI推理与服务生态正进入*高度专业化与硬件收敛*阶段，各项目日益根据目标工作负载分化：高吞吐云推理（vLLM、SGLang）、边缘本地执行（llama.cpp、Ollama）以及统一多提供商编排（LiteLLM）。在前沿硬件（SM120、H200、RDNA4）上仍存在关键稳定性问题，表明性能提升尚未匹配生产就绪性。与此同时，混合模型（Mamba+DFlash、MoE+GDN）和结构化输出工作流的兴起，正推动批处理、缓存管理及内核级优化方面的深度架构创新。

---

### **2. 活跃度对比**

| 项目       | 开放问题 | 开放PR | 发布状态     | 备注 |
|------------|----------|--------|--------------|------|
| **vLLM**   | 78       | 121    | 稳定 (`v0.33.0`) | Blackwell SM120上存在高严重性回归；正在进行重构 |
| **SGLang** | 93       | 156    | 稳定         | 391条评论的CUDA核心转储问题暴露系统性不稳定性 |
| **llama.cpp** | 54    | 98     | 已修复 (`b12855`) | Vulkan/WebGPU修复对QAT/Gemma性能至关重要 |
| **Ollama** | 67       | 89     | 已修复 (`v0.40.18`) | Windows/ROCm与MLX上的工具调用回归及过度淘汰问题 |
| **LiteLLM** | 104    | 132    | `main`分支存在破坏性变更 | A2A网关、成本策略与路由变更即将上线 |
| **Unsloth** | 76     | 118    | 测试版 (`v0.1.925-beta`) | nvfp4崩溃与RAG数据损坏影响可用性 |

> ✅ **洞察**：LiteLLM与SGLang活跃度最高，但系统性不稳定性也最突出。尽管存在关键硬件缺陷，vLLM在成熟度与功能深度上仍处于领先地位。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------|------|--------|-----------|--------|---------|---------|
| **Kimi K2.5 / Qwen3.8-Flash-Next** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **MiniCPM5 MoE** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Spark2.5 DSpark Drafts** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **GigaChat 4 (708B)** | ❌ | ❌ | ✅ (实验) | ❌ | ❌ | ❌ |
| **Qwen3-1.7B + Ascend** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Inkling 2 Mini (CUDA)** | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **视频输入 (OpenAI API)** | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |

> 🏆 **排行榜**：  
> - **llama.cpp** 在**新兴模型支持**方面领先，尤其在MoE与草稿模型方面。  
> - **Ollama** 在**本地代理工具链**方面占据主导地位，具备视频输入能力与改进的Mac用户体验。  
> - **Unsloth** 在**华为Ascend集成**与RAG保真度方面具有独特优势。

---

### **4. 性能前沿**

| 优化重点               | vLLM                          | SGLang                         | llama.cpp                      | Ollama                     | LiteLLM                    | Unsloth                   |
|------------------------|-------------------------------|--------------------------------|--------------------------------|----------------------------|----------------------------|---------------------------|
| **KV缓存效率**         | ✅ 提议减少37.5%               | ✅ 支持HND FP8布局              | ❌                              | ✅ Mac上约19K上下文          | ❌                        | ❌                        |
| **批处理与推理**       | ✅ 批处理无关，BMM填充         | ✅ 滑动窗口跳过                 | ✅ AVX-VNNI, VBMI内核           | ✅ Metal线程组分块            | ✅ 路由预配置跳过          | ✅ AsyncGRPO并发           |
| **量化与内核**         | ✅ FP8 MLPs（SM100/SM103）     | ✅ BF16保留（NPU）              | ✅ NVFP4, ESIMD DMMV（Intel Arc）| ✅ CUDA NVFP4（RTX 50xx）    | ❌                        | ✅ FSDP2 float16自动转换    |
| **分布式服务**         | ✅ 多节点RL容错                | ✅ HiCache动态附加               | ❌                             | ❌                         | ✅ A2A网关，MCP             | ✅ FSDP2分片               |
| **内存与卸载**         | ✅ KV缓存卸载                  | ✅ MoE内存损坏修复               | ✅ GPU内存对齐                  | ✅ 持久缓存保留               | ✅ Redis命名空间缓存       | ✅ 零拷贝优化卸载           |

> 🔥 **前沿领导者**：  
> - **vLLM** — 在*批处理无关推理*与*分布式强化学习*方面领先。  
> - **Unsloth** — 在*FSDP2分片效率*与*零拷贝卸载*方面开创先河。  
> - **SGLang** — 在*MoE内存完整性*与*专用处理器内核融合*方面最强。

---

### **5. 层级定位**

| 项目       | 主要层级              | 次要角色                     | 核心差异点 |
|------------|------------------------|------------------------------|------------|
| **vLLM**   | **服务引擎**           | 推理优化                     | 在NVIDIA GPU上实现业界领先的吞吐量 |
| **SGLang** | **服务引擎**           | 分布式推理与MHA调优          | 深度硬件特定内核调优 |
| **llama.cpp** | **本地运行时**       | 跨平台推理                   | 最广泛的后端支持（CPU、Vulkan、WebGPU） |
| **Ollama** | **本地运行时 + 网关** | 代理用户体验、工具调用、视频输入 | 在Apple Silicon与本地代理体验方面表现卓越 |
| **LiteLLM** | **LLM网关 / 编排器**   | 多提供商路由、成本控制       | 统一API层，具备A2A与MCP基础设施 |
| **Unsloth** | **微调框架**         | Studio UI、RAG、训练加速     | 最专注于*训练效率*与*代理用户体验* |

> 💡 **定位洞察**：  
> - **vLLM/SGLang** = 云端规模推理引擎  
> - **llama.cpp/Ollama** = 边缘/本地推理领军者  
> - **LiteLLM** = 多云架构的“交通指挥官”  
> - **Unsloth** = 以训练为先的平台，正快速拓展代理能力

---

### **6. 趋势信号**

#### 🔍 **新兴行业趋势**
1. **混合架构已成主流**：Mamba+DFlash、MoE+GDN、稀疏注意力（DSA）不再只是实验性方案——所有六个项目均已支持至少一种变体。
2. **硬件特异性内核调优不可或缺**：如SGLang（Ascend）、llama.cpp（SYCL/ESIMD）、Unsloth（FSDP2）等项目正在针对特定架构进行内核级优化，表明通用推理正被定制路径取代。
3. **结构化输出工作流被优先关注**：JSON模式、工具调用与流式输出正确性已成为核心关切——多个回归问题与此类功能相关。
4. **多节点容错已成为必备功能**：vLLM的强化学习容错与SGLang的HiCache韧性，反映出分布式、长时间运行代理工作负载的演进趋势。
5. **以代理为中心的用户体验驱动创新**：Ollama的视频输入、Unsloth的RAG日期解析、LiteLLM的成本追踪表明，开发者体验与原始性能同等重要。

#### 🛠️ **开发者的可操作建议**
- 在vLLM修复 #56892 前，避免在SM120上使用 `--enforce-eager` —— 会严重降低吞吐量。
- 使用 `--json-schema` 时需谨慎——请在LiteLLM、Ollama与llama.cpp间验证输出结构，因存在已知回归。
- 若使用高端硬件或MoE模型，请锁定版本至 `v0.34.0` 或 `b12855+`。
- 密切关注LiteLLM的破坏性变更——尤其是路由、定价与 `a2a` 网关相关更新。
- 在内存受限系统上进行大规模微调时，充分利用Unsloth的零拷贝优化卸载功能。

> ✅ **总结**：基础设施层正在迅速成熟——但**稳定性仍落后于功能迭代速度**。选择技术栈应基于*你的硬件、工作负载类型与可靠性要求*，而非仅依赖基准测试。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-11-30**

---

#### **1. 今日亮点**  
vLLM 项目持续推进对 **批处理无关推理（batch-invariant inference）** 的支持，已在确定性行为和性能优化方面取得显著进展，包括为 Kimi Linear 模型新增测试套件。关键稳定性改进已合并至 **MoE 专家负载均衡（EPLB）** 和 **KV 缓存卸载（offloading）**，同时正在进行的工作包括 **Blackwell SM120 GPU 兼容性** 以及 **强化学习工作流中的多节点容错**。

---

#### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布或破坏性 API/配置变更。最新稳定版本仍为 `v0.33.0`，当前开发重点在于内部重构与功能稳定性。

---

#### **3. 新模型与硬件支持**  
- ✅ **Kimi K2.5 / Qwen3.8-Flash-Next**：通过 #58449 添加了在推测解码中对融合草稿元数据更新的支持。  
- ✅ **Intel GPU（XPU）**：MoE 与 GDN 支持已更新，内核版本升至 `0.1.18` 并优化权重预打包 (#69826)。  
- 🔧 **SM120（Blackwell）**：正在修复 `--enforce-eager` 下 DeepSeek-V4.1-Flash 解码吞吐量问题 (#56892)；CUDA 图捕获仍不可用。  
- 📌 **混合 Mamba + DFlash**：正在调整前缀缓存边界以匹配 Mamba 块大小（4544），解决 #68779 中的 0% 命中率问题。

---

#### **4. 性能与优化**  
- 🚀 **批处理无关性**：针对 CUDA 上的 BMM 内核优化小 M 填充，减少短序列的无效计算 (#69655)。  
- ⚙️ **DFlash2 最佳优先树验证**：在 Model Runner V2 中对 Qwen3.5/GDN 开启支持贪婪解码并固定 16 节点预算 (#70525)。  
- 💡 **Gemma 4 KV 缓存压缩**：提议通过仅存储键导出值，将全局 KV 缓存存储减少 37.5% (#68778)。  
- 🛠️ **MoE 专家负载均衡（EPLB）**：稳定各进程间 Humming 专家缩放布局，防止内存使用不均 (#70728)。  
- 🔥 **SM100/SM103 上的 FP8 MLPs**：块级 FP8 模型现在对 ≥128 个 token 的批次启用 QuACK 的 MXFP8 内核 (#70711)。

---

#### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 修复 PR |
|--------|------|------|--------|
| 🔴 高 | **在 H200 上使用 CUDA MPS 时，Qwen3.5 MTP 出现非法内存访问** (`method=mtp, k=3`) | 开放 | #69047 |
| 🔴 高 | **DeepSeek-V4.1-Flash：在 SM120（Blackwell）上使用 `--enforce-eager` 时解码吞吐量极低；CUDA 图不可用** | 开放 | #56892 |
| 🟡 中 | **Gemma4 流式输出：当 `reasoning` 打开时 `content` 为空** | 开放 | #49717 |
| 🟡 中 | **混合 Mamba + DFlash 在 64 处分割，而非 Mamba 块大小（4544）→ 前缀缓存命中率为 0%** | 开放 | #68779 |
| 🟡 中 | **Qwen3.5-0.8B 在 AVX2 CPU 上运行过慢** | 开放 | #67598 |
| 🟢 低 | **流式 SSE：空闲期间无心跳保持** | 开放 | #47647 |

> *注：多个关键问题影响高端硬件（SM120、H200）及生产场景。目前尚未合并顶级回归问题的修复 PR。*

---

#### **6. 对应用开发者的影响**  
- 若您使用 **Qwen3.8 或 Kimi 模型进行推测解码**，请确保使用最新主线版本以获取融合草稿元数据更新功能 (#58449)。  
- 对于 **高吞吐的 Blackwell 部署**，在 #56892 修复前避免使用 `--enforce-eager`；可临时禁用 CUDA 图。  
- **批处理无关推理** 正趋于成熟——可放心启用 `--enable-batch-invariance`，但需注意精度敏感应用中的浮点差异问题 (#65962)。  
- **多节点强化学习工作负载** 应提前准备通过 `/health_generate` 和 RPC 队列监控实现容错 (#69590)。  
- **高 KV 缓存负载任务**（如长上下文代理）应在 Mamba 基础模型上验证前缀缓存对齐情况——对齐错误会导致 0% 重用 (#68779)。  

👉 **建议**：在 `v0.34.0` 稳定发布并完成 SM120 与 EPLB 修复前，请锁定 vLLM 版本。使用 `--dump-config` 保存运行时设置 (#70265)。

---

*所有链接指向 [vllm-project/vllm](https://github.com/vllm-project/vllm) 中的 GitHub 问题/拉取请求。*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang 消息简报 – 2026-11-30

---

### **1. 今日重点**  
SGLang 项目持续聚焦跨多种硬件平台的稳定性与性能，修复了多项关键问题：CUDA 核心转储（#26340）、MoE 跨设备卸载中的内存损坏（#53934）以及多模态服务中的高严重性崩溃（#53918）。在 NVIDIA 平台方面，推进了 FP8 KV 布局支持（MHA 编写器）和 TRTLLM MHA 的滑动窗口跳过优化；在 NPU 平台方面，完成 Ascend 950 内核融合优化；同时，dLLM 服务（#39499）和智能缓存调度（#43098）的路线图进展加速。

---

### **2. 发布与破坏性变更**  
*无* — 过去 24 小时内未报告新版本发布或破坏性 API/配置变更。

---

### **3. 新模型与硬件支持**  
- **NVIDIA**：通过 PR #53186 实现 MHA 编写器及 HiCache 对 `HND` FP8 KV 布局的完整支持。  
- **AMD**：在 CI 中新增 MI35x 模型的固定长度推理基准测试（#53139）；改进 DCP 通信器复用机制（#51894）。  
- **Ascend（NPU）**：针对 DeepSeek-V4.1 压缩注意力优化（#53835）、草稿路径中 BF16 数据保留（#53836）以及门控融合优化（#53837）。  
- **Metal**：报告 `sglang-kernel` 构建失败（#53958）；目前尚未确认正式支持。

> 🔗 [PR #53186](https://github.com/sgl-project/sglang/pull/53186) | [PR #53139](https://github.com/sgl-project/sglang/pull/53139) | [PR #53835](https://github.com/sgl-project/sglang/pull/53835)

---

### **4. 性能与优化**  
- **NVIDIA**：  
  - 在滑动窗口层跳过解码序列长度拆分 → 减少 CTA 数量，提升批处理效率（#53943）。  
  - 当适用时，优先使用 Triton 后端而非立即执行模式生成 GDN 预填充图 → 提升 SM90 上的资源利用率（#51815）。  
  - 可选启用表控 CUDA 验证（Frozen-KV MTP）→ 避免串行前缀遍历（#44830）。  
- **NPU**：  
  - 融合 Engram 门操作 → 消除冗余的 FP32 材料化（#53837）。  
  - 跳过未使用的 TopK 记录器掩码 → 降低专家路由开销（#53815）。  
  - 避免 HashTopK 中的双重掩码 → 移除冗余清零操作（#53838）。  
- **AMD**：  
  - MTP 验证中减少 DSA k-pool 索引器启动次数 → 降低小规模启动开销（#44417）。  
  - 在 DCP 中复用 TP 通信器 → 减少 ROCm 内存重复分配（#51894）。

> 🔗 [PR #53943](https://github.com/sgl-project/sglang/pull/53943) | [PR #51815](https://github.com/sgl-project/sglang/pull/51815) | [PR #53837](https://github.com/sgl-project/sglang/pull/53837)

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 摘要 | 修复状态 |
|------|----------|--------|------------|
| [#26340](https://github.com/sgl-project/sglang/issues/26340) | 严重 | CI 自动收集到 CUDA 核心转储；负载下频繁崩溃 | 进行中 |
| [#53918](https://github.com/sgl-project/sglang/issues/53918) | 高 | 原生多模态 `/generate` 批次返回错误图像描述，尽管 `meta_info.id` 正确 | 开放 |
| [#53934](https://github.com/sgl-project/sglang/issues/53934) | 高 | 使用 `--enable-return-routed-experts` 启动 `ERNIE-4.5-VL` 时因缺少配置字段导致崩溃 | 开放 |
| [#53849](https://github.com/sgl-project/sglang/issues/53849) | 中等 | 动态 HiCache 存储附加在任一进程失败时会挂起健康进程 | 开放 |
| [#53766](https://github.com/sgl-project/sglang/issues/53766) | 低 | `--completion-template` 在提示词中插入 `"None"` 字面量而无后缀 | 开放 |

> ⚠️ 注意：最高优先级问题（#26340）已有 391 条评论，表明在压力测试下 GPU 内核存在系统性不稳定性。

---

### **6. 对应用开发者的启示**  
- **谨慎使用 `--enable-return-routed-experts`** — 当前在 ERNIE-4.5-VL 等模型上仍不稳定（#53934）。  
- **避免设置 `--page-size <= 0`** — 该参数绕过验证逻辑，会导致启动崩溃（#53828）。  
- **注意间歇性多模态输出错误** — 批处理中不同请求的图像描述可能发生错位（#53918）。  
- **生产环境推理建议**：优先选择稳定后端：除非经过验证，否则避免在 AMD 上使用 `breakable` 预填充图；谨慎使用 `--cuda-graph-max-bs-prefill`（会无声向下取整，#41923）。  
- **性能提升真实有效**：启用 HND 布局（PR #53186）和跳过解码拆分（PR #53943）可显著提升长上下文任务的吞吐量。

> ✅ 技巧提示：通过 #17050 监控 CI 状态 — 截至 2026-11-30，共检测到 11 个失败、16 个波动测试。使用 `--max-total-tokens` 时需谨慎，尤其在混合模型场景下（#41654）。

---  
*简报生成时间：2026-11-30 | 来源：[sgl-project/sglang GitHub](https://github.com/sgl-project/sglang)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-11-30**

---

### **1. 今日亮点**  
最新更新聚焦于通过 `/v1/messages` 响应中的时间元数据提升与 Anthropic API 的服务端兼容性，同时增强对 MiniCPM5 及 Spark2.5 DSpark 草稿等新兴 MoE 模型的支持。关键性能修复已合并至 Vulkan 与 WebGPU 后端，包括修复因缩放 `MUL_MAT_ID` 处理不当导致的 Gemma 4 QAT 推理速度下降高达 70% 的问题。

---

### **2. 发布与破坏性变更**  
- **`b12855`**：在 Anthropic `/v1/messages` 非流式及最终流式响应中新增 `timings` 对象 —— 与 OpenAI 规范对齐，提升工具互操作性 ([PR #30244](https://github.com/ggml-org/llama.cpp/pull/30244))。  
- **`b12853`**：通过聊天模板引入 `--json-schema` 支持，实现结构化输出解析 ([PR #31862](https://github.com/ggml-org/llama.cpp/pull/31862))。  
- **`b12845`**：修复 WebGPU 中 `MUL_MAT`/`MUL_MAT_ID` 操作的权重缩放应用 —— 对 NVFP4 专家和 Q8_0 Gemma 4 模型的正确执行至关重要 ([PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266))。

> ✅ *公共 API 与配置无破坏性变更*

---

### **3. 新模型与硬件支持**  
- **MiniCPM5 MoE**：完整支持混合专家变体，包含 HF BOS 保留及文档说明优化 ([PR #32644](https://github.com/ggml-org/llama.cpp/pull/32644))。  
- **Spark2.5 DSpark 草稿**：通过共享 Spark2.5 架构，新增 Spark-X2.6 DSpark 草稿模型的转换与运行时支持 ([PR #31372](https://github.com/ggml-org/llama.cpp/pull/31372))。  
- **GigaChat 4 (708B)**：实验性支持该混合 MoE 模型，采用 DeepSeek 稀疏注意力（DSA）、门控 DeltaNet（GDN）与截断 SwiGLU 激活函数 ([PR #32767](https://github.com/ggml-org/llama.cpp/pull/32767))。  
- **HIP**：为 AMD GPU 添加 GCN HIP 稀疏 fattn 支持 ([PR #30370](https://github.com/ggml-org/llama.cpp/pull/30370))。

---

### **4. 性能与优化**  
- **WebGPU**：通过优化预填充内核，实现 flash_attn 的预填充加速 ([PR #33192](https://github.com/ggml-org/llama.cpp/pull/33192))。  
- **SYCL**：为重新排序的 IQ3_S 解码添加 ESIMD DMMV 内核，在 Intel Arc GPU 上相比 AVX2 实现 **1.15x–2.3x 加速** ([PR #33154](https://github.com/ggml-org/llama.cpp/pull/33154))。  
- **CPU**：在 Alder Lake+ CPU 上启用 AVX-VNNI 路径以支持 Q4_K_8x8 重排 GEMM，无需 AVX-512 即可提升吞吐量 ([PR #33343](https://github.com/ggml-org/llama.cpp/pull/33343))。  
- **AVX-512**：为 IQ2/IQ3 类型新增 VBMI/VNNI `vec_dot` 内核 —— 速度比 AVX2 快 **1.15x–2.3x**，且结果位级一致 ([PR #33331](https://github.com/ggml-org/llama.cpp/pull/33331))。  
- **Vulkan**：在 Intel Xe2 与 ANV 驱动下对矩阵乘法瓦片进行钳制，防止计算引擎阻塞 ([PR #33076](https://github.com/ggml-org/llama.cpp/pull/33076))。

---

### **5. 稳定性与回归问题**  
- **严重回归（高危）**：  
  - **Vulkan/Gemma 4 QAT**：自 #28898 起未支持缩放 `MUL_MAT_ID` → **预填充性能下降约 60%**，解码速度下降约 37% ([Issue #33263](https://github.com/ggml-org/llama.cpp/issues/33263)，[PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266) 已修复)。  
- **中等严重性**：  
  - **Vulkan/MoE 解码**：RDNA4 GPU 尽管 GPU 忙率很高（~50–67 tok/s），但内存带宽利用率仅 ~25%，远低于理论值 ~260–280 tok/s ([Issue #33270](https://github.com/ggml-org/llama.cpp/issues/33270))。  
- **低严重性**：  
  - **Intel Arc Vulkan**：在 Inkling-2-Mini DSpark 模型卸载过程中（`-ngld 99`）出现 64B 对齐断言失败 ([Issue #33228](https://github.com/ggml-org/llama.cpp/issues/33228))。  
  - **CUDA**：`ggml_unary_inplace` 会覆盖填充数据，并跳过跨 21 个操作的步进行 ([Issue #33199](https://github.com/ggml-org/llama.cpp/issues/33199))。

> 🔧 多项回归问题正在修复中；受影响后端用户应关注相关 PR 以获取补丁。

---

### **6. 对应用开发者的影响**  
- **智能体构建者**：可在新版本 MiniCPM5 与 Spark2.5 DSpark 模型上可靠使用 `--json-schema` 与 `--reasoning-budget` 标志 —— 适用于结构化推理流水线。  
- **LLM 网关开发者**：Anthropic 风格响应中的新 `timings` 字段，可实现更精准的延迟监控与客户端成本估算。  
- **性能调优者**：在现代 Intel CPU 上利用 AVX-VNNI 与 AVX-512 VBMI 路径加速解码；在 Intel Arc GPU 上采用 SYCL/ESIMD。  
- **多 GPU 用户**：在多 GPU 环境中使用 MoE 模型时需谨慎 —— 当前放置逻辑可能将所有权重固定在设备 0 上 ([Issue #33040](https://github.com/ggml-org/llama.cpp/issues/33040))。  
- **Vulkan 用户**：若性能关键，建议在下一版本发布前避免使用 Gemma 4 QAT 模型；可考虑回退至 CPU 或 CUDA。

👉 *推荐操作*：升级至 `b12855` 及以上版本，并针对 MoE 模型与结构化输出测试核心工作流。

---  
*来源: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-11-30**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，针对长上下文推理的 MLX 运行时在 Apple Silicon 平台上的稳定性与性能得到重点优化。已识别并正在通过针对性 PR 修复影响工具调用（如 `beam:cloud`、`gemma4`）及 Mac 上内存管理的关键回归问题。与此同时，Trek 与 Desktop LLM Helper 等社区集成正不断拓展开发者生态。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布或破坏性变更。用户需警惕 v0.40.18 中存在的近期回归问题（特别是 Windows/ROCm 的 JSON schema 失败以及 MLX 过度驱逐），可能需要临时降级或打补丁。

---

### **3. 新模型与硬件支持**  
- **Inkling 2 Mini 的 CUDA 后端**：PR [#19909](https://github.com/ollama/ollama/pull/19909) 引入了支持 NVFP4 激活函数和张量核心优化的 CUDA 后端，可在 NVIDIA RTX 50xx 系列显卡上实现高效运行。  
- **MLX 运行时增强**：持续优化 Metal（Apple Silicon）支持，包括对更大上下文保留的支持，以及在 Inkling 2 Mini 中减少线程组同步 ([#19995](https://github.com/ollama/ollama/pull/19995))。  
- **视频输入支持**：PR [#12962](https://github.com/ollama/ollama/pull/12962) 通过 OpenAI 兼容 API 的 `videos` 字段和 `video_url` 实现原生视频输入——现已适用于多模态 GGUF 模型。

---

### **4. 性能与优化**  
- **Inkling 2 Mini**：PR [#19995](https://github.com/ollama/ollama/pull/19995) 与 [#20016](https://github.com/ollama/ollama/pull/20016) 通过复用专家路由元数据并分块调度，降低线程组屏障，显著提升 Metal 上批处理目标验证速度。  
- **Gemma 4 MTP 预热优化**：PR [#20004](https://github.com/ollama/ollama/pull/20004) 探索使用推测解码，在暖启动对话中减少首次响应时间。  
- **内存效率提升**：PR [#20023](https://github.com/ollama/ollama/pull/20023) 与 [#19964](https://github.com/ollama/ollama/pull/19964) 改进了持久缓存保留机制，防止活跃缓存增长的重复计数，使 64GB Mac 上的有效上下文保留从约 8K 提升至约 19K tokens。

---

### **5. 稳定性与回归问题**  
**高严重性：**  
- **工具调用失败（Windows, ROCm）**：v0.40.18 回归导致 `json_schema` 请求在加载中途失败，报错 `Unexpected empty grammar stack after accepting piece: @ (31)`，并返回 HTTP 200 + 空体 ([#19918](https://github.com/ollama/ollama/issues/19918))。  
- **Cloud `beam` 工具调用回归**：自约 11 月 20 日起，即使存在工具，`beam:cloud` 也返回空内容且无 `tool_calls` ([#19804](https://github.com/ollama/ollama/issues/19804))。已添加回归测试 ([#20014](https://github.com/ollama/ollama/pull/20014))。

**中等严重性：**  
- **MLX 运行时过度驱逐**：在 64GB Mac 上，由于相对注意力预填充阶段峰值增长，前缀缓存超过 ~64K tokens 时会被完全驱逐 ([#19819](https://github.com/ollama/ollama/issues/19819)，已由 [#20023](https://github.com/ollama/ollama/pull/20023) 修复)。  
- **内存报告错误**：`ollama ps` 低估模型大小，并对溢出到系统内存的模型显示“100% GPU”状态 ([#19996](https://github.com/ollama/ollama/issues/19996)，已由 [#20013](https://github.com/ollama/ollama/pull/20013) 修复)。

**低严重性：**  
- **`phi4-mini` 中的格式错误 JSON**：多轮 `tool_calls` 历史记录缺少闭合大括号 ([#19997](https://github.com/ollama/ollama/issues/19997))。  
- **CRLF 行尾处理问题**：当输入使用 `\r\n` 时，CLI 语音流无法正确输出段落分隔 ([#20020](https://github.com/ollama/ollama/issues/20020)，已由 [#20026](https://github.com/ollama/ollama/pull/20026) 修复)。

---

### **6. 对应用开发者的启示**  
- **若使用工具调用或长上下文工作流，请避免在 Windows/ROCm 及 Mac MLX 上使用 `0.40.18` 版本**——建议降级或应用补丁，直至修复落地。  
- **使用 `gemma4:latest` 时需谨慎**：以 `call:name({})` 包裹的工具调用会被丢弃；请使用 PR [#20025](https://github.com/ollama/ollama/pull/20025) 来处理带括号的语法。  
- **充分利用新增的视频输入与批量嵌入功能**，用于构建多模态智能体与高吞吐流水线。  
- **设计内存感知的批处理策略**：使用 `server: limit embedding batch concurrency` ([#20027](https://github.com/ollama/ollama/pull/20027)) 避免资源耗尽。  
- **集成新社区工具**：探索 [Trek](https://github.com/ollama/ollama/pull/20029) 与 [Desktop LLM Helper](https://github.com/ollama/ollama/pull/20017)，以提升本地智能体用户体验。  

> 🔗 *为获取实时更新，请关注 issue #19918、#19804、#19819 及 PR #20023、#20025、#20027。*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 摘要 – 2026-11-30**

---

### **1. 今日重点**  
LiteLLM 生态系统持续成熟，近期在 A2A 网关与 MCP（模型控制平面）基础设施方面取得显著进展，包括增强 OAuth 重新认证的安全性、有界事件流支持以及改进的代理路由机制。关键修复解决了长期存在的模型翻译问题（如 Gemini 推理内容泄露）、缓存命名空间处理以及 Bedrock 工具模式校验——这些均对多提供商推理架构的生产级稳定性至关重要。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，若干 **破坏性变更已在 `main` 分支中生效或即将上线**：  
- **PR #55077**：网关现在默认将所有未定价调用路由至 Python，可能影响未使用预算机制的高吞吐量客户端性能。[链接](https://github.com/BerriAI/litellm/pull/55077)  
- **PR #55087**：成本折扣配置现已应用于原生定价调用——运行时更新需重新加载配置。[链接](https://github.com/BerriAI/litellm/pull/55087)  
- **PR #54964**：部署配置中的 `model_info.mode`（chat/completion） now 已被正确识别——此前该字段被忽略，可能导致错误路由。[链接](https://github.com/BerriAI/litellm/pull/54964)

> ⚠️ 使用自定义模型路由或成本策略的团队应在升级前于测试环境验证这些变更。

---

### **3. 新模型与硬件支持**  
*过去 24 小时内未新增模型或硬件后端支持。*  
但当前正在进行的工作包括：  
- **Mistral Large 4** 定价支持：已报告缺少缓存输入 token 成本的问题 ([Issue #55103](https://github.com/BerriAI/litellm/issues/55103))，但该模型现已通过 PR #54742 被注册到模型仓库中。  
- **Azure AI Foundry** 模型注册表更新：实现跨提供商（包括 Databricks、Groq、Nebius）的完整价格、端点及生命周期同步。[PR #54742](https://github.com/BerriAI/litellm/pull/54742)

---

### **4. 性能与优化**  
- **缓存优化**：PR #55138 确保 `cache_params.namespace` 被正确传递至 RedisCache，防止命名空间冲突，并支持按租户隔离缓存。显著提升多租户场景下的可扩展性。[链接](https://github.com/BerriAI/litellm/pull/55138)  
- **Prometheus 指标**：PR #55118 启用基于 Rust 的指标采集功能，用于 Python 代理，降低开销并提升可观测性精度。[链接](https://github.com/BerriAI/litellm/pull/55118)  
- **路由器效率**：PR #42737 在预配置令牌限制时跳过不必要的 `/v1/models` 发现流程，避免在零缩放 GPU 后端上引发冷启动问题，节省计算成本与延迟。[链接](https://github.com/BerriAI/litellm/pull/42737)

---

### **5. 稳定性与回归问题**  
**今日报告的关键问题：**  
1. 当 `reasoning.effort=medium|high` 时，Gemini 推理内容会泄漏至 `output_text`，导致严格遵循 `json_schema` 输出的场景失效 ([#36929](https://github.com/BerriAI/litellm/issues/36929))。目前尚未修复。  
2. 通过 OpenWebUI 使用 Azure AI 模型时，因参数处理错误导致超出上下文窗口限制 ([#53716](https://github.com/BerriAI/litellm/issues/53716))。高优先级，影响下游 UI 工具。  
3. 使用 Prisma 0.15+ 时，代理无法启动，原因是 v1.111.0 版本缺少 `prisma.builder.dumps` 模块 ([#54951](https://github.com/BerriAI/litellm/issues/54951))。可通过回滚 #54416 提供补丁。

**其他值得关注的缺陷：**  
- 流式工具调用参数在流结束时合并为一次性爆发 ([#38926](https://github.com/BerriAI/litellm/issues/38926))  
- 非流式 `/v1/messages` 请求丢失提供方头部信息，并重新排序 `anthropic-beta` ([#55035](https://github.com/BerriAI/litellm/issues/55035))

---

### **6. 对应用开发者的启示**  
- **谨慎使用 `use_chat_completions_api: true`** — 该选项在转换 OpenAI 与 Anthropic 格式时可能导致响应中丢失 `content` 字段 ([#27492](https://github.com/BerriAI/litellm/issues/27492))。请在生产工作流中验证响应结构。  
- **启用显式模型路由** — 避免在限流事件（如 Gemini 3 Preview 429 错误）中依赖降级方案，因当前它们会静默失败 ([#20870](https://github.com/BerriAI/litellm/issues/20870))。  
- **监控成本与支出计数器** — 缓存数据过期可能导致超额计费或预算不足 ([#35538](https://github.com/BerriAI/litellm/issues/35538))。确保启用了持久化数据库重载机制。  
- **谨慎升级**：若使用 Prisma 0.15+，请避免使用 `v1.111.0`，直到补丁回滚完成。可临时使用 `pip install litellm==1.110.3` 作为替代方案。  

👉 **建议**：审计部署中对 `gemini-*`、`bedrock` 及 `a2a` 端点的使用情况——多个回归问题影响了多提供商环境中的核心功能。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-11-30**

---

### **1. 今日亮点**  
Unsloth 持续推进 Studio UI 与后端性能优化，重点提升模型加载稳定性、RAG 解析准确率及实时聊天体验。值得注意的是，PR #20352 与 #20350 解决了用户长期反馈的聊天时间戳时区显示不清以及 RAG 工作流中对 PowerPoint 图表日期处理不当的问题。与此同时，针对 Qwen3 令牌生成（PR #20357）和 FSDP2 分片机制（PR #20340）的底层优化，预示着项目正深入调优基础设施，以支持高吞吐量训练与推理。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无报告。*  
未发布新版本或破坏性 API/配置变更。项目当前稳定在 v0.1.925-beta 版本，但建议用户关注 `nvfp4` 量化（问题 #20277）和模型选择器行为异常（问题 #20045）等正在进行中的问题。

---

### **3. 新模型与硬件支持**  
- **支持 Ascend 的 Qwen3-1.7B**：PR #20357 引入了可选的 `generate_tokens` 入口点，基于 W8A16 基础 + FP32 LoRA 在 Ascend 平台上运行，为华为生态提供专用推理路径。  
- **MiniMax-H3 视频模型**：尽管此前误标，现已确认在 Apple Silicon 上可正常运行；PR #20345 通过将文本编码器预加载至页面缓存，显著改善冷启动性能，在 L4 上降低启动延迟 **17.9%**。  
- **PowerPoint 图表解析修复**：已在 PR #20350 中修复，现能正确保留日期标签，解析时尊重 Excel 序列日期纪元（1900/1904），确保 RAG 索引准确性。

> 🔗 [PR #20357](https://github.com/unslothai/unsloth/pull/20357) | [PR #20345](https://github.com/unslothai/unsloth/pull/20345) | [PR #20350](https://github.com/unslothai/unsloth/pull/20350)

---

### **4. 性能与优化**  
- **FSDP2 分片效率提升**：PR #20340 在解码器 Linear 分片的 all-gather 过程中启用 float16 autocast，降低内存带宽使用，提升吞吐量：在 Qwen3-1.7B 上实现 **每步减少 23%**，在 0.6B 模型上（Kaggle 2x T4）减少 **12%**，且结果位级完全一致。  
- **AsyncGRPO 并发能力增强**：PR #20342 重构奖励评分逻辑，使其可在 rollout 循环内并发执行，消除顺序阻塞——对 OpenAI API 等慢速环境评分器尤为关键。  
- **冷启动加速**：PR #20345 利用 int8 GEMM 执行期间的空闲磁盘 I/O 预加载 H3 视频编码器，使 Colab L4 上冷启动时间缩短 **17.9%**。  
- **优化器状态零拷贝卸载**：PR #20348 新增通过 `UNSLOTH_OFFLOAD_OPTIMIZER_STATE_ZERO_COPY=1` 实现零拷贝卸载，显著降低大规模微调过程中的主机-设备传输开销。

> 🔗 [PR #20340](https://github.com/unslothai/unsloth/pull/20340) | [PR #20342](https://github.com/unslothai/unsloth/pull/20342) | [PR #20345](https://github.com/unslothai/unsloth/pull/20345) | [PR #20348](https://github.com/unslothai/unsloth/pull/20348)

---

### **5. 稳定性与回归问题**  
- **严重回归**：问题 #20277 报告加载 `nvfp4` GGUF 模型时因缺失 `scale` 张量（`blk.0.attn_qkv.scale`）导致崩溃。此问题自 v0.1.919-beta 之后破坏向后兼容性，需重新转换模型。*修复待定。*  
- **上下文丢失漏洞**：问题 #20305 描述了在 Studio 中极长消息回合下存在上下文压缩缺陷，可能导致完整对话被清除。严重等级高；暂无修复方案。  
- **RAG 索引损坏**：问题 #20349 显示 PowerPoint 图表被错误索引为数值序列号而非格式化日期。已通过 PR #20350 修复。  
- **模型选择器异常行为**：问题 #20045 暴露 Studio 错误地对未量化之 FP16 检查点应用 4 位运行时量化，导致精度损失。*临时解决方案：显式使用 Python 加载器。*

> 🔗 [Issue #20277](https://github.com/unslothai/unsloth/issues/20277) | [Issue #20305](https://github.com/unslothai/unsloth/issues/20305) | [Issue #20349](https://github.com/unslothai/unsloth/issues/20349) | [Issue #20045](https://github.com/unslothai/unsloth/issues/20045)

---

### **6. 对应用开发者的启示**  
构建自主智能体或 AI 驱动应用的开发者应：
- **避免使用 `nvfp4` GGUF 模型**，直至 PR #20277 修复完成——请改用 `q4_k_m` 或 `f16` 替代方案。  
- **利用 `UNSLOTH_OFFLOAD_OPTIMIZER_STATE_ZERO_COPY=1`**，在 GPU 内存有限的系统上实现更快的全量微调。  
- **在 Ascend 硬件上使用 Qwen3 时启用 `generate_tokens`（可选）**，以解锁优化后的推理路径。  
- **验证 RAG 输入数据**——尤其是 PowerPoint 文件——并配合更新后的解析器（PR #20350），防止日期信息损坏。  
- **设计应对 MoE/TP/EP 设置下的非确定性行为**：PR #20346 修复了不可复现运行的问题，务必在分布式训练任务中保持布局一致性。

> 🛠️ 实用提示：为保障远程访问稳定性，建议采用 PR #20240 提出的重启 + 支持 VPN 的刷新机制，避免开机后局域网连接死锁。

---  
*本摘要源自 GitHub 活动记录（2026-11-30）。实时更新请关注 [Unsloth Issues](https://github.com/unslothai/unsloth/issues) 与 [PRs](https://github.com/unslothai/unsloth/pulls)。*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*