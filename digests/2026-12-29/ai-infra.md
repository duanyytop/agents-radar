# AI 基础设施日报 2026-12-29

> 生成时间: 2026-12-29 04:23 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-29**

---

### **1. 生态概览**

截至2026年末，AI基础设施领域呈现出深度专业化与推理层融合并行的格局。各项目正沿着架构方向日益分化：vLLM和SGLang在高性能、解耦式服务领域处于领先地位；llama.cpp在边缘本地、内存受限部署中保持主导地位；Ollama在开发者体验与模型可访问性方面表现卓越；LiteLLM推动企业级网关抽象；Unsloth则作为统一创意引擎崭露头角，具备强大的训练与推理优化能力。**处理/数据（PD）解耦**、**多模态模型支持**以及**硬件特定内核调优**的明确趋势，彰显了生产级推理系统的成熟。

---

### **2. 活动对比**

| 项目       | 开放问题（高/严重） | 近7日合并的PR | 近24小时发布 | 状态 |
|---------------|-----------------------------|----------------------------|----------------------|--------|
| vLLM          | 8 (3个严重)              | 15                         | 无                 | 稳定 |
| SGLang        | 10 (4个严重)             | 12                         | 无                 | 稳定 |
| llama.cpp     | 11 (4个严重)             | 14                         | 4 (b137xx系列)    | 活跃 |
| Ollama        | 9 (3个严重)              | 10                         | 无                 | 演进中 |
| LiteLLM       | 7 (3个严重)              | 8                          | 无                 | 已修补 |
| Unsloth       | 12 (4个严重)             | 7                          | 1 (beta)           | 实验性 |

> ✅ *注：“严重”问题包括崩溃、数据损坏或影响生产使用的无声失败。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **MiniCPM-o 5.5 (vision)** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Qwen3.8-27B-Quark-AWQ-MXFP4** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1-Flash (ROCm)** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| **BitNet b1.58 2B4T**      | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Hybrid Mamba+Attention** | ✅ (对齐模式) | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Ascend NPU (arch22)**    | ⚠️ (部分支持) | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Hexagon HMX**            | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Vulkan (Adreno 6xx)**    | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |

🟢 **领先者**：**SGLang** 在多硬件、多模型覆盖上遥遥领先，尤其在ROCm和NPU支持方面表现强劲。  
🟢 **边缘创新者**：**llama.cpp** 在特定后端（如Hexagon、移动端Vulkan）及新型量化格式（MXFP4、PTQ1_0）方面占据主导。  
🟢 **视觉就绪**：**Unsloth** 在多模态工作流中独树一帜，尽管目前仍局限于其生态系统内部使用。

---

### **4. 性能前沿**

| 优化重点         | vLLM                     | SGLang                   | llama.cpp                | Ollama               | LiteLLM              | Unsloth               |
|----------------------------|--------------------------|--------------------------|--------------------------|----------------------|----------------------|-----------------------|
| **KV缓存管理**    | ✅ 深度聚焦（混合、P/D） | ✅ HiCache + 分片   | ✅ SWA + MoE磁盘缓存  | ⚠️ 动态上下文   | ❌                    | ⚠️ RoPE步长修复  |
| **批处理与不变性**  | ✅ 批处理无关推理 | ❌                       | ❌                        | ❌                   | ❌                   | ✅ LoRA启动加速 |
| **量化效率** | ✅ MXFP4 CPU回退、BF16 | ✅ MXFP8融合（gfx950） | ✅ PTQ1_0、对齐加载 | ✅ CUDA内核       | ❌                   | ✅ 4位无需bitsandbytes |
| **分布式服务**    | ✅ PD解耦（NIXL） | ✅ SRT插件可扩展性 | ❌                      | ❌                   | ✅ MCP网关（缩放问题） | ❌ |
| **内核级调优**    | ✅ FlashInfer、MegaMoE融合 | ✅ Wave32、融合BMMs    | ✅ SpacemiT、Metal折叠 | ❌                   | ❌                   | ✅ A100/T4性能提升 |

> 🔥 **最先进**：**vLLM** 和 **SGLang** 在分布式、解耦性能方面领跑。  
> 🚀 **本地最快**：**Unsloth** 在T4/A100上展现出顶级的4位吞吐量优势。  
> 💾 **内存高效**：**llama.cpp** 通过磁盘支撑的MoE和主机缓存，在低内存部署中表现最优。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 核心差异化 |
|---------------|-----------------------------------|--------------------|
| **vLLM**      | 高性能服务引擎   | 面向大规模、低延迟、PD解耦推理优化；云原生LLM平台的核心组件 |
| **SGLang**    | 分布式服务引擎        | 强调对AMD ROCm、NPU的支持，以及通过SRT插件实现灵活后端扩展 |
| **llama.cpp** | 本地运行时 / 边缘推理    | 跨硬件（移动、嵌入式）的极致可移植性；适用于离线、资源受限环境 |
| **Ollama**    | 开发者网关 / CLI运行时   | 本地模型运行与代理集成的最佳用户体验；弥合开发到生产的鸿沟 |
| **LiteLLM**   | 企业级LLM网关            | 中心化代理，支持安全、成本追踪与多提供商路由——监管环境中的必备组件 |
| **Unsloth**   | 创意工作室 + 训练框架 | 统一的图像/视频/音频工作流与微调工具；面向创意类AI代理 |

> 📌 **战略洞察**：技术栈正在融合——开发者如今普遍组合使用 **vLLM/SGLang**（云服务）、**liteLLM**（网关）、**llama.cpp**（边缘）以及 **Ollama/Unsloth**（本地开发/创意）。

---

### **6. 趋势信号**

#### 🔍 **从当前活动观察到的关键行业趋势**
1. **PD解耦已进入生产可用阶段**  
   vLLM（通过NixlConnector）和SGLang（通过SRT插件）均已成熟，支持基于RDMA/TCP的跨集群PD分离——标志着从单体GPU实例向可伸缩、弹性推理架构的转变。

2. **硬件特定内核优化成为新战场**  
   AMD ROCm（gfx950/gfx1201）、Intel Arc和ARM64 CUDA不再只是附加选项。团队正深入投入wave32内核、MXFP8融合和驱动层修复——表明跨厂商性能对等已成为竞争必要条件。

3. **安全与可观测性不容妥协**  
   LiteLLM推动符合OCSF标准的审计日志、Unsloth的凭证清理补丁、Ollama的模型完整性校验，反映出对合规推理栈的需求日益增长，尤其是在受监管领域。

4. **代理工作负载正推动稳定性要求**  
   多个项目报告了代理流程回归问题（如LoRA+卸载崩溃、工具调用卡死、前缀缓存损坏）。这表明真实世界代理应用正在突破现有基础设施的极限，可靠性已成为首要关切。

5. **模型格式碎片化持续加剧**  
   随着GGUF、AWQ、MXFP4、NVFP4、FP8及自定义格式在各项目中广泛分布，**互操作性仍是痛点**。开发者必须根据格式兼容性来选择技术栈。

#### ✅ **应用开发者应重点关注**
- **在RDNA4/Intel Arc GPU上避免使用 `--flash-attn`**，直到补丁发布（llama.cpp）。
- **验证LoRA + 卸载组合**——关键崩溃问题（vLLM #78469）仍未解决。
- **在GLM-5.4-NVFP4上使用 `--disable-decode-cuda-graph`**，直至SGLang修复 #61988。
- **在Ollama中拉取模型时启用 `--verify`**，以避免无声损坏（问题 #20349）。
- **监控LiteLLM的MCP网关缩放表现**——负载下性能下降可能影响多提供商部署。

---

> **最终结论**：AI推理生态已不再单纯追求原始速度，而是转向**可靠性、跨平台一致性与可组合性**。请根据部署场景选择合适的技术栈：  
> - **云规模、解耦式部署**：vLLM 或 SGLang  
> - **边缘/本地、低内存环境**：llama.cpp  
> - **开发者优先、代理友好型**：Ollama + Unsloth  
> - **企业网关、合规需求**：LiteLLM

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-29**

---

### **1. 今日亮点**  
vLLM 项目持续聚焦于 **KV 缓存管理与 P/D 解耦**，关键的 PR 已稳定混合 Mamba/注意力前缀缓存机制，并提升了跨 GPU 配置下的卸载鲁棒性。重点工作包括修复混合模型中本地命中不一致的问题 (#78652)，增强面向代理工作负载的 CPU 层准入逻辑 (#77510)，以及解决在结合 LoRA 与卸载组大小时引发的高严重性崩溃问题 (#78469)。

---

### **2. 发布与破坏性变更**  
过去 24 小时内无报告。

---

### **3. 新模型与硬件支持**  
- **混合 Mamba + 注意力模型**：对 `mamba_cache_mode="align"` 提供增强支持，改进块对齐与滑动窗口处理，现可在卸载和前缀重用场景下更稳定运行。
- **ROCm (AMD)**：已修复 RDNA 架构上 DeepSeek-V4.1 解码的问题 (#78650)；正在推进 UMBP 可观测性及 MoE 内核兼容性工作。
- **NixlConnector 集成**：通过 NIXL 库向完全的 PD 解耦迈进，包括改进负载规划与跨节点哈希校验 (#78062)。
- **量化格式**：扩展了在无 AMX 系统上对 MXFP4 MoE 的 CPU 回退支持 (#61346)；修复非 AMX 系统上的 BF16 回退路径问题。

> 🔗 [PR #78650](https://github.com/vllm-project/vllm/pull/78650) | [PR #61346](https://github.com/vllm-project/vllm/pull/61346)

---

### **4. 性能与优化**  
- **批处理不变性与确定性**：正在开发批处理无关推理 (#27433)，以消除大规模服务中的非确定性行为；目前正追踪最终优化阶段。
- **零开销卸载**：目标是实现空闲 `OffloadingConnector` 的亚微秒级开销 (#77160)；近期 PR 提升了负载计划重新提交的效率 (#77510)。
- **自适应准入与背压**：基于 RFC 设计 (#76227, #60000)，可根据工作负载模式智能决定层级准入，减少代理流中的无效驱逐。
- **内核级优化**：  
  - 为小批量 FlashInfer 添加 GenPhase 工作空间 (#71994)  
  - 将 HiSparse 注意力后端与 KV 居住决策解耦 (#77100)  
  - 在 Rubin（SM107）上将共享专家融合进 MegaMoE 内核 (#75612)

> 🔗 [Issue #27433](https://github.com/vllm-project/vllm/issues/27433) | [PR #77510](https://github.com/vllm-project/vllm/pull/77510)

---

### **5. 稳定性与回归问题**  
- **严重崩溃**：启用 `--enable-lora` 并设置 `--offload-group-size` 时，在启动阶段 `_lora_expand` 处发生非法内存访问 (#78469)。  
  ➤ *待修复* — 正在推进针对卸载上下文权重预取的 PR。
- **前缀缓存损坏**：OffloadingConnector 存储已释放的 R-SWA 块，导致无效状态重用 (#72341)。  
  ➤ *进行中*：PR #77998 与 #77100 旨在稳定块生命周期管理。
- **设备能力误读**：NVML 在多 GPU 环境中从 GPU 0 读取设备能力，而非当前活跃模型所用的 GPU (#74359)。  
  ➤ *影响*：可能导致异构机器上错误的内核选择或运行时失败。

> 🔗 [Issue #78469](https://github.com/vllm-project/vllm/issues/78469) | [Issue #72341](https://github.com/vllm-project/vllm/issues/72341) | [Issue #74359](https://github.com/vllm-project/vllm/issues/74359)

---

### **6. 对应用开发者的意义**  
- **代理与多轮应用**：预期对 KV 缓存生命周期与准入策略有更精细控制。使用 `kv_hints` 与 `prefix_cache_retention_interval=0` 可优化长会话中的重用。
- **混合模型（Mamba + 注意力）**：前缀缓存现更安全高效，但若吞吐是关键且无缓存命中，避免使用 `align` 模式（参见 #60008）。
- **解耦服务（PD 分离）**：随着 NixlConnector 与 MooncakeTransferEngine 成熟，可期待基于 RDMA/TCP/Ascend 在集群间实现低延迟、可扩展部署。
- **生产就绪建议**：始终使用特定模型 + 量化组合验证卸载行为；在 #78469 修复前，需警惕 LoRA + 卸载导致的崩溃。

> 📌 技巧提示：如需低延迟、高吞吐推理流水线，可尝试 `VLLM_USE_RUST_FRONTEND=1`（仍为实验性功能，详见 #44280）。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-29**

---

### **1. 今日重点**  
SGLang 项目在多 GPU、分离式推理优化方面持续推进，重点聚焦于 AMD ROCm（gfx950）的性能与稳定性提升。关键 PR 包括针对 MI355X 的 DeepSeek-V4.1 Flash 的内核级优化，修复混合分块调度下的 HiCache 预取准入与内存损坏问题，并大力推动与 vLLM 统一 KV 缓存事件模式对齐。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布，亦无破坏性 API/配置变更。项目仍专注于内部稳定性及功能集成，为 2027 年 Q1 规划做准备。

---

### **3. 新模型与硬件支持**  
- **AMD ROCm (gfx950)**：通过 PR #60417、#61186、#60418、#62297 及 #62626 积极优化 `DeepSeek-V4.1-Flash` 与 `Qwen3.8-27B-Quark-AWQ-MXFP4`，目标包括 MXFP8 量化融合、wave32 内核构建以及改进 JIT 内核兼容性。  
- **NPU (Ascend arch22)**：PR #62263 修复了 BF16 MegaMoE 权重格式不匹配问题，实现正确图捕获与 MoE 分发。  
- **混合存储后端**：PR #62650 通过 SRT 插件新增对树外 KV 传输后端的支持，实现灵活的 PD 分离集成（如 NIXL、Mooncake）。  
- **模型格式**：继续支持 `GGUF`、`AWQ`、`MXFP4`、`NVFP4` 与 `FP8` 格式，覆盖 NVIDIA 与 AMD 平台。

> 🔗 [PR #62297](https://github.com/sgl-project/sglang/pull/62297) – gfx1250 wave32 内核构建修复  
> 🔗 [PR #62650](https://github.com/sgl-project/sglang/pull/62650) – SRT 插件对 PD 传输后端的可扩展性支持

---

### **4. 性能与优化**  
- **AMD (gfx950)**：  
  - PR #60417：将 MXFP8 量化融合至注意力与 `wo_a` BMM → 减少冗余的 HBM 读写。  
  - PR #61186：直接从 `wo_a` BMM 输出 `wo_b` MXFP8 输入 → 消除中间 bf16 写入。  
  - PR #60418：将 `q_norm` + `K norm-rope-store` 融合为单次启动 → 降低每 token 延迟。  
- **NVIDIA (SM120)**：PR #62407 引入批处理稀疏解码中的 FP4 KV 池就地读取 → 提升带宽效率。  
- **内存效率**：PR #62707 在 MambaPoolHost 零拷贝中强制页面粒度步长对齐 → 防止 NIXL 后端内存损坏。  
- **流水线并行**：RFC #61394 提出对 PP 预填充阶段进行循环展开，以改善层级别负载均衡。

> 🔗 [PR #60417](https://github.com/sgl-project/sglang/pull/60417) – gfx950 上的 MXFP8 融合  
> 🔗 [PR #62407](https://github.com/sgl-project/sglang/pull/62407) – SM120 上的就地 FP4 KV 读取

---

### **5. 稳定性与回归问题**  
当前影响稳定性的主要问题：

1. **严重崩溃**：在 GB300 上使用 `GLM-5.4-NVFP4` 时，若启用解码 CUDA Graph，需开启 `--disable-decode-cuda-graph` 才能避免输出乱码（#61988）。*修复待定。*  
2. **调度器崩溃**：启用 `--enable-mixed-chunk` 时，因 KV 缓存满导致回退 `logprobs` 请求会触发断言失败（#61889）。*高危；亟需修复。*  
3. **KV 缓存损坏**：默认预填充 CUDA 图捕获 FalconH1 Mamba2 层时未使用 `@eager_on_graph`，导致 `NaN` logprobs 与 100% 输出损坏（#58646）。*立即修复优先级。*  
4. **HiCache 内存泄漏**：共享内存清理工作线程在特征降级失败时放弃已排队的删除操作（#61904）。*中等风险。*  
5. **流式响应缺陷**：`/v1/completions` 流式响应可能将一个提示的 ID 与另一个提示路由的专家配对（#62105）。*数据完整性担忧。*

> 🔗 [Issue #61988](https://github.com/sgl-project/sglang/issues/61988) – GLM-5.4 解码乱码  
> 🔗 [Issue #61889](https://github.com/sgl-project/sglang/issues/61889) – 混合分块 logprobs 回退崩溃  
> 🔗 [Issue #58646](https://github.com/sgl-project/sglang/issues/58646) – FalconH1 Mamba2 CUDA 图损坏

---

### **6. 对应用开发者的影响**  
- **生产部署**：在 #61988 修复前，请避免在 `GLM-5.4-NVFP4` 上使用 `--decode-cuda-graph`，可临时采用 `--disable-decode-cuda-graph` 作为规避方案。  
- **多 GPU / 分离式服务**：优先使用 `--hicache-storage-backend` 搭配 L3 感知后端（如 Mooncake 或 NIXL）；确保 `--kv-cache-sharding` 与兼容的存储后端配合使用（参见 PR #50650）。  
- **AMD 用户**：通过近期 PR，MI355X 上运行 DeepSeek-V4.1 与 Qwen3.8-27B 可获得显著吞吐提升；请使用 `--quantization mxfp8` 进行验证。  
- **智能体开发者**：若请求 `logprobs`，请谨慎使用 `mixed-chunk` 模式；建议在 #61889 修复前临时禁用该功能。  
- **可扩展性**：利用新推出的 SRT 插件系统（#62650），接入自定义 PD 传输后端，适用于云规模部署。

> 📌 小贴士：关注 CI 不稳定性问题（#42752、#17050）——频繁测试失败可能影响发布周期中的部署信心。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **1. 今日亮点**  
`llama.cpp` 的最新更新聚焦于在多个后端上稳定长上下文推理，尤其解决了 Intel 和 AMD GPU 上的 Flash Attention 问题。关键改进包括修复 K-shift 中 RoPE 幅度缩放问题、新增对 MiniCPM-o 5.5（文本 + 视觉）的支持，以及通过磁盘背靠主机内存的 MoE 缓存增强功能——这对在内存受限系统上运行大型模型至关重要。

---

### **2. 发布与破坏性变更**  
- **b13792**：修复 Intel GPU 上上下文 ≥2048 时的 Flash Attention 问题 ([#36129](https://github.com/ggml-org/llama.cpp/pull/36129)) —— 对 Intel Arc GPU 上实现稳定长上下文生成至关重要。  
- **b13789**：修正了 K-shift 中 RoPE 幅度因子被重复应用的问题，防止注意力键出现指数级缩放错误 ([#36012](https://github.com/ggml-org/llama.cpp/pull/36012))。  
- **b13762**：新增对 **MiniCPM-o 5.5** 的原生支持，通过 GGUF 转换包含文本和视觉编码器 ([#35686](https://github.com/ggml-org/llama.cpp/pull/35686))。  
- **b13758**：引入 `--moe-cache-host-mib` 选项，启用基于磁盘的 MoE 缓存存储于主机内存，即使内存不足也能实现模型规模的 MoE 推理 ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248))。

> ⚠️ **迁移提示**：从旧版本升级的用户需使用更新后的转换器重新转换或下载 MiniCPM-o 5.5 GGUF 模型。基于磁盘的 MoE 缓存需通过 `--moe-cache-host-mib` 显式启用。

---

### **3. 新模型与硬件支持**  
- ✅ **模型**：  
  - **MiniCPM-o 5.5**（文本 + 视觉）现可通过 GGUF 转换完全支持 ([#35686](https://github.com/ggml-org/llama.cpp/pull/35686))。  
  - 通过新 `bitnet.hidden_activation` 处理方式新增 **BitNet b1.58 2B4T** ([#36177](https://github.com/ggml-org/llama.cpp/pull/36177))。

- ✅ **后端与架构**：  
  - **Hexagon HMX**：现支持置换二进制操作（`src0/dst`），并修复 Qwen2.5-Coder-3B Q4_0 输出正确性问题 ([#35758](https://github.com/ggml-org/llama.cpp/pull/35758), [#36109](https://github.com/ggml-org/llama.cpp/issues/36109))。  
  - **Vulkan (Turnip Adreno 6xx)**：修复 8 位存储访问着色器问题；现在正确遵守 `storageBuffer8BitAccess` 检查 ([#35219](https://github.com/ggml-org/llama.cpp/issues/35219))。  
  - **Ascend NPU (CANN 9.3)**：修复 RMSNorm rstd 张量形状不匹配导致的运行时崩溃问题 ([#36173](https://github.com/ggml-org/llama.cpp/pull/36173))。  
  - **HGGC (自托管 CI)**：新增专门用于 HGGC 后端测试的 CI 工作流 ([#36176](https://github.com/ggml-org/llama.cpp/pull/36176))。

- ✅ **量化格式**：  
  - Vulkan 后端现原生支持 **PTQ1_0** 矩阵乘法（此前依赖 CPU 回退）([#34758](https://github.com/ggml-org/llama.cpp/pull/34758))。  
  - CUDA 现在对 MMVQ/MMQ 中的 MXFP4 使用对齐 32 位加载，提升性能并避免未对齐问题 ([#36172](https://github.com/ggml-org/llama.cpp/pull/36172))。

---

### **4. 性能与优化**  
- 🚀 **Flash Attention (CUDA/HIP)**：  
  - SM100 调优现在在 GQA=4 且填充 KV 行数 ≥8192 时优先使用 MMA 而非通用核函数，显著提升解码吞吐量 ([#35713](https://github.com/ggml-org/llama.cpp/pull/35713))。  
  - SpacemiT IME2 加速在 A100（VLEN=1024）上提升预填充/解码速度；支持最大头大小 256 ([#32194](https://github.com/ggml-org/llama.cpp/pull/32194))。

- 📈 **内核优化**：  
  - **Vulkan**：通过更宽的 32 位及 vec4 读取加速 `q5_K` 反量化矩阵向量加载 —— 在 RX 580 上提速 **17–28%**；Qwen3.5-4B Q5_K_M 实现 **46.9 t/s vs. 41.8 t/s** ([#35586](https://github.com/ggml-org/llama.cpp/pull/35586))。  
  - **Metal**：在 `fa_vec` 解码中将 GQA 查询头折叠进 Q 循环，解决 Apple9 F16 速度下降问题 ([#35490](https://github.com/ggml-org/llama.cpp/pull/35490))。  
  - **MoE**：CUDA 管道量化 MoE MMQ 提升稀疏专家计算利用率 ([#34310](https://github.com/ggml-org/llama.cpp/pull/34310))。

- 💾 **内存效率**：  
  - 基于磁盘的 MoE 缓存使内存有限的系统也能运行完整 MoE 模型 ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248))。  
  - 直接 I/O 专家可直接读入 Apple Silicon 上的 Metal 缓存槽，跳过 CPU 缓冲区拷贝 ([#36132](https://github.com/ggml-org/llama.cpp/pull/36132))。

---

### **5. 稳定性与回归**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|------|--------|-------|
| 🔴 高 | **Vulkan：`vk::Queue::submit` 后设备丢失**（AMD RX 7900 XTX） | 开放 (#30010, 28 条评论) | 尚无修复 |
| 🔴 高 | **CUDA：draft-MTP 深度 ≥2 时非法内存访问**（Qwen4-35B-A3B） | 开放 (#33673, 23 条评论) | 正在处理 |
| 🔴 高 | **Vulkan：Radeon 680M 上全为 NaN logits**（整数点积禁用时） | 开放 (#31509, 11 条评论) | 临时方案：禁用整数点积 |
| 🟡 中等 | **gfx1201（RDNA4）上 Flash Attention 数据损坏** —— 长上下文立即结束 | 开放 (#30884, 10 条评论) | 需要针对 GPU 的内核补丁 |
| 🟡 中等 | **Turnip Adreno 6xx 上结果错误**，因缺少 `storageBuffer8BitAccess` 检查 | 开放 (#35219, 10 条评论) | 修复 PR 已合并至 #35219 |
| 🟢 低 | **统一二进制的 `--bash-completion` 不正确** | 开放 (#33083, 4 条评论) | 微小用户体验问题 |

> ❗ **重要提醒**：多个高严重性 Vulkan/CUDA 问题影响 AMD、Intel 及移动 GPU 上的生产推理稳定性。在补丁发布前，请勿在 RDNA4 / Intel Arc 上使用 `--flash-attn`。

---

### **6. 对应用开发者的意义**  
- **构建稳健的长上下文应用**：在低内存系统上运行大 MoE 模型时，使用 `--moe-cache-host-mib` 与 `--swa-full`。启用 `--cache-idle-slots` 以在空闲期保留提示状态。  
- **规避 GPU 特定回归**：除非已打补丁，否则不要在 AMD RDNA4（gfx1201）或 Intel Arc B 系列上使用 `--flash-attn`。作为临时方案，禁用协同矩阵路径（`GGML_VK_DISABLE_COOPMAT`）。  
- **利用新模型**：通过 GGUF 格式将 **MiniCPM-o 5.5**（视觉 + 文本）与 **BitNet b1.58 2B4T** 集成至边缘 AI 流程。  
- **优化性能**：在 iGPU 上使用 `--moe-cache-fit` 避免内存抖动。在 Vulkan 上优先选择 PTQ1_0 并确保驱动支持 8 位存储。  
- **监控构建可靠性**：`HGGC`、`ZenDNN` 与 `OpenCL` 后端现已纳入 CI —— 预期验证频率更高，静默失败更少。

> 📌 **实用技巧**：对于需要多轮对话一致性的智能体，避免会话中途切换 LoRA —— 可能丢弃缓存提示 ([#32123](https://github.com/ggml-org/llama.cpp/issues/32123))。谨慎使用控制向量；它们会保留在 KV 缓存中，可能意外改变聊天历史。  

*摘要生成时间：2026-12-29 | 来源：[github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-29**

---

### **1. 今日亮点**  
Ollama 项目持续在各类硬件上优先保障稳定性与性能，针对 AMD GPU 的 Vulkan 崩溃问题（议题 #18557）进行了关键修复，并通过移除 `rocSOLVER` 显著减小了 ROCm 包体积（PR #21028）。主要改进包括默认启用动态上下文大小调整（PR #20883）、通过语法约束增强工具调用处理能力（PR #20239），以及在 OpenClaw 集成中优化模型能力降级机制（PR #21029）。

---

### **2. 版本发布与破坏性变更**  
*过去 24 小时内无新版本发布。*  
但正在进行的变更已影响行为：
- **动态上下文分配**：模型现在默认使用可容纳于内存中的最大上下文（PR #20883），可能改变此前被限制在 4k/32k 的模型的推理行为。
- **代理客户端协议（ACP）**：新增对 `ollama run -x --acp` 的支持（PR #20815），实现与编辑器的直接集成（如 Zed）。
- **OpenAI 使用报告**：负值的 `reasoning_tokens` 现在将被拒绝（PR #21025），提升与规范的合规性。

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20815](https://github.com/ollama/ollama/pull/20815) | [PR #21025](https://github.com/ollama/ollama/pull/21025)

---

### **3. 新模型与硬件支持**  
- **ROCm GPU 优化**：移除未使用的 `rocSOLVER` 库后，Linux ROCm 包体积已缩减至 **319 MiB**（原为 1,039 MiB）（PR #21028）。
- **CUDA 内核分发方式**：CUDA 内核现以 **机器码** 形式分发（非 PTX），Linux x64 下下载量减少 **343 MB**，Windows 下减少 **287 MB**，RTX 4060 Ti 的首次加载启动时间从 50 秒缩短至约 20 秒。
- **新模型功能支持**：  
  - `nemochonk` 现在同时支持 GGUF 与 MLX 格式的图像输入（PR #21015）。  
  - 通过回退至 `/api/show` 接口，提升了 OpenClaw 集成中视觉模型的兼容性（PR #21029）。
- **硬件感知推荐**：功能请求 (#14771, #19809) 强调需在 CLI 中提供基于显存/内存可用性的模型选择指导。

> 🔗 [PR #21028](https://github.com/ollama/ollama/pull/21028) | [PR #21027](https://github.com/ollama/ollama/pull/21027) | [PR #21015](https://github.com/ollama/ollama/pull/21015) | [PR #21029](https://github.com/ollama/ollama/pull/21029)

---

### **4. 性能与优化**  
- **冷加载时间退化**：大型 MoE 模型（81 GB Qwen3.5:122b-a10b）在 v0.40.19 到 v0.40.21 间出现 **约 2 倍** 的冷加载延迟（问题 #20219），尽管硬件和磁盘未变，耗时从 ~20–29 秒上升至 ~50–51 秒。
- **渲染器性能**：`ollama run -x` 现采用 **行差分渲染器**，将关键显示延迟从 **6–11ms 降低至 0.2ms**，且缩放时无行重复现象（PR #20987）。
- **内存效率**：流式工具参数解析避免冗余 JSON 复制（PR #21026），将解析器内存使用从 64 KiB 参数分 16 字节块传输时的 ~145 MB 降至更低。
- **WebP → PNG 转码**：有损 WebP 图像现在直接编码为 **8 位 PNG** 至 `RGBA`，跳过低效的 YCbCr → PNG 路径（PR #20901）。

> 🔗 [Issue #20219](https://github.com/ollama/ollama/issues/20219) | [PR #20987](https://github.com/ollama/ollama/pull/20987) | [PR #21026](https://github.com/ollama/ollama/pull/21026) | [PR #20901](https://github.com/ollama/ollama/pull/20901)

---

### **5. 稳定性与回归问题**  
**严重问题**：
- **AMD GPU 上的 Vulkan 崩溃**：在 Vulkan 后端加载任意模型时发生访问违规（`0xc0000005`），即使启用 CPU 回退也无效（问题 #18557, #18494）。目前尚无修复 PR。
- **双 GPU 后端冲突**：当同时存在 NVIDIA 与 AMD GPU 时，Ollama **始终优先使用 NVIDIA**，忽略 ROCm 后端，导致性能未达最优（问题 #20989）。
- **静默数据损坏**：加载时未验证模型 blob 完整性；损坏的 blob 会静默产生错误输出（问题 #20349）。此为高风险数据完整性问题。

**中等严重度**：
- **模型驱逐漏洞**：并发加载模型时，释放的显存未被识别，导致 `keep_alive: -1` 模型被提前驱逐（问题 #20961）。
- **思考循环失败**：`gemma4:12b` 在部分 GSM8K 问题上无法终止推理，即使设置 `max_tokens: 8192` 仍返回空 `content`（问题 #19967）。
- **XML 语法错误**：模型输出中未转义的 `<`/`>` 导致 XML 解析失败（问题 #15574）。

> 🔗 [Issue #18557](https://github.com/ollama/ollama/issues/18557) | [Issue #20989](https://github.com/ollama/ollama/issues/20989) | [Issue #20349](https://github.com/ollama/ollama/issues/20349) | [Issue #20961](https://github.com/ollama/ollama/issues/20961) | [Issue #19967](https://github.com/ollama/ollama/issues/19967)

---

### **6. 对应用开发者的启示**  
- **在解决 #18557 前避免在 AMD 上使用 Vulkan** — 生产环境请改用 CPU 或 CUDA。
- **双 GPU 环境需谨慎规划**：若同时使用 NVIDIA 与 AMD GPU，务必通过环境变量（`OLLAMA_CUDA_VISIBLE_DEVICES`, `HIP_VISIBLE_DEVICES`）显式启用 ROCm。
- **严格验证模型输入/输出**：因存在静默 blob 损坏问题（#20349），建议实施校验和验证或使用可信来源（如 `ollama pull --verify`）。
- **利用新支持的 ACP 功能**：通过 `ollama run -x --acp` 将 Ollama 集成至 Zed 等编辑器，实现基于代理的编码工作流。
- **监控上下文行为变化**：启用动态上下文大小调整（PR #20883）后，除非内存压力迫使卸载其他模型，否则预期上下文上限更高。
- **优先使用 `--acp` 与 `--grammar`**：对于结构化输出（如工具调用），推荐使用 `--grammar`（PR #20239）而非手动解析，以减少幻觉。

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20239](https://github.com/ollama/ollama/pull/20239) | [PR #20815](https://github.com/ollama/ollama/pull/20815)

---  
*摘要生成时间：2026-12-29 | 来源：github.com/ollama/ollama*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 摘要 – 2026-12-29**

---

### **1. 今日亮点**  
LiteLLM 代理在企业级可观测性与安全方面持续增强，新增符合 OCSF 标准的审计日志功能，涵盖认证失败、护栏拦截及速率限制拒绝事件（问题 #60995）。关键修复解决了 Azure/Grok 成本计费中的高危问题（问题 #62012）、流式传输中 Presidio PII 数据恢复异常（问题 #49638），以及因过度配置序列化导致 MCP 网关性能下降的回归问题（问题 #59176）。团队还已将关键安全补丁回滚至 `rc/1.117.0` 分支，包括桥接响应请求中凭据清理（PRs #62234, #62226）。

---

### **2. 版本发布与破坏性变更**  
过去 24 小时内未发布新版本。但**关键的安全与稳定性修复正在回滚至 `rc/1.117.0`**，包括：  
- 移除 Responses 桥接调用请求体中的 Azure Entra 令牌（PR #62234, #62226）  
- 修复模型密钥在更新过程中泄露的问题（PR #62233）  
- 正确处理并行请求限流器中的零速率限制情况（PR #61985）  

> 🔗 [PR #62234](https://github.com/BerriAI/litellm/pull/62234) | [PR #62233](https://github.com/BerriAI/litellm/pull/62233)

---

### **3. 新模型与硬件支持**  
- **CoreThink Inference** 已作为原生 OpenAI 兼容服务提供商加入（PR #62232）——支持通过单一 API 密钥调用多家厂商的模型。  
- **Maple Proxy** 现已支持为 OpenAI 兼容端点（问题 #58962），可在 Maple 安全飞地内实现加密、安全的本地推理。  

> 🔗 [PR #62232](https://github.com/BerriAI/litellm/pull/62232) | [问题 #58962](https://github.com/BerriAI/litellm/issues/58962)

---

### **4. 性能与优化**  
- **MCP 网关性能回归**：自 v1.113.5 版本以来，由于 `/mcp` 调用中对服务器配置进行过度深度复制与重序列化，出现严重性能下降（问题 #59176）。性能分析显示，当 MCP 服务器数量超过 30 个时，CPU 使用率翻倍。  
- **ARM64 镜像修复**：此前 `arm64` Docker 镜像错误包含 `amd64` 可执行文件的问题已解决（问题 #47887），修复了 Apple M4 及其他 ARM Linux 系统上的 `exec format error` 错误。  

> 🔗 [问题 #59176](https://github.com/BerriAI/litellm/issues/59176) | [问题 #47887](https://github.com/BerriAI/litellm/issues/47887)

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|------|----------|
| ⚠️ 高 | #62012 | Azure Grok 错误计算推理令牌，将其置于 `completion_tokens` 外 | ✅ PR 待合并 |
| ⚠️ 高 | #59176 | MCP 网关随服务器数量增加产生严重 CPU 负载 | ✅ PR 审查中 |
| ⚠️ 高 | #49638 | 流式传输（`stream=true`）时 Presidio PII 掩码失效，输出无法恢复 | ✅ PR 审查中 |
| ⚠️ 中 | #60995 | 审计日志缺失 OCSF 安全日志事件 | ✅ 功能开发中 |
| ⚠️ 中 | #62032 | SQS 日志器在发送失败时因过早移除队列而丢失日志 | ✅ 补丁已合并 |
| ⚠️ 低 | #59769 | 升级至 v1.114.1 后出现严重延迟/性能下降 | ❌ 建议回滚 |

> 🔗 [问题 #62012](https://github.com/BerriAI/litellm/issues/62012) | [问题 #59176](https://github.com/BerriAI/litellm/issues/59176) | [问题 #49638](https://github.com/BerriAI/litellm/issues/49638)

---

### **6. 对应用开发者的影响**  
- **安全与合规**：如需对接 Splunk、Sentinel 或 SIEM 系统，请启用 OCSF 日志功能（问题 #60995）——确保审计日志包含护栏命中和认证失败事件。  
- **避免费用错误**：使用 `azure/grok-4.6` 时需谨慎——当前行为会过度计费推理令牌；请密切监控使用情况，直至修复上线。  
- **流式传输下的 PII 处理**：若结合 Presidio 护栏使用 `output_parse_pii: true` 和 `stream=True`，可能出现部分 PII 无法正确还原的情况——生产环境应避免依赖此功能，直到 #49638 修复。  
- **多团队访问**：建议使用跨团队的 JWT —— 当前模型可见性已包含用户所属的所有团队（PR #57950）。  
- **ARM64 部署**：升级至最新稳定镜像，以避免 Apple Silicon 与 ARM 服务器上的二进制兼容性错误。  

> 🔗 [PR #57950](https://github.com/BerriAI/litellm/pull/57950) | [问题 #49638](https://github.com/BerriAI/litellm/issues/49638)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-29**

#### **1. 今日亮点**  
v0.1.943-beta 版本通过将图像、视频和音频统一至单一 Studio 环境，并配备增强的编辑与生成工具，重新定义了 Unsloth 的创作能力。关键性能提升包括：A100 上推理速度最高提升 1.4×，T4 GPU 上首令牌延迟降低；核心稳定性修复解决了代理工具调用和模型加载中的严重回归问题。

#### **2. 发布与破坏性变更**  
- **v0.1.943-beta**：引入统一创意工作室，支持图像、视频和音频工作流，具备持久化编辑功能与全新 UI 设计。  
  🔗 [发布说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.943-beta)  
- **破坏性变更**：使用填充批处理时，`SFTConfig.pad_to_multiple_of` 将被静默忽略（已跟踪于 #19567）。用户需相应调整训练批处理逻辑。  
  🔗 [问题 #19567](https://github.com/unslothai/unsloth/issues/19567)

#### **3. 新模型与硬件支持**  
- 通过本地文件加载方式，无需 Hugging Face 轮询，新增对 **Qwen-Image-2.1 int8 GGUF** 的支持（PR #27912）。  
- 音频模型的实验性 GPU 索引（如 `gpu:0`、`cuda:1` 等）现已在 Studio 中可用。  
  🔗 [PR #26312](https://github.com/unslothai/unsloth/pull/26312)  
- 根据请求，为 Ubuntu（DGX Spark）上的 audio.cpp 添加了 ARM64 CUDA 支持（PR #25992）。  
  🔗 [问题 #25992](https://github.com/unslothai/unsloth/issues/25992)

#### **4. 性能与优化**  
- **无需 bitsandbytes 的 4-bit 推理**：A100 上吞吐量最高提升 **1.4×**，特斯拉 T4 上首令牌延迟更快（100 令牌提示词从约 100ms 降至约 70ms）。  
  🔗 [PR #27918](https://github.com/unslothai/unsloth/pull/27918)  
- LoRA 训练启动提前 **1–5 秒**；启用 dropout 的层因优化梯度检查点，训练速度提升 **4–6%**。  
  🔗 [PR #27922](https://github.com/unslothai/unsloth/pull/27922)  
- RoPE 嵌入表现正确处理步长布局（如转置或切片缓存），防止隐式错误。  
  🔗 [PR #27923](https://github.com/unslothai/unsloth/pull/27923)

#### **5. 稳定性与回归问题**  
- **严重**：RTX 3060 在更新后（2025-11-12）出现严重性能下降（从 70t/s 降至 20t/s）。已在 #22937 报告，暂无修复 PR。  
  🔗 [问题 #22937](https://github.com/unslothai/unsloth/issues/22937)  
- **高严重性**：最新更新后，Muse Glimmer 1.5 4q 在 Tesla P100 上生成令牌数下降 **50%**。  
  🔗 [问题 #27884](https://github.com/unslothai/unsloth/issues/27884)  
- **间歇性失败**：多轮代理工具调用期间出现“与自定义/vllm 通信错误”（Windows，Basalt 后端）。  
  🔗 [问题 #27193](https://github.com/unslothai/unsloth/issues/27193)  
- **桌面应用卡顿**：启动画面冻结（Ubuntu + WebKit），以及长时间对话中 **CPU 占用率高达 ~100%**。  
  🔗 [问题 #24580](https://github.com/unslothai/unsloth/issues/24580)，[问题 #27739](https://github.com/unslothai/unsloth/issues/27739)

#### **6. 对应用开发者的启示**  
- **代理系统**：注意工具调用时机缺陷（如 #26651），快速确认可能导致卡死——建议实现客户端重试逻辑。  
- **模型管理**：使用 `--load-from-disk` 或本地路径以避免 Hugging Face 轮询延迟（PR #27912）。  
- **资源控制**：尽早实施令牌限制——用户正请求通用限流器（#27257），以应对失控代理风险。  
- **跨平台部署**：确保 Windows 构建已签名（修复 #22805）；可考虑通过 FlatPark 使用 Flatpak 打包（PR #27403）。  
- **长期项目**：若性能下降，请避免合并 LoRA（参见 #19834）；优先采用运行时动态适配方案。  

*数据来源：github.com/unslothai/unsloth | 生成时间：2026-12-29*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*