# AI 基础设施日报 2027-01-01

> 生成时间: 2027-01-01 03:09 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2027-01-01**

---

### **1. 生态概览**

2027年初，AI基础设施格局正朝着**生产级、多模态与混合推理系统**的融合演进。各项目不再仅以原始速度为竞争焦点，而是通过**韧性、生命周期一致性及跨架构可移植性**实现差异化——尤其在Blackwell（SM120）、ROCm 7.14和AMD MI300X平台上表现突出。**基于Rust的核心组件**、**磁盘背靠的MoE缓存**以及**统一的卸载合约**的出现，标志着技术栈日趋成熟，性能已与运营稳定性深度绑定。与此同时，LiteLLM和Ollama等网关平台正日益扮演**具备安全感知能力的编排层**角色，将审计日志和带签名收据嵌入推理工作流。

---

### **2. 活动对比**

| 项目       | 开放问题数 | 近24小时合并的PR | 近24小时发布数 | 关键活动驱动力 |
|------------|------------|-------------------|------------------|----------------|
| vLLM       | 48         | 12                | 无               | 卸载韧性、Rust前端迁移 |
| SGLang     | 56         | 9                 | 无               | Blackwell GPU优化、HiCache修复 |
| llama.cpp  | 62         | 15                | **v1.3.0**       | MoE扩展、后端间内核融合 |
| Ollama     | 74         | 4                 | 无               | 调度器死锁、内存管理 |
| LiteLLM    | 41         | 6                 | 无               | 审计日志、成本精度、Ollama集成 |
| Unsloth    | 38         | 8                 | **v0.1.945-beta**| Qwen4优化、UI/UX改进 |

> 💡 *观察*：**llama.cpp** 在即时交付上领先（新版本发布），而**Ollama** 开放问题最多——表明尽管面向用户功能强大，但底层稳定性仍面临深层挑战。

---

### **3. 模型支持竞赛**

| 新模型 / 架构             | 支持项目                     | 备注 |
|--------------------------|------------------------------|------|
| **Qwen4-Coder**, **Qwen3.6-35B-A3B-FP8** | vLLM, Unsloth, llama.cpp      | vLLM 在工具调用稳定性上领先；Unsloth 针对Qwen4解码进行优化 |
| **DeepSeek-V4/V4.1-Flash** | vLLM, SGLang                   | vLLM 添加原生混合KV布局；SGLang 实现HiCache批处理 |
| **MAGI-2 Base & MiniMax-H3** | SGLang                         | 首个在SM120上支持Sol-Attn2稀疏注意力的项目 |
| **Nemotron-v3**, **Inkling-FP8** | vLLM                           | vLLM 引入EPLB与推理解析器修复 |
| **Glimmer 1.5**, **HY4 Flash DFly2** | llama.cpp                      | 唯一支持完整磁盘背靠MoE + SWA缓存的项目 |
| **Cambricon MLU**, **Ascend NPU** | SGLang（路线图）、llama.cpp（ROCm） | SGLang 正积极集成Cambricon；llama.cpp 扩展对ROCm/AMD的支持 |

> 🏆 **领导者**：**vLLM** 和 **llama.cpp** 在模型多样性方面最为激进，其中vLLM在**量化与混合模型成熟度**上领先，而**llama.cpp** 在**低端硬件与小众后端支持**上表现卓越。

---

### **4. 性能前沿**

| 优化重点               | 领先项目                     | 显著进展 |
|------------------------|------------------------------|----------|
| **KV缓存管理**         | vLLM（前缀缓存）、SGLang（HiCache） | vLLM：基于快照的前缀缓存支持断点续推；SGLang：统一HiCache用于扩散模型 |
| **内核融合与内存池化** | SGLang, llama.cpp              | SGLang 融合GDN RMSNormGated + sigmoid_mul；llama.cpp 减少40次量化启动 |
| **MoE扩展与缓存**      | llama.cpp, vLLM, SGLang        | llama.cpp：磁盘背靠的MoE层级；vLLM：分阶段MoE优化 |
| **推测解码**           | vLLM（MRV2树草稿）、llama.cpp（DFlash2） | vLLM 支持深度感知验证；llama.cpp 新增 `--spec-draft-tree-nodes` 参数 |
| **多GPU与卸载**        | vLLM（RFC #74139）、SGLang（NVLink EP2/4/8） | vLLM 统一生命周期合约；SGLang 解锁B300/B400直接NVLink支持 |
| **量化效率**           | SGLang（BF16x3 gate）、llama.cpp（Q4_K/Q5_K MMQ） | SGLang 的非对称Split-KV；llama.cpp 的FP8+MMQ内核融合 |

> 🔥 **前沿领导者**：  
> - **vLLM** 在**系统级一致性**（卸载生命周期、前缀缓存）方面占据主导。  
> - **SGLang** 在**Blackwell时代内核创新**与**扩散批处理**方面领先。  
> - **llama.cpp** 在**跨后端可扩展性与底层调优**方面表现突出。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 角色摘要 |
|------------|-------------------------------|----------|
| **vLLM**   | **服务引擎**                  | 高吞吐、可扩展的推理引擎，具备先进卸载能力与Rust核心迁移 |
| **SGLang** | **高性能服务引擎**            | 针对Blackwell GPU优化；通过内核融合与内存池化实现超低延迟 |
| **llama.cpp** | **本地运行时 / 嵌入式引擎** | 轻量、可移植的推理运行时，支持多样化硬件（Apple Silicon、Adreno、MLU） |
| **Ollama** | **本地网关 / 开发者用户体验层** | 用户友好的模型服务器，聚焦桌面稳定性、模型持久化与客户端韧性 |
| **LiteLLM** | **企业级网关 / 编排层**       | 统一API层，具备安全、可观测性与成本控制能力——充当“代理大脑” |
| **Unsloth** | **创意工作室 / 本地运行时**   | 专用于多模态创意负载（图像/音频/视频）；融合运行时与UI |

> 🧩 **战略差异化**：  
> - **工程师**应选择 **vLLM/SGLang** 用于大规模服务部署。  
> - **边缘/嵌入式**团队应依赖 **llama.cpp**。  
> - **桌面开发者**应使用 **Ollama/Unsloth**。  
> - **企业用户**则需依靠 **LiteLLM** 实现合规与计费需求。

---

### **6. 趋势信号**

#### 🔍 **从当前活动提炼的关键趋势**：
1. **Rust正成为高性能核心的新标准**（vLLM PR #72882）。这一转变旨在降低GC开销，并支持大规模实时推理。
2. **混合模型（SWA、MLA、MoE）已成主流**——所有主要项目均已新增或改进支持，其中**磁盘背靠的MoE缓存**（llama.cpp）和**多组规划**（vLLM）实现了前所未有的可扩展性。
3. **卸载不再是事后补救**——统一生命周期合约（vLLM RFC #74139）、零开销连接器与错误隔离机制（SGLang）反映出一个成熟、稳健的生态系统正在形成。
4. **安全与合规已嵌入网关层级**——LiteLLM的带签名收据与OCSF审计日志表明，**可验证来源**已成为基础要求。
5. **用户体验正驱动工程优先级**——Ollama修复加载期间客户端断连问题（#21151），Unsloth完成350+项UI修复，凸显**开发者与终端用户信任**至高无上。

#### ✅ **面向应用开发者的可操作建议**：
- **高吞吐、多GPU代理部署**（需长上下文持久化与推测解码）应优先选用 **vLLM 或 SGLang**。
- **目标为异构或边缘设备**（移动、Apple Silicon、Android）时，请使用 **llama.cpp**。
- **企业应用需成本追踪、审计日志与通过Maple Proxy实现的安全本地推理**，请采用 **LiteLLM**。
- **在 #79309 修复前，避免在vLLM中使用 `--mm-encoder-only` 与PP组合**——这是多模态流水线的关键阻塞点。
- **升级至 `v1.3.0` 版本的 llama.cpp**，并测试 DFlash2 与 MoE 模型——但需留意CUDA内存访问错误。
- **在 Ollama 集成中启用 `json.Number` 解析**，以防止工具调用中的整数截断。

> 📌 **结语**： “快速但脆弱”的推理时代已然结束。未来属于**韧性、可观测性与互操作性兼具的系统栈**——而今日的领军者们，正通过一条条RFC、一次次PR与一个个发布，一步步构建起这样的未来。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# **vLLM Digest – 2027-01-01**

---

### **1. 今日亮点**

vLLM 项目持续推进生产级、可扩展推理的开发，重点在 **KV 缓存卸载容错性**、**多模态性能** 和 **Rust 前端成熟度** 方面取得重大进展。关键更新包括：混合模型前缀缓存的最终定型、通过 DSpark 对 AMD ROCm 的增强支持以及分阶段 MoE 优化的推进，同时通过 RFC #74139 和 #75715 等工作，加强对卸载后端生命周期一致性的关注。

尤为值得关注的是，**PR #79479** 引入了平台感知的 CUDA 能力检查机制，防止 ROCm 被误识别——这是保障跨架构兼容性的关键修复；而 **PR #72882** 则首次实现了基于 Rust 的 KV 缓存管理器，标志着 vLLM 正向高性能、低延迟的核心组件演进。

---

### **2. 发布与破坏性变更**

- **无**  
  过去 24 小时内未发布新版本。`main` 分支仍处于活跃状态，正在进行架构调整，特别是从基于 Python 的 KV 管理向 Rust 的迁移（参见 #72882）。

---

### **3. 新模型与硬件支持**

#### ✅ **模型支持**
- **Qwen3.6-35B-A3B-FP8**、**Qwen3.6-27B-FP8** 以及 **Qwen4-Coder** 现在通过 PR #66198（Rust 前端流式处理）和 #73537 中的缺陷修复，获得了更稳定的工具调用能力。
- **Inkling-FP8** 在 NVIDIA 路径上新增周期性 EPLB 支持（PR #71898），为未来 Cov-EPLB 集成铺平道路。
- **Nemotron-v3** 推理解析器现已正确处理 `--reasoning-config`（修复 #39103）。
- **DeepSeek-V4/V4.1-Flash** 已原生支持混合 KV 布局及多组规划（跟踪于 #75715、#74727）。

#### 🖥️ **硬件与后端支持**
- **AMD ROCm**：通过 PRs #79475（DSpark 草稿注意力）、#79406（复制共享专家）和 #79475（SDMA 上的集体通信），对 **TP4/EP4 MoE 配置** 实现显著性能提升。同时引入 `is_cuda_capability_family(120)` 安全检查（PR #79479）。
- **NVIDIA**：全面支持 **FLASHINFER_MLA_SPARSE** 后端验证（PR #79408）以及 **MRV2 树状草稿钩子**（PR #71940）。
- **NIXL 卸载器**：在 PRs #79364（隔离区容错）和 #62650（失败提交隔离）中增强了错误处理与重试逻辑。

---

### **4. 性能与优化**

- **KV 缓存管理**：
  - **混合模型前缀缓存**：PR #79260 实现基于快照的前缀缓存，可在部分缓存被逐出后无需重新计算即可恢复。
  - **大页分配器（RFC #64401）**：现已进入可选启用阶段；支持按每个 KV 缓存组设置页大小，从而在长上下文场景下提升内存利用率。
  - **统一生命周期契约（RFC #74139）**：旨在通过标准化 `OffloadingConnector`、`NIXL` 与 `P2P` 之间的状态转换，减少卸载相关回归问题。

- **吞吐量与延迟**：
  - **推测解码**：MRV2 树状草稿钩子（PR #71940）支持更深的推测树，并结合深度感知注意力验证，显著提升复杂提示结构下的吞吐量。
  - **ViT CUDA Graphs**：正在追踪完整 ViT 图谱捕获（问题 #38175），将大幅降低多模态推理流水线中的延迟。
  - **HiSparse + 卸载**：PR #73859 确认，在 HiSparse 与 CPU 卸载结合使用时，前缀复用保持稳定——这对长上下文代理类工作负载至关重要。

- **内存效率**：
  - **零开销卸载连接器**：问题 #77160 跟踪 `OffloadingConnector` 的近零空闲成本——这是低延迟推理系统的关键目标。
  - **跳过模型仓库下载**：PR #78689 为 `--mm-encoder-only` 新增预下载过滤，使大型多模态模型的带宽消耗降低约 40%。

---

### **5. 稳定性与回归问题**

| 严重程度 | 问题 | 描述 | 修复状态 |
|--------|------|-------------|------------|
| 🔴 严重 | [#79408](https://github.com/vllm-project/vllm/issues/79408) | 在非 MLA 模型上使用 `FLASHINFER_MLA_SPARSE` 会因误导性错误 `no attribute 'qk_nope_head_dim'` 而失败，而非正常拒绝后端。 | ⚠️ 尚未修复；需在后端选择前增加运行时验证。 |
| 🔴 严重 | [#79309](https://github.com/vllm-project/vllm/issues/79309) | `--mm-encoder-only` + `--pipeline-parallel-size=2` 在启动时崩溃，因缺少 `encoder_runner`。 | ❌ 未修复；是启用流水线并行的 encoder-only 部署的阻塞问题。 |
| 🟡 高 | [#73786](https://github.com/vllm-project/vllm/issues/73786) | 跨分片的重复张量键被静默解决，导致权重不匹配。 | ⚠️ 来自模型分片逻辑的回归；存在潜在数据损坏风险。 |
| 🟡 中 | [#50989](https://github.com/vllm-project/vllm/issues/50989) | Qwen 3.* 在严格模式下遇到空工具参数时陷入无限循环。 | ✅ 通过 PR #73537（工具调用解析）部分缓解；仍需客户端侧防护机制。 |

> 💡 *注：多个回归问题源于卸载与多模态功能的快速扩展。开发者应测试时使用 `--disable-async-embedding`，并在 #79309 修复前避免将 `--mm-encoder-only` 与流水线并行结合使用。*

---

### **6. 对应用开发者的意义**

- **构建更可靠的智能体**：借助 **前缀缓存**、**混合 KV 布局支持** 以及 **零开销卸载追踪**，你现在可以构建能够在 GPU 重启后持久化长时间会话，或通过 CPU 卸载无缝横向扩展的智能体——且不会牺牲吞吐量。

- **放心采用 Rust 前端**：**基于 Rust 的 KV 缓存管理器（PR #72882）** 的首次实现，表明 vLLM 正迈向高吞吐、低延迟的引擎架构。预计在生产网关中将实现更快的请求处理速度和更低的垃圾回收停顿。

- **规避多模态与量化模型陷阱**：在 #79309 修复前，请使用 `--disable-async-embedding`。对于量化模型（如 FP8），务必尽早验证注意力后端——误用会导致无声失败（#79408）。

- **为部署未来化做准备**：开始规划 **实时引擎重配置（RFC #73184）** 与 **参数化合规性测试（RFC #74139）**。这些功能将支持零停机升级，并确保跨环境行为一致性。

> ✅ **建议操作**：将工具调用流程迁移到使用 `--tool-calling-strict` 并配合参数校验；在 #79309 修复前，持续监控 `--mm-encoder-only` 的使用情况。

--- 

*数据来源：[vLLM GitHub Repository](https://github.com/vllm-project/vllm)*  
*摘要生成时间：2027-01-01*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2027-01-01**

---

### **1. 今日亮点**  
SGLang 项目在高性能推理基础设施方面持续快速推进，针对 Blackwell 时代 GPU（SM120）及混合模型（如 DeepSeek-V4.1、MAGI-2）进行了重大优化。关键稳定性修复已合并至 HiCache、扩散批处理和推测解码模块，性能工作聚焦于内核融合、内存池化以及跨 GPU 下放效率。值得注意的是，PR #63725 成功修复了 HiDream-O1 在并发编辑过程中出现的严重图像混叠问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性 API/配置变更。*  
然而，持续存在的 CI 不稳定问题（#42752、#17050）提示 `main` 分支构建可能存在部署风险。开发者应使用 `lmsysorg/sglang:dev-dsv41` 或 `nightly` 镜像验证环境，直至 CI 稳定性改善。

---

### **3. 新模型与硬件支持**  
- ✅ **MAGI-2 Base 与 MiniMax-H3**：已在 Blackwell（SM100/SM103/SM120）上实验性支持 **Sol-Attn2** 稀疏注意力，经文档记录，在 4× B300 上实现 30–38% 的延迟降低。  
- ✅ **HiDream-O1（扩散模型）**：通过 PR #63725 修复批量编辑中的图像混叠问题。  
- ✅ **寒武纪 MLU 后端**：路线图已激活（#45615）；初步集成正在进行中。  
- ✅ **昇腾 NPU（2026 Q4）**：多模态模型支持与服务功能正在开发中（#43519）。  
- ⚠️ **RTX 50 系列（sm_120）**：由于 CUDA 13 wheel 问题（#49209），仍无法开箱运行模型；临时解决方案待定。

---

### **4. 性能与优化**  
- 🔥 **Blackwell SM120 优化**：  
  - PR #63622 支持直接 NVLink EP2/4/8、BF16x3 gate 与 MoE 工作区、非对称 Split-KV 以及 Blackwell Refiner/VAE —— 对 MAGI-2 的可扩展性至关重要。  
  - PR #61808 增加 Hopper FA3 BCG、bit-exact QKV 归一化+RoPE+pack，以及适用于 Nomas 的 SP>=2 packed QKV A2A。  
- 📈 **内核融合与内存效率**：  
  - PR #52047 将 GDN RMSNormGated + sigmoid_mul 与 blockwise FP8 量化融合 → 为 Qwen3.5-35B 每解码步减少 40 次量化启动。  
  - PR #63583 复用非填充 token 数量于草稿前向传播 → 避免冗余的 GPU 标量分配。  
- 💡 **统一内存与池化**：  
  - PR #49928 使 `--kv-cache-dtype nvfp4` 可用于混合 SWA 模型（此前因缺少 `fill_cuda` 而失败）。  
  - PR #54153 为 MLA/DSA 混合模型（如 Hy4-flash）启用原生 Hybrid SWA KV 池（`SWAKVPool`）。

---

### **5. 稳定性与回归问题**  
- ❌ **严重**：  
  - PR #63725：**HiDream-O1 在批量编辑时出现图像混叠**（高危；修复已合并）。  
  - PR #61703：**并行执行期间释放辅助结果导致 CUDA 内存损坏**（可能造成数据丢失）。  
- ⚠️ **高**：  
  - PR #63689：调度器在 KV 内存空闲时仍错误关闭队列（由双重 `ignore_eos` 检查引发）。  
  - 问题 #42752：CI 测试不稳定，持续存在于 PR 工作流中 —— 可能延缓合并进度。  
- 🔧 **中等**：  
  - 问题 #49209：sm_120 在安装 CUDA 13 wheel 后无法运行任何模型（可能为驱动/工具链不匹配）。  
  - 问题 #50395：尽管启用 `--enable-deterministic-inference`，NGRAM 推测解码仍不可确定。

---

### **6. 对应用开发者的启示**  
- **在 CI 不稳定问题（#42752、#17050）解决前，请使用 `dev-dsv41` 或 `nightly` 镜像**。  
- **在部署 MAGI-2/Nomas 时，充分利用新发布的 Blackwell 优化（PRs #63622、#61808）—— 在 B300/B400 上预计获得 30%+ 的延迟提升**。  
- **在应用 PR #63725 修复前，请避免对 HiDream-O1 使用 `--batching-max-size > 1`**。  
- **对混合 SWA 模型启用 `nvfp4` KV 缓存（PR #49928）以降低内存占用**。  
- **在多 GPU 环境中注意监控内存分配情况**—— 类似 #63689 的问题可能导致请求无声丢失。  
- **对于生产级代理**，建议使用稳定的 `--mem-fraction-static` 值，避免在 NGRAM 推测中使用 `--enable-deterministic-inference`（存在缺陷 #50395）。  

> 🔗 [GitHub 问题](https://github.com/sgl-project/sglang/issues) | [拉取请求](https://github.com/sgl-project/sglang/pulls)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **1. 今日亮点**  
`llama.cpp` 的最新更新聚焦于提升推测解码效率及跨多个后端的 MoE（专家混合）支持。关键改进包括：按拓扑结构管理图内存池并共享计算缓冲区、扩展支持磁盘后备层级的 MoE 缓存，以及针对 CUDA 和 ROCm 平台的 Q4_K/Q5_K 内核性能优化。这些改动显著提升了在混合与多序列工作负载中高吞吐推理的可扩展性。

---

### **2. 发布版本与破坏性变更**  
- **v1.3.0** ([GitHub 发布](https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0)) 引入了重大新模型支持和后端增强：
  - 新增 **Aion Instruct**、**Quark**、**Mistral NemoChonk Nano/Flash**、**GLM-5.4**、**MiniCPM-o 5.5**、**Granite Docling V2**、**Glimmer 1.5** 以及 **HY4 Flash DFly2**。
  - 扩展 **MoE 缓存** 功能，新增 **磁盘后备主机层级**、**预热机制** 和 **自动适配**。
  - 引入 **BF16 激活** 和 **稀疏 KV 卸载** 能力。
  - 使用包含 SWA 层的模型（如 Muse Glimmer 1.5）时，需重新评估 `--cache-type-k`/`--cache-type-v` 设置（详见 PR #35154）。

> 🔗 [v1.3.0 更新日志](https://github.com/ggml-org/llama.cpp/releases/tag/v1.3.0)

---

### **3. 新模型与硬件支持**  
#### **支持的模型**  
- ✅ **Muse Glimmer 1.5** – 完全支持，新增 `--cache-type-k-swa`/`--cache-type-v-swa` 选项（PR #35154）。  
- ✅ **HY4 Flash DFly2** – 新增作为草稿模型支持。  
- ✅ **Granite Docling V2**、**MiniCPM-o 5.5**、**GLM-5.4**、**Aion Instruct**、**Quark**、**Mistral NemoChonk Nano/Flash**。

#### **后端与架构**  
- ✅ **CUDA**：优化 Q4_K/Q5_K MMQ 内核（PR #36297），改进填充不足网格下的 FP32 约简（PR #36035）。  
- ✅ **ROCm/HIP**：将 RDNA 3.5 上的 Q6_K MMQ 批次限制提升至 512（PR #36466）；修复预填充阶段性能下降问题（在 2048 个 token 处理 Phi-4-mini Q6_K 时性能提升约 21.5%）。  
- ✅ **Metal（Apple Silicon）**：为填充不足网格添加 tensor_ops mul_mm 的 split-K 支持（PR #36035）。  
- ✅ **OpenCL（Adreno GPU）**：新增两行 q4_K 解码 GEMV + 融合 GLU，Adreno 840 的可记录命令队列扩展（PR #34568），以及对 A6x/A7 dp4a 的内核修复（PR #36357, #36245）。  
- ✅ **SYCL**：针对 Arc Pro B70 的性能优化（PR #35954），持续优化 Qwen4 MoE 性能。

> 📌 *注意：Windows ROCm 构建现在已捆绑所需依赖库（修复 #33039）。*

---

### **4. 性能与优化**  
- **MoE 推理速度**：  
  - CUDA MMQ 内核用于 Q4_K/Q5_K 专家，减少稀疏专家路由中的分块拷贝开销（PR #36297）。  
  - SYCL 优化使 Intel Arc 上的 MoE 解码速度提升约 8 倍（PR #35954）。  
- **内核级优化**：  
  - Vulkan：在 `mul_mm` 循环中使用打包的 f16 累加器，减少寄存器溢出（PR #36461）。  
  - OpenCL：Adreno 840 利用可记录命令队列降低主机提交延迟（每内核约 20–30 μs）。  
  - Metal：split-K 分区策略改善小 M、大 K 形状下的利用率（PR #36035）。  
- **内存效率**：  
  - 磁盘后备的 MoE 缓存层级可在不引发显存爆炸的情况下运行更大规模的 MoE 模型（v1.3.0）。  
  - 图像编码器输出的 LRU RAM 缓存（`--mtmd-embd-cache-mib`）避免重复编码（PR #35364）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 摘要 | 修复状态 |
|--------|------|--------|------------|
| ⚠️ 高 | [#36037](https://github.com/ggml-org/llama.cpp/issues/36037) | CUDA Xid 13 / `launch_fattn<128, 1, 8, __half2>` 中非法内存访问，使用 `nemotron_h_moe` 模型 | 进行中 |
| ⚠️ 高 | [#35476](https://github.com/ggml-org/llama.cpp/issues/35476) | Glimmer 1.5 + DFlash2 在 RTX 4060 Ti 上生成过程中崩溃（高接受率推测爆发） | 进行中 |
| ⚠️ 中 | [#36187](https://github.com/ggml-org/llama.cpp/issues/36187) | 几乎满载的共享 GPU 显存导致聊天保存时 CUDA 崩溃 | 未解决 |
| ⚠️ 中 | [#36051](https://github.com/ggml-org/llama.cpp/issues/36051) | Glimmer 1.5 + DFlash2 在大提示词（74K–190K token）下导致服务器崩溃 | 进行中 |
| ⚠️ 低 | [#36207](https://github.com/ggml-org/llama.cpp/issues/36207) | POWER9 VSX `ggml_vec_dot_iq1_s_q8_K` 输出错误 | 已在 PR #36207 修复 |

> 💡 *多个问题与推测解码（DFlash2）、MoE 缓存或 GPU 驱动级内存访问相关——常见于高负载、低延迟场景。*

---

### **6. 对应用开发者的意义**  
- **构建可扩展代理**：利用 v1.3.0 的磁盘后备 MoE 缓存与自动适配功能，在有限显存条件下运行大型 MoE 模型（如 Qwen4-35B-A3B、Muse Glimmer 1.5）。  
- **优化推测解码**：通过 `--spec-draft-tree-nodes N`（PR #36131）在 DFlash2 工作流中实现校准验证；关注高接受率序列下的崩溃风险。  
- **覆盖多样化硬件**：启用 HIP/ROCm（RDNA 3.5）、Metal（Apple Silicon）和 Adreno（Android）后端，借助近期 PR 实现性能提升。  
- **避免静默降级**：确保 Windows ROCm 构建包含所有依赖项（修复 #33039）；部署前验证设备检测结果。  
- **使用新配置选项**：对于混合模型（如 Glimmer 1.5），使用 `--cache-type-k-swa`/`--cache-type-v-swa` 按层类型调节 KV 缓存类型。

> ✅ **行动项**：升级至 `v1.3.0`，并使用最大模型 + 推测解码流水线进行测试。监控日志中是否出现 `illegal memory access` 或 `DeviceLostError`（CUDA/ROCm 平台）。

---  
*摘要生成时间：2027-01-01 | 来源：[github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2027-01-01**

---

### **1. 今日亮点**  
Ollama 项目持续在桌面端与服务器组件中优先保障稳定性与用户体验，重点改进包括模型加载的容错能力、更新可靠性以及工具调用中的精度处理。已合并多项关键修复，防止并发模型驱逐时调度器死锁，并确保即使发起客户端断开，模型加载也能持续进行。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
但多个 PR 解决了破坏性行为：
- **#21151 (已合并)**：修复客户端在模型加载中途断开时导致加载中断的问题，使其他待处理请求可继续执行——对多用户或长时间推理场景具有重要意义。
- **#21174 (已合并)**：通过 `json.Number` 解码确保工具调用参数中的数值精度保留，避免大整数（如 `9007199254740993` → `9007199254740992`）发生无声舍入。此变更影响所有使用 Go SDK 的 API 客户端，下游工具可能需要相应更新。  
👉 [PR #21174](https://github.com/ollama/ollama/pull/21174)

---

### **3. 新模型与硬件支持**  
*今日未新增模型或硬件后端支持。*  
但相关工作仍在推进中：
- **#21182 (开放中)**：提议在 `/api/ps` 接口中暴露模型权重放置详情（`placement`），包括每模型的 GPU/RAM/磁盘占用及 MoE 专家路由信息——对高级推理编排至关重要。  
👉 [Issue #21182](https://github.com/ollama/ollama/issues/21182)  
- 对 **AMD ROCm (gfx1201)** 和 **Intel Arc Lunar Lake iGPU (130V)** 的持续支持仍处于积极排查阶段，因近期版本报告存在性能下降与设备丢失问题。

---

### **4. 性能与优化**  
*今日未落地直接性能提升*，但两项高影响力优化正在推进：
- **#21083**：自动选择可在可用内存中容纳的最大上下文大小（`--fit`），避免显存浪费并减轻模型驱逐压力。  
👉 [PR #21083](https://github.com/ollama/ollama/pull/21083)  
- **#21038**：在显存有限的 GPU 上启用频繁使用 MoE 专家的自动缓存，无需手动配置即可提升 MoE 模型吞吐量。  
👉 [PR #21038](https://github.com/ollama/ollama/pull/21038)  
这些变更将降低冷启动延迟，并提升多种硬件配置下的资源利用率。

---

### **5. 稳定性与回归问题**  
*关键稳定性问题仍开放且正在积极修复中：*  
1. **调度器死锁 (#17408)**：模型驱逐路径中的竞态条件导致被驱逐模型在收到并发请求时调度器无限阻塞，可能中断所有后续加载。*暂无修复 PR。*  
   👉 [Issue #17408](https://github.com/ollama/ollama/issues/17408)  

2. **CUDA OOM 回归 (#21117)**：版本 0.40.26 在双 RTX 6000 PRO 环境下加载 GLM 5.3 Flash 时出现内存溢出错误，而 0.40.25 版本正常运行。很可能与 `llama-server` 中的内存管理变更有关。*正在审查相关 PR。*  
   👉 [Issue #21117](https://github.com/ollama/ollama/issues/21117)  

3. **ROCm 性能回归 (#16624)**：在 Windows 系统上，AMD RX 9070 (gfx1201) 的令牌生成速度从 0.24.0 到 0.30.6 下降约 40%。用户报告 qwen3:14b (Q4) 的性能由 ~53 tok/s 降至 ~32 tok/s。  
   👉 [Issue #16624](https://github.com/ollama/ollama/issues/16624)  

4. **Vulkan 设备丢失 (#19158)**：自 0.40.x 起，`gemma4:12b` 在 Intel Arc 130V iGPU 上因 `device lost` 错误崩溃，导致集成显卡无法使用。  
   👉 [Issue #19158](https://github.com/ollama/ollama/issues/19158)

---

### **6. 对应用开发者的启示**  
- **不要依赖客户端侧的模型加载生命周期**：随着 #21151 修复，模型加载现在可容忍客户端断连——开发者应设计代理以应对初始化期间的临时连接中断。
- **谨慎处理大整数**：在工具参数解析逻辑中使用 `json.Number`，避免无声截断；此行为现已在 Ollama 服务端强制执行。
- **监控内存与上下文分配**：`--fit` 上下文选择（正在进行中）将动态优化显存使用——预期需手动调优的情况将减少。
- **规划面向 MoE 的部署策略**：随着 MoE 专家缓存自动启用，应考虑在高吞吐工作流中优化高频专家复用。
- **测试非美区号码**：注册问题 (#16060) 表明云服务存在区域合规缺口——若构建付费集成，请验证全球手机号码支持。

> 💡 **实用提示**：未来可结合提议的 `placement` 字段使用 `/api/ps`，用于调试模型驻留状态，并优化混合 CPU/GPU 环境下的卸载策略。

---  
*本摘要基于截至 2027-01-01 的 GitHub 活动整理。*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2027-01-01**

---

### **1. 今日亮点**  
LiteLLM 生态系统持续成熟，重点聚焦于**企业级可观测性与安全性**，体现在新增符合 OCSF 标准的审计事件（#60995）以及签名推理收据功能（#62289）。关键修复已合并至响应使用量统计逻辑（PR #62927），确保缓存写入令牌正确上报 —— 修复了 #62875 问题；同时新增对 Ollama 兼容端点及 Maple Proxy 的支持，进一步提升了集成灵活性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
然而，由于近期提交的 PR，**即将发生破坏性变更**：  
- **PR #62927** 修复了响应中 `cache_write_tokens` 报告错误的问题 —— 此更改将确保支出日志准确，可能影响依赖旧行为的下游计费系统。  
- **PR #62914** 修正了 `xai/grok-5-beta` 的定价费率，移除了过时的批量折扣，并修复了图像输入成本 —— 依赖基于成本路由的用户需在更新后验证模型成本映射。  
👉 [PR #62927](https://github.com/BerriAI/litellm/pull/62927) | [PR #62914](https://github.com/BerriAI/litellm/pull/62914)

---

### **3. 新模型与硬件支持**  
- **Maple Proxy** 现已正式作为 OpenAI 兼容提供商支持，通过 `maple/<model>`（如 `maple/gpt-oss-120b`）接入 —— 实现通过 Maple 安全区进行加密本地推理。  
  👉 [Issue #58962](https://github.com/BerriAI/litellm/issues/58962)  
- **Ollama 兼容的入站 API**（`/api/generate`, `/api/chat`）即将加入代理，支持与本地 Ollama 部署直接集成。可通过 config.yaml 开启。  
  👉 [Issue #62583](https://github.com/BerriAI/litellm/issues/62583)  
- **ModelPop AI** 已作为首类 OpenAI 兼容提供商加入（`modelpop.dev/v1`）。  
  👉 [PR #57040](https://github.com/BerriAI/litellm/pull/57040)

---

### **4. 性能与优化**  
今日未有重大吞吐量或延迟改进。但：  
- **基于成本的路由** 已修复，可正确解析带提供商标记的模型（如 `openai/gpt-5.6-luna`）在定价映射中的配置 —— 防止因缺少成本条目导致误路由。  
  👉 [Issue #35787](https://github.com/BerriAI/litellm/issues/35787)  
- **提示压缩** 现可在 Anthropic 格式中正确识别用户请求，即使工具结果以 `role: user` 出现 —— 避免上下文截断错误。  
  👉 [Issue #61880](https://github.com/BerriAI/litellm/issues/61880)

---

### **5. 稳定性与回归问题**  
- **严重**：`stream_chunk_builder` 在复用工具调用索引时泄露 `provider_specific_fields` 和自定义输入 —— 可能导致多工具场景下的数据泄露或错误路由。  
  👉 [Issue #62363](https://github.com/BerriAI/litellm/issues/62363)  
- **高危**：`prompt_compression` 将工具结果误认为用户输入，导致错误上下文选择并可能引发请求截断。  
  👉 [Issue #61880](https://github.com/BerriAI/litellm/issues/61880)  
- **中等**：`Responses` 桥接在模型先发出消息再调用函数时会丢失函数调用 —— 打破代理工作流。  
  👉 [Issue #62656](https://github.com/BerriAI/litellm/issues/62656)  
- **低**：当 `cache_write_tokens` 缺失时，`cache_creation_tokens` 未被使用 —— 已在 PR #62927 中修复。  
  👉 [PR #62927](https://github.com/BerriAI/litellm/pull/62927)

---

### **6. 对应用开发者的启示**  
- **启用签名推理收据**（#62289）以为每次响应添加可验证的来源信息 —— 在受监管环境中对于合规、审计和第三方验证至关重要。  
- **更新 `xai/grok-5-beta` 的成本配置** —— 定价映射已修正；请确保路由逻辑反映更新后的批量与图像费率。  
- **若集成本地 Ollama 实例，请使用 `/api/chat` 与 `/api/generate`** —— 此新可选路径简化部署流程，避免依赖 OpenAI 特有的 SDK。  
- **验证 SSO 与访问控制** —— 如 #31734（SSO 用户数缺陷）等问题可能导致企业环境中的意外登录失败。  
- **监控流式处理中的回归问题** —— 尤其在使用工具或多模型切换时 —— 因 `stream_chunk_builder` 与 `prompt_compression` 存在已知泄漏。  

🔧 *建议*：审计所有 `model_list` 配置，启用 OCSF 审计日志以追踪安全事件，并在混合模型路由下测试涉及工具调用的代理流程。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2027-01-01**

---

### **1. 今日亮点**  
最新发布的 `v0.1.945-beta` 版本在多种 GPU 配置下显著提升了 **Qwen4 模型的性能**，同时对 **Unsloth Creative Studio**（修复超过 350 项）进行了关键的用户体验优化。重点稳定性改进解决了内存管理及模型加载行为问题，尤其针对大上下文和多模型工作流场景。

---

### **2. 发布与破坏性变更**  
- **`v0.1.945-beta`**：发布版本包含更快的 Qwen4 推理速度、改善的首次加载启动时间，以及对图像、视频和音频工作区的持久化状态保留。  
  🔗 [GitHub Release](https://github.com/user-attachments/assets/bb962a30-ba1f-43)  
- **破坏性变更说明**：`--load-mode none` 覆盖选项在 AMD 系统上现在被更严格地遵守；此前从 Linux 延续下来的 4 GB RAM 余量（非预期）已被移除，从而在 Windows 上实现更快的加载模式。  
  🔗 [Issue #28293](https://github.com/unslothai/unsloth/issues/28293)

---

### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B**：在 CUDA 与 ROCm 后端均完成性能优化；已在 RTX 3060Ti、4090 与 MI300X 上确认更快的解码速度。  
- **Wan 2.2**：原生引擎支持现采用 **UniPC sampler**（按原始实现），显著提升视觉保真度与色彩准确性。  
  🔗 [PR #29331](https://github.com/unslothai/unsloth/pull/29331)  
- **AMD ROCm 7.14 / MI300X**：修复了 `_scaled_dot_product_flash_attention_backward` 中的 `stride assertion` 问题，现可安全使用 MATH 回退路径而不会崩溃。  
  🔗 [Issue #17548](https://github.com/unslothai/unsloth/issues/17548)

---

### **4. 性能与优化**  
- **Qwen4 解码速度**：v0.1.943-beta 版本报告的性能回归（如在 RTX 3060 上约 3–4 tok/s）已在 `v0.1.945-beta` 中解决，吞吐量恢复至约 22 tok/s。  
  🔗 [Issue #28774](https://github.com/unslothai/unsloth/issues/28774)  
- **内存效率**：`--load-mode none` 现已在 AMD 系统上正确执行，避免因强制 mmap 分页导致速度下降最高达 3 倍的情况。  
  🔗 [Issue #28293](https://github.com/unslothai/unsloth/issues/28293)  
- **GPU 内核预热**：安装后空闲阶段现已预先解码图像生成内核，将首次推理延迟降低约 1.5 秒。  
  🔗 [PR #29328](https://github.com/unslothai/unsloth/pull/29328)

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 备注 |
|---------|-------|--------|-------|
| 高 | 内存泄漏：每次会话导致 C 盘损失 200–400 MB | 开放 (#14487) | 尚无修复 PR；影响长时间桌面使用 |
| 高 | 在“始终保持多个模型加载”模式下，因上下文大小计算错误导致模型加载失败 | 开放 (#22358) | UI 错误报告可用 VRAM；影响自动上下文模型 |
| 中 | 模型加载期间出现 SSD 溢出（意外文件碎片化） | 开放 (#28524) | 可能与 llama.cpp 分支中的临时存储处理有关 |
| 中 | 图像生成 UI 默认使用缩略图而非单图模式 | 开放 (#27962) | 影响可用性；核心逻辑无回归 |
| 低 | Word 文件中删除线文本未在上下文中保留 | 已关闭 (#29244) | 通过 PR #29244 修复 |

> ✅ **进行中的修复**：PR #29244、#29246、#29331 与 #29328 正在解决关键的用户体验与性能问题。

---

### **6. 对应用开发者的影响**  
- **模型服务部署**：当目标为 AMD GPU 时，请确保部署脚本显式设置 `--load-mode none` —— unsloth 现在将严格遵守该设置，避免不必要的性能损耗。  
- **多模型工作流**：除非能控制 VRAM 分配顺序，否则请避免同时加载高内存占用模型（如 Qwen4-35B-A3B）与语音/图像模型。使用 `v0.1.945-beta` 可防止无声降级。  
- **智能体编排**：随着原生 **多智能体规划**（Issue #10776）逐渐成熟，以及 **Basalt Tech**（Issue #23832）进入评估阶段，预计与远程推理后端的集成将更加紧密。  
- **UI/UX 钩子**：利用新提交的 PR，如 #29215（撤销操作恢复提示词）和 #29210（预设采样持久化），构建更鲁棒的智能体界面，确保用户意图在跨会话中得以保留。

👉 *建议*：若使用 Qwen4 或处理大上下文模型，请立即升级至 `v0.1.945-beta`。关注 issue #28094 与 #22358，以追踪持续的内存管理优化进展。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*