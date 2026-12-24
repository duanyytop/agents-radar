# AI 基础设施日报 2026-12-24

> 生成时间: 2026-12-24 03:12 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-12-24**

---

### **1. 生态概览**  
截至2026年末，AI 推理与服务生态正迅速成熟为一个高性能、异构化且以智能体为中心的格局。各项目在追求生产级稳定性的同时，正积极针对下一代硬件（尤其是 NVIDIA Blackwell (SM12x)、AMD MI355X/gfx1201 以及华为 Ascend NPU）进行优化，背后驱动力来自 MoE 模型、多模态工作负载和推测解码。低层级推理引擎（vLLM、llama.cpp）与运行时系统（SGLang、Ollama、LiteLLM）之间已形成清晰分野：前者聚焦内核效率，后者则侧重开发者体验与多提供商编排。实时重配置、PD 解耦与物理 AI 集成的兴起，标志着部署流程正向动态、实时化演进。

---

### **2. 活跃度对比**

| 项目       | 当前开放问题数 (Today) | 当前合并的 PR 数 (Today) | 发布状态       |
|---------------|---------------------|--------------------|-----------------------|
| vLLM          | 8                   | 7                  | 稳定版（无新发布） |
| SGLang        | 12                  | 6                  | 稳定版 (`v1.0.1.dev2623`) |
| llama.cpp     | 5                   | 5                  | 稳定版（无新发布） |
| Ollama        | 9                   | 3                  | 稳定版 (`v0.40.25`)   |
| LiteLLM       | 6                   | 4                  | `v1.108.35` (LTS), `v1.116.0-rc.1` (RC) |
| Unsloth       | 10                  | 5                  | 测试版 (`v0.1.941-beta`) |

> *注：SGLang 与 vLLM 工程活跃度最高；LiteLLM 在发布节奏上领先，拥有 RC 与 LTS 双轨并行*

---

### **3. 模型支持竞赛**

| 项目       | 截至 2026年12月24日新增支持的模型 / 架构                                                                 | 核心差异化优势 |
|---------------|----------------------------------------------------------------------------------------------------------------------|--------------------|
| **vLLM**      | Qwen4（原生支持），Qwen-Audio-3.1-Jev，Muse Glimmer（GPU 归一化），DeepSeek-V4-Flash（SM12x）                      | 首个实现原生 Qwen4 支持及 SM12x 内核 |
| **SGLang**    | DeepSeek-V4.1-Flash（Ascend、ROCm、SM120），Wan2.2-T2V（扩散模型），FLUX.2（通过 FlashInfer）                           | 扩散模型支持最强 + 跨架构兼容性突出 |
| **llama.cpp** | NemoChonk MTP 草稿模型（`d2t` 剪枝），Ascend 910B/310P（AscendC），HGGC 后端（多厂商）                | 后端多样性最广（NPU、SYCL、Vulkan） |
| **Ollama**    | Strands Decider v2（基于 Gemma 4），Qwen3.8-mlx，Muse-Glimmer-1.5:30b（MLX）                                           | 专注云本地混合模型集成 |
| **LiteLLM**   | Bedrock Claude Fable 5.1/5.2，Opus 5.6，Sonnet 5.6（已修复令牌计数）                                            | 提供业界领先的供应商专属模型覆盖 |
| **Unsloth**   | Gemma 3 GGUF（修复令牌损坏），Z-Image Base（INT8 加速），长对话加载优化                          | 以用户界面为导向的本地开发；硬件支持较弱 |

> ✅ **排行榜**：**vLLM** 在下一代模型就绪性方面领先（Qwen4、SM12x）；**SGLang** 在扩散模型与跨平台执行方面占优；**LiteLLM** 在企业级供应商对齐方面表现卓越。

---

### **4. 性能前沿**

| 优化方向         | 领先项目                                  | 关键进展 |
|----------------------------|---------------------------------------------------|--------------|
| **KV 缓存效率**    | vLLM, SGLang                                      | FP8 吞吐提升（vLLM），PD 解耦（SGLang），延迟写入 GDN 存储（vLLM） |
| **推测解码**   | SGLang, vLLM                                      | 限定提示索引（SGLang），DCP 大小调优（SGLang），批处理不变性（vLLM） |
| **内核级调优**    | vLLM, SGLang, llama.cpp                           | SM12x 分块（vLLM），融合 `FC1+SwiGLU`（SGLang），MoE 非 PoT 支持（llama.cpp） |
| **多模态吞吐** | vLLM, SGLang                                      | `mm_device_do_normalize`（vLLM），融合注意力（SGLang） |
| **分布式服务**    | LiteLLM, SGLang                                   | MCP 工具一致性（LiteLLM），HiCache 竞态修复（SGLang） |
| **量化与内存**  | llama.cpp, Unsloth                                  | INT8 GGUF 加速（Unsloth），NVFP4/Q8_0 扩展（Ollama） |

> 🔥 **热点**：**Blackwell (SM12x)** 已成为内核优化的核心目标——vLLM 与 SGLang 在此领域实现全面覆盖。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 角色概述 |
|---------------|-----------------------------------|--------------|
| **vLLM**      | **推理引擎**              | 面向大规模 LLM 服务的高吞吐、低延迟引擎；专为 MoE、批处理与 GPU 内核优化 |
| **SGLang**    | **运行时 + 编排器**        | 混合执行引擎，支持物理 AI、扩散模型与异构推理，依托 PD 解耦实现 |
| **llama.cpp** | **本地运行时 / 后端聚合器** | 跨平台 CPU/GPU/NPU 推理层，具备强底层控制力与可移植性 |
| **Ollama**    | **模型网关 / 开发者 CLI** | 本地与云端模型的统一接口；注重易用性与快速迭代 |
| **LiteLLM**   | **LLM 网关 / 编排层** | 多供应商路由、成本追踪、安全策略与 RBAC，适用于生产级 API 网关 |
| **Unsloth**   | **本地智能体开发平台** | 以用户界面为核心的本地模型开发环境，集成 Git，具备侧边栏交互体验 |

> 📊 **战略分野**：  
> - **工程师** → vLLM、SGLang、llama.cpp（性能与控制力）  
> - **开发者** → Ollama、Unsloth（易用性）  
> - **运维/平台团队** → LiteLLM（路由与治理）

---

### **6. 趋势信号**

#### 🔍 **新兴行业趋势**：
1. **硬件趋同**：项目正竞相支持 Blackwell (SM12x)、AMD gfx1201 与 Ascend NPU——表明基础设施必须具备硬件无关性，否则将面临过时风险。
2. **智能体中心化优化**：实时重配置（vLLM）、前缀缓存隔离（Ollama）、推测解码稳定化（SGLang）反映出从静态推理向动态、有状态智能体工作流的转变。
3. **物理 AI 集成**：SGLang 的 NIXL PD 解耦与 HiCache 内存管理，预示机器人策略执行与视觉语言规划日益受到关注。
4. **稳定性优先于新颖性**：尽管功能持续猛进，多数项目仍报告高严重性回归问题——凸显结构化输出、KV 缓存与 JSON Schema 强制校验已成为顶级关注点。
5. **供应链安全**：LiteLLM 引入 cosign 验证，反映出对可验证、安全部署的强烈需求。

#### 🚨 **开发者需重点关注事项**：
- **在 Unsloth 修复落地前（#24619、#23735），避免在 AMD gfx1100/gfx1201 上部署 Qwen4-35B-A3B**
- **监控 RTX 5060 笔记本上的 `OLLAMA_FLASH_ATTENTION=0` —— 即使禁用 Flash Attention，崩溃问题依然存在**
- **验证所有来自云端模型的 JSON 输出——Ollama 中的 Schema 强制校验失败仍未解决**
- **使用 `v1.108.35+` 版本的 LiteLLM，避免静默的令牌计数与成本追踪错误**
- **谨慎使用 live reconfiguration（vLLM RFC #73184）与 `--async-scheduling`，直到异步预热漏洞修复为止**

---

> ✅ **最终结论**：AI 基础设施栈已不再仅关乎速度——而是关于**正确性、适应性与运营韧性**。根据你的角色选择技术栈：构建智能体选 vLLM/SGLang，开发本地应用选 Unsloth/Ollama，搭建企业网关选 LiteLLM。在规模化超出原型阶段时，务必优先考虑稳定性而非新特性。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-24**

---

#### **1. 今日亮点**  
vLLM 持续推进面向下一代模型与硬件的生产级推理，重点聚焦于 **批处理无关推理**、**运行时引擎热重配置** 和 **多模态优化**。今日关键代码提交主要集中在降低 JIT 开销、提升混合架构下的 KV 缓存效率，并全面支持 Qwen4 及新兴 Blackwell（SM12x）GPU。

---

#### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布，亦无破坏性 API/配置变更。项目保持稳定，核心推理引擎与连接器逻辑持续优化中。

---

#### **3. 新模型与硬件支持**  
- ✅ **Qwen-Audio-3.1-Jev** 现通过 `/v1/systemone` 支持（PR #77316）。  
- ✅ **Qwen4** 分词器已作为原生支持加入——消除对 `--trust-remote-code` 的依赖（Issue #72851，相关 PR 跟踪中）。  
- ✅ **Muse Glimmer** 现支持 `mm_device_do_normalize`，将图像归一化从 CPU 迁移到 GPU（PR #76657）。  
- ✅ **DeepSeek-V4-Flash** 在 RTX 50/GB10 上实现完整的 SM12x 支持，得益于 DeepGEMM 内核修复（Issue #41063，XPU SP 相关 PR #72623）。  
- ✅ **Intel Arc B70 (XPU)** 现支持 HC 序列并行与 AG-GEMM 融合（PR #72623）。

---

#### **4. 性能与优化**  
- 🔥 **FP8 KV 缓存 DRAM 吞吐量提升**：在 SM120 上，`reshape_and_cache_flash_kernel` 优化使吞吐量从 **15.6%–30.2% 提升至接近峰值**（PR #74134）。  
- 🚀 **Inkling 2 SM12x 分块优化**：PR #77357 跳过空子块并泛化 NVFP4 分块策略——对 Blackwell 上高效 MoE 执行至关重要。  
- ⚙️ **内核合并**：针对 SM120 上碎片化的融合 MoE 后端进行平滑处理（PR #71480），旨在降低配置复杂度并提升性能一致性。  
- 💡 **运行时引擎热重配置**：RFC #73184 目标为实现零停机重启——避免模型更新（如量化、模式变更）期间数分钟级的预热延迟。  
- 📈 **KV 卸载效率优化**：统一准入逻辑（RFC #76227）与延迟 GDN 状态存储（Issue #71747）旨在优化代理工作流中对 CPU 层的使用。

---

#### **5. 稳定性与回归问题**  
- ❌ **Qwen4-35B-A3B-FP8 无限工具调用循环**（Issue #72149）：推理路径中的回归导致在低/高 `reasoning_effort` 下出现无限工具调用。修复待定。  
- ❌ **Qwen3.6-35B-A3B MXFP4 JSON Schema 输出丢失**（Issue #70127）：自 #64687 更新后，长结构化输出因缓冲区处理错误而丢失输入项。  
- ❌ **异步预热输出丢弃错误**（Issue #77350）：在启用 `--async-scheduling` 时，异步输出在同步前被丢弃。已在 PR #77352 中修复。  
- ❌ **GPU-NIC 映射导致编译缓存失效**（Issue #77356）：PCIe 拓扑差异破坏缓存图；修复可防止跨主机编译不一致。

> *所有问题均在积极修复中；多数已有对应 PR（详见上方链接）。*

---

#### **6. 对应用开发者的意义**  
- **构建更健壮的智能体**：借助批处理无关性（Issue #27433）与推测解码改进（Issue #71747），确定性输出行为正迈向生产可用。  
- **更低停机时间更快部署**：运行时热重配置（RFC #73184）将支持模型与配置的热加载——对 LLM 网关及微调流水线至关重要。  
- **优化多模态负载**：`mm_device_do_normalize`（PR #76657）使视觉编码器带宽减半——适用于高吞吐图像/音频系统。  
- **未来兼容性保障**：采用 Qwen4 原生支持（PR #77316）和 SM12x 内核（PR #77357），确保与即将推出的 Blackwell 硬件及重度 MoE 模型兼容。  
- **规避回归风险**：在修复落地前，请密切监控 `--async-scheduling` 与 `reasoning_effort` 设置——尤其对代理类或工具调用应用。

> 🔗 [GitHub Issues & PRs](https://github.com/vllm-project/vllm/issues) | [vLLM 项目看板](https://github.com/orgs/vllm-project/projects/29/views/1)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-24**

---

### **1. 今日亮点**  
SGLang 项目持续推进物理 AI 与异构基础设施支持，关键 PR 实现了 **针对分页 DRAFT_RING KV 分片的 NIXL PD 解耦** 以及 **SM120 Blackwell GPU 在扩散模型（如 FLUX.2、Wan2.2）中的优化**。关键稳定性改进已合并，修复了 **HiCache 内存损坏**、**KV 传输竞争条件** 及 **FlashInfer 注意力后端在高负载推测解码场景下的崩溃** 问题。

---

### **2. 发布与破坏性变更**  
*无*  
过去 24 小时内未发布新版本或破坏性 API/配置变更。最新稳定版本仍为 `v1.0.1.dev2623+g3fc24ddae`。

---

### **3. 新模型与硬件支持**  
- **Ascend NPU 支持**：  
  - 为 Ascend 平台上的 `deepseek-ai/DeepSeek-V4.1-Flash` 添加图像输入支持（PR #59860）  
  - 扩展 M3.1 Flash 支持，加入 MXFP8 量化和 arch35 上的 DSpark（PR #58567）  
- **ROCm/AMD**：  
  - 针对 MI355X（gfx950）平台，对 DeepSeek-V4.1-Flash 进行性能追踪与优化（Issue #49327）  
- **CUDA/Blackwell (SM120)**：  
  - 完全支持 RTX PRO 6000 Blackwell 系列（Issue #60660）  
  - 通过改进内核调度，实现 MLA 模型上启用 `--dcp-size 2` + NGRAM 推测（PR #61091）  

---

### **4. 性能与优化**  
- **扩散加速**：  
  - 在 80 GiB GPU 上运行 `Wan2.2-T2V-A14B` 时实现 **比特级输出一致性**（PR #60901）  
  - 通过消除每步 166 次 CUDA 内核调用及 **1.1+ GB HBM 流量**，显著降低 `ZImageTransformer2DModel` 的去噪步骤开销（PR #60898）  
  - 为 SM100 上的 MiniMax-H3 启用融合的 `QK-Norm+RoPE` 与 `CuTe-DSL 零拷贝注意力`（PR #60899）  
- **内核级优化**：  
  - 为 SM100+ 上的 KL VAE 性能瓶颈引入 2D L2 居住式分块注意力（PR #60915）  
  - 在 SM100+ 上启用就地向量化卷积偏置尾部处理（PR #60914）  
  - 通过 SM10x CuTe-DSL 尾部融合 `FC1 + SwiGLU`（PR #60904）  
- **推测解码**：  
  - 引入长上下文 NGRAM 草稿的请求级有界提示索引（PR #61091）  
  - 修复跨异构注意力并行规模的 DCP 合并问题（PR #61089）  

---

### **5. 稳定性与回归问题**  
- **严重崩溃**：  
  - `flashinfer` + `--dcp-size 2` + NGRAM 在 MLA 模型上启动时崩溃，因查询形状不匹配（#60965，**待合并 PR**）  
  - `Phi-3-mini-4k-instruct` 在 MI300X 上使用 aiter 注意力后端返回垃圾文本（#59561，**待合并 PR**）  
- **内存损坏 / 数据竞争**：  
  - HiCache 因主机并发备份导致活跃 `ignore_eos` 请求异常终止（#60581，**待合并 PR**）  
  - HF3FS 读取时若页面被逐出并提前重用，则返回错误页（#60935，**待合并 PR**）  
- **逻辑缺陷**：  
  - `radix_eviction_policy=priority` 错误地驱逐最高优先级前缀（#52423，**待合并 PR**）  
  - 工具调用解析器（`lfm2`）在工具名含连字符时会剥离内容（#60422，**待合并 PR**）  
  - Dots/Xing4_0 解析器会剥离字符串参数的首尾空白字符（#60423，**待合并 PR**）  

---

### **6. 对应用开发者的启示**  
- **使用场景建议**：  
  - 对于具有长缓存前缀的代理工作负载，应优先采用 **乐观预填充**、**早期 KV 传输** 与 **PD 解耦**（Issue #60553），以降低延迟。  
  - 若使用 **推测解码** 且上下文长度较大，请避免在 MLA 模型上启用 `--dcp-size 2` + NGRAM，直至 `#60965` 修复。  
- **硬件特定调优**：  
  - 在 **Blackwell (SM120)** 上，扩散推理性能将显著提升；对于 Wan2.2 等双专家视频模型，建议使用 `--performance-mode speed`。  
  - 在 **MI355X** 上，使用 `DeepSeek-V4.1-Flash` 时需验证模型加载与性能——aiter 注意力存在已知回归。  
- **稳定性注意事项**：  
  - 在 `#60581` 修复前，请避免在 HiCache 中使用 `ignore_eos`——活跃请求可能意外中止。  
  - 仅当可控制参数格式时才使用 `--tool-call-parser dots` 或 `xing4_0`；否则推荐使用 `lfm2`。  
- **未来兼容性准备**：  
  - 关注 `#21302`（AITER 升级就绪）与 `#53203`（物理 AI 路线图），以跟进机器人策略与视觉语言规划流水线的集成进展。

> 🔗 [查看问题](https://github.com/sgl-project/sglang/issues) | [查看 PR](https://github.com/sgl-project/sglang/pulls)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 消息简报 – 2026-12-24**

---

### **1. 今日亮点**  
最新一轮提交聚焦于 Vulkan、WebGPU、SYCL 及 CPU 后端的稳定性与性能调优，重点涵盖 Flash Attention 正确性、张量对齐以及 MoE 专家处理。关键改进包括修复 WebGPU 在退出时的设备清理问题、增强对 CUDA MoE 内核中非 2 的幂次专家数量的支持，以及提升小 K 矩阵运算的精度。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。但已合并若干关键修复，可能影响运行行为：

- **WebGPU**：退出时现在能正确销毁设备（`#35703`）——对长时间运行的服务或容器至关重要。
- **Vulkan**：修复了 `kvsh`/`Qf` 未使用时共享数组的错位问题（`#35717`），防止潜在的 `coopmat` 加载/存储损坏。
- **OpenCL**：新增对 `PAD_REFLECT_1D` 填充的支持（`#35692`），并改善了与旧版 Android 驱动的兼容性（`#35515`）。
- **CUDA**：移除了针对特殊头大小（如 DKQ=40, 72, 112）的冗余 `ncols2` 实例化，以减少编译时间与二进制体积（`#35697`）。

> 🔗 [PR #35703](https://github.com/ggml-org/llama.cpp/pull/35703) | [PR #35717](https://github.com/ggml-org/llama.cpp/pull/35717) | [PR #35692](https://github.com/ggml-org/llama.cpp/pull/35692)

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - 通过 PR [#35744](https://github.com/ggml-org/llama.cpp/pull/35744) 为独立 NemoChonk MTP 草稿模型添加可选的 `d2t`（草稿到目标）词汇裁剪功能（`--spec-type draft-mtp`）。  
  - 已提交功能请求以支持 `mistralai/NemoChonk-Nano-95B-A7B-Preview`（[#35027](https://github.com/ggml-org/llama.cpp/issues/35027)）。

- **硬件与后端**：  
  - **Ascend NPU**：新增 AscendC 内核构建支持，并实现 `GGML_OP_GATED_DELTA_NET` 用于 Ascend 910B/310P（`#34803`）。  
  - **HGGC 后端**：引入实验性 HGGC 后端，利用现有跨厂商基础设施（`#34899`）。  
  - **RISC-V SpacemiT K3**：正在评估 A100/IME2 路径上的栈溢出问题（`#35341`）。

---

### **4. 性能与优化**  
- **CPU**：  
  - 在 AArch64 NEON 上实现更快的 Q6_K × Q8_K 点积，结果与比特完全一致（`#35745`）。  
  - 优化了 ARM i8mm 的 CPU 参考矩阵乘法中的单行点积（`#35742`）。  
  - 保留 RVV BF16 点积累加器尾部处理逻辑（`#35743`）。

- **GPU**：  
  - **CUDA**：启用 40 个专家（非 2 的幂次情况）的融合式 MoE top-k，新增测试覆盖（`#35734`）。  
  - **WebGPU**：实现 `cpy_tensor` 用于设备间复制（`#35549`），消除不必要的 CPU 中转。  
  - **SYCL**：修复 `SOFT_MAX` 内核中本地内存大小计算错误，避免结果异常（`#35708`）。  
  - **Metal**：修复 `kernel_diag_f32` 中的步长错误及 `gated_delta_net` 中短循环计数器溢出问题（`#34211`）。

- **内存**：  
  - 当 MoE 专家驻留在主机时跳过 mmap 预取操作（`#35518`），降低启动开销。

---

### **5. 稳定性与回归问题**  
今日报告的高严重性问题：

| 问题 | 严重性 | 摘要 | 修复状态 |
|------|----------|--------|------------|
| [#35701](https://github.com/ggml-org/llama.cpp/issues/35701) | ⚠️ 高 | Vulkan `codegen` 在 RDNA2 上使 DFlash2 的贪婪接受率下降约 16.7%，同时加速无草稿解码 | 开放 |
| [#34760](https://github.com/ggml-org/llama.cpp/issues/34760) | ⚠️ 高 | Vulkan coopmat1 flash attention 在掩码 KV 单元 V 为负数时输出变化达 1 个 fp16 ulp | 开放 |
| [#35689](https://github.com/ggml-org/llama.cpp/issues/35689) | ⚠️ 中 | DFlash2 + `--split-mode tensor`：在 `ggml-backend-meta.cpp` 中触发 `GGML_ASSERT` 崩溃 | 开放 |
| [#35537](https://github.com/ggml-org/llama.cpp/issues/35537) | ⚠️ 中 | SYCL：多个操作在非连续输入上中止或返回错误值 | 开放 |
| [#35219](https://github.com/ggml-org/llama.cpp/issues/35219) | ⚠️ 中 | Vulkan 着色器使用 8 位存储而未检查 `storageBuffer8BitAccess`，导致 Adreno 6xx 上结果错误 | 开放 |

> 📌 注意：多个高严重性问题涉及 Vulkan Flash Attention 与 DFlash2 集成——若使用这些功能，请留意回归风险。

---

### **6. 对应用开发者的影响**  
- **谨慎使用 DFlash2 + `--split-mode tensor`**：`GGML_ASSERT` 崩溃表明该组合尚不稳定——请暂时使用 `--split-mode layer` 直至修复完成。
- **优化 MoE 部署策略**：由于 `--moe-cache-mib` 在加载草稿模型时存在显存报告偏低的问题（`#31911`），建议手动调整缓存大小，或使用更新逻辑的 `scripts/moe-cache-tune.py`。
- **充分利用新后端**：HGGC 与 Ascend NPU 后端为华为硬件部署打开新可能；WebGPU 的 `cpy_tensor` 将提升多模态输入吞吐。
- **注意 AMD RDNA2/Vega GPU 上的不稳定性**：DFlash2 接受率下降与 Flash Attention 精度问题提示可能存在性能权衡——生产前务必对工作负载进行基准测试。
- **谨慎启用 `GGML_SYCL_FA_ONEDNN_MAX_KV > 0`**：MKL 回退在 Intel Arc Pro B70 长提示场景下可能崩溃（`#34272`）；若遇到崩溃，请禁用该选项。

> ✅ **实用建议**：对于大模型稳定推理，优先选择 `--split-mode layer` 而非 `tensor`，直至 DFlash2 稳定性改善。当内存受限时，可使用 `--cache-disk`（功能请求 [#20697](https://github.com/ggml-org/llama.cpp/issues/20697)）将上下文卸载至磁盘。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-24**

---

### **1. 今日亮点**  
针对搭载 RTX 5060（Blackwell）GPU 的用户，出现了严重的稳定性问题，尽管已通过 `OLLAMA_FLASH_ATTENTION=0` 禁用 Flash Attention，但仍然频繁出现与 `fattn-mma-f16.cuh` 相关的 CUDA 崩溃。与此同时，云服务和 MLX 后端报告了多个高严重性缺陷——主要集中在 JSON 模式验证失效、KV 缓存过预测以及因前缀缓存复用导致的结构化输出质量下降。这些问题凸显了在混合模型架构与异构硬件环境下保持正确性的持续挑战。

---

### **2. 发布与破坏性变更**  
*无*。过去 24 小时内未发布新版本。最新稳定版仍为 **0.40.25**，未宣布任何破坏性变更。

---

### **3. 新模型与硬件支持**  
- **MLX 引擎**：持续推进对 Apple M-series Ultra（256GB 内存）及视觉模型如 `muse-glimmer-1.5:30b` 的支持，包括改进前缀缓存处理与分词归一化（`PR #20862`, `#20859`）。  
- **新模型集成**：正扩展对 **Strands Decider v2**（基于 Gemma 4）的支持，相关功能请求已开启，旨在原生解析该工具调用格式（`Issue #20738`）。  
- **量化支持**：官方构建继续扩大 NVFP4 与 Q8_0 支持范围，尤其针对 Qwen3.8 系列（`qwen3.8:27b-mlx`, `#20848`）。

---

### **4. 性能与优化**  
- **提示处理速度**：`llama.cpp` 中的一次小修补（`PR #20866`）在 AMD Windows 驱动下，使 RDNA2 显卡上的提示处理延迟降低超过 **50%**。  
- **测试套件**：Go 测试套件的 CI 执行速度显著提升——macOS 任务现在可在 **约 3.5 分钟内完成，此前需 15 分钟以上**（`PR #20730`）。  
- **推测解码**：提出新环境变量 `OLLAMA_DRAFT_NUM_PREDICT`，用于全局控制推测解码深度（`PR #20857`），实现跨部署一致调优，无需为每个模型单独配置。

---

### **5. 稳定性与回归问题**  
按严重性排序：

1. **RTX 5060 笔记本上的 CUDA 崩溃** (`#20655`)  
   - *症状*：使用 `gemma4:12b`（多模态）推理时，`fattn-mma-f16.cuh` 中间歇性内核崩溃。  
   - *根本原因*：即使设置 `OLLAMA_FLASH_ATTENTION=0`，Flash Attention 仍无法可靠禁用。  
   - *影响*：对使用 Blackwell 平台笔记本的开发者构成高风险；临时方案可能需要完全回退至 CPU。  
   - *状态*：开放中；尚未有修复合并请求。

2. **混合模型中的 KV 缓存过预测** (`#19463`)  
   - *症状*：对于 Qwen3.5/3.8 类型模型，VRAM 预估被夸大 4–8 倍，无论 `OLLAMA_KV_CACHE_TYPE` 设置如何，均错误按 f16 计费。  
   - *影响*：导致 `keep_alive=-1` 的模型提前被驱逐，引发性能下降。  
   - *状态*：开放中；影响大规模推理部署规划。

3. **云模型忽略 JSON Schema** (`#12362`)  
   - *症状*：基于云的模型（如 `qwen3-coder:480b-cloud`）返回原始 JSON 字符串，而非遵循 `jsonschema` 定义的结构。  
   - *影响*：破坏依赖模式验证的自动化下游处理流程。  
   - *状态*：开放中；对 API 优先的应用至关重要。

4. **MLX 视觉模型中的前缀缓存损坏** (`#20858`, `#20859`)  
   - *症状*：在因果媒体扩展中复用缓存的前缀状态，导致 **结构化输出质量劣于全新评估结果**。  
   - *修复*：`PR #20859` 提出在因果媒体路径间实施严格隔离——已合并至开发分支。

---

### **6. 对应用开发者的启示**  
- **在 `#20655` 修复前，避免在 RTX 5060 笔记本上使用 `OLLAMA_FLASH_ATTENTION=0`** ——预计存在不稳定性。生产环境请使用 CPU 或非 Flash 后端。  
- **务必验证所有来自云模型的 JSON 响应** ——模式强制失效问题（`#12362`）会破坏自动化工作流；建议增加预处理或客户端校验逻辑。  
- **谨慎使用大型混合模型（Qwen3.5/3.8）**：VRAM 估算不可靠（`#19463`）；请监控实际内存占用，并仅在绝对必要时才使用 `keep_alive=-1`。  
- **待 `OLLAMA_DRAFT_NUM_PREDICT` 上线后（`PR #20857`）立即采用**，以实现跨环境一致的推测解码行为。  
- **使用 `--hidethinking` 时谨慎对待 `qwen4exp`** ——整个输出被标记为推理内容（`#20854`），可能破坏期望清晰 `<think>` 边界的代理逻辑。

> 🔗 [GitHub Issues](https://github.com/ollama/ollama/issues) | [Pull Requests](https://github.com/ollama/ollama/pulls)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 简报 — 2026-12-24**

#### **1. 今日重点**  
LiteLLM 项目在 LTS 版本（`v1.108.35`）基础上持续稳定，同时推进路由、成本追踪和安全护栏逻辑的核心可靠性提升。关键修复已合并，涵盖 Bedrock `ultrafast` 层处理、MCP 工具执行一致性以及静默的令牌计数失败问题——解决了多提供商推理流水线中长期存在的漏洞。一个基于私有标志的新角色访问控制（RBAC）系统正在引入，预示着更深入的治理能力。

#### **2. 发布与破坏性变更**  
- **`v1.116.0-rc.1`**（发布候选版）：引入即将上线功能的早期变更，包括增强的安全护栏扫描和改进的代理内存持久化。不推荐用于生产环境。  
  🔗 [GitHub 发布](https://github.com/BerriAI/litellm/releases/tag/v1.116.0-rc.1)  
- **`v1.108.35`（LTS）**：聚焦稳定性和安全性的问题修复版本。所有使用 `lts` 标签的用户应立即升级。  
  🔗 [GitHub 发布](https://github.com/BerriAI/litellm/releases/tag/v1.108.35)  

> ✅ **迁移提示**：若使用 `ghcr.io/berriai/litellm:lts`，无需操作——最新补丁会自动更新。对于自定义部署，请通过变更日志验证现有配置的兼容性。

#### **3. 新模型与硬件支持**  
今日未新增模型或硬件后端。但：
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**：在修复成本映射中缺失的 `token_count_model` 条目后，现已正确支持 `count_tokens` 接口。  
  🔗 [问题 #60296](https://github.com/BerriAI/litellm/issues/60296)  
- **Ollama 聊天模型**：全局 `ollama_key` 现在在模型信息查询期间被尊重，实现对受保护端点的安全访问。  
  🔗 [PR #60998](https://github.com/BerriAI/litellm/pull/60998)

#### **4. 性能与优化**  
- **延迟优化**：  
  - Lemonade/Ollama 上下文长度检测现在会在需要时等待超过 2 秒，防止过长提示引发提前的 400 错误。  
    🔗 [PR #61284](https://github.com/BerriAI/litellm/pull/61284)  
  - Azure 存储登录等待时间从每次读取改为每次请求，大幅降低在降级场景下的潜在延迟（最高可达 150 秒）。  
    🔗 [PR #60743](https://github.com/BerriAI/litellm/pull/60743)  
- **吞吐量与并发**：  
  - 修复了多个代理共享 Redis 时，`max_parallel_requests` 超过限制仍返回 429 的问题。  
    🔗 [问题 #60721](https://github.com/BerriAI/litellm/issues/60721)  
  - MCP 工具调用现在即使在工具执行完成后也尊重按密钥设置的并行请求限制。  
    🔗 [PR #61302](https://github.com/BerriAI/litellm/pull/61302)

#### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|------|--------|--------|
| ⚠️ 高 | Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6 的 `count_tokens` 返回 404 | 已关闭 | [PR #60296](https://github.com/BerriAI/litellm/pull/60296) |
| ⚠️ 高 | 当模型不在目录中时，JSON 定义的提供者会静默丢失工具 | 开放 | [问题 #48145](https://github.com/BerriAI/litellm/issues/48145) |
| ⚠️ 中 | MCP 自动执行劫持客户端侧 `tool_use`（如 Claude Code） | 已关闭 | [问题 #37031](https://github.com/BerriAI/litellm/issues/37031) |
| ⚠️ 中 | Azure Flex 定价错误地对 GPT-6 Astra/Sol 使用 Standard 计费标准 | 已关闭 | [问题 #60742](https://github.com/BerriAI/litellm/issues/60742) |
| ⚠️ 中 | 即使 `artifacts_enabled: false` 仍列出内置 MCP 工具 | 已关闭 | [问题 #60970](https://github.com/BerriAI/litellm/issues/60970) |

> 💡 **注意**：多个回归问题源于各提供商间参数处理不一致（如 `drop_params`, `service_tier`），这类问题在多提供商环境中较为常见。

#### **6. 对应用开发者的意义**  
- **避免在 Bedrock 模型（如 Fable 5.1/5.2）上使用 `count_tokens`，除非版本为 `v1.108.35+`** —— 更早版本将静默失败。
- **确保 `tool_use` payload 不被服务器端 MCP 自动执行覆盖**，尤其是在集成像 Claude Code 这类智能体客户端时。
- **检查成本日志** —— 若发现子路由的 Bedrock 模型显示 `$0.00 消耗`，可能是 `/health` 检查重写了模型字符串所致。请使用 `v1.108.35` 或更高版本。
- **生产环境请使用 `lts` 镜像标签**；它确保你运行的是最稳定、经过审计的版本，并支持自动补丁。
- **关注 RBAC 上线进展**：新 `roles` 功能（隐藏于私有开关后）将允许对 MCP 服务器和安全护栏进行细粒度权限控制——敬请期待后续文档更新。

> 📌 **实用提示**：始终对发布版本执行 `cosign verify` 以确保供应链完整性：  
> ```bash
> cosign verify \
>   --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
>   --certificate-oidc-issuer https://token.actions.githubusercontent.com \
>   ghcr.io/berriai/litellm:v1.108.35
> ```

---  
*简报生成时间：2026-12-24 | 来源：[BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-24**

---

### **1. 今日亮点**  
**v0.1.941-beta** 版本带来重大用户体验升级，支持聊天中集成 Git 功能、持久化文件夹，以及统一的侧边栏（用于文件、变更和侧边聊天），显著优化本地开发工作流。在基础设施方面，gfx1201（R9700）和 gfx1100（RX 7900 XTX）上的关键 ROCm（AMD）稳定性问题依然存在，包括 Qwen4-35B-A3B 推理时出现非有限 logits 及卡死现象，同时 RDNA3/4 GPU 上也报告了性能下降。

---

### **2. 发布与破坏性变更**  
- **v0.1.941-beta**：  
  - 集成 **聊天中使用 Git**，支持完整提交、推送和历史记录功能，无需离开界面。  
  - 新增 **文件夹**、**侧边栏**（文件、变更、侧边聊天）及 **活动视图**，集中管理聊天上下文。  
  - *GitHub*：[unslothai/unsloth v0.1.941-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.941-beta)

---

### **3. 新模型与硬件支持**  
- **ROCm (gfx1201)**：Radeon AI PRO R9700（RDNA4）上无法加载或运行 Qwen4-35B-A3B GGUF，且可复现于多个构建版本。  
- **ROCm (gfx1100)**：自 `b13121-mix-3cb2ae4` 起，RX 7900 XT/XTX 上 Qwen4-35B-A3B 的提示处理性能下降 **−18–22%**。  
- **Vulkan (AMD iGPU)**：Windows 10 上 RX 5700 XT 初始化失败；目前尚无已知解决方案。  
- **MLX (Apple Silicon)**：Gemma 3 GGUF 导出后聊天控制标记（`<start_of_turn>`）损坏，被当作普通标记处理。  
- *GitHub*：  
  - #24619 ([ROCm gfx1201 非有限 logits](https://github.com/unslothai/unsloth/issues/24619))  
  - #23735 ([gfx1100 性能下降](https://github.com/unslothai/unsloth/issues/23735))  
  - #16395 ([RX 5700 XT Vulkan 初始化失败](https://github.com/unslothai/unsloth/issues/16395))  
  - #24930 ([Gemma 3 MLX 标记损坏](https://github.com/unslothai/unsloth/issues/24930))

---

### **4. 性能与优化**  
- **Gemma 4-26B-A4B**：保持相同上下文长度的同时，在 12 GB NVIDIA 显卡上空余内存提升至 **273 MiB**（此前为 95 MiB），降低 OOM 风险。  
- **Z-Image Base GGUF**：经 PR #25690 优化后，通过 INT8 内核在 NVIDIA 上实现 **1.9× 加速**（此前仅支持 Z-Image-Turbo）。  
- **视觉模型（MiniMax-H3）**：在高内存 Windows 系统上，得益于改进的内存管理，剪辑操作现在可释放 **约 17 GB RAM**，避免 CUDA OOM（PR #25689）。  
- **长对话加载优化**：减少重复历史数据获取 → **长对话启动速度提升约 2 倍**（PR #25244）。  
- *GitHub*：  
  - #25615 ([Gemma 4 内存节省](https://github.com/unslothai/unsloth/pull/25615))  
  - #25690 ([Z-Image 加速](https://github.com/unslothai/unsloth/pull/25690))  
  - #25689 ([MiniMax-H3 内存优化](https://github.com/unslothai/unsloth/pull/25689))  
  - #25244 ([聊天加载优化](https://github.com/unslothai/unsloth/pull/25244))

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 备注 |
|------|----------|--------|-------|
| #24619: ROCm gfx1201 上非有限 logits（Qwen4-35B-A3B） | 严重 | 开放 | 影响 R9700；请求中途模型重置。与 MTP/CUDA 13 问题相关。 |
| #21520: Qwen4-35B-A3B GGUF 在 R9700（gfx1201）上卡死 | 严重 | 开放 | GPU 冻结；在 Strix Halo（gfx1151）上正常运行。 |
| #23735: RX 7900 XT/X（gfx1100）上提示延迟下降 −18–22% | 高 | 开放 | 问题已被定位至 `libllama` + CUDA-pin 交互。 |
| #24597: llama.cpp 无法在 ROCm 上加载 Qwen4-35B-A3B | 高 | 开放 | 阻碍 AMD 上模型使用。 |
| #24844: 编译模型静默忽略 `past_key_values` | 高 | 已关闭 | 输出逻辑错误但无报错 — **严重正确性缺陷**。 |
| #25388: 悬停时主题预览不可用 | 低 | 开放 | UI 优化问题。 |

*注：多个关键 ROCm 问题尚未有修复合并请求。桌面安装包被 Microsoft Defender 错误标记为木马（问题 #25581），阻碍部署。*

---

### **6. 对应用开发者的影响**  
- **在修复落地前，避免在生产推理中使用 ROCm（gfx1201/gfx1100）** — Qwen4-35B-A3B 和推测解码可能出现不稳定。  
- 在 NVIDIA 上使用 **INT8 GGUF** 版本的视觉模型（如 Z-Image），可获得最高 **1.9× 加速**，无需额外下载。  
- 使用涉及 `past_key_values` 的自定义模型流水线时需谨慎 — 存在静默输出错误风险（修复见 #24844）。  
- 对于 **本地代理开发**，可利用新推出的聊天中集成 Git 与侧边栏功能，直接在聊天界面中管理代码/模型状态。  
- **Docker 用户必须挂载数据卷** — 否则更新后所有训练与聊天数据将丢失（PR #25638）。  
- 预期 **多 GPU 与高内存负载场景复杂度上升** — 如内存锁定与流式处理等优化现已启用，但需精细调优。

> ✅ **可操作建议**：优先在 CUDA（NVIDIA）上测试以确保稳定性。关注 ROCm 问题（#24619, #23735），并在确认修复前避免在 AMD gfx1201 上部署 Qwen4-35B-A3B。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*