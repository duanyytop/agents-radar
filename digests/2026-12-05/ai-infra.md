# AI 基础设施日报 2026-12-05

> 生成时间: 2026-12-05 01:09 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-05**

---

### **1. 生态概览**  
2026年末的AI基础设施格局呈现出鲜明的两极分化：一端是**高性能、生产级推理引擎**，另一端是**以本地优先、开发者为中心的运行时平台**，而两者在边缘地带正加速融合。vLLM和SGLang在云与边缘部署中主导可扩展、低延迟的推理服务，而llama.cpp和Ollama则在轻量级、离线推理领域占据主导地位。Unsloth和LiteLLM处于新兴的中间层——支持本地微调与多提供商抽象，服务于构建智能体工作流的开发者。对MoE模型的支持、高效的KV缓存策略以及跨平台后端一致性（尤其是Apple Silicon和AMD）的竞争日益激烈，标志着该领域已超越基础大模型服务，进入成熟阶段。

---

### **2. 活动对比**

| 项目       | 开放问题数（总计） | 最近7天合并的PR数 | 发布状态         |
|------------|--------------------|-------------------|------------------|
| **vLLM**   | 89                 | 14                | 稳定版：v0.34.0   |
| **SGLang** | 127                | 9                 | v1.0.0（稳定版） |
| **llama.cpp** | 132             | 11                | v1.1.1（最新版） |
| **Ollama** | 156                | 6                 | v0.40.21（补丁版）|
| **LiteLLM** | 78                | 8                 | v1.114.0-dev.1（开发版）|
| **Unsloth** | 143              | 12                | v0.1.929-beta（测试版） |

> ✅ *注：高问题数反映活跃开发与稳定性审查。vLLM和Unsloth在PR活动上展现出最强势头。*

---

### **3. 模型支持竞赛**

| 模型 / 架构               | 支持项目                            | 备注 |
|----------------------------|-------------------------------------|------|
| **Qwen4-35B-A3B (MoE)**    | ✅ vLLM, SGLang, llama.cpp, Ollama, Unsloth | 覆盖最全面；Unsloth凭借动态GGUF + LoRA训练领先 |
| **Amazon-FMR/Ergo (1.1T MoE)** | ✅ llama.cpp（实验性）           | 唯一在Qwen之外提供实验性MoE支持的项目 |
| **Qwen4 MoE (Intel XPU)**  | ✅ vLLM（PR #71866）                 | 独家支持Intel XPU；其余项目缺乏硬件对齐 |
| **Nemotron 3.5 ASR (流式)** | ✅ vLLM（追踪中）                   | 流式语音识别集成初期阶段 |
| **Kimi K2.5 / Qwen3-VL (多模态)** | ✅ vLLM（ViT CUDA图路线图） | 通过完整ViT图捕获实现多模态优化领先 |
| **Ascend 950 / 310P**      | ✅ SGLang（Day-0引入）              | 唯一原生支持Ascend后端的项目 |

> 🏆 **胜者**：**Unsloth** — 对Qwen4-35B-A3B采用最快，具备独特的GGUF + LoRA能力。  
> 🥈 **亚军**：**vLLM** — 在多样硬件上实现高吞吐、分布式推理的最成熟生态。

---

### **4. 性能前沿**

| 优化重点               | 关键项目与亮点 |
|------------------------|----------------|
| **KV缓存效率**         | vLLM（FlashInfer批处理无关内核），SGLang（FP8键 + FP4值提案），llama.cpp（MMA内核中融合去量化） |
| **批处理与吞吐**       | vLLM（束搜索流式输出），SGLang（HiCache L3预取），llama.cpp（池跨度 + 注意力作用域） |
| **量化创新**           | Unsloth（PQ2_0/PTQ1_0请求），SGLang（混合FP8/F4缓存），vLLM（XPU优化的MoE内核） |
| **分布式服务与可扩展性** | vLLM（P/D解耦，MooncakeConnector），SGLang（dVLA/WAM路线图），LiteLLM（多提供商路由） |
| **内核级加速**         | vLLM（ViT CUDA图），llama.cpp（Hexagon DSV4_HC_COMB），SGLang（SM90 GLM-5.3-Flash优化） |

> 🔍 **趋势**：所有主要项目均大力投入于**批处理无关执行**、**混合精度KV缓存**和**硬件特定内核调优**——表明性能差异如今已聚焦于底层优化。

---

### **5. 层级定位**

| 项目       | 主要层级                         | 角色摘要 |
|------------|----------------------------------|---------|
| **vLLM**   | **推理引擎**                     | 高吞吐、无状态推理，支持gRPC扩展；已具备网关就绪能力 |
| **SGLang** | **推理引擎 + 物理AI平台**         | 智能体驱动机器人统一栈；连接模型、存储与动作 |
| **llama.cpp** | **本地运行时 / 边缘推理**       | 跨平台、自包含推理引擎；适合边缘设备 |
| **Ollama** | **本地运行时 + 开发者网关**       | 简化CLI + API用于本地模型；通往云服务商的网关 |
| **LiteLLM** | **API网关 / 抽象层**             | 多提供商编排，支持成本追踪、安全与OAuth |
| **Unsloth** | **微调 + 本地运行时**            | 支持直接在GGUF上进行LoRA训练；弥合训练与推理鸿沟 |

> 💡 **战略洞察**：vLLM和SGLang正趋同于**生产级推理栈**，而Ollama和Unsloth则作为**开发者加速器**。LiteLLM仍是企业级API管理的**关键粘合层**。

---

### **6. 趋势信号**

#### **从当前活动提炼出的关键行业趋势**：
1. **MoE模型已成为主流** – 对Qwen4-35B-A3B和Amazon-FMR/Ergo的支持表明，大规模MoE模型已进入生产管线，亟需专用内存与路由优化。
2. **硬件对齐成为新战场** – 项目正迅速拓展对NVIDIA以外硬件的支持：Intel XPU（vLLM）、AMD ROCm（vLLM/SGLang）、Qualcomm HTP（llama.cpp）、Ascend（SGLang）、Apple MLX（Unsloth/Ollama）。
3. **无状态性与渲染卸载至关重要** – vLLM的`Render/Derender` gRPC服务实现了真正的无状态网关，明确指向可扩展、微服务就绪的推理架构。
4. **安全与供应链可信度愈发重要** – LiteLLM的Cosign签名与CVE修复凸显对可验证、可审计部署的需求增长。
5. **智能体工作流驱动功能优先级** – 工具调用完整性（vLLM中的格式错误输出）、推理控制（Unsloth）、提示词缓存（LiteLLM）等因真实智能体使用而被优先修复。

#### **开发者应关注的内容**：
- ✅ **vLLM的Rust前端** – 高性能、低延迟服务的强力信号。
- ✅ **SGLang的dVLA/WAM路线图** – 物理AI与机器人应用的关键进展。
- ⚠️ **Ollama的Apple Silicon不稳定** – 在#20177修复前，避免在Mac上使用`qwen4:35b-a3b-nvfp4`。
- ⚠️ **vLLM的FP8 + 前缀缓存死锁** – 生产系统应避免此组合，直至#37729修复。
- 📌 **Unsloth的LoRA-on-GGUF** – 无需格式转换即可快速迭代模型定制的变革性能力。

---

> **最终结论**：基础设施生态已不再仅关乎“运行模型”——而是关于**在异构硬件上协调智能体，确保规模化的一致性、安全性与高效性**。根据部署场景选择技术栈：生产推理选用**vLLM或SGLang**，本地实验选用**llama.cpp或Ollama**，微调敏捷性选**Unsloth**，安全多云API抽象则选**LiteLLM**。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# **vLLM Digest – 2026-12-05**

---

### **1. 今日亮点**  
vLLM 项目持续深化对 **Rust 前端功能对齐** 的支持，关键改进已合并至 PR，涵盖束搜索（beam search）和流式输出性能优化。在多模态与 P/D 解耦方向也取得重大进展，包括 ViT CUDA 图优化及 MooncakeConnector 功能增强。基础设施方面，新增 `vllm.Render`/`Derender` gRPC 服务，支持网关侧请求渲染，为无状态、高性能推理网关铺平道路。

---

### **2. 发布与破坏性变更**  
*无*  
过去 24 小时内未发布新版本。最新稳定版仍为 v0.34.0（截至 2026-11），今日无破坏性变更公告。

---

### **3. 新模型与硬件支持**  
- **Qwen4 MoE 支持 Intel XPU**：PR #71866 实现通过 XPU 后端在 Intel GPU 上运行 Qwen4 MoE 模型，采用源自 NVIDIA 实现的适配内核。  
  🔗 [PR #71866](https://github.com/vllm-project/vllm/pull/71866)  
- **NVIDIA Nemotron 3.5 ASR 流式支持（0.6b）**：Issue #47455 跟踪在 OpenMDW-1.1 下对多语言流式语音识别模型的支持进度。  
  🔗 [Issue #47455](https://github.com/vllm-project/vllm/issues/47455)  
- **ROCm 支持**：PR #70237 为 ROCm（`gfx1151`）上的 `Qwen/Qwen3-1.7B` 添加专用解码路径，支持 BF16 和仅延迟执行模式。  
  🔗 [PR #70237](https://github.com/vllm-project/vllm/pull/70237)  
- **Apple Silicon CPU**：PR #68594 更新安装文档，提供预构建 wheel 包并修复 C++20 编译问题。  
  🔗 [PR #68594](https://github.com/vllm-project/vllm/pull/68594)

---

### **4. 性能与优化**  
- **Rust 前端加速**：PR #71766 通过减少每个 token 的字节级解码开销，提升流式去标记化和单选流延迟性能。  
  🔗 [PR #71766](https://github.com/vllm-project/vllm/pull/71766)  
- **ViT 完整 CUDA Graph（多模态）**：Issue #38175 跟踪完整 ViT 编码器 CUDA Graph 采集路线图，对低延迟多模态服务至关重要（如 Qwen3-VL、Kimi K2.5）。  
  🔗 [Issue #38175](https://github.com/vllm-project/vllm/issues/38175)  
- **FlashInfer 批量不变内核**：Issue #70948 跟踪 FlashInfer 的批量不变内核集成，启用 `batch_invariant=True` 后可实现逐比特一致的 RL 回放。  
  🔗 [Issue #70948](https://github.com/vllm-project/vllm/issues/70948)  
- **Intel XPU 优化**：PR #71559 默认启用 oneCCL SYCL 持久临时缓冲区，提升集体通信效率。  
  🔗 [PR #71559](https://github.com/vllm-project/vllm/pull/71559)

---

### **5. 稳定性与回归问题**  
- **高并发下严重死锁（FP8 + 前缀缓存 + Qwen3.5）**：Issue #37729 报告在启用 FP8 与前缀缓存的情况下，V1 引擎核心在高并发负载下出现死锁，影响生产环境；暂无修复 PR。  
  🔗 [Issue #37729](https://github.com/vllm-project/vllm/issues/37729)  
- **空闲后引擎停滞（aarch64, GB10/sm_121）**：Issue #51921 描述在 4 节点 TP=4 系统上，空闲约 1 分钟后发生永久停滞，请求无法抵达调度器，影响基于 ARM 架构的部署。  
  🔗 [Issue #51921](https://github.com/vllm-project/vllm/issues/51921)  
- **工具调用输出格式错误（DeepSeek-V4-Flash-0731）**：Issue #51914 报告 DSML 工具调用包装器存在间歇性损坏（如 `<｜DSML｜tool_calls>` → `<｜DSML｜toolcalls>`），影响代理工作流。  
  🔗 [Issue #51914](https://github.com/vllm-project/vllm/issues/51914)  
- **中止请求时 KV 数据传输崩溃**：Issue #43226 揭示当异步 KV 连接器报告已释放请求的传输完成时，`_update_from_kv_xfer_finished` 出现断言失败。  
  🔗 [Issue #43226](https://github.com/vllm-project/vllm/issues/43226)

---

### **6. 对应用开发者的启示**  
- **网关架构转型**：随着 `vllm.Render`/`Derender` 通过 gRPC 可用（PRs #65503, #67652, #71356），开发者可将分词与渲染任务卸载至本地 sidecar，实现真正的无状态、高吞吐网关。使用 `--remote-generation-url` 将推理路由至外部服务。  
  🔗 [Issue #71356](https://github.com/vllm-project/vllm/issues/71356)  
- **面向 RL 与批量不变性的未来兼容**：若构建强化学习流水线，请启用 `VLLM_BATCH_INVARIANT=1` 并参考更新后的零差异配方（通过 #66550），确保训练与推理对齐。  
  🔗 [PR #66550](https://github.com/vllm-project/vllm/pull/66550)  
- **Rust 前端准备就绪**：Rust API 正快速成熟——束搜索现已支持（#64862），流式性能持续优化（#71766）。对于低延迟、高吞吐服务，建议迁移至 Rust 前端（`VLLM_USE_RUST_FRONTEND=1`）。  
  🔗 [Issue #44280](https://github.com/vllm-project/vllm/issues/44280)  
- **关注 ARM 与 ROCm 稳定性**：在 aarch64（GB10）或 ROCm 上部署时，请密切监控 Issue #51921 与 #37729。在修复发布前避免使用 FP8 + 前缀缓存组合。

> ✅ **可操作提示**：使用 `--dump-config my_config.yaml`（跟踪于 #70265）生成可复现的配置，适用于 CI/CD 及多环境部署。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang 消息简报 – 2026-12-05

---

### **1. 今日亮点**  
SGLang v1.0.0 标志着项目的重要里程碑，通过更严格的验证规则稳定了 API 与配置接口——此前静默调整的不兼容变更现在将立即失败。关键进展包括对物理 AI 服务（通过 `dVLA`、`WAM`）的积极开发，对 Ascend 310P 的实验性支持以及在 Ascend 950 上对 Qwen4-35B-A3B 的支持，同时修复了高吞吐场景下的 GPU 功耗管理与内存安全问题。

---

### **2. 发布与破坏性变更**  
- **v1.0.0**：今日发布，这是 1.x 系列的第一个稳定版本。该版本强制执行配置项的严格验证——过去被忽略或自动调整的值现在将在启动时引发错误。  
  🔗 [GitHub Release v1.0.0](https://github.com/sgl-project/sglang/releases/tag/v1.0.0)  
  > *迁移提示*：请检查您的配置文件并移除任何已弃用或不受支持的参数。使用 `--strict-config` 模式可提前发现潜在问题。

---

### **3. 新模型与硬件支持**  
- **Ascend 950 (arch35)**：正在追踪 Day-0 启动与优化工作，支持 **Qwen4-35B-A3B**（FP8 块量化，BF16，MTP/非 MTP）。  
  🔗 [Issue #55298](https://github.com/sgl-project/sglang/issues/55298)  
- **Ascend 310P**：通过 PR #54960 添加实验性后端支持，目标设备为 Atlas 300I Duo。  
  🔗 [PR #54960](https://github.com/sgl-project/sglang/pull/54960)  
- **Diffusion Stack**：已启动统一物理 AI 服务路线图，覆盖 `multimodal_gen`、`miles_diffusion` 与 `miles`，实现视觉-语言-动作策略（`dVLA`）与世界-动作模型（`WAM`）的共享模型/会话管理。  
  🔗 [Issue #53203](https://github.com/sgl-project/sglang/issues/53203)  
- **DeepSeek-V4.1 on SM80**：在 A100/A800 PCIe（TP4，无 NVLink）上持续进行性能验证；基准测试结果显示与官方参考版本高度一致（GSM8K 97.5%）。  
  🔗 [Issue #54418](https://github.com/sgl-project/sglang/issues/54418)

---

### **4. 性能与优化**  
- **GLM-5.3-Flash on Hopper (SM90)**：正在进行内核优化工作（#45373），旨在更好地利用 SM90 高级张量核心。  
  🔗 [Issue #45373](https://github.com/sgl-project/sglang/issues/45373)  
- **FP8 Keys + FP4 Values KV Cache**：提出一种新型混合缓存方案，以减少内存占用同时保持精度。  
  🔗 [Issue #54780](https://github.com/sgl-project/sglang/issues/54780)  
- **MLX Backend**：功能请求：在链式解码步骤中预分配 KV slot，避免前缀重新计算。  
  🔗 [Issue #54545](https://github.com/sgl-project/sglang/issues/54545)  
- **HiCache L3 存储预取**：修复 CP 模式下（attn_cp_size=8）使用 fast_file 后端时的无限等待循环问题。  
  🔗 [Issue #51608](https://github.com/sgl-project/sglang/issues/51608)

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 链接 |
|---------|-------|-------------|------|
| ⚠️ 严重 | #55479 | `Qwen3-MoE` 加载器静默跳过融合专家检查点（transformers 5 布局），导致输出垃圾数据。无错误日志记录。 | [Issue #55479](https://github.com/sgl-project/sglang/issues/55479) |
| ⚠️ 高 | #55056 | 主服务器在导入时初始化 CUDA，即使空闲也会锁定 GPU 在高性能频率；除非在启动前设置 `CUDA_DISABLE_PERF_BOOST`，否则无效。 | [Issue #55056](https://github.com/sgl-project/sglang/issues/55056) |
| ⚠️ 高 | #54725 | 当启用 `hicache_storage_backend` 但树缓存为 `RadixCache` 时发生崩溃：缺少属性 `'hicache_storage_pass_prefix_keys'`。 | [Issue #54725](https://github.com/sgl-project/sglang/issues/54725) |
| ⚠️ 中等 | #54752 | `moeTopK` 内核在 `sigmoid + correction_bias <= -1.0f` 时路由至专家 0 并生成权重 >1.0。 | [Issue #54752](https://github.com/sgl-project/sglang/issues/54752) |
| ⚠️ 中等 | #55360 | GGUF 量化逻辑中缺失权重类型与字节长度验证 → 可能导致静默数据损坏。 | [Issue #55360](https://github.com/sgl-project/sglang/issues/55360) |

> ✅ **修复中**：多个稳定性问题已有对应修复合并请求（如 #55257 解决 Ascend 平台 DeepSeek-V4.1 INT8 表的主机卸载问题）。

---

### **6. 对应用开发者的影响**  
- **谨慎升级**：若您使用自定义配置或非常规设置，请在升级至 v1.0.0 前彻底验证所有参数——不受支持的选项将明确报错。  
- **GPU 功耗与效率**：请注意，空闲 GPU 可能因过早初始化 CUDA 而维持高功耗（#55056）。请在启动 SGLang 进程前设置 `CUDA_DISABLE_PERF_BOOST`。  
- **物理 AI 工作负载**：`dVLA`/`WAM` 统一服务路线图为基于代理的机器人与仿真应用打开了新可能，这些应用可共享多模态模型。敬请关注后续 `miles` 栈集成。  
- **量化安全性**：避免依赖未经验证的 GGUF 输入（#55360）——在生产流水线中务必验证元数据与权重类型。  
- **安全提示**：`stop_regex` 问题（#51834）已私密披露（GHSA-m7xv-579r-jpwr）；若您的应用使用正则停止逻辑，请确保使用已打补丁版本。

> 📌 **实用提示**：通过 #17050 监控 CI 状态——截至 2026-12-05，报告 2 个失败，13 个不稳定测试。在修复落地前，请谨慎使用每日构建版本。  
> 🔗 [CI 状态追踪 #17050](https://github.com/sgl-project/sglang/issues/17050)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 摘要 – 2026-12-05**

---

### **1. 今日亮点**  
最新发布的 `v1.1.1` 版本新增对 **Qwen4-35B-A3B**、**Amazon-FMR/Ergo (1.1T MoE)**、**clef-omni**、**Apertus v1.5** 以及 **MiniCPM5 MoE** 的支持，标志着模型覆盖范围的重大扩展。后端性能也取得显著提升：新增 **Hexagon DSV4_HC_COMB 支持**、**Hexagon 上的 FlashAttention 优化**，以及针对 RDNA3/4 大 ubatch 的 **Vulkan 调优**，进一步强化了边缘设备与高端 GPU 的运行表现。

---

### **2. 发布与破坏性变更**  
- **`v1.1.1`**（GitHub：[发布页](https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1)）  
  - 引入重构后的决策模型批处理 API，采用 *pool spans* 与 *attention scopes*，简化了批处理调度逻辑。  
  - 在 `llama-server` 内置 shell 工具中增加 **后台任务支持**，提升长时间推理时的用户体验。  
  - 废弃旧版 `mmproj_model` 加载事件（`#33676`）——用户需相应更新配置文件。

> 🔗 [完整变更日志](https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.1)

---

### **3. 新增模型与硬件支持**  
#### **新增模型**  
- ✅ **Qwen4-35B-A3B** – 通过 PR [#33695](https://github.com/ggml-org/llama.cpp/pull/33695) 实现完整支持，启用 DFlash2 撰写路径  
- ✅ **Amazon-FMR/Ergo (1.1T MoE)** – 实验性支持 MoE 架构，并引入新的量化处理机制  
- ✅ **clef-omni** – 多模态模型已集成至核心推理栈  
- ✅ **Apertus v1.5** – 纯文本模型，上下文处理能力增强  
- ✅ **MiniCPM5 MoE** – 现已支持混合专家（Mixture-of-Experts）架构  

#### **硬件与后端支持**  
- 🚀 **Hexagon (Qualcomm HTP v75)**：新增 `DSV4_HC_COMB` 运算符 + DMA 流水线优化；修复视觉编码器数据损坏问题（`#31104`）  
- 🖥️ **Vulkan**：为 RDNA3/4 高吞吐场景优化 Flash Attention 着色器，支持大 `ubatch`（`#33683`）  
- 🧠 **OpenVINO**：新增 Q2_0 与 Bonsai 2 支持；默认启用 NPU 主机 gather 功能（`#33652`）  
- ⚙️ **SYCL**：修复 Intel Arc B70 内存溢出问题（`#27595`）及 oneAPI 2026.2.0 段错误（`#31064`）

---

### **4. 性能与优化**  
- **Hexagon**：  
  - DSV4_HC_PRE 门控 sigmoid 速度提升 + COMB mdev 分割修复（`#33565`）  
  - 通过 `hmx_qf32_to_i32_zp128 + xor 0x80` 优化 W8A8 重缩放（`#33581`）  
  - `dma_pipeline` 集成降低循环开销

- **CUDA/HIP**：  
  - `depth_mix` 在解码阶段按块拆分，提升 SM 利用率（解码性能提升 5%）（`#33564`）  
  - 掩码内核针对 RDNA2/3/4 及 CDNA1 进行调优（`#32741`）  
  - MMA Flash-Attention 内核中融合 q8_0/q4_0/f8_e4m3 KV 解量化（`#31802`）→ 减少临时内存占用

- **内存效率**：  
  - 解码阶段复用大型预填充临时空间作为 MoE 缓存（`#33473`）→ 显著缓解 Qwen3.8-27B 等 MoE 模型的显存压力

- **服务端层面**：  
  - `llama-server` shell 中的后台任务提升响应速度（`b13002`）

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题描述 | 状态 | 影响 | 修复提交 |
|--------|------|--------|--------|--------|
| 🔴 高 | `--spec-type draft-mtp` + `--kv-unified` + `--parallel >1` 在 Qwen4-35B-A3B 上触发 `decode: Compute error`（`#30368`） | 待处理 | 多卡指定解码崩溃 | ❌ 尚未修复 |
| 🔴 高 | Qwen4-35B-A3B 上 `draft-mtp depth >= 2` 导致 CUDA 非法内存访问（`#33673`） | 待处理 | GPU 运行时崩溃 | ❌ 待定 |
| 🔴 高 | Vulkan：AMD RX 6900XT 上 `Vulkan0` 设备丢失（`#27076`） | 待处理 | 不可恢复崩溃 | ❌ 尚无修复 |
| 🟡 中 | Metal 上 `--spec-type draft-dflash2` 自 #30139 起提示处理慢约 3%（`#33399`） | 待处理 | Apple M5 Max 延迟回归 | ❌ 尚未解决 |
| 🟡 中 | SYCL：oneAPI 2026.2.0 上段错误（`#31064`） | 待处理 | Intel Arc 崩溃 | ❌ 尚无修复 |
| 🟢 低 | `--load-mode none` 似乎被忽略（`#31425`） | 待处理 | 行为误导 | ❌ 尚无修复 |

> 🔗 [高优先级问题仪表盘](https://github.com/ggml-org/llama.cpp/issues?q=is%3Aopen+sort%3Aupdated-desc+label%3Abug-unconfirmed)

---

### **6. 对应用开发者的意义**  
- ✅ **构建更强大的智能体**：随着 **Qwen4-35B-A3B**、**Ergo (1.1T MoE)** 与 **MiniCPM5 MoE** 的支持，开发者可在本地部署更大、更高效的推理模型。  
- ⚠️ **警惕草稿解码缺陷**：在 #30368 修复前，请避免在 `--kv-unified` 且 `--parallel >1` 场景下使用 `--spec-type draft-mtp` —— 否则将导致崩溃。  
- 📦 **优化内存使用**：利用新推出的 **MoE 缓存复用机制**（`#33473`），在 `-cmoe` 模式下运行大型模型时有效降低显存压力。  
- 🛠️ **优先选用现代后端**：移动端视觉推理推荐使用 **Hexagon (HTP v75)**，高吞吐服务器负载建议采用 **Vulkan/RDNA3/4**。  
- 💬 **修复流式通信契约问题**：`/v1/responses` 端点现已正确发出 `function_call_arguments.done`（`#31638`），实现可靠的工具调用完成检测。

> 🔗 [文档](https://llama.app) | [GitHub 仓库](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-05**

---

### **1. 今日亮点**  
最新发布的 **v0.40.21** 版本正式支持阿里巴巴新推出的 **Qwen4-35B-A3B** 模型，标志着大容量 LLM 在本地硬件上的可用性迈出了重要一步。此次更新还包含关键的 CUDA 兼容性修复，以及针对 Apple Silicon 上 MLX 运行器在处理大模型时的上下文管理与内存管理问题的持续优化。

---

### **2. 发布与破坏性变更**  
- **v0.40.21**：今日发布，新增对 `qwen4:35b-a3b` 的支持，并更新了 CUDA 预设（通过 [PR #20186](https://github.com/ollama/ollama/pull/20186) 新增 `sm120`）。  
  - **注意**：从早期版本升级的用户可能会遇到回归问题（例如 `embeddinggemma:latest` 因张量数量不匹配而失败 — 参见 [Issue #20129](https://github.com/ollama/ollama/issues/20129)）或长时间嵌入时崩溃（参见 [Issue #16582](https://github.com/ollama/ollama/issues/16582)）。  
- **迁移提示**：`qwen3.5` 系列现在默认启用 YaRN ([Issue #20134](https://github.com/ollama/ollama/issues/20134))，可能会影响旧硬件性能。

---

### **3. 新模型与硬件支持**  
- **新模型**：✅ **Qwen4-35B-A3B**（Q4_K_M 量化）现已可通过 `ollama run qwen4:35b-a3b` 使用。  
  - 支持专家路由（DFlash 草稿模型），并针对 GPU offload 进行优化。
- **硬件与后端**：
  - **CUDA**：为新款 NVIDIA 显卡（如 RTX 4070 Ti SUPER）新增 `sm120` 预设。
  - **MLX（Apple Silicon）**：正在推进对 M 系列 Mac（32GB RAM）上 `qwen4:35b-a3b-nvfp4` 的支持，但当前仍因 PLE 表大小计算错误导致加载失败（[Issue #20177](https://github.com/ollama/ollama/issues/20177)）。
  - **AMD NPU**：仍在积极请求中（[Issue #5186](https://github.com/ollama/ollama/issues/5186)）——尚未提供原生支持。

---

### **4. 性能与优化**  
- **在 RTX 4070 Ti SUPER（16GB VRAM）上运行 Qwen4-35B-A3B**：  
  - 当专家层溢出至内存时，启用 `draft_num_predict=2` 可使解码速度提升 **27%（代码生成）** 和 **13%（对话）**，相较关闭 MTP 时表现更优。  
  - 然而，打包版本（无草稿调优）在首次出现的提示上**最慢可达 32%**，表明存在内存布局或缓存利用不佳的问题（[Issue #20187](https://github.com/ollama/ollama/issues/20187)）。
- **MLX 优化**：
  - 批量草稿提案与 DFlash2/MTP 中的循环重放（[PR #19769](https://github.com/ollama/ollama/pull/19769)）旨在降低多请求场景下的开销。
  - 通过内核融合与优化注意力路径，Inkling 2 Mini 在 Metal 上已初见提速（[PR #20127](https://github.com/ollama/ollama/pull/20127)）。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 影响 |
|------|----------|--------|--------|
| [Issue #20187](https://github.com/ollama/ollama/issues/20187) | 严重 | 开放 | Qwen4-35B-A3B 在长上下文（>2K token）下崩溃或卡死，由 Metal 编译器在 `indexed_block_attention_mma` 中中止引发 |
| [Issue #20175](https://github.com/ollama/ollama/issues/20175) | 严重 | 开放 | MLX 运行器在执行 Qwen4 PLE 查找时发生恐慌，索引越界（行 ID 为 -1081590231） |
| [Issue #20177](https://github.com/ollama/ollama/issues/20177) | 高 | 开放 | MLX 运行器拒绝在 32GB Mac 上加载 `qwen4:35b-a3b-nvfp4`，因内存预算计算错误 |
| [Issue #20129](https://github.com/ollama/ollama/issues/20129) | 高 | 开放 | `embeddinggemma:latest` 在 0.40.19 之后版本无法加载，报错“张量数量错误” |
| [Issue #16582](https://github.com/ollama/ollama/issues/16582) | 中等 | 开放 | macOS/Metal 在使用 `qwen3-embedding:0.6b` 处理长输入时，从 0.24.0 升级后触发 `/api/embed` 崩溃 |

> 🔧 **正在处理中的修复合并请求**：  
> - [PR #20184](https://github.com/ollama/ollama/pull/20184)：修复 `/v1/responses` 流中输出索引冲突问题。  
> - [PR #20182](https://github.com/ollama/ollama/pull/20182)：确保存在工具调用时助手文本仍被保留。  
> - [PR #20183](https://github.com/ollama/ollama/pull/20183)：为 `/v1/*` API 实现跨端点一致性测试。

---

### **6. 对应用开发者的启示**  
- **在 Apple Silicon 上谨慎使用 `qwen4:35b-a3b`**：虽然前景可观，但在长上下文场景下仍不稳定，可能需要手动调整 `--mmproj` 或降低 `indexer_budget`。请留意 Metal 编译器崩溃风险（[#20173](https://github.com/ollama/ollama/issues/20173)）。
- **在 0.40.21+ 修复前避免使用 `embeddinggemma:latest`** — 已知张量数量不匹配会导致加载失败；可临时使用 `embeddinggemma:0.6b` 作为替代方案。
- **注意 `/v1/responses` 与 `/v1/chat/completions` 行为不一致**：近期缺陷表明，当存在工具调用时，助手文本和推理项可能被丢弃或误分配 — 必须仔细验证输出结构。
- **考虑提出 LTR（长期稳定版）需求**：由于频繁出现破坏性变更（如 `qwen3.5` 默认启用 YaRN），开发者应关注 [Issue #20168](https://github.com/ollama/ollama/issues/20168) 以获取未来稳定版本信息。

> 📌 **建议**：生产环境中固定模型版本，并在部署前使用 v0.40.21+ 进行充分测试。使用 `OLLAMA_MLX_CACHE_LIMIT`（[PR #20076](https://github.com/ollama/ollama/pull/20076)）控制 Mac 端内存压力。

---  
*数据来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **1. 今日亮点**  
LiteLLM 的最新更新聚焦于关键稳定性修复、认证流程中的安全增强，以及对 Anthropic 最新 API 变更的兼容性改进。值得注意的是，两个 PR 解决了高严重性问题：一个修复了 OAuth token 刷新时出现的 502 错误（PR #56276），另一个确保正确处理 Mistral 更新后的 Vibe 配额策略（PR #56342）。`v1.114.0-dev.1` 版本引入了通过 Cosign 实现的强化镜像签名，进一步保障供应链信任。

---

### **2. 发布与破坏性变更**  
- **`v1.114.0-dev.1`（最新开发版）**：引入使用 Cosign 和 OIDC 发行者 `https://token.actions.githubusercontent.com` 进行验证的 Docker 镜像签名。验证方式如下：
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.0-dev.1
  ```
  [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.114.0-dev.1)  
- **`v1.113.0-rc.2` 与 `v1.112.2`**：RC 与补丁版本，包含少量错误修复；未报告破坏性变更。  
- **LTS 标签更新**：`ghcr.io/berriai/litellm:lts` 现在指向 `v1.108.25`，该版本包含针对 AWS Bedrock 定价的紧急成本映射修复（PR #56374）。生产环境建议使用此标签以保证稳定性。

---

### **3. 新模型与硬件支持**  
- **Lens 集成（MCP）**：新增对 Lens 作为 MCP 服务器的原生支持（PR #56100），实现 LiteLLM 网关的安全、身份感知访问。  
- **Cloudflare AI 图像生成**：通过 `/v1/images/generations` 接口新增对 `cloudflare/@cf/black-forest-labs/flux-1-schnell` 的支持（Issue #55828）。  
- **Vertex AI 提示缓存修复**：解决 Vertex Claude 模型中提示缓存使用不当的问题（PR #56268），显著提升长对话场景下的运行效率。

---

### **4. 性能与优化**  
- **流式延迟修复**：当禁用令牌计数时，PR #56224 跳过不必要的部分使用重建，降低事件循环开销，改善工作进程健康检查性能。  
- **Bedrock 成本准确性**：PR #56374 补充了 AWS 缺失的 Flex 与 Priority 定价数据，确保超过 20 个 Bedrock 模型的成本追踪准确——对预算与预测至关重要。  
- **vLLM 指标保留**：PR #56372 在启用 `--enable-per-request-metrics` 时恢复了流式 Chat Completions 的每请求性能指标（问题 #56372）。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|------|----------|
| 高 | [Bug] #56276 | MCP token 代理在刷新令牌过期时返回 502，导致客户端重试而非重新认证 | ✅ PR #56276 待审查 |
| 高 | [Bug] #56342 | Mistral 透传端点未遵守 2026-12-01 后的新 Vibe 配额规则 | ✅ PR #56342 已合并 |
| 中 | [Bug] #55854 | protobuf 5.29.6 存在 CVE-2025-4565，影响所有已发布镜像；因依赖锁定导致无法升级 | ⚠️ 补丁进行中（`google-generativeai` 存在依赖冲突） |
| 中 | [Bug] #55758 | Mistral 的 `finish_reason: "model_length"` 错误映射为 `"stop"` → 截断响应显示为完整 | ✅ 已在 v1.114.0-dev.1 修复 |
| 低 | [Bug] #56372 | vLLM 流式响应中每请求指标丢失 | ✅ PR #56372 已合并 |

---

### **6. 对应用开发者的影响**  
- **安全与合规**：生产部署务必使用 `lts` 标签（`ghcr.io/berriai/litellm:lts`）。确保 CI/CD 流水线通过 Cosign 验证镜像签名。  
- **成本准确性**：若使用 AWS Bedrock，建议迁移到 `v1.108.25` 或更高版本，避免因缺失 Flex/Priority 定价导致计费不足。  
- **OAuth 可靠性**：依赖 MCP OAuth 的应用（如 Lens、Copilot），请升级至 `v1.114.0-dev.1` 或更高版本，防止刷新令牌时出现 502 错误。  
- **提示缓存**：使用 Vertex AI Claude 模型时，请确保版本不低于 `v1.113.0`，以获得修正后的提示缓存行为。  
- **流式与日志**：若对低延迟流式传输有严格要求，可禁用令牌计数；PR #56224 的修复可防止流式过程中不必要的成本重新计算。

> 🔗 **行动项**：  
> - 升级至 `v1.114.0-dev.1` 以获取最新的安全与稳定性修复。  
> - 审查所有基于 `protobuf` 的依赖是否存在 CVE-2025-4565（参见 #55854）。  
> - 使用过期令牌测试 OAuth 流程，验证 #56276 修复效果。  

---  
*摘要生成时间：2026-12-05 | 来源：GitHub @ BerriAI/litellm*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-05**

#### **1. 今日亮点**  
v0.1.929-beta 版本的发布标志着一个重要里程碑，集成了 **Qwen4 35B-A3B**——一款 350 亿参数的 MoE 模型（激活参数 30 亿），支持视觉能力、100 万上下文长度，并具备动态 GGUF 支持，现已可在约 9.3 GB VRAM 的本地设备上运行。该版本还支持在 GGUF 模型上直接进行 LoRA 训练，并引入了两个新的推理引擎，显著加速本地 LLM 实验。与此同时，正在进行的 PR 专注于内存优化、多 GPU 处理以及 Qwen4 的原生 MLX 支持。

> 🔗 [GitHub Releases](https://github.com/unslothai/unsloth/releases) | [Qwen4 文档](https://unsloth.ai/docs/models/qwen4)

---

#### **2. 版本发布与破坏性变更**  
- **v0.1.929-beta**：全面推出 Qwen4 35B-A3B，支持动态 GGUF 加载，实现低内存部署（~9.3 GB VRAM）。  
- **GGUF 上的 LoRA 训练**：现在无需转换为 Hugging Face 格式即可直接微调。  
- **推理引擎**：新增两个推理引擎（具体细节未在发布说明中列出；详见 PR 实现）。  
- **迁移提示**：从旧版本升级的用户应验证其模型路径和量化设置，尤其是使用 MTP 或自定义 GGUF 变体时。

> 🔗 [发布 v0.1.929-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.929-beta)

---

#### **3. 新模型与硬件支持**  
- **模型**：  
  - **Qwen4 35B-A3B**（MoE，3B 激活，视觉，1M 上下文）通过动态 GGUF 支持。  
  - **Kromoss-GGUF**（MOSS-Image 衍生品）因缺少模式校验被报告为不支持（#17552）。  
  - **Granite Docling V2 (500M / 2B)**：功能请求待处理（#21384）。  
  - **PrismML PQ2_0 / PTQ1_0**（GGML 类型 142/143）：请求支持三元量化（#19750）。

- **硬件与后端**：  
  - **MLX 原生渲染器**：已添加对 Apple Silicon（M 系列）上 Qwen4 的支持，但推理控制目前隐藏（#21475）。  
  - **NPU 加速**：针对高通 HTP 后端的功能请求（#21488）。  
  - **ROCm（AMD）**：管理的 Strata 引擎仍仅限于 Linux；Windows 支持请求中（#21388）。  
  - **Vulkan（AMD）**：在 gfx1151（Strix Halo）GPU 上启动阶段报告崩溃（#21380）。

> 🔗 [问题 #21475](https://github.com/unslothai/unsloth/issues/21475) | [问题 #21388](https://github.com/unslothai/unsloth/issues/21388) | [PR #21480](https://github.com/unslothai/unsloth/pull/21480)

---

#### **4. 性能与优化**  
- **内存效率**：  
  - Qwen-Image-2.1 文本编码器现在在 16GB 显卡上请求间保持驻留（每次推理快 0.17 秒）——在之前因性能下降回滚后重新合并（#21515）。  
  - FLUX.3 FP8 优化：在 sm89（L4/RTX 40）GPU 上，共享输入量化已合并至 Q/K/V/MLP GEMMs，减少冗余运算（#21504）。  

- **吞吐量与延迟**：  
  - LTX-2.5 clip 的自动批处理调度得到改进：避免将三个 clip 串行化为一个慢任务（#21507）。  
  - MiniMax-H3 视频加载现在在多卡环境下将文本编码器运行于第二张显卡（#21491）。  

- **系统级优化**：  
  - 首次前向传播时预取模块列表，降低流式编码器延迟（#21512）。  
  - 内存时钟测试现已在纯 CPU torch 构建中运行（#21505）。

> 🔗 [PR #21515](https://github.com/unslothai/unsloth/pull/21515) | [PR #21504](https://github.com/unslothai/unsloth/pull/21504) | [PR #21512](https://github.com/unslothai/unsloth/pull/21512)

---

#### **5. 稳定性与回归问题**  
- **严重崩溃**：  
  - **Vulkan 构建崩溃（0xC0000005）**：在加载 `qwen4exp` GGUF 时，AMD Strix Halo（gfx1151）GPU 上启动阶段发生崩溃（#21380）。  
  - **Windows 聊天安装失败**：若禁用长路径，无法创建 `C:\tc` 目录（#21388）。  

- **功能缺陷**：  
  - **推理关闭**：在 MCP 工具调用（尤其是 Memories）期间，尽管已启用推理，仍被禁用（#21056）。  
  - **Qwen4 无法启动**：模型在 Studio UI 中下载有效却无法启动（#21397）。  
  - **下载恢复失败**：中断后下载进度无法继续（#21391）。  
  - **项目文件夹丢失**：链接的磁盘文件夹意外消失（#21387）。  

- **正在修复**：  
  - PR #21480 解决了 Qwen4 MLX 渲染器隐藏推理控制的问题。  
  - PR #21517 旨在跨重启持久化已验证的密集双校验和，防止重复哈希。  

> 🔗 [问题 #21380](https://github.com/unslothai/unsloth/issues/21380) | [PR #21480](https://github.com/unslothai/unsloth/pull/21480) | [PR #21517](https://github.com/unslothai/unsloth/pull/21517)

---

#### **6. 对应用开发者的意义**  
- **本地部署**：随着 Qwen4 35B-A3B 现可通过动态 GGUF 实现且内存占用低于 10GB，开发者可在无需依赖云服务的情况下本地部署高容量多模态智能体。  
- **微调灵活性**：直接在 GGUF 模型上进行 LoRA 训练，简化迭代开发流程，无需转换为 HF 兼容格式。  
- **多 GPU 与混合负载**：涉及视频生成（MiniMax-H3、FLUX.3）的场景可受益于更智能的 GPU 分配与批处理调度。  
- **平台注意事项**：在解决 #21380 前，请避免在 AMD gfx1151 上使用 Vulkan；Windows 用户在仅聊天安装时请确保启用了长路径支持。  
- **前瞻性准备**：关注 PrismML 量化格式（PQ2_0/PTQ1_0）更新，并通过 #19750 提前请求支持。  

> 📌 **可操作建议**：谨慎使用 `unsloth start pi`——临时代理目录中缺失提供者配置可能导致用户扩展静默失败（#21401）。请在 `models.json` 中验证模型可用性。

---  
*本摘要基于 GitHub 活动整理（2026-12-05）。实时状态请查阅 [Unsloth 的 Issue Tracker](https://github.com/unslothai/unsloth/issues)。*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*