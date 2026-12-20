# AI 基础设施日报 2026-12-20

> 生成时间: 2026-12-20 01:23 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-20**

---

### **1. 生态概览**  
2026年末，AI推理基础设施领域呈现出高性能服务引擎、优化的本地运行时与智能大模型网关之间快速融合的趋势。各项目正日益聚焦异构硬件支持——尤其是AMD ROCm、Intel XPU和NVIDIA Blackwell——同时不断突破长上下文推理、MoE可扩展性及推测解码的边界。一种明确的**面向代理原生设计**趋势正在显现，工具兼容性、内存效率与安全部署模式已成为不可妥协的核心要求。生态系统已超越单纯的吞吐量比拼：稳定性、可复现性以及跨供应商兼容性如今成为竞争的关键优势。

---

### **2. 活动对比**

| 项目        | 开放问题数（↑） | 合并的PR数（↑） | 发布状态       | 备注 |
|-------------|------------------|------------------|----------------|------|
| **vLLM**    | 78（↑3）         | 12（↑4）         | v0.36.0rc1.dev288 | 稳定候选版；关键修复包括KV缓存卸载与ROCm支持 |
| **SGLang**  | 95（↑5）         | 8（↑3）          | 无新版本发布   | CI不稳定性影响流水线可靠性 |
| **llama.cpp** | 112（↑6）        | 14（↑5）         | b13526+ 构建   | 回归问题较多；含CUDA/Vulkan优化 |
| **Ollama**  | 89（↑2）         | 6（↑2）          | v0.40.25（补丁） | 侧重稳定性；修复Windows/AMD问题 |
| **LiteLLM** | 107（↑8）        | 7（↑3）          | v1.114.2（关键修复） | 工具翻译错误已修复；云代理发现范围扩大 |
| **Unsloth** | 102（↑4）        | 11（↑6）         | v0.1.939-beta（测试版） | 新模型大量加入；存在AMD稳定性问题 |

> *趋势*：**llama.cpp** 与 **Unsloth** 展现出最高开发速度，主要由底层内核优化与新模型集成驱动。**LiteLLM** 在功能完整性方面领先，完成了多供应商工具链的关键修复。

---

### **3. 模型支持竞赛**

| 新模型 / 架构                     | 支持项目                 | 核心优势 |
|----------------------------------|--------------------------|----------|
| **Mistral 5 NemoChonk Nano (95B MoE)** | ✅ Unsloth, vLLM, SGLang | 主流基础设施栈中首个完整支持MoE的实现；动态专家选择 |
| **Qwen3.8-Flash-Next (gfx950)**      | ✅ vLLM（ROCm）、SGLang（Blackwell） | 针对MI355X/B200的FP8/MoE优化 |
| **Meta Muse Glimmer 1.5 (30B, 1M+ 上下文)** | ✅ Unsloth, Ollama（MLX） | 适用于长上下文代理工作负载；经MLX优化 |
| **Muse Spark Open (Intel Arc)**       | ✅ vLLM, Unsloth            | 早期采用Intel XPU；GPU加速推理 |
| **gemma4:31b (ROCm)**                | ✅ Ollama, SGLang, vLLM      | 广泛覆盖AMD ROCm；但稳定性仍存在问题 |

> **赢家**：**Unsloth** 在**新模型接入**上领先，率先支持 **NemoChonk Nano** 和 **Muse Glimmer 1.5**。**vLLM** 与 **SGLang** 在**硬件多样性**方面领先，具备强大的ROCm、Blackwell与Intel XPU支持能力。

---

### **4. 性能前沿**

| 优化方向              | 领先项目                     | 关键进展 |
|------------------------|-------------------------------|----------|
| **KV缓存与卸载**       | vLLM, SGLang                  | 分层存储一致性（vLLM #75905）、异步固定重用（vLLM #75909）、SWA重计算（SGLang #43009） |
| **推测解码**           | vLLM（PR #64033）、SGLang（#59043） | DSpark内核融合（约减少100倍开销）、支持流水线并行 |
| **量化与内存管理**     | llama.cpp（E8G2）、vLLM（FP8 LoRA）、SGLang（FP8投影） | 超低比特量化（E8G2）、自适应验证修复 |
| **内核级效率**         | llama.cpp（CUDA/Vulkan）、vLLM（Python批处理） | 寄存器压力降低（RTX 5090）、融合MoE内核（Vulkan） |
| **分布式服务**         | LiteLLM（代理发现）、SGLang（EPLB） | 云代理匹配、副本安全扫描、零拷贝VAE |

> **核心趋势**：**MoE与推测解码**已成为性能差异化的关键。**内核融合**与**内存复用**主导底层优化。

---

### **5. 层级定位**

| 项目        | 主要层级               | 差异化优势 |
|-------------|------------------------|------------|
| **vLLM**    | 高吞吐推理引擎         | 专为规模化优化：批处理logprob解码、高效KV缓存、多后端支持 |
| **SGLang**  | 分布式推理框架         | 流水线并行推测解码、扩散服务、混合路由 |
| **llama.cpp** | 本地运行时与内核优化器 | 低级别GPU/CPU内核调优、超轻量量化格式（E8G2）、跨平台可移植性 |
| **Ollama**  | 面向开发者的网关 + 运行时 | 用户友好的CLI、MLX/ROCm集成、只读模式、代理工作流工具 |
| **LiteLLM** | 多供应商大模型网关与代理 | 无缝提供商转换（OpenAI ↔ Anthropic）、云代理发现、MCP服务器管理 |
| **Unsloth** | 以代理为核心的本地运行时 | 预集成模型（Muse Glimmer、NemoChonk）、工作室级用户体验、显存感知加载 |

> **战略分化**：  
> - **工程师**：vLLM、SGLang、llama.cpp → 专注性能与控制力  
> - **开发者**：Ollama、LiteLLM、Unsloth → 专注易用性、工具链与代理就绪

---

### **6. 趋势信号**

#### 🔍 **从当前活动提炼出的关键行业趋势**：
1. **面向代理原生设计已成为标准**  
   - 所有项目均优先考虑工具兼容性（LiteLLM）、上下文持久化（Ollama）与长上下文推理能力（Unsloth、vLLM）。  
   - *开发者行动建议*：在不同提供商间验证工具模式处理能力（如 `function.strict`）。

2. **异构硬件支持趋于成熟**  
   - AMD ROCm、Intel XPU与NVIDIA Blackwell已不再是实验性功能，项目现已提供生产就绪的后端。  
   - *开发者行动建议*：显式使用 `--device-type rocm`、`xpu` 或 `sm100`；避免依赖回退机制。

3. **MoE模型已成主流**  
   - NemoChonk Nano与Qwen4-MoE已在vLLM、SGLang、Unsloth与Ollama中获得支持，动态专家选择已上线。  
   - *开发者行动建议*：关注 `--moe-expert-cache-mib` 与显存估算缺陷（Unsloth #24607）。

4. **生产环境中稳定性优于速度**  
   - 多次回归问题（llama.cpp推测解码、Ollama前缀缓存增长）表明，部署后的性能提升正受到更严格审查。  
   - *开发者行动建议*：在稳定前避免使用测试功能；优先选择已验证版本（如Ollama的v0.40.19）。

5. **安全与控制不可妥协**  
   - `OLLAMA_READ_ONLY`、`--enable-swa-recompute` 与LiteLLM中的细粒度身份认证信号了对审计能力与最小权限访问的日益重视。  
   - *开发者行动建议*：在共享环境中强制启用只读模式；使用 `cosign verify` 验证镜像完整性。

---

### ✅ **应用开发者推荐**
- **针对代理场景**：优先选择 **Unsloth** 或 **vLLM**，确保支持MoE/NemoChonk。
- **多供应商应用**：使用 **LiteLLM v1.114.2** 实现正确的工具转换与云代理发现。
- **本地部署**：选择 **llama.cpp (b13526+)** 或 **Ollama v0.40.25** 以保障稳定性；避免在量化模型上使用推测解码。
- **生产级服务**：使用 **vLLM** 并配合 `--device-type rocm/xpu` 与 `VLLM_USE_RUST_FRONTEND=1` 提升吞吐量。

> 📌 **核心结论**：生态系统已不再受制于厂商锁定。其定义特征是**互操作性**、**代理就绪性**与**硬件无关性**——但前提是所选工具必须具备经过验证的稳定性和安全性。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-20**

---

### **1. 今日亮点**  
vLLM 项目在优化长上下文与多模态推理方面持续发力，重点推进了 Qwen3.8-Flash-Next 对 AMD ROCm 的支持，并修复了异构主机页大小下 KV 卸载的一致性问题。值得注意的是，PR #75905 解决了跨主机文件系统分层的问题（修复 #75711），而 PR #75910 通过批量处理令牌解析，提升了前端 logprob 解码性能。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
未引入新版本或破坏性 API/配置变更。项目当前处于稳定版前的预发布阶段（v0.36.0rc1.dev288）。

---

### **3. 新模型与硬件支持**  
- ✅ **AMD ROCm**：通过 PR #75802，新增对 `Mistral 5 NemoChonk Nano` 在 `gfx942`（MI300X / MI325X）上的支持。  
- ✅ **ROCm 性能优化**：针对 `Qwen3.8-Flash-Next gfx950 / MI355X`（Issue #59575）的优化工作正在进行中，重点提升 MXFP4 MoE 与 GatedDeltaNet 层性能。  
- ✅ **Intel XPU**：通过 PR #75504，新增对 Intel Arc GPU 上 `Muse Spark Open` 的支持。  
- ✅ **多模态**：增强 `mm_device_do_normalize` 支持（Issue #72871），现已默认启用，支持的视觉模型将图像归一化操作迁移至 GPU。

---

### **4. 性能与优化**  
- 🔥 **KV 卸载效率**：PR #75909 在 GPU 块等待期间复用提交锁（commit pins），减少了异步卸载流程中的冗余锁开销。  
- 🚀 **前端 logprob 解码**：PR #75910 在 Python 解渲染器中对令牌解码进行批处理，显著降低单令牌开销——对高吞吐量聊天 API 至关重要。  
- ⚙️ **分词器优化**：PR #75908 在解分词工具中缓存 `added_vocab` 与特殊标记集，减少慢速分词器（`is_fast=False`）的重复调用。  
- 📈 **GPU 内存利用率**：PR #75905 确保文件系统分层文件按有效负载大小而非主机页大小进行分配，实现跨页大小兼容性（如 GH200/GB200 与 4KiB 主机）。  
- 💡 **推测性解码**：PR #64033 提出在单个内核（DSpark）中运行 top-k Markov 走廊，每解码步骤可降低约 100 倍的内核启动开销。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 修复状态 |
|---------|-------|-------------|------------|
| 关键 | [#75711](https://github.com/vllm-project/vllm/issues/75711) | 因主机页大小不匹配（4KiB vs 64KiB），FS 分层文件在跨主机加载/删除失败 | ✅ 已在 PR #75905 中修复 |
| 高 | [#75787](https://github.com/vllm-project/vllm/issues/75787) | 多切片 FP8 LoRA 内核因硬编码转换导致 `float8_e5m2` 数据损坏 | ❌ 修复待定 |
| 中 | [#72282](https://github.com/vllm-project/vllm/issues/72282) | FlexAttention 请求 ID 在 KV 恢复后出现阻塞 | 🔍 正在处理 |
| 中 | [#75377](https://github.com/vllm-project/vllm/issues/75377) | Blackwell SM120 上热启动吞吐量下降 36–40%，尽管 KV 优化已生效 | 🔍 正在调查根本原因 |

> *注：多个问题涉及量化正确性（`#72991`, `#75787`）和分词器处理（`#64789`, `#68003`）——使用非标准分词器的开发者应验证输出结果。*

---

### **6. 对应用开发者的启示**  
- **多后端部署**：随着 ROCm 与 Intel XPU 支持的增强，vLLM 现已适用于多样化硬件栈——包括 AMD MI300X/MI325X 与 Intel Arc Pro B70。请根据需要使用 `--device-type rocm` 或 `xpu`。  
- **长上下文与卸载**：确保 `kv_cache_config` 使用 `tiered_storage` 并保持主机页大小一致；避免在共享分层中混用 4KiB 与 64KiB 系统。  
- **高吞吐量 API**：利用 `VLLM_USE_RUST_FRONTEND=1` 并启用批处理 logprob 解码（通过 PR #75910），以降低基于代理的 LLM 应用延迟。  
- **量化模型**：在 #72991 修复前，避免在 GLM-5.3 的 MTP/DFlash 上启用 `enable_adaptive_verification`。可临时使用 `--disable-adaptive-verification` 作为规避方案。  
- **前瞻性布局**：关注 RFC 如 #72875（Rust KV 缓存管理器）与 #75709（KV Connector V2），这些即将推动架构演进，实现更高并发与更低节点间通信延迟。

> 🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [vLLM PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-20**

---

### **1. 今日重点**  
SGLang 项目在高性能推理基础设施方面持续保持强劲势头，关键进展涵盖 **扩散模型服务优化**、**MoE 可扩展性提升** 以及 **多 GPU 通信优化**。针对 AMD ROCm 与 NVIDIA Blackwell（SM100）平台的内存安全性和正确性问题已合并关键修复，同时新提交的 PR 增强了流水线并行下的推测解码能力，并支持零拷贝 VAE 处理。由于持续存在的不稳定性，CI/CD 生态系统仍处于密切监控中，问题 #42752 尤为突出。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性变更。*  
- 正在努力稳定 CI（跟踪于 #42752, #17050），可能影响发布节奏。  
- 未观察到迁移说明或 API 废弃情况。

---

### **3. 新模型与硬件支持**  
- **AMD ROCm**：通过 PRs #59788 与 #46900 在 RDNA3/RDNA4 支持上取得显著进展；重点关注 gfx1100/gfx1201 及 MI45x GPU。  
- **NVIDIA Blackwell（SM100/SM103）**：新增对 `cute-dsl` FMHA 后端的支持 (#59780)，并引入 B200 系统的混合路由机制。  
- **扩散模型**：扩展对 Ideogram Qwen3VL 模型的实时权重更新支持 (#59752)；H3 VAE 瓷砖组装现已启用零拷贝 CUDA 路径 (#59782)。  
- **量化**：现支持 DeepSeek MLA/共享专家的 FP8 投影 (#59401)。

---

### **4. 性能与优化**  
- **FlashInfer vs cuDNN**：在 B200（SM100）上，`cute-dsl` FMHA 后端在 1000W 功耗限制下相较 `DynamicCudnnSDPAImpl` 提升 5–8% (#59780)。  
- **内存效率**：  
  - `--enable-swa-recompute` 将 DeepSeek-V4 大提示词前缀重建时间从 2.21 秒降至 0.21 秒 (#43009)。  
  - `--mm-feature-shm-budget-mb` 限制多模态特征对 `/dev/shm` 的使用，防止溢出 (#58572)。  
- **内核优化**：  
  - 减少 Inkling-2 控制器内核中的 JIT 特化数量 (#58434)。  
  - 在 EPLB 中分组对等传输以减少解码停顿 (#59322)。  
- **推测解码**：DFLASH 现已支持流水线并行 (#59043)。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 描述 | 修复状态 |
|------|----------|-------------|------------|
| [#59561](https://github.com/sgl-project/sglang/issues/59561) | 高 | Phi-3-mini-4k-instruct 在 MI300X 上使用 `aiter` 注意力后端返回垃圾文本（Triton 可用） | 待处理 |
| [#59541](https://github.com/sgl-project/sglang/issues/59541) | 高 | 默认 `attention_backend` 在 `head_dim=32` 时选择 `flashinfer`，导致 `FlashInfer Internal Error` + `SIGQUIT` | 待处理 |
| [#59670](https://github.com/sgl-project/sglang/issues/59670) | 中等 | Hybrid-SWA KV 池过度分配（2 倍预算），启动时引发 OOM | 待处理 |
| [#42752](https://github.com/sgl-project/sglang/issues/42752) | 严重 | PR 审查期间出现不稳定的 CI 测试与基础设施故障 | 正在追踪 |

> ⚠️ **注意**：多个稳定性问题与特定 GPU 后端（ROCm、Blackwell）相关，表明异构硬件支持仍在承受压力测试。

---

### **6. 对应用开发者的启示**  
- **谨慎使用 `--attention-backend flashinfer`** —— 在 `head_dim=32` 模型（如 `BAAI/bge-small-en-v1.5`）上避免使用，直至 #59541 修复。  
- **启用 `--enable-swa-recompute`** 以显著改善 DeepSeek-V4 在内存压力下的长上下文延迟。  
- **扩散类应用** 可利用 `--mm-feature-shm-budget-mb` 防止多请求场景下共享内存耗尽。  
- **多 GPU 部署** 应监控 hybrid-SWA 内存分配情况（#59670），若发生 OOM 可考虑禁用 `--dcp-size`。  
- **AMD 用户**：预计在后续 ROCm 栈更新后，gfx1100/gfx1201 平台性能将得到提升（#59788）。  
- **避免在 MI300X 上使用 `aiter` 注意力后端**，直至 #59561 修复。

👉 *请关注 #42752 和 #17050 以获取影响集成流水线的 CI 稳定性更新。*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-12-20**

---

### **1. 今日亮点**  
最新发布周期聚焦于深度的 GPU 内核优化，尤其针对 CUDA 与 Vulkan 后端，显著提升了推测解码的稳定性及 MoE（专家混合）模型性能。关键修复解决了 SYCL 与 Vulkan 平台上的确定性输出问题，同时新引入的底层优化针对高端 GPU（如 RTX 5090 与 Intel Arc B70）的内存带宽和寄存器使用效率。

---

### **2. 发布与破坏性变更**  
- **b13526**：CUDA MMA FA 内核现在在 Turing+ 架构上对 Q 头进行分组处理，并采用快速模运算而非复制偏置/汇点来填充 Q 头 —— 提升内存效率并避免冗余数据移动 ([#33995](https://github.com/ggml-org/llama.cpp/pull/33995))。  
- **b13525**：通过 `erfcf` 尾部仅评估修正 `1 + erf` 取消问题，实现精确 GELU —— 在 CPU 上将 FFN 层延迟降低 10–13% ([#35117](https://github.com/ggml-org/llama.cpp/pull/35117))。  
- **b13524**：在 CUDA/ROCm 的 MMQ 路径上启用加载时 Q2_K → Q8_0 重量化 —— 对使用 Q2_K 模型进行高效量化推理至关重要 ([#35103](https://github.com/ggml-org/llama.cpp/pull/35103))。  
- **b13517**：在 Windows 上移除 `u8path()` —— 现在通过应用程序清单假设为 UTF-8 编码页，简化了服务器组件中的路径处理 ([#35218](https://github.com/ggml-org/llama.cpp/pull/35218))。

> ✅ *今日未报告任何破坏性 API 变更。*

---

### **3. 新模型与硬件支持**  
- **Vulkan**：新增对 `MUL_MAT`、`MUL_MAT_ID` 与 `SET_ROWS` 操作的完整 bfloat16 支持 —— 使 AMD RDNA3/RDNA3.5 与 Intel Arc 设备上的混合精度推理速度更快 ([#34878](https://github.com/ggml-org/llama.cpp/pull/34878))。  
- **Vulkan**：引入融合 MoE 专家内核（`gate+up`、`down+expert_sum`），并为 `q4_K`、`q5_K` 与 `q6_K` 设计专用块布局 —— 显著加速 MoE 模型解码 ([#33745](https://github.com/ggml-org/llama.cpp/pull/33745))。  
- **CUDA/ROCm**：通过 `ggml_hip_perm`（HIP）优化 Q2_K MMQ tile 加载，并改进 Q8.8 f16 load 路径 —— 提升现代 GPU 上 Q2_K 模型的吞吐量 ([#35103](https://github.com/ggml-org/llama.cpp/pull/35103))。  
- **新量化格式**：新增 `GGML_TYPE_E8G2`（2.0625 bpw），配备 `F32_WHT` 激活缓冲区 —— 支持超低比特宽度向量量化，适用于 CPU 与 GGUF 转换 ([#35267](https://github.com/ggml-org/llama.cpp/pull/35267))。

---

### **4. 性能与优化**  
- **CUDA**：通过禁用使用 f32 累加器时的大尺寸 128×256 tile 来降低 `coopmat2` 矩阵乘法 tile 的寄存器压力 —— 防止在 RTX 5090（驱动 617.14+）上出现设备丢失问题，并提升内核稳定性 ([#35266](https://github.com/ggml-org/llama.cpp/pull/35266))。  
- **Vulkan**：针对 Linux ANV 平台上的 Intel Arc B70 优化闪存注意力（flash attention）—— 无需修改即可利用 16×16×16 coopmat 形状，实现更高利用率 ([#35083](https://github.com/ggml-org/llama.cpp/pull/35083))。  
- **OpenCL**：新增 tiled q4_K head GEMV（850）以及 Adreno 特定内核用于推测解码验证 —— 降低移动 GPU 上的解码延迟 ([#35166](https://github.com/ggml-org/llama.cpp/pull/35166), [#35161](https://github.com/ggml-org/llama.cpp/pull/35161))。  
- **CPU**：在 4 行 × 8 个 token 上融合并分块 `GGML_OP_GATED_DELTA_NET` —— 在 AVX2/NEON 系统上将预填充/解码循环中的内存带宽使用减少高达 40% ([#35262](https://github.com/ggml-org/llama.cpp/pull/35262))。  
- **图计算**：在第二次图计算后复用命令缓冲区 —— 降低重复推理场景下的 Vulkan 开销 ([#34011](https://github.com/ggml-org/llama.cpp/pull/34011))。

---

### **5. 稳定性与回归问题**  
- **严重**：`推测解码（draft-mtp）` 在量化目标（如 Q4_K_M）上与 bf16 输出产生分歧 —— 已在多个硬件平台确认 ([#25618](https://github.com/ggml-org/llama.cpp/issues/25618)，49 条评论)。  
- **严重**：`SYCL: oneDNN BF16 GEMM 非确定性` —— 位完全相同的输入生成不同输出（自相关 KLD = 0.008），影响生产环境可复现性 ([#33941](https://github.com/ggml-org/llama.cpp/issues/33941))。  
- **高危**：`CUDA draft-mtp 深度 ≥2 时出现非法内存访问`，在 Qwen4-35B-A3B（qwen4exp）上崩溃，发生在 MTP 重播路径期间 ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673))。  
- **中等**：`Vulkan: Qwen4 预填充性能下降 -5% 至 -9%`，因在 AMD RDNA1 上未受保护地启用了 `dequant_cache` —— 影响旧款 AMD 显卡性能 ([#34753](https://github.com/ggml-org/llama.cpp/issues/34753))。  
- **低风险**：`Vulkan: 当掩码 KV V 为负数时，闪存注意力输出变化达 1 个 fp16 ulp` —— 虽细微但可能对精度敏感应用造成潜在问题 ([#34760](https://github.com/ggml-org/llama.cpp/issues/34760))。  

> ⚠️ *部分回归问题已有修复提交（如 #35266 修复 CUDA 崩溃），但尚未合并。*

---

### **6. 对应用开发者的启示**  
- **谨慎使用 `--spec-type draft-mtp`**：在解决 [#25618](https://github.com/ggml-org/llama.cpp/issues/25618) 前，请勿在量化模型（如 Q4_K_M）上使用 —— 期望贪婪采样下输出不一致。  
- **仅在需要确定性输出时启用 `GGML_SYCL_DNNL=1`**：当前 oneDNN 后端缺乏位级可复现性 —— 测试/模型验证请优先选用 Vulkan 或 CPU ([#33941](https://github.com/ggml-org/llama.cpp/issues/33941))。  
- **利用新的 E8G2 量化格式** 实现超轻量级 CPU 推理 —— 适合边缘代理或低功耗部署场景 ([#35267](https://github.com/ggml-org/llama.cpp/pull/35267))。  
- **使用 Vulkan 的融合内核优化 MoE 模型** —— 在受支持硬件上预计解码速度提升 20–30% ([#33745](https://github.com/ggml-org/llama.cpp/pull/33745))。  
- **在 [#28777](https://github.com/ggml-org/llama.cpp/issues/28777) 修复前，避免对 DFlash2 使用 `--split-mode tensor`** —— 会导致多 GPU 环境下触发 `GGML_ASSERT` 崩溃。  

> 💡 *生产环境建议：优先使用 `b13526+` 构建版本并搭配已验证后端（CPU/Vulkan/Metal）；在进一步通知前，避免在量化模型上使用不稳定功能如推测解码。*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-20**

---

### **1. 今日亮点**  
最新发布的 **v0.40.25** 版本通过 MLX 运行器引入对 **NemoChonk (Mistral 5)** 的基础支持，并支持量化主干模型导入，进一步扩展了 Ollama 对前沿开源模型的兼容性。关键稳定性修复解决了 Windows 加载卡死和 AMD GPU 段错误问题，同时新增的 PR 提升了开发者工具链，包括版本可见性以及只读模式强制功能。

---

### **2. 发布与破坏性变更**  
- **v0.40.25**（发布于：2026-12-20）  
  - 修复当设置 `OLLAMA_HOST` 时 Windows GUI 出现加载卡死的问题 ([#13377](https://github.com/ollama/ollama/issues/13377)，已关闭)。  
  - 解决 `llama-server` 启动超时的回归问题 ([#18123](https://github.com/ollama/ollama/issues/18123)，已关闭)。  
  - 新增 `OLLAMA_READ_ONLY` 环境变量，用于阻止状态变更类 API 调用（如 `pull`、`create`、`delete`），适用于安全部署场景 ([#20692](https://github.com/ollama/ollama/pull/20692))。  
  - 引入 `OLLAMA_NO_THINK=true` 全局覆盖选项，可禁用所有请求中的思考模式 ([#17739](https://github.com/ollama/ollama/pull/17739))。

---

### **3. 新模型与硬件支持**  
- **NemoChonk (Mistral 5)** 已加入 MLX 运行器，并支持 **量化主干模型导入** ([#20649](https://github.com/ollama/ollama/pull/20649))。  
- 扩展 ROCm 支持：`gemma4:31b` 已在 Radeon 890M（gfx1150，ROCm）上完成测试，但报告存在间歇性段错误 ([#20691](https://github.com/ollama/ollama/issues/20691))。  
- macOS MLX 性能优化，针对大上下文模型如 `qwen3.8-flash-next:125b-mlx` 有所提升（尽管注意到内存膨胀问题）。

---

### **4. 性能与优化**  
- 从 v0.40.19 到 v0.40.21，DGX Spark 上一个 81GB MoE 模型（`qwen3.5:122b-a10b`）的冷加载延迟增加了约 2 倍，从 ~20–29 秒上升至 ~50–51 秒 ([#20219](https://github.com/ollama/ollama/issues/20219))。  
- `qwen3.8-flash-next:125b-mlx` 中观察到每条不同提示导致约 0.6 GiB 的内存增长，原因是前缀缓存快照未被及时淘汰 ([#19891](https://github.com/ollama/ollama/issues/19891))。  
- 在 Linux 上通过 `OLLAMA_PREFILL_CACHE=1` 实验性启用提示前缀跨重载复用 ([#17247](https://github.com/ollama/ollama/issues/17247))，在 `keep_alive` 过期后减少冗余处理。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重程度 | 状态 | 说明 |
|------|----------|--------|-------|
| `gemma4:31b` 在 AMD Radeon 890M（ROCm）上出现 SIGSEGV 段错误 | 严重 | 开放 ([#20691](https://github.com/ollama/ollama/issues/20691)) | 使用纯文本提示可复现；虽为间歇性但表现一致。 |
| `qwen3.8:27b-mlx` 在 24GB MacBooks（M5 Pro/Air）上失败 | 高 | 开放 ([#20669](https://github.com/ollama/ollama/issues/20669)) | 升级后出现回归；可能由内存或量化不匹配引起。 |
| 前缀缓存无法控制地增长（~0.6 GiB/请求） | 高 | 开放 ([#19891](https://github.com/ollama/ollama/issues/19891)) | 影响高上下文、低工具使用场景下的 Mac Studio M5 Ultra。 |
| Windows UI 在设置 `OLLAMA_HOST` 时卡在加载界面 | 中等 | 已关闭 ([#13377](https://github.com/ollama/ollama/issues/13377)) | 已在 v0.40.25 中修复。 |

---

### **6. 对应用开发者的意义**  
- 通过 `OLLAMA_READ_ONLY` 实现可强制的只读模式，可在共享或生产环境中实现更安全的部署——特别适合需要限制模型操作的代理平台。  
- 使用 `OLLAMA_NO_THINK=true` 全局禁用思考模式，避免确定性工作流（如代码生成、结构化解析）中的无谓推理开销。  
- 监控 v0.40.21 及以上版本的冷加载性能下降；对于大型 MoE 模型，建议暂固定在 v0.40.19 直至优化完成。  
- 在前缀缓存淘汰机制修复前，避免在高上下文负载中使用 `qwen3.8-flash-next`——内存压力可能导致长周期代理性能下降。  
- 对于 AMD 用户：预计 `gemma4:31b` 在 ROCm 上存在不稳定情况；建议临时改用其他模型或回退至 CPU/Metal 运行器。  

> 💡 *技巧提示：* 在 Linux 系统上启用 `OLLAMA_PREFILL_CACHE=1`，可显著降低频繁模型重载场景（如代理编排）下的延迟。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-20**

---

### **1. 今日亮点**  
最新发布的 **v1.114.2** 版本修复了跨提供商在 LLM 翻译和工具处理方面的关键问题，尤其针对 Anthropic 到 OpenAI 翻译中 `function.strict` 的强制执行以及 `tool_result.is_error` 的传播。同时，在代理层级的智能体发现与 MCP 服务器管理方面取得显著进展，新增的 UI 与后端功能支持动态、安全且可扩展的云智能体集成。

---

### **2. 发布版本与破坏性变更**  
- **v1.114.2**（今日发布）：解决多个影响工具保真度和错误信号传递的高严重性 LLM 翻译缺陷。  
  🔗 [GitHub Release](https://github.com/BerriAI/litellm/releases/tag/v1.114.2)  
  ✅ **验证命令**：  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.2
  ```

> ⚠️ **迁移提示**：使用 OpenAI 风格工具并设置 `function.strict: true` 调用 Anthropic 模型的用户应立即升级，以避免静默绕过模式校验。该修复已包含在 v1.114.2 版本中。

---

### **3. 新模型与硬件支持**  
- 通过 #58962 已将 **Maple Proxy** 作为原生 OpenAI 兼容提供方加入。  
  🔗 [功能请求](https://github.com/BerriAI/litellm/issues/58962)  
  现支持直接调用 `maple/gpt-oss-120b`，适用于本地部署场景，实现带证明的加密飞地推理。

- **云智能体发现能力扩展**：  
  - 通过 `read Microsoft Foundry agents by project` (#58900) 支持 Microsoft Foundry 智能体。  
  - AWS AgentCore 运行时及版本现已可被发现 (#58902)。  
  - 引入跨云智能体匹配逻辑 (#58912)，提升可见性与访问控制能力。

---

### **4. 性能与优化**  
- **代理启动优化**：  
  修复因 `find_key` 中重复进行不区分大小写的键索引导致的 O(deployments × model_cost size) 启动延迟问题。  
  🔗 [错误报告](https://github.com/BerriAI/litellm/issues/59778) | PR 待评审

- **扫描过程隔离与限制**：  
  云发现扫描现运行于隔离进程，具备内存/时间限制，并保证资源自动清理 (#59100)。防止扫描相关资源耗尽影响模型流量。

- **发现源锁定与抢占机制**：  
  通过基于抢占的协调机制实现副本安全扫描，确保同一时间仅一个副本执行云调用 (#58910)。提升多副本部署下的稳定性。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 链接 |
|--------|------|------|------|
| P1 | JSON 定义的提供方若模型不在目录中则丢失 `tools` | 待处理 | [#48145](https://github.com/BerriAI/litellm/issues/48145) |
| P2 | 将 OpenAI 工具发送至 Anthropic 时 `function.strict: true` 被丢弃 | 待处理 | [#51230](https://github.com/BerriAI/litellm/issues/51230) |
| P2 | Anthropic → OpenAI 翻译过程中 `tool_result.is_error` 丢失 | 待处理 | [#44979](https://github.com/BerriAI/litellm/issues/44979) |
| P2 | `/model/new` 静默丢弃 `model_info` 中的定价信息 | 待处理 | [#58561](https://github.com/BerriAI/litellm/issues/58561) |
| P2 | 流式工具调用名称/ID 仅从最后一个片段重建 | 待处理 | [#44392](https://github.com/BerriAI/litellm/issues/44392) |
| P2 | 高负载下健康探针会驱逐上下文 | 待处理 | [#49930](https://github.com/BerriAI/litellm/issues/49930) |
| P2 | v1.114.1 之后出现 `AttributeError: 'NoneType' object has no attribute '__aiter__'` | 待处理 | [#59922](https://github.com/BerriAI/litellm/issues/59922) |

> 🛠️ **修复进展**：部分问题已有对应 PR 或正在排期处理；请参见关联问题获取更新。

---

### **6. 对应用开发者的意义**  
- **构建更健壮的智能体**：通过改进工具保真度（如 `is_error`、`strict` 强制执行），您的智能体将在各提供方间行为一致——这对生产级 AI 工作流至关重要。  
- **利用自动发现的工具**：启用云智能体发现 (#59109)，无需手动配置即可自动暴露 MCP 服务器与智能体。使用新 UI 控件按密钥管理访问权限 (#59914)。  
- **避免静默成本误报**：使用 `POST /model/new` 时需谨慎——除非在 `config.yaml` 中明确定义，否则定价字段将被忽略。密切监控计费日志。  
- **为限流与上下文丢失做好准备**：解决健康探针驱逐与流式碎片化问题，保障长会话的可靠性。  
- **实现安全可审计的身份体系**：新增对 A2A 调用的终端用户身份支持 (#59956) 与细粒度团队权限，有助于实施最小权限原则。

👉 **行动项**：  
- 升级至 **v1.114.2** 以解决关键工具翻译缺陷。  
- 若使用 AWS/Azure/GCP 智能体，请审查智能体发现配置。  
- 若计费异常，请审计 `model_info` 中的定价定义。  

🔗 完整问题追踪器：[BerriAI/litellm Issues](https://github.com/BerriAI/litellm/issues)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-20**

---

#### **1. 今日亮点**  
Unsloth v0.1.939-beta 引入了 **Meta 的 Muse Glimmer 1.5（30B，1M+ token 上下文）** 和 **Mistral 5 的 NemoChonk Nano（95B MoE，6.7B 激活参数）**，标志着本地 LLM 在代码生成与智能体工作负载上的重大飞跃。此次发布还修复了 AMD GPU 上的关键性能下降问题，并解决了 macOS MLX 与 ROCm 上模型加载的长期痛点。

---

#### **2. 版本发布与破坏性变更**  
- **v0.1.939-beta**：  
  - 集成更新后的 `llama.cpp` 运行时，优化内存管理并修复稳定性问题。  
  - 重要提示：使用旧版预编译包的 AMD GPU（尤其是 gfx1201/R9700）用户可能遇到卡死或崩溃——请通过 `unslothai/llama.cpp@b13171-mix-b01aa90` 确保使用最新 `llama.cpp` 构建版本。  
  - [GitHub 发布页](https://github.com/unslothai/unsloth/releases/tag/v0.1.939-beta)

---

#### **3. 新模型与硬件支持**  
- ✅ **Meta Muse Glimmer 1.5 (30B)** – Unsloth 完全支持，上下文窗口达 1M+，适用于长文本推理与 AI 智能体任务。  
  - [模型文档](https://unsloth.ai/docs/models/muse-glimmer)  
- ✅ **Mistral 5 NemoChonk Nano (95B MoE, 6.7B 活跃参数)** – Unsloth 首次完整支持该高效率 MoE 模型，利用动态专家选择机制。  
  - [公告](https://artificialanalysis.ai/articles/mistral-5-flash-and-nano)  
- ✅ **MLX 运行时对 `qwen4_moe` 的支持** – 通过 PR #21543 部分解决；目前受限于上游 MLX 架构兼容性，仍处于阻塞状态。  
- ✅ **Windows 上的 ROCm（gfx1201）** – PR #24612 优化稳定性后，保留 Strix Halo（gfx1151）的 ROCm 预编译包，避免在 ROCm 更快时回退至 Vulkan。

---

#### **4. 性能与优化**  
- **AMD GPU 速度下降问题修复**：  
  - 问题 #22854 报告：`llama.cpp` 更新后，RX 6800 XT 的吞吐量从 49 → 18–20 tok/s。已在 `b13171-mix-b01aa90` 中通过 PR #24612（保留 ROCm）修复。  
- **MoE 专家内存锁定问题**：  
  - 问题 #24172 显示：在 Windows + AMD 平台上，Qwen4-35B-A3B 仅运行于 13–34 tok/s，原因是专家未锁定在内存中。临时解决方案：手动通过 `--moe-expert-cache-mib` 锁定专家。  
- **Inkling 2 CPU 回退**：  
  - 自 `llama.cpp b12966` 起，macOS Metal 后端回退至 CPU，导致生成速度下降 2x–5x。已在 PR #24213 修复，待发布。  
- **VRAM 估算改进**：  
  - PR #24607 将 `--fit-target` 逻辑固定，避免错误的 VRAM 估算导致小模型无法加载。

---

#### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 摘要 | 状态 | 修复 PR |
|--------|------|--------|--------|--------|
| ⚠️ 高 | #22854 | RX 6800 XT 在更新后出现严重性能下降（49 → 18–20 t/s） | 开放 | [PR #24612](https://github.com/unslothai/unsloth/pull/24612) |
| ⚠️ 高 | #22062 | Qwen4-35B-A3B 使用 `--moe-cache-mib auto` 时输出垃圾字符（`/////`）且上下文计算严重偏差（最高达 905k） | 开放 | 待定 |
| ⚠️ 高 | #21520 | Radeon AI PRO R9700（gfx1201）在加载 Qwen4-35B-A3B 时卡死 | 开放 | 尚无修复 |
| ⚠️ 中 | #24514 | Studio 安装程序在 `nvidia-smi` 截断非 ASCII 路径时触发 UnicodeDecodeError | 已关闭 | [PR #24514](https://github.com/unslothai/unsloth/pull/24514) |
| ⚠️ 中 | #24445 | Blender MCP 选择时陷入无限循环 | 已关闭 | [PR #24445](https://github.com/unslothai/unsloth/pull/24445) |

> **注意**：多个与 `llama.cpp` 更新相关的回归问题正在积极排查中。若稳定性至关重要，请暂时使用 `v0.1.936-beta` 或更早版本作为临时方案。

---

#### **6. 对应用开发者的意义**  
- **智能体工作流**：借助 **Muse Glimmer 1.5** 与 **NemoChonk Nano**，开发者现在可在本地运行高智能、低延迟的智能体——非常适合长上下文代码生成、研究分析与多步规划任务。  
- **硬件策略**：对于 AMD 用户，**避免回落至 Vulkan**——确保通过 `--rocm` 标志或环境变量保留 ROCm 预编译包；使用 `--moe-expert-cache-mib` 将专家锁定在显存，防止性能下降。  
- **模型加载**：若在 macOS 上部署 `qwen4_moe`，预计将延迟支持 MLX——请关注 PR #21543 以追踪进展。  
- **稳定性最佳实践**：在确认硬件栈稳定前，避免升级至 `v0.1.939-beta`；持续监控问题 #22854 与 #22062 的回归警告。  
- **集成建议**：谨慎使用 `durable-run` API——近期存在竞态条件（#24608、#24604），可能导致静默回退至旧式流；应实现重试逻辑与消息持久性校验。

> 📌 **专业提示**：在统一内存系统上，使用 `unsloth studio` 并搭配 `--fit on --fit-target 86831`（依据 PR #24607）可规避 VRAM 估算错误。

---  
*摘要生成时间：2026-12-20 | 来源：[unslothai/unsloth GitHub](https://github.com/unslothai/unsloth)*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*