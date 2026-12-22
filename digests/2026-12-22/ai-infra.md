# AI 基础设施日报 2026-12-22

> 生成时间: 2026-12-22 06:04 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

### **跨项目AI基础设施生态报告 – 2026-12-22**

---

#### **1. 生态概览**  
2026年末，AI推理基础设施领域呈现出高性能服务引擎、轻量级本地运行时与智能网关之间的快速融合趋势——各项目虽针对不同部署场景，但功能重叠日益显著。vLLM与SGLang在生产级可扩展推理方面处于领先地位，深度适配硬件（ROCm、XPU、NPU）；llama.cpp与Unsloth则聚焦边缘与桌面端的易用性，支持多样后端。LiteLLM持续主导成本敏感型多提供商编排，而Ollama在开发者友好的本地部署中仍占主导地位。混合架构（融合MoE、视觉语言模型与推测解码）的兴起正推动内核、内存管理与分布式执行层面的激进优化。

---

#### **2. 活跃度对比**

| 项目       | 开放问题数（↑） | 合并的PR数（↑） | 最近发布 | 状态 |
|------------|------------------|------------------|----------|------|
| **vLLM**   | 1,874 (+3)       | 2,145 (+12)      | 无       | 稳定 |
| **SGLang** | 1,569 (+5)       | 2,250 (+1)       | v1.0.1 ✅ | 里程碑 |
| **llama.cpp** | 1,291 (+4)     | 1,682 (+6)       | 无       | 活跃 |
| **Ollama** | 1,423 (+6)       | 1,098 (+3)       | 无       | 退化 |
| **LiteLLM** | 1,715 (+8)      | 1,210 (+4)       | 无       | 存在严重缺陷 |
| **Unsloth** | 1,382 (+7)      | 1,187 (+5)       | v0.1.940-beta ✅ | 测试版 |

> *注：所有数据为过去7天统计。SGLang发布里程碑标志其趋于成熟；尽管活跃度高，但Ollama与LiteLLM面临稳定性挑战。*

---

#### **3. 模型支持竞赛**

| 新模型 / 架构               | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B**          | ✅ (PR #73867) | ✅ (Cookbook) | ⚠️ CUDA崩溃（Issue #33871） | ⚠️ IQ3_S崩溃（Issue #20761） | ❌ `token_count_model` 缺失 | ✅ GGUF支持 |
| **Mistral-Large-4 (VLM)**  | ⚠️ 待处理 | ✅ 原生VLM支持 | ❌ 未列出 | ❌ 无支持 | ❌ 无模型映射 | ❌ 无支持 |
| **Amazon-FMR Ergo**        | ✅ (ROCm性能追踪) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Muse Spark Open PTPC-FP8** | ✅ (ROCm调优) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Ovis系列（多模态）**     | ✅ (`mm_device_do_normalize`) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **LFM3-Audio-2B (MLX)**    | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (音频流水线) |
| **Strands Decider v2 (Gemma 4)** | ❌ | ❌ | ❌ | ✅ (请求 #20738) | ❌ | ❌ |

> 🔍 **排行榜**：  
> - **SGLang** 在多模态及新LLM/VLM支持上领先（如Qwen4、Mistral-Large-4）。  
> - **vLLM** 在前沿模型（FMR Ergo、Muse Spark）的后端专项优化方面表现突出。  
> - **Unsloth** 在音频模型集成与本地Claude桥接方面实现突破。  
> - **Ollama** 在模型兼容性上落后，但在本地用户体验上仍占优势。

---

#### **4. 性能前沿**

| 优化重点                 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存与卸载**         | ✅ HiSparse + 可扩展KV（Issue #68184） | ✅ HiCache检查点 | ✅ MoE缓存卸载（PR #35485） | ⚠️ 前缀缓存泄漏（Issue #19891） | ❌ 预算强制缺陷 | ✅ 尊重VRAM预算（PR #24917） |
| **内核融合与内存布局**   | ✅ ViT CUDA图、RoPE复用 | ✅ KDA融合、QSA稀疏解码 | ✅ Softcap融合、非连续行 | ⚠️ Metal FA速度慢（Issue #33546） | ❌ CPU开销飙升（+46%） | ✅ 自动压缩阈值 |
| **量化与混合精度**       | ✅ W4A8、FP8、MXFP4/MXFP8 | ✅ FP8/MoE确定性 | ✅ BF16、SYCL、IM2COL | ✅ IQ3_S（实验性） | ❌ Bedrock缺失token计数 | ✅ MLX 4位音频 |
| **分布式与并行**         | ✅ 上下文并行、DeepSeek-V4.1中的SP | ✅ Quark MoE批处理（64行） | ❌ 有限TP | ❌ 无TP | ❌ 无TP | ❌ 无TP |
| **推测解码**             | ✅ MRV2对齐、PCP+EP | ✅ DSpark草稿图 | ⚠️ DFlash2不稳定 | ❌ 无推测解码 | ❌ 无推测解码 | ✅ 可配置自动压缩 |

> 🏁 **前沿领导者**：  
> - **vLLM** 在高级推理模式（上下文并行、推测解码）上领先。  
> - **SGLang** 通过内核级优化（KDA、QSA）推动性能突破。  
> - **Unsloth** 以自动压缩技术提升长上下文鲁棒性。  
> - **llama.cpp** 在低层级GPU/CPU内核融合与布局灵活性方面表现卓越。

---

#### **5. 层级定位**

| 项目       | 主要层级                     | 核心差异化 |
|------------|------------------------------|------------|
| **vLLM**   | 高性能推理引擎               | 生产级服务、ROCm/NVIDIA主导、完整CUDA图支持 |
| **SGLang** | 高级推理运行时               | 混合MoE/Flash注意力、确定性推理、物理AI路线图 |
| **llama.cpp** | 本地跨平台推理              | 依赖极少、支持CPU/GPU/WebGPU/Metal、开源保真度高 |
| **Ollama** | 面向开发者的本地运行时       | 无缝体验、命令行/桌面应用，但在新显卡上退化 |
| **LiteLLM** | 多提供商网关                | 成本核算、路由、预算控制——对SaaS至关重要 |
| **Unsloth** | 隐私优先的本地代理运行时    | Claude桌面/命令行桥接、自动压缩、音频流水线 |

> 🧩 **层级栈洞察**：  
> - **vLLM/SGLang** 是云规模应用的核心推理层。  
> - **llama.cpp/Ollama/Unsloth** 作为轻量级、本地优先工具，服务于开发者与注重隐私的用户。  
> - **LiteLLM** 位于应用层，抽象提供方复杂性。

---

#### **6. 趋势信号与开发者建议**

**提取的关键行业趋势**：  
1. **ROCm迅速成熟** —— AMD ROCm（MI300X/MI355X/gfx950/gfx1201）已成为vLLM、SGLang与Unsloth的首选目标平台，彰显生态加速发展。  
2. **混合与多模态模型主导研发** —— Qwen4、Mistral-Large-4、Muse Spark、Ovis、LFM3-Audio等表明模型正向复杂、真实世界可用方向演进。  
3. **内存效率至关重要** —— 自动压缩（Unsloth）、MoE缓存（llama.cpp）、VRAM预算控制（Unsloth）反映出突破16GB VRAM限制的迫切需求。  
4. **代理工作流驱动创新** —— 自动压缩、确定性推理、Claude桥接指向代理式AI成为下一前沿。  
5. **成本控制是核心任务** —— LiteLLM预算强制绕过与CPU开销飙升凸显财务风险已成首要关切。

**对开发者的可操作建议**：  
- ✅ **用于生产推理**：在NVIDIA/AMD ROCm上使用 **vLLM** 或 **SGLang**，搭配Qwen4/Mistral-Large-4——优先选择稳定版本。  
- ✅ **用于本地/代理开发**：长推理链选 **Unsloth**，跨平台移植选 **llama.cpp**。  
- ⚠️ **避免在RTX 5060/3080 Ti或Windows上使用Ollama v0.40.25**，存在CUDA崩溃风险。  
- ⚠️ **若使用 `/ui` 或依赖预算控制，请勿升级LiteLLM至v1.114.0**。  
- 🛠️ **关注自动压缩（Unsloth）与可扩展KV缓存（vLLM）**，适用于内存敏感部署。  
- 🔮 **准备支持实时重配置与容错能力**——vLLM与SGLang的RFC已预示零停机升级即将成为标准。

> 💡 **最终观点**：基础设施栈已不再仅关乎速度，更关乎**稳定性、成本控制、内存纪律与代理就绪性**。请根据部署场景选择技术栈，而非仅看吞吐量。

---  
*由高级AI基础设施分析师编制 | 2026-12-22*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-22**

---

#### **1. 今日亮点**
vLLM 项目持续深化对多模态与混合模型的支持，`mm_device_do_normalize` 及 ViT CUDA Graph 优化工作显著提升了推理效率。针对 AMD ROCm（MI355X/gfx950）平台，Qwen3.8-Flash-Next、Amazon-FMR Ergo 与 Muse Spark 的关键性能改进正在推进中，同时 MRV2 中的推测解码与上下文并行性对齐也正在加强。

---

#### **2. 发布与破坏性变更**
*过去 24 小时内未报告新发布或破坏性变更。*

---

#### **3. 新模型与硬件支持**
- **新模型支持**：  
  - `Ovis` 系列现已支持 `mm_device_do_normalize`（PR #73867）。  
  - 为 **GLM-5.3** 新增 Hygon 通道级 INT4 W4A8 量化支持（PR #76688），可高效部署于 BW1100 系统。
- **硬件与后端增强**：  
  - **ROCm/gfx942（MI300X/MI325X）**：HY4 Flash 已启用（PR #73233），解除此前仅限 gfx950 的限制。  
  - **Intel GPU（XPU）**：扩展夜间 CI 覆盖范围，涵盖分布式通信、模型注册及 OLMoE 测试（PR #73021）。  
  - **AMD ROCm（gfx950/MI355X）**：针对 **Qwen3.8-Flash-Next**、**Amazon-FMR Ergo** 与 **Muse Spark Open PTPC-FP8** 持续开展性能追踪与优化（问题 #59575、#73716、#64018）。

---

#### **4. 性能与优化**
- **多模态与视觉**：  
  - RFC #38175 跟踪 ViT 编码器的完整 CUDA Graph 支持（如 Qwen3-VL、Kimi K2.5），提升生产环境服务吞吐量。  
  - PR #74447 在 **PaddleOCR-VL** 中复用 RoPE 表并原地旋转 Q/K，减少冗余计算。
- **ROCm 与 AMD GPU**：  
  - **Qwen3.8-Flash-Next** 与 **Amazon-FMR Ergo** 针对 gfx950 实施定向优化（问题 #59575、#73716）；预计通过一系列合并请求带来性能提升。  
  - PR #73493 将 Ergo AITER MoE 的 route-major permute map 生成融合至一次 Triton 启动，削减 63 倍的小规模即时启动（每次解码节省约 250 µs）。
- **推测解码与上下文并行**：  
  - PR #76707 为 DeepSeek-V4.1 开启序列并行（SP）支持，适用于 PCP+EP 与解码重放。  
  - PR #76705 修复了 MRV2 中去耦合 P/D 架构下 `prefill_skip_draft_verification` 逻辑的缺口。

---

#### **5. 稳定性与回归问题**
- **严重缺陷**：  
  - `Lazy SimpleCPUOffload` 自 #74537 起可能在空闲引擎上无限复制块（问题 #76426；暂无修复）。  
  - `Extensible KV cache` 在 8 GB GPU 上残留约 2.7 GiB 空闲内存，导致 `max_model_len=4096` 时 4B 模型无法启动（问题 #68184）。  
  - `cpu_gemm_wna16` 在空 `scales` 张量上触发 SIGFPE 信号崩溃（PR #76687 已修复）。
- **其他问题**：  
  - TP Worker 死锁导致推测解码期间出现 `EngineDeadError`（问题 #41530；仍开放）。  
  - SM80/Ampere 平台因移除 Triton 回退机制，触发 `TRITON_MLA_SPARSE` 回退崩溃（问题 #66960）。

---

#### **6. 对应用开发者的启示**
- **在 AMD ROCm（MI355X/gfx950）上部署**：预期 Qwen3.8、FMR Ergo 与 Muse Spark 的吞吐量将得到改善——请关注 PR #59575、#73716、#64018 以实现最优调优。
- **多模态应用**：使用 `mm_device_do_normalize`（现支持 Ovis、Kimi 等）将图像预处理卸载至 GPU，降低 CPU 负载与延迟。
- **混合与大模型**：关注 `HiSparse + KV offloading` 对齐（问题 #73859）与 `TP-agnostic KV offloading`（问题 #61886），以实现可扩展、内存高效的部署。
- **生产可靠性**：在 #68184 修复前，请避免在低内存 GPU 上使用 `extensible KV cache`。若连接池引发问题，可通过 #34746 启用 `--force-close-connections`。
- **面向未来**：为即将到来的 **实时引擎重配置**（RFC #73184）与 **强化学习工作流中的容错能力**（RFC #69590）做好准备，随着 vLLM 向零停机升级演进。

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 简报 – 2026-12-22**

---

### **1. 今日亮点**  
SGLang 项目正式发布 **v1.0.1**，标志着过去一年中由 485 名贡献者合并超过 2,250 个 PR 的重要里程碑。主要进展包括对 **Qwen4-35B-A3B** 与 **Mistral-Large-4（VLM/LLM）** 的全面支持扩展、针对 **AMD MI300X/MI355X** 的持续性能优化，以及对影响 CI 流水线和模型服务可靠性关键稳定性问题的修复。

---

### **2. 发布与破坏性变更**  
- **v1.0.1** 已上线：[GitHub 发布页](https://github.com/sgl-project/sglang/releases/tag/v1.0.1)  
  - 未报告破坏性 API 变更；重点仍聚焦于稳定性与功能完整性。  
  - 包含对 `StagingAllocator` 竞态条件及 `HiCache` 检查点对齐错误的关键修复 ([#60084](https://github.com/sgl-project/sglang/issues/60084), [#57725](https://github.com/sgl-project/sglang/issues/57725))。

---

### **3. 新模型与硬件支持**  
#### **新增模型**  
- **Qwen4-35B-A3B**：通过菜谱实现完整自回归与多模态支持 ([链接](https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B))  
- **Mistral-Large-4**：新增原生视觉语言处理能力的 LLM/VLM 支持 ([链接](https://docs.sglang.io/cookbook/autoregr))

#### **硬件与后端扩展**  
- **AMD ROCm（MI300X, MI355X）**：持续对 `DeepSeek-V4.1-Flash`、`Phi-3-mini-4k-instruct` 与 `MiniMax-H3-Image` 进行性能调优 ([#49327](https://github.com/sgl-project/sglang/issues/49327), [#59596](https://github.com/sgl-project/sglang/pull/59596))  
- **Intel Xeon CPU**：原生支持 GLM-5.3-Flash，包含完整的 MoE 与 KDA 注意力核函数（`[6/N] Add mHC CPU kernels` — [PR #60438](https://github.com/sgl-project/sglang/pull/60438))  
- **Ascend NPU（A3）**：已启用并优化 `MiniMax-H3-Image` BF16 服务，集成单元测试与菜谱示例（[PR #53105](https://github.com/sgl-project/sglang/pull/53105)）

---

### **4. 性能与优化**  
- **AMD ROCm 提升**：  
  - gfx942 上的 **Quark MoE 核函数** 现在单次 FlyDSL 启动可批量处理最多 64 行，显著提升 MI300X 的吞吐量 ([PR #59788](https://github.com/sgl-project/sglang/pull/59788))。  
  - **Minimax 索引评分加速** + gfx942 上的 DSpark 草图图捕捉 ([PR #59596](https://github.com/sgl-project/sglang/pull/59596))。  
- **NVIDIA 优化**：  
  - **QSA 稀疏解码** 后端（可选启用）：通过 FlashInfer prims-ts 复用分页临时缓冲区，减少内存读取次数 ([PR #51976](https://github.com/sgl-project/sglang/pull/51976))。  
  - **KDA 融合**：将 QKV 预处理与 QK L2 归一化融合为单一内核，降低 GLM-5.3-Flash 延迟 ([PR #45992](https://github.com/sgl-project/sglang/pull/45992))。  
- **确定性推理**：  
  - 在启用 `--enable-deterministic-inference` 时，批量无关的 MoE 支持已扩展至 **FP8、MXFP8、NVFP4、MXFP4、SiTU** 量化格式 ([PR #60094](https://github.com/sgl-project/sglang/pull/60094))。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 影响 | 修复状态 |
|---------|------|--------|------------|
| 严重 | [#60084](https://github.com/sgl-project/sglang/issues/60084) | `decode_thread` 因 `STAGING_REQ` 处理器与房间销毁不同步导致崩溃 | ✅ 修复中 ([PR #60457](https://github.com/sgl-project/sglang/pull/60457)) |
| 高 | [#59561](https://github.com/sgl-project/sglang/issues/59561) | 在 MI300X 上使用 `aiter` 注意力后端时，`Phi-3-mini-4k-instruct` 输出文本不一致 | ❌ 尚无修复；Triton 后端正常工作 |
| 中 | [#57725](https://github.com/sgl-project/sglang/issues/57725) | HiCache 前缀复用率从 87.5% → 99.8% 因网格对齐检查点导致 | ✅ 已在 PR #60084 中修复 |
| 中 | [#39597](https://github.com/sgl-project/sglang/issues/39597) | 启用 DFLASH 时，贪婪解码在重启后不可重现 | ❌ 仍开放 |
| 低 | [#60263](https://github.com/sgl-project/sglang/issues/60263) | LTX-2 分割 RoPE 在不支持布局上返回错误结果 | ⚠️ 影响极小；暂无已知修复 |

> 🔥 **最高优先级**：修复不稳定的 CI 基础设施与测试失败 — **问题 #42752** 已有 539 条评论，追踪反复出现的 `PR Test Base/Extra` 失败。

---

### **6. 对应用开发者的意义**  
- **智能体开发者**：得益于 `StagingManager` 与 `HiCache` 行为修复，预计多轮对话与智能体工作流将获得更高稳定性。新推出的 **物理 AI 路线图** ([#53203](https://github.com/sgl-project/sglang/issues/53203)) 表明未来将支持机器人仿真与策略服务。  
- **模型部署者**：建议在生产环境使用 `v1.0.1` — 特别是当使用 **Qwen4-35B-A3B**、**Mistral-Large-4** 或 **AMD MI300X/MI355X** 硬件时。可在 `--enable-deterministic-inference` 下安全启用 FP8/MoE 模型。  
- **优化用户**：可启用如 `qsa` 稀疏解码与 `flashinfer_batch_invariant` MoE 等可选功能，以降低内存占用并提升一致性。  
- **CI/CD 构建者**：请密切关注 **问题 #42752** — 频繁的不稳定运行可能干扰自动化流程。建议在 CI 稳定前锁定至稳定版 `v1.0.1`。

👉 *通过 [Slack](https://slack.sglang.ai) 获取最新动态，并查阅 [菜谱](https://docs.sglang.io) 获取最新模型指南。*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **llama.cpp Digest — 2026-12-22**

#### **1. 今日亮点**  
最新开发重点聚焦于 CUDA、OpenCL、WebGPU 和 Metal 后端的优化与性能调优，关键改进包括 flash attention、内核融合及内存布局处理。重要修复解决了 MoE 模型和 GPU 后端（尤其是 CUDA 与 Vulkan）的稳定性问题，同时新增功能提升了大规模推理下的内存管理能力。

#### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。但多个 PR 引入了重大变更：
- **Metal**：`#34287` 从 `ggml-metal` 中移除了未使用的 `MetalKit` 框架，减少依赖并提升构建整洁度 ([PR #34287](https://github.com/ggml-org/llama.cpp/pull/34287))。
- **配置管理**：`#35229` 重构用户数据路径——将 `config.ini` 移至 `~/.config/llama`，内部文件移至 `~/.llama`，符合 XDG 标准 ([PR #35229](https://github.com/ggml-org/llama.cpp/pull/35229))。
- **聊天解析**：`#35332` 将聊天语法风格重构为面向对象基类（`common_chat_dialect`），支持推理耗时上限控制，使代理逻辑更具灵活性 ([PR #35332](https://github.com/ggml-org/llama.cpp/pull/35332))。

#### **3. 新模型与硬件支持**  
- **MoE 缓存扩展**：`#35485` 新增 `--moe-cache-host-mib` 选项，允许将 mmap 映射的 MoE 专家缓存至固定主机内存，对显存有限但系统内存充足的设备至关重要 ([PR #35485](https://github.com/ggml-org/llama.cpp/pull/35485))。
- **模型架构**：
  - `#35344` 通过量化 SSM 扫描内核，将 `-cts`（紧凑递归状态缓存）支持扩展至 `nemotron_h` 与 `nemotron_h_moe`（Mamba-2 混合模型）。
  - `#35492` 和 `#35493` 增加验证机制，防止因无效配置值导致 `nemotron-h` 与 `minimax-01` 在加载 GGUF 时发生除以零崩溃 ([PR #35492](https://github.com/ggml-org/llama.cpp/pull/35492), [PR #35489](https://github.com/ggml-org/llama.cpp/pull/35489))。
- **后端**：
  - `#35496` 在 SYCL 的 `IM2COL` 中添加 BF16 作为目标类型，扩展张量操作灵活性。
  - `#34298` 将所有兼容的 WebGPU 设备暴露为独立设备，支持细粒度设备选择。

#### **4. 性能与优化**  
- **CUDA**：
  - `#35502` 将 `SCALE → TANH → SCALE → RELU → SQR` 融合为单个内核（`softcap.cu`），减少约 50% 的内核启动次数，避免冗余内存遍历——对使用钳制 ReLU 激活模式的模型至关重要。
  - `#35495` 在 CUDA 上启用 `NORM` 与 `L2_NORM` 的非连续行支持，消除对 CPU 的回退，提升复杂内存布局的兼容性。
  - `#35469` 与 `#35468` 支持 `IM2COL` 中 `src0` 的非连续性以及宽行全局内存 `argsort`——对视觉塔（如 Mistral 5）和长上下文处理至关重要。
- **OpenCL**：
  - `#35441` 与 `#35439` 将 Q4_0/Q8_0 反量化路径通过 `f16` 路由至 `MUL_MAT`，提升精度与效率。
  - `#31484` 实现 flash-attention 程序的磁盘缓存，重复运行时可降低高达 90% 的启动编译开销。
- **CPU（ggml-cpu）**：`#34862` 提出针对量化 KV、多序列与 GQA 的更快 flash-attention 解码方案——有望显著提升多序列场景下的 CPU 吞吐量。

#### **5. 稳定性与回归问题**  
今日报告的首要稳定性问题：
1. **CUDA Flash Attention 崩溃**：`#33871` 报告在启用 `--flash-attn` 时，使用 `Qwen4-35B-A3B` 模型进行预填充（约 20K token）期间出现非法内存访问；可在 RTX 4080 SUPER 上复现 ([Issue #33871](https://github.com/ggml-org/llama.cpp/issues/33871))。
2. **Vulkan NaN 输出**：`#31509` 显示在启用整数点积的 AMD Radeon 680M 上出现随机全 NaN 输出——通过禁用该选项可解决 ([Issue #31509](https://github.com/ggml-org/llama.cpp/issues/31509))。
3. **DFlash2 + Tensor Split 崩溃**：`#28777` 在使用 `--split-mode tensor` 配合 DFlash2 草稿模型时触发 `GGML_ASSERT(buffer)` 崩溃——使用 `--split-mode layer` 时正常 ([Issue #28777](https://github.com/ggml-org/llama.cpp/issues/28777))。
4. **Metal FA 性能下降**：`#33546` 报告在 M4 Mac 上，头尺寸为 256 时 flash-attention 解码速度下降约 2.3 倍，可能源于寄存器溢出问题（自 `#29075` 之后）([Issue #33546](https://github.com/ggml-org/llama.cpp/issues/33546))。

> ✅ **修复中**：多个 PR 正在解决上述问题（如 `#35495`、`#35469`、`#35496`），目前正积极评审中。

#### **6. 对应用开发者的意义**  
- **代理构建者**：重构后的 `chat` 解析器（`#35332`）与新的 `reasoning_effort` 限制，提供了更强的模型行为控制力——适用于需要确定性输出的工具型代理。
- **多 GPU 用户**：使用 `--split-mode tensor` 与 DFlash2 草稿模型时需谨慎——此组合仍不稳定。建议暂用 `layer` 模式，直至 `#28777` 修复。
- **内存受限部署**：使用 `--moe-cache-host-mib` 将不活跃的 MoE 专家卸载至主机内存——非常适合部署超过物理内存大小的模型，且无需完整 SSD I/O。
- **性能调优**：利用融合内核（`#35502`）与 flash-attention 程序缓存（`#31484`）降低高吞吐服务的延迟。
- **跨平台注意**：在使用 `Qwen4-35B-A3B` 时，启用 `--flash-attn` 的 CUDA 后端需等待 `#33871` 修复。若在 AMD 集成显卡上看到 NaN 输出，请测试时使用 `--no-int-dotprod`。

> 🔗 **保持关注**：请持续监控 [GitHub Issues](https://github.com/ggml-org/llama.cpp/issues) 与 [PRs](https://github.com/ggml-org/llama.cpp/pulls) 获取实时补丁——尤其关注 MoE、CUDA 与 Vulkan 的稳定性更新。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-22**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，MLX 引擎性能、GPU 稳定性以及桌面应用用户体验优化方面均有积极进展。然而，Windows 平台上的关键回归问题（0xc0000409）和 RTX 5060 笔记本显卡的 CUDA 崩溃报告凸显了与新型硬件及驱动兼容性的持续挑战。与此同时，针对分词器效率和内存计数的 PR 正在推进核心推理优化。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
- **注意**：从 `0.40.21` 升级至 `0.40.25` 出现回归，导致在 Windows 上加载大模型时因 `CUDA error: shared object initialization failed` 而崩溃（#20755）。用户应避免升级，直至修复发布。
- **API 变更**：`ollama run -x` 标志现已启用实验性原生代理运行时（PR #20443），可能影响交互式工作流的行为。

---

### **3. 新模型与硬件支持**  
- **MLX 引擎**：通过 #20738 请求对 **Strands Decider v2 (Gemma 4 base)** 的支持——目前仅支持 v1 版本。
- **新量化格式**：`IQ3_S` 混合量化（用于 `muse-glimmer-1.5:30b`）正在 RTX 3080 Ti 笔记本上测试，但触发非法指令错误（#20761）。
- **硬件兼容性**：
  - RTX 5060 笔记本（Blackwell 架构）即使设置 `OLLAMA_FLASH_ATTENTION=0` 仍出现间歇性 CUDA 崩溃（#20655）。
  - macOS M5 Ultra（256GB RAM）在运行 `qwen3.8-flash-next:125b-mlx` 时出现内存增长（约 0.6 GiB/提示），原因是前缀缓存快照未被清除（#19891）。

---

### **4. 性能与优化**  
- **分词器速度**：PR #20770 提议用 token ID 对哈希替代基于字符串的 BPE 合并查找，解决编码阶段大量时间消耗于字符串哈希的问题（#20769）。
- **内存效率**：PR #20777 通过拒绝在无可见 GPU 时启动 CUDA 来提升 MLX 启动安全性，防止静默失败和资源泄漏。
- **构建优化**：PR #20737 将 Go 分词器移至仓库根目录，并通过复用 4 MiB 缓存块和提前合并，加快 BPE 编码速度；基准测试显示加载时间最高提升 **~30%**。
- **显存计数**：PR #20140 确保 iSWA 模型（如 Gemma 3、gpt-oss）的完整和滑动窗口 KV 缓存均计入显存统计，修复了显存误报问题（观察到约 3 GB 差异）。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR？ | 链接 |
|------|----------|--------|---------|------|
| `0xc0000409`：模型加载时“CUDA error: shared object initialization failed”（Windows） | 严重 | 开放 | 否 | [#20755](https://github.com/ollama/ollama/issues/20755) |
| RTX 5060 笔记本：尽管设置 `OLLAMA_FLASH_ATTENTION=0`，仍于 `fattn-mma-f16.cuh` 中发生 CUDA 崩溃 | 高 | 开放 | 否 | [#20655](https://github.com/ollama/ollama/issues/20655) |
| RTX 3080 Ti 笔记本：`muse-glimmer-1.5:30b` 加载期间发生非法内存访问 | 高 | 开放 | 否 | [#20761](https://github.com/ollama/ollama/issues/20761) |
| MLX 运行器内存泄漏：每提示前缀缓存快照增长约 0.6 GiB | 中等 | 开放 | 否 | [#19891](https://github.com/ollama/ollama/issues/19891) |
| Harmony 解析器在内存中保留已废弃的流式输出副本 | 低 | 开放 | 否 | [#20743](https://github.com/ollama/ollama/issues/20743) |

> ⚠️ **重要提示**：多个问题影响现代 NVIDIA 硬件（RTX 5060、3080 Ti）及 macOS MLX 部署的生产环境使用。若使用这些配置，请避免使用 `0.40.25` 版本。

---

### **6. 对应用开发者的影响**  
- **在 Windows 上避免使用 `0.40.25`**，尤其是大模型或新显卡（如 RTX 5060/3080 Ti）场景；建议降级至 `0.40.21`，直到 `0xc0000409` 回归问题修复。
- **谨慎使用 `OLLAMA_FLASH_ATTENTION=0`** —— 该设置在所有硬件上无法可靠禁用 flash attention（尤其在 RTX 5060 笔记本上），可能导致崩溃。
- **部署 `qwen3.8-flash-next:125b-mlx` 于 macOS 时需监控内存使用** —— 由于前缀缓存未被清除，预期每条不同提示产生约 0.6 GiB 的持久内存增长。
- **工具调用处理不一致** —— 部分模型（如 `gpt-oss`）生成有效工具调用，但因解析错误被 Ollama 拒绝（#17638）。
- **桌面应用限制**：`.docx` 附件、非 UTF-8 编码的 `.txt` 文件以及同名重复文件可能被静默损坏或丢弃（#20773、#20767、#20764、#20740）。
- **未来兼容性准备**：可考虑采用 `ollama run -x` 支持原生代理工作流（实验性但前景良好），并关注开源代码代理的进展（#20744）。

> ✅ **实用提示**：使用 `--verbose` CLI 标志实时监控吞吐量（`tokens/sec`）——此指标在桌面 UI 中缺失（#20204），因此依赖性能监控的开发者必须使用命令行。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-22**

---

### **1. 今日要点**  
在 v1.82.3 和 v1.114.1 版本中发现了关键的预算控制与成本核算缺陷，多个高严重性问题影响代理稳定性、计费准确性及请求路由。值得注意的是，从 v1.105.1 到 v1.114.1，单请求 CPU 使用率上升了 +46%，对生产负载构成显著担忧。与此同时，多个 PR 正在积极修复流式回退容错能力、响应生命周期一致性以及 Rust 网关中的预算预留问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，**v1.114.0** 引入了一项破坏性变更：由于打包疏漏，PyPI 安装包中缺失 Admin UI（`/ui`）资源 ([#59341](https://github.com/BerriAI/litellm/issues/59341))。通过 `pip` 升级的用户将遇到 `/ui` 页面 404 错误。预计将在 v1.114.1 或补丁版本中修复。

---

### **3. 新模型与硬件支持**  
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**：`count_tokens` 接口返回 404，原因是成本映射表中缺少 `token_count_model` 条目 ([#60296](https://github.com/BerriAI/litellm/issues/60296))。此问题导致无法进行 token 统计与成本追踪——对成本敏感型部署构成关键障碍。  
- **ElevenLabs 语音转文本**：去重参数（如 `diarize=true`）未传递至上游 API 调用 ([#28636](https://github.com/BerriAI/litellm/issues/28636))，限制了说话人分离功能。

---

### **4. 性能与优化**  
- **CPU 使用率退化**：在相同负载条件下，从 v1.105.1 到 v1.114.1，代理每请求的 CPU 消耗增加 **+46%** ([#59919](https://github.com/BerriAI/litellm/issues/59919))。这影响可扩展性，可能需要回滚或优化配置。  
- **流式传输开销**：延迟直方图分位数（P95）被夸大，因 0.1s 与 0.5s 区间之间存在空档，导致误报开销警报 ([#54682](https://github.com/BerriAI/litellm/issues/54682))。  
- **Rust 网关进展**：持续推进 Rust 网关路径中的完整预算感知能力 ([#55505](https://github.com/BerriAI/litellm/pull/55505), [#55530](https://github.com/BerriAI/litellm/pull/55530)) — 实现 Python 与 Rust 后端间一致的成本控制。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 影响 | 修复状态 |
|--------|------|------|----------|
| 🔴 P1 | v1.82.3 中尽管支出超过 `max_budget`，仍绕过预算强制执行 ([#26672](https://github.com/BerriAI/litellm/issues/26672)) | 无法控制支出，财务风险 | 🛠️ [PR #60245](https://github.com/BerriAI/litellm/pull/60245)（正在审查） |
| 🔴 P1 | MCP 工具集删除后允许无限制访问所有工具 ([#48167](https://github.com/BerriAI/litellm/issues/48167)) | 安全漏洞风险 | 🛠️ [PR #60245](https://github.com/BerriAI/litellm/pull/60245) |
| 🔴 P1 | `responses` 流在回退继续后无法保留生命周期 ID ([#60513](https://github.com/BerriAI/litellm/issues/60513)) | 客户端状态损坏 | 🛠️ [PR #60513](https://github.com/BerriAI/litellm/pull/60513) |
| 🟡 P2 | 响应缓存键因缺少分隔符导致冲突 ([#59079](https://github.com/BerriAI/litellm/issues/59079)) | 缓存污染，返回错误结果 | 🛠️ [PR #60499](https://github.com/BerriAI/litellm/pull/60499) |
| 🟡 P2 | 将 OpenAI 工具发送至 Anthropic 时，`function.strict: true` 被丢弃 ([#51230](https://github.com/BerriAI/litellm/issues/51230)) | 下游模型模式验证失败 | 🛠️ [PR #60464](https://github.com/BerriAI/litellm/pull/60464) |

---

### **6. 对应用开发者的启示**  
- 若使用 Admin UI（`/ui`），请避免 v1.114.0 —— 因缺少资源导致失效 ([#59341](https://github.com/BerriAI/litellm/issues/59341))。建议使用 v1.113.5，或等待热修复版本。  
- 若使用 `max_budget`、`user_header_name` 或已删除工具集的虚拟密钥，请立即审计预算与认证逻辑——v1.82.3 及更早版本存在已知绕过漏洞 ([#26672](https://github.com/BerriAI/litellm/issues/26672), [#48167](https://github.com/BerriAI/litellm/issues/48167))。  
- v1.114.1 中预期 CPU 使用率更高，请密切监控资源消耗，尤其在 Kubernetes 环境中。  
- 使用流式回退时需谨慎——除非使用最新 PR 构建，否则中途故障切换可能导致客户端状态丢失 ([#60513](https://github.com/BerriAI/litellm/pull/60513))。  
- 仅在谨慎评估后使用 `fallback_on_unsupported_params: false` —— 在首次重试跳转后该设置并非始终生效 ([#56026](https://github.com/BerriAI/litellm/issues/56026))。

> ✅ **建议**：在修复落地前锁定稳定版本，并在升级前于测试环境充分验证。关注 GitHub 上所列 PR 的更新动态。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-22**

---

### **1. 今日亮点**  
v0.1.940-beta 版本引入了重大的压缩优化，支持可配置的自动压缩阈值，使在长时间运行的工具调用、文件编辑和推理任务中能够实现更平稳的恢复。值得注意的是，用户现在可通过 Unsloth 无缝连接 **Claude Desktop 和 CLI** 到本地模型，进一步扩展以隐私为先的 AI 工作流生态。

---

### **2. 发布与破坏性变更**  
- **v0.1.940-beta**:  
  - 新增 **可配置的自动压缩阈值**，提升多步推理管道中的内存管理能力与容错性。  
  - 集成 **Claude Desktop/CLI 的本地模型桥接功能**，支持通过 Unsloth 直接进行推理，无需外部网关。  
  - [GitHub 发布页](https://github.com/unslothai/unsloth/releases/tag/v0.1.940-beta)

---

### **3. 新模型与硬件支持**  
- **AMD Strix Halo (gfx1151)**：通过 ROCm 支持 Windows 平台；已修复 `--fit` 内存规划问题（参见 #18316）。  
- **ROCm 7.1 + gfx1201 (R9700)**：Qwen4-35B-A3B 及推测解码稳定性处于积极开发中（参见 #24619）。  
- **Intel Arc A770 (Vulkan)**：推理过程中报告可复现的非有限 logits 问题（参见 #24771）；暂无修复方案。  
- **音频模型**：LFM3-Audio-2B（MLX 4-bit）现已支持音频处理流水线（参见 #24674）。  
- **GGUF 模型**：跨平台（Windows/macOS/Linux）全面支持 `Inkling-2-Mini-GGUF`、`Qwen4-35B-A3B` 与 `MossFormer2-GGUF`。

---

### **4. 性能与优化**  
- **内存效率**:  
  - PR #24920 在 Linux 上通过移除不必要的 WebKitGTK 表面分配，将 GPU 内存使用量降低高达 **50%**。  
  - VRAM 预算现在尊重 **sd.cpp / MLX 引擎** 中的图像生成限制（PR #24917），防止过度分配。  
- **延迟优化**:  
  - 自动压缩提升了长时间会话中的上下文处理流畅度（如推理链、代码编辑）。  
  - 修复 Inkling-2 在 Metal 上的 CPU 回退问题（PR #24213），恢复 **2–5 倍更快的生成速度**。  
- **吞吐量**:  
  - AMD RX 7900 GRE 上，Qwen4-35B-A3B 在默认 `--fit-target` 下运行速度达 **~54–57 tok/s**；使用 `--fit-target 992` 时提升至 ~75 tok/s（参见 #24637）。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 状态 | 修复提交 |
|--------|------|-------------|--------|--------|
| ⚠️ 高 | [#24619](https://github.com/unslothai/unsloth/issues/24619) | R9700 (gfx1201) 上使用 Qwen4-35B-A3B（ROCm）出现非有限 logits | 开放 | 无 |
| ⚠️ 高 | [#20480](https://github.com/unslothai/unsloth/issues/20480) | Windows/ROCm 平台下 Inkling-2-Mini-GGUF 在约 100 个 token 后崩溃（`0xC0000409`, `0xC0000374`） | 已关闭 | 参见 PR #24888 |
| ⚠️ 中 | [#24671](https://github.com/unslothai/unsloth/issues/24671) | `GGML_CUDA_KEEPALIVE=1` 导致 MTP 场景下解码性能下降 3–4 倍 | 已关闭 | PR #24908 |
| ⚠️ 中 | [#18403](https://github.com/unslothai/unsloth/issues/18403) | gfx1200 (RX 9060 XT) 上使用 QLoRA 时因 `HIP error: illegal memory access` 而终止 | 开放 | 无 |
| ⚠️ 低 | [#24674](https://github.com/unslothai/unsloth/issues/24674) | LFM3-Audio-2B 未列于音频页面；TTS 输出不一致 | 已关闭 | PR #24915 |
| ⚠️ 低 | [#24771](https://github.com/unslothai/unsloth/issues/24771) | Intel Arc A770 Vulkan 推理失败（非有限 logits） | 开放 | 无 |

> **注意**：多个高严重性问题与 **ROCm + AMD APU/GPU** 配置相关——主要集中在内存分配、内核融合及浮点稳定性方面。

---

### **6. 对应用开发者的意义**  
- **使用 `auto-compaction` 阈值**，防止长周期代理工作流（如研究助手、代码代理）中发生内存抖动。  
- **在启用 MTP 的环境中避免使用 `GGML_CUDA_KEEPALIVE=1`** —— 该设置会显著降低性能（参见 #24671）。  
- **AMD ROCm 用户**：关注非有限 logits 问题，可考虑降级到旧版 ROCm，或使用 `--fit-target` 调优，直至 #24619 修复。  
- **利用新集成的 Claude 功能**，在代理工具链中实现低延迟、隐私保护的本地推理。  
- **设计时需考虑 VRAM 预算** —— sd.cpp 现在尊重 VRAM 限制（PR #24917），部署时务必确保应用预留足够空间用于图像生成。  
- **留意 Intel Arc A770 的不稳定版本** —— Vulkan 后端目前仍不可靠，不适合生产环境。  

> ✅ **实用提示**：在资源受限设备（如配备 6–16 GB VRAM 的笔记本）上部署时，建议使用 `--fit-target` 调优，并密切监控 `VRAM Budget` 设置。参见 #24776 了解自动选择参数的可视性支持。

---  
*本摘要基于 GitHub 活动整理（2026-12-22）。如需实时更新，请关注 [unslothai/unsloth](https://github.com/unslothai/unsloth)。*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*