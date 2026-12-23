# AI 基础设施日报 2026-12-23

> 生成时间: 2026-12-23 02:52 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-12-23**

---

### **1. 生态概览**  
截至2026年末，AI 推理与服务生态已迅速成熟，超越基础模型托管阶段，演变为一个高度专业化的技术栈，聚焦于 **生产级性能**、**跨硬件可移植性** 和 **原生支持智能体（agent）能力**。各项目正围绕共同挑战协同演进：优化 KV 缓存管理、实现运行时热配置，以及支持多模态与长上下文任务。高吞吐引擎（如 vLLM、SGLang）与轻量级可移植运行时（如 llama.cpp、Unsloth）之间已形成清晰分野，而 LiteLLM、Ollama 等网关则作为统一层，支撑多提供商编排。NPU 加速（Ascend、MLU）、FP8 量化和推测性解码的兴起，预示着向 **低延迟、高吞吐智能体流水线** 的转型。

---

### **2. 活跃度对比**

| 项目 | 开放问题 | 近24小时合并的PR | 发布状态 |
|--------|--------------|--------------------------|----------------|
| vLLM | 1,247 | 9 | 无 |
| SGLang | 1,153 | 12 | **v1.0.1**（稳定版） |
| llama.cpp | 1,302 | 8 | 无 |
| Ollama | 1,458 | 6 | 无 |
| LiteLLM | 1,194 | 7 | **v1.115.0**（补丁版） |
| Unsloth | 1,092 | 5 | `0.1.940-beta`（未发布） |

> ✅ *SGLang 在社区活跃度上领先，发布 v1.0.1 并合并12个PR；vLLM 尽管无新版本，仍展现强劲工程投入，专注于稳定性修复。*

---

### **3. 模型支持竞赛**

| 模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B** | ✅ ViT CUDA 图 | ✅ 完全 NPU 支持（Ascend 950/910B） | ✅ FP8 KV Flash Attention | ✅ 支持（但存在模式错误） | ✅ Bedrock/Claude Fable 支持 | ✅ ROCm/Vulkan/MLX |
| **Granite 4 Vision** | ✅ ViT CUDA 图 | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Molmo2** | ✅ 编码器 CUDA 图 | ❌ | ❌ | ❌ | ❌ | ❌ |
| **DeepSeek-V4.1 Flash** | ✅ SM90 + 交错式 KV | ✅ 交错布局（+83% 解码池） | ✅ DFlash 草稿支持 | ❌（RTX 5060 崩溃） | ❌ | ❌ |
| **Mistral-Large-4** | ❌ | ✅ 完整多模态支持 | ❌ | ❌ | ❌ | ❌ |
| **NPU（Ascend 950/910B）** | ❌ | ✅ 生产就绪 | ❌ | ❌ | ❌ | ❌ |
| **Apple MLX（arm64）** | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ 上下文处理优化 |
| **FP8 KV Flash Attention** | ✅ Humming 优先 | ✅ 原生（Vulkan） | ✅ Vulkan 原生 | ⚠️ 实验性 | ❌ | ❌ |

> 🏆 **胜出者：SGLang** — 在 **新硬件支持**（Ascend NPU）、**模型多样性** 与 **全栈多模态模型集成** 方面领先。  
> 🥈 **亚军：vLLM** — 在 **多模态效率**（ViT CUDA 图）与 **量化策略**（Humming 优于 Marlin）方面最强。  
> 🥉 **第三名：Unsloth** — 在 **跨平台可移植性** 上表现卓越，尤其适用于 AMD/Intel/Apple 平台。

---

### **4. 性能前沿**

| 关注领域 | 领先项目 | 关键进展 |
|-----------|------------------|------------------|
| **KV 缓存管理** | vLLM, SGLang | 批次无关推理（vLLM）、持久 top-k（SGLang）、基于 Rust 的卸载（vLLM）、修复模式（vLLM） |
| **批处理与吞吐** | SGLang, vLLM | 交错式 KV 布局（+83.96%），自适应准入逻辑（vLLM），Mamba 预填充内核（SGLang） |
| **量化与内核** | vLLM, llama.cpp | Humming 量化（vLLM），FP8 内核（vLLM/SGLang），CUDA/Turing 优化（llama.cpp） |
| **分布式服务** | SGLang, LiteLLM | 推测性解码（SGLang），MCP 网关令牌处理（LiteLLM），DFlash 跨 GPU 草稿推理 |
| **底层内核优化** | llama.cpp, vLLM | FP8 Flash Attention（Vulkan），少行 MMQ（Turing），coopmat1 修复（AMD RDNA1） |

> 🔍 **趋势**：优化正日益聚焦于 **边缘情况**（如非连续槽位、缓存碎片化）与 **系统级韧性**（防止 OOM、内存泄漏）。

---

### **5. 层级定位**

| 项目 | 主要层级 | 角色摘要 |
|--------|---------------|--------------|
| **vLLM** | **服务引擎** | 高吞吐推理引擎，具备高级批处理、CUDA 图优化与生产环境韧性。面向数据中心规模部署。 |
| **SGLang** | **服务引擎 + 网关** | 混合引擎/网关，支持推测性解码、NPU 加速与完整 LLM/VLM 生命周期管理。适用于智能体系统。 |
| **llama.cpp** | **本地运行时** | 轻量级、可移植的运行时，专为边缘设备与移动 SoC 优化。优先保障兼容性而非极致吞吐。 |
| **Ollama** | **网关 + CLI 运行时** | 开发者友好的网关，支持本地模型托管、工具调用与智能体工作流。是进入生态的入口。 |
| **LiteLLM** | **API 网关 + 编排层** | 多提供商推理的统一 API 层，支持成本追踪、日志记录与可观测性。企业部署的核心组件。 |
| **Unsloth** | **本地运行时 + 微调框架** | 优化的运行时，内置训练韧性（梯度检查点）、微调支持与跨后端一致性。 |

> 🔄 **生态流程**：  
> `微调（Unsloth）` → `服务（vLLM/SGLang）` → `编排（LiteLLM/Ollama）` → `智能体工作流`

---

### **6. 趋势信号**

#### 🔮 **新兴行业趋势**：
1. **以智能体为中心的设计**：vLLM 的热重配置、SGLang 的自适应推测解码、Ollama 的工具调用可靠性，表明 **智能体已成为核心使用场景**。
2. **硬件多样性加速**：Ascend NPU、Apple MLX、Intel Arc 支持的扩展，预示着推理基础设施正从 NVIDIA 主导走向 **去中心化格局**。
3. **生产韧性 > 原生速度**：关键崩溃（SIGILL、内存损坏）、OOM 风险、KV 卸载缺陷在问题追踪中占据主导——证明 **稳定性与可观测性已成为首要考量**。
4. **FP8 与量化收敛**：vLLM 的 Humming 量化与 SGLang/llama.cpp 的 FP8 Flash Attention 表明，**高效低比特推理正趋于标准化**。
5. **内存安全成为优先项**：多个项目报告了 CPU 内存损坏（SGLang）、输出乱码（llama.cpp）、会话膨胀（LiteLLM）等问题，凸显 **安全与正确性不可妥协**。

#### 🛠️ **开发者实用建议**：
- **针对智能体**：使用 **SGLang v1.0.1** 或 **支持热重配置的 vLLM** 实现动态批处理调优与推测解码。
- **针对边缘/移动端**：优先选择 **llama.cpp** 或 **Unsloth**，搭配 Vulkan/MLX 后端以保障可移植性与低延迟。
- **针对企业级部署**：采用 **LiteLLM + vLLM/SGLang** 组合，实现统一成本核算、日志记录与多提供商路由。
- **避免实验性功能**，直到关键缺陷修复（例如：AMD 上的 FP8、RTX 5060 上的 DFlash）。
- **生产环境中监控代理的 CPU 使用率**（LiteLLM #59919）与 **KV 卸载可靠性**（vLLM #65172）。

> 💡 **核心结论**：基础设施已不再仅关乎速度——它关乎 **可靠性、安全性与在真实智能体负载下的适应能力**。选型不应仅看基准测试，更应评估其在故障场景下的优雅降级能力。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-23**

#### **1. 今日亮点**  
vLLM 项目持续深化对多模态与长上下文推理的支持，关键进展包括 **ViT CUDA 图集成**、**批处理无关推理** 以及 **基于 Rust 的 KV 缓存管理**。重点 RFC 与 PR 聚焦于通过更优的错误处理、运行时引擎重新配置能力以及高负载下的鲁棒性，提升系统的 **生产就绪性**，尤其针对 RL 及 P/D 分离工作流。

#### **2. 发布与破坏性变更**  
*无* – 过去 24 小时内未发布新版本或破坏性变更。

#### **3. 新模型与硬件支持**  
- ✅ **Granite 4 Vision** 现已通过 [PR #74973](https://github.com/vllm-project/vllm/pull/74973) 支持完整的 ViT 编码器 CUDA 图。  
- ✅ **Molmo2** 编码器的 CUDA 图支持已在 [PR #72510](https://github.com/vllm-project/vllm/pull/72510) 中添加，可高效处理图像数据，适用于多模态流水线。  
- 📌 **Qwen4** 分词器正在积极开发中 ([Issue #72851](https://github.com/vllm-project/vllm/issues/72851))，目标是消除对 `--trust-remote-code` 的依赖。  
- 🔧 **ROCm** 性能优化持续推进：针对 MI355X 上的 DeepSeek-V4.1-Flash 优化了 `amd_kernels` 路由 ([PR #76101](https://github.com/vllm-project/vllm/pull/76101))。  
- ⚙️ **Mooncake Store SSD offloading** 正在作为进行中工作追踪 ([PR #68903](https://github.com/vllm-project/vllm/pull/68903))，旨在将外部 KV 持久化扩展至超出 GPU 显存范围。

#### **4. 性能与优化**  
- 🚀 **Humming 量化** 已成为所有 NVIDIA 架构的首选方案，取代 Marlin ([PR #76583](https://github.com/vllm-project/vllm/pull/76583))，简化后端选择，并提升 SM90+ GPU 上的吞吐量。  
- 💡 **LoRA 内核优化**：跳过未目标适配器/切片组合，减少冗余计算 ([PR #76976](https://github.com/vllm-project/vllm/pull/76976))。  
- 🔥 **FP8 内核增强**：为非 DeepGEMM GPU（如 RTX 4090）上的 `w8a8_triton_block_scaled_mm` 添加 `SPLIT_K`、`SWAP_AB` 与 `EVEN_K` 支持 ([PR #74849](https://github.com/vllm-project/vllm/pull/74849))。  
- 🎯 **批处理无关推理** 仍是首要任务 ([Issue #27433](https://github.com/vllm-project/vllm/issues/27433))，当前工作致力于在不同批次间实现确定性输出——这对可复现的智能体训练至关重要。  
- 🔄 **运行时引擎重新配置** 正在设计中，以支持热重载与暖重启，无需完全重启进程 ([Issue #73184](https://github.com/vllm-project/vllm/issues/73184))。

#### **5. 稳定性与回归问题**  
- ❌ **无 AVX-512 支持的 CPU 上的严重崩溃**：EngineCore 在预热阶段因 `SIGILL` 异常崩溃 ([Issue #72363](https://github.com/vllm-project/vllm/issues/72363))。*尚未提交修复 PR*。  
- ❌ **Lazy SimpleCPUOffload 的缺陷**：自 #74537 起，空闲引擎会无限复制块 ([Issue #76426](https://github.com/vllm-project/vllm/issues/76426))。*修复待处理*。  
- ⚠️ **无效配置处理异常**：`config.json` 中出现 `num_attention_heads=0` 会导致初始化时抛出 `ZeroDivisionError` ([PR #76239](https://github.com/vllm-project/vllm/pull/76239)) – 已在草稿中修复。  
- ⚠️ **Muse Spark 视频片段时间戳错误**：由于帧采样漂移导致时间戳不准确 ([PR #77059](https://github.com/vllm-project/vllm/pull/77059)) – 已在 Rust 前端更新中解决。

#### **6. 对应用开发者的影响**  
- **多模态应用** 应期待 Granite 4 Vision 与 Molmo2 通过 CUDA 图支持带来的效率提升——特别适合实时视觉语言智能体场景。  
- **强化学习与智能体系统** 将受益于即将推出的 **运行时重配置** 与 **自适应准入逻辑** ([Issue #68546](https://github.com/vllm-project/vllm/issues/68546))，可在 KV 压力下动态调整批处理大小。  
- 一旦 Qwen4 原生分词器上线，请避免使用 `--trust-remote-code` ([Issue #72851](https://github.com/vllm-project/vllm/issues/72851))。  
- 生产部署中需关注 **KV offloading 可靠性** 与 **外部加载失败策略** —— 新功能如 `repair` 模式 ([Issue #65172](https://github.com/vllm-project/vllm/issues/65172)) 将减少昂贵的重试开销。  
- **Rust 前端采用速度加快** ([Issue #72875](https://github.com/vllm-project/vllm/issues/72875))：未来版本将带来更低延迟、更高吞吐，并具备更安全的内存管理。

---  
*摘要源自 GitHub 活动（2026-12-23）。来源：[vllm-project/vllm](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang Digest – 2026-12-23

---

### **1. 今日亮点**  
SGLang v1.0.1 标志着一个重要里程碑，累计有 **485 位贡献者合并了超过 2,250 个 PR**，预示着社区在 2027 年路线图前的强劲发展势头。重点方向包括 **NPU（Ascend）加速**、**推测解码优化** 以及 **CI/CD 和内存安全的关键稳定性修复**。本次发布还引入了对 **Qwen4-35B-A3B** 与 **Mistral-Large-4** 的支持，并实现完整的多模态能力。

---

### **2. 发布与破坏性变更**  
- **v1.0.1**：正式发布，包含大量 bug 修复、性能提升和新模型集成。  
  🔗 [GitHub Release](https://github.com/sgl-project/sglang/releases/tag/v1.0.1)  
- 本版本周期未报告任何破坏性 API 变更。现有的 `sglang.api.v1` 接口保持稳定。

---

### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B**（FP8/BF16，MTP/非MTP）：通过 NPU 特定优化，实现对 **Ascend 950（`arch35`）** 与 **Ascend 910B（`arch22`）** 的完整开箱即用支持。  
  🔗 [Cookbook: Qwen4-35B-A3B](https://docs.sglang.io/cookbook/autoregressive/Qwen/Qwen4-35B-A3B)  
- **Mistral-Large-4**：新增为受支持的 LLM/VLM 模型，并完成完整服务栈集成。  
- **Cambricon MLU 后端**：已启动路线图规划（#45615），初步功能追踪正在进行中。  
- **Intel Xeon CPU**：首次支持通过 CPU 内核启用 **Nemotron-H 模型**（#48308）。  

---

### **4. 性能与优化**  
- **DeepSeek-V4.1 Flash-1214**：在 SM90 上启用交错 KV 布局后，解码池容量提升 **+83.96%**（从约 600 万增至约 1110 万逻辑标记）。  
  🔗 [PR #60556](https://github.com/sgl-project/sglang/pull/60556)  
- **Nemotron-Decision**：在 FA4 读取中共享全状态 KV 页，将每张量的行开销从 23.5 万降至接近零。  
  🔗 [PR #60574](https://github.com/sgl-project/sglang/pull/60574)  
- **Mamba Prefill Kernel**：通过优化 CTA 利用率，填满 `LFM3 gated conv prefill` 中的 GPU 占用率——显著提升小规模预填充吞吐量。  
  🔗 [PR #60623](https://github.com/sgl-project/sglang/pull/60623)  
- **FlashInfer 优化**：在 MegaMoE 解码中采用持久化 top-k reduce，消除静态网格启动带来的延迟开销。  
  🔗 [PR #39832](https://github.com/sgl-project/sglang/pull/39832)  

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|-------------|------------|
| ⚠️ 高 | [#60683](https://github.com/sgl-project/sglang/issues/60683) | `bmm_cpu` 不验证输出第三维 → 存在潜在内存损坏风险 | 开放 |
| ⚠️ 高 | [#60680](https://github.com/sgl-project/sglang/issues/60680) | `store_cache_cpu` 写入零页 KV 缓存 → 静默数据损坏风险 | 开放 |
| ⚠️ 高 | [#60084](https://github.com/sgl-project/sglang/issues/60084) | STAGING_REQ 处理器与房间销毁不同步 → `decode_thread` 崩溃及死锁 | 开放 |
| ⚠️ 中 | [#57059](https://github.com/sgl-project/sglang/issues/57059) | echo+logprobs 批处理期间调度器 AssertionError → 高负载下 OOM | 开放 |
| ⚠️ 中 | [#56249](https://github.com/sgl-project/sglang/issues/56249) | `/v1/completions` 使用 `echo=true, logprobs=N` 且提示长度达 2.9K → OOM 并导致服务器被终止 | 开放 |
| ⚠️ 低 | [#58440](https://github.com/sgl-project/sglang/issues/58440) | DeepSeek-V4.1-Flash-1214 中 BOS 敏感短上下文坍缩 → 标记分布出现回归 | 可通过启用缓解措施 |

> **注意**：不稳定的测试与 CI 失败仍然较高（#42752 下共 555 条评论），其中 19 个不稳定测试、1 个损坏测试，以及 969 个最近修复的测试已在 #17050 中追踪。

---

### **6. 对应用开发者的意义**  
- **构建代理系统更具信心**：自适应推测解码路线图（#23705）将为智能体工作负载提供动态优化——预计不久将实现更智能的草稿/验证行为。  
- **高效利用 NPU**：Qwen4-35B-A3B 在 Ascend 950/910B 上的支持已进入生产就绪状态；建议使用 `--npu-arch arch35` 并配合 HiSparse 降载以获得最佳效果。  
- **规避内存缺陷**：在修复落地前，请避免使用 `bmm_cpu` / `store_cache_cpu` 路径。如需推测解码，建议使用 `--kv-cache-dtype bf16` 替代 `nvfp4`。  
- **谨慎处理长提示**：使用 `echo=true, logprobs=N` 处理长输入时需格外小心——可能导致服务器崩溃。建议采用流式传输 + 分块批处理以避免 OOM。  
- **准备迎接 CPU 后端**：在 Xeon 上运行 Nemotron-H 以及在 CPU 上实现 DFLASH 推测解码现已可行——非常适合低延迟边缘推理场景。  

👉 **可操作建议**：通过 #55024 启用回环模式，结合 `sglang.api.v1` 进行内部网关测试。  
🔗 [功能请求：sgl-router 回环模式](https://github.com/sgl-project/sglang/issues/55024)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 摘要 – 2026-12-23**

---

### **1. 今日亮点**  
最新一轮更新聚焦于 **Vulkan 后端优化**，包括原生支持 FP8 KV Flash Attention，以及针对 Intel B70 和 AMD RDNA1 GPU 的性能改进。通过为 Turing 与 RDNA3 架构定制内核，CUDA 与 HIP 后端也实现了显著性能提升；同时，关键稳定性修复解决了多平台上的 MoE 缓存分配失败和 Flash Attention 正确性问题。

---

### **2. 发布与破坏性变更**  
今日未发布新的标记版本。但以下 **非破坏性但影响显著的变更** 已合并：

- **FP8 KV Flash Attention（Vulkan）**：通过 `#35377` 实现兼容设备上的原生 FP8 加速 —— 支持使用 FP8 量化键值对的模型实现更快推理。[PR #35377](https://github.com/ggml-org/llama.cpp/pull/35377)
- **CUDA：Turing 的少行 MMQ**：在 SM75（Turing）GPU 上启用共享内存暂存的八列 K-量化矩阵乘法优化，提升 Q4_K/Q5_K/Q6_K 模型的吞吐量。[PR #35643](https://github.com/ggml-org/llama.cpp/pull/35643)
- **DFlash 目标特性收集**：通过直接从目标设备获取特性而非依赖主机副本，修复了在不同 GPU 上使用 DFlash 草稿模型时的预填充延迟下降问题。[PR #35642](https://github.com/ggml-org/llama.cpp/pull/35642)

> ✅ *注意：这些变更可能需要重新编译或更新模型元数据以获得最佳效果。*

---

### **3. 新模型与硬件支持**  
- **FP8 KV Flash Attention（Vulkan）**：新增对 Flash Attention 中 FP8 量化键值张量的支持，特别适用于使用 `--flash-attn` 与 `fp8` 内核的 Qwen4-35B-A3B 等模型。
- **HGGC 后端（CUDA）**：新增 HGGC 后端，利用现有跨厂商基础设施，通过 ACBLAS 和运行时集成支持阿里巴巴 HGGC 硬件。[PR #34899](https://github.com/ggml-org/llama.cpp/pull/34899)
- **SenseNova Loop 架构**：通过 `#32588` 实现对 SenseNova Loop 模型的官方支持，可在 llama.cpp 中使用基于循环的注意力模式。[PR #32588](https://github.com/ggml-org/llama.cpp/pull/32588)
- **Hexagon 后端优化**：改进 GDN F16 输出路径精度，提升了在 `--hex-oplower 1` 下 Qwen3.6-35B-A3B 的准确性。[PR #34902](https://github.com/ggml-org/llama.cpp/pull/34902)

---

### **4. 性能与优化**  
- **Vulkan（Intel B70）**：优化 Flash Attention 路径，减少寄存器溢出与分块开销；基准测试显示提示处理延迟最高提升 **约 15%**。[PR #35083](https://github.com/ggml-org/llama.cpp/pull/35083)
- **HIP（RDNA3）**：在展开的列之间重用 NVFP4 权重解码，提升 MMVQ 内核效率。[PR #35594](https://github.com/ggml-org/llama.cpp/pull/35594)
- **OpenCL（Adreno 850）**：针对 Adreno 850 的 IQ MoE 性能优化，通过减少内存停顿并优化行分组，提升 GEMM 与 MUL_MAT_ID 执行速度。[PR #35589](https://github.com/ggml-org/llama.cpp/pull/35589)
- **CPU（SVE128/NEON）**：通过对齐融合乘加顺序，修复 SVE 与 NEON 平台 q4_K/q8_K 点积结果不一致的问题 —— 确保在 ARM 平台间实现比特级一致。[PR #33543](https://github.com/ggml-org/llama.cpp/pull/33543)

> 📈 *总体来看，这些优化表明中端 GPU 与移动 SoC 的预填充吞吐量平均可提升 10–20%。*

---

### **5. 稳定性与回归问题**  
今日报告的关键稳定性问题包括：

| 问题 | 严重性 | 受影响平台 | 状态 | 修复 PR |
|------|----------|-------------------|--------|--------|
| `#35067`：Vulkan coopmat1 FLASH_ATTN_EXT 反转路径在部分 KV 块上返回 `-FLT_MAX` | ⚠️ 高 | AMD RDNA1/Radeon 4070 SUPER | 待处理 | ❌ 尚无修复 |
| `#34753`：Vulkan 中 `dequant_cache` 回归导致 AMD RDNA1 上预填充速度下降 **-5% 至 -9%** | ⚠️ 中 | AMD RX 5700 XT / Radeon 680M | 待处理 | ❌ 尚无修复 |
| `#33882`：gfx1152（Radeon 860M）上使用 Qwen4-35B-A3B-Q4_K_M 出现乱码输出 | 🔴 严重 | AMD GPU（HIP） | 已关闭 | ❌ 仍未解决 |
| `#31068`：SYCL XMX-ESIMD 路径使 Arc Pro B70 上 MoE 提示处理速度降低 **约 35%** | ⚠️ 中 | Intel Arc B70（Xe2） | 待处理 | ❌ 尚无修复 |

> 💡 *使用 AMD RDNA1（gfx101x）、Intel Arc B70 或启用了 FP8 的模型的开发者，建议在修复落地前临时使用 `--no-dequant-cache` 或禁用 `coopmat1` 路径进行测试。*

---

### **6. 对应用开发者的启示**  
- **谨慎使用 FP8**：尽管 FP8 KV Flash Attention 已可用，但在非 RTX 50xx 硬件上仍属实验性质。仅在通过 `--debug` 验证兼容性后，才可启用 `--flash-attn`。
- **充分利用 DFlash 的跨 GPU 配置**：`#35642` 的修复使得在异构设备间高效执行草稿到目标推理成为可能，且无性能损耗。
- **避免在旧版 AMD Vulkan 驱动上使用 `dequant_cache`**：若在 RDNA1 显卡上遇到预填充缓慢，请显式通过 `--no-dequant-cache` 禁用，直至 `#34753` 修复。
- **面向移动端与边缘设备优化**：随着 OpenCL/Adreno 支持增强及 Hexagon 精度修复，llama.cpp 已更适合用于针对 Snapdragon 8 Gen 2+ 与 Apple Silicon 的本地 LLM 应用。
- **关注 CI 中的回归问题**：多个开放缺陷影响核心推理质量（出现 NaN、乱码等）。生产部署建议锁定 `v1.1.1` 或更早稳定版本，直到 `#35067` 与 `#34753` 解决。

> 🔗 **推荐操作**：升级前，请对照 [GitHub 问题 #35067](https://github.com/ggml-org/llama.cpp/issues/35067)、[#34753](https://github.com/ggml-org/llama.cpp/issues/34753) 与 [PR #35642](https://github.com/ggml-org/llama.cpp/pull/35642) 审查您的部署栈。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

### **1. 今日亮点**  
Ollama 生态系统持续成熟，针对 `gemma4` 和 `qwen4` 模型的工具调用解析与上下文处理问题进行了关键修复，尤其在 JSON schema 保留以及 DFlash2 前缀缓存行为方面。值得注意的是，PR #20826 与 #20822 解决了 Glimmer 及 gemma4 渲染器中长期存在的问题，提升了代理工作流的可靠性。与此同时，Windows 用户体验改进（PR #20824）解决了打开“应用”标签页时持续出现控制台闪烁的问题。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未报告任何发布或破坏性变更。无新版本发布，亦无新的 API/配置破坏性改动。

---

### **3. 新模型与硬件支持**  
- **模型**：`mistral-5-nano` 现已在 Ollama Cloud 上正式支持（Issue #20793），但其文档仍错误描述了图像输入能力（Issue #20782）。  
- **硬件**：RTX 5060 笔记本版（Blackwell 架构）用户因 `fattn-mma-f16.cuh` 内核问题遭遇 CUDA 崩溃（Issue #20655），表明对新一代架构的支持尚不完整。  
- **后端**：ROCm/CUDA 集成显卡用户报告 `use_mmap: true` 被忽略（Issue #20751），导致必须强制使用 `--load-mode dio`，在大模型上存在内存膨胀风险。

---

### **4. 性能与优化**  
- **吞吐量下降**：当并发请求超过 3 个且槽位不连续时，由于键值缓存碎片化，解码吞吐量损失约 43%（Issue #20398）。建议方案：当 `OLLAMA_NUM_PARALLEL > 1` 时，默认启用 `--kv-unified`。  
- **DFlash2 缓存失效**：一旦对话超过草稿模型滑动窗口（约 2000 令牌），任意微小更改都会触发完整提示重预填充（Issue #20517）。PR #20828 旨在此类条件下恢复匹配快照。  
- **测试提速**：通过 PR #20730，CI Go 测试耗时从约 15 分钟缩短至约 6.5 分钟，显著加速开发迭代。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 影响 | 修复状态 |
|--------|------|-------|-----------|
| 🔴 高 | RTX 5060 笔记本版在 `fattn-mma-f16.cuh` 中发生 CUDA 崩溃（Issue #20655） | 系统不稳定；`OLLAMA_FLASH_ATTENTION=0` 无效 | ❌ 待处理 |
| 🔴 高 | `gemma4` 在工具 schema 中丢失 `pattern`、`enum` 与 `description`（Issue #20580） | 因缺少验证约束导致工具调用失败 | ✅ PR #20822 已合并 |
| 🟡 中 | `inferhunt` 在多轮助手回复间错误聚合 `ToolCalls`（Issue #20462） | 多轮推理过程中代理逻辑被破坏 | ⚠️ PR #20826 待审 |
| 🟡 中 | MLX 运行器在并发场景下出现上下文乱码（Issue #20402） | `OLLAMA_NUM_PARALLEL=4` 时返回错误结果 | ⚠️ PR #20828 正在解决根本原因 |
| 🟡 中 | `web_fetch` 使用远程 Ollama 服务而非本地渲染（Issue #20788） | 对敏感 URL 存在隐私与延迟隐患 | ⚠️ 仅功能请求 |

---

### **6. 对应用开发者的影响**  
- **在生产环境中的代理应用中谨慎使用 `gemma4` 与 `qwen4`**：确保工具 schema 包含 `pattern`、`enum` 与 `description`——这些字段当前会被丢弃，除非通过 PR #20822 显式渲染。  
- **在 PR #20828 合并前避免在 MLX 运行器上使用 `OLLAMA_NUM_PARALLEL > 1`**，因为并发请求可能导致上下文损坏。  
- **在 Blackwell GPU（RTX 5060）上禁用 Flash Attention**，通过设置 `OLLAMA_FLASH_ATTENTION=0` —— 但需注意这可能无法完全缓解 CUDA 崩溃问题（Issue #20655）。  
- **使用 `ollama run -x`** 支持代理工作流：现在会根据可用内存推荐模型（PR #20651），并原生支持通过 stdio 的 Agent Client 协议（PR #20815）。  
- **预期 `/v1/responses` 返回更严格的错误码**：`context_length_exceeded` 将正确暴露（PR #20515），有助于客户端实现更好的重试逻辑。

> 🔗 [GitHub Issues](https://github.com/ollama/ollama/issues) | [PRs](https://github.com/ollama/ollama/pulls)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-23**

---

### **1. 今日重点**  
最新发布的 **v1.115.0** 版本修复了代理中内存泄漏和 CPU 使用率回归的问题（问题 #59919），同时增强了安全性和可观测性，特别是在 MCP 网关令牌处理和日志脱敏方面。关键 PR 包括：流式响应中首次标记耗时（time-to-first-token）的改进（PR #60801），以及聊天补全成本核算的优化（PR #59374）。

---

### **2. 发布与破坏性变更**  
- **v1.115.0** 已发布，并通过 cosign 验证了 Docker 镜像签名：  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.115.0
  ```
  - 未报告破坏性 API 变更，但用户应查阅迁移说明以了解 `DualCache` TTL 行为变化（参见 PR #60676）。  
  - `default_redis_ttl` 未应用于 Redis 写入的修复现已上线——若依赖长期缓存条目，请确保配置一致性。

> 🔗 [GitHub Release v1.115.0](https://github.com/BerriAI/litellm/releases/tag/v1.115.0)

---

### **3. 新模型与硬件支持**  
今日未新增模型或硬件后端。但有以下更新：
- **Bedrock Claude Fable 5.1/5.2, Opus 5.6, Sonnet 5.6**：在 PR #60296 修复成本映射中缺失的 `token_count_model` 条目后，`count_tokens` 功能现已正确映射。
- **DeepInfra**：`seed`、`logprobs` 和 `user` 等参数现在会被正确拒绝并返回明确错误信息（PR #56702），提升了客户端验证能力。
- **Vertex AI Gemini Transcribe 1**：通过 `/v1/audio/transcriptions` 接口，现已支持通过 `customVocabulary` 实现自定义词汇功能（PR #59403）。

> 🔗 [Issue #60296](https://github.com/BerriAI/litellm/issues/60296) | 🔗 [PR #59403](https://github.com/BerriAI/litellm/pull/59403)

---

### **4. 性能与优化**  
- **首次标记时间（TTFB）**：现在在首个真实标记到达时记录，而非空闲心跳包（PR #60801）。解决了此前 Prometheus 指标误导问题——原本 38 秒的思考阶段显示延迟约为 2 秒。
- **标记计数准确性**：通过将 **DeepSeek R1 与 R1-0528** 的分词器从 cl100k_base 切换至 DeepSeek 原生分词器（PR #60331），修复了错误的标记计数问题。此前中文提示词的标记数被高估约 1.8 倍。
- **模型列表查找性能**：团队模型标签查找性能从每查询约 25ms 优化至单次遍历获取（PR #59637），显著降低了拥有数千个标签模型团队的开销。

> 🔗 [PR #60801](https://github.com/BerriAI/litellm/pull/60801) | 🔗 [PR #60331](https://github.com/BerriAI/litellm/pull/60331) | 🔗 [PR #59637](https://github.com/BerriAI/litellm/pull/59637)

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| 在相同负载下，从 v1.105.1 升级至 v1.114.1 时，代理 CPU 使用率上升 **+46%**（问题 #59919） | ⚠️ 高 | 开放 | 进行中 |
| 每个打开的 `/mcp` 会话均在内存中保留所有 MCP 服务器配置的深层副本（问题 #60553） | ⚠️ 高 | 开放 | 尚未修复 |
| `function.strict: true` 在向 Anthropic 发送工具时被静默丢弃（问题 #51230） | ⚠️ 中 | 已关闭 | ✅ 已修复 |
| `count_tokens` 对 Bedrock Claude Fable 5.1/5.2 等返回 404（问题 #60296） | ⚠️ 中 | 已关闭 | ✅ 已修复 |
| 固定成本边际的流式聊天仅在 `x-litellm-response-cost` 中返回固定金额（问题 #46364） | ⚠️ 中 | 开放 | 进行中 |

> 🔗 [Issue #59919](https://github.com/BerriAI/litellm/issues/59919) | 🔗 [Issue #60553](https://github.com/BerriAI/litellm/issues/60553)

---

### **6. 对应用开发者的启示**  
- **避免 CPU 膨胀**：若您使用 v1.105.1 → v1.114.1+ 版本，请密切监控代理的 CPU 使用情况；建议暂定于 v1.115.0 或更早版本，直至 #59919 修复完成。
- **安全与可观测性**：在使用 MCP 集成时需谨慎——会话中无限制的内存保留可能导致高并发下的内存溢出（OOM）。建议启用基于角色的访问控制（经由 PR #59977、#59978 新增增强）。
- **成本准确性**：确保支出日志反映真实使用情况——PR #59374 保证了聊天输出标记已正确计入日志与批次。
- **工具链与验证**：预计对 DeepInfra、Gradient AI 等提供方的参数校验将更严格（如 `seed`、`tools`）。客户端需妥善处理 `UnsupportedParamsError` 异常。
- **流式可靠性**：随着 TTFB 测量更加精准，对真实用户感知延迟的监控与告警能力将大幅提升。

> 📌 小贴士：谨慎使用 `set_verbose=True` —— PR #34705 指出，原始 API 密钥和控制字符可能未经净化即被记录。

---  
*简报生成时间：2026-12-23 | 来源：[BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-23**

#### **1. 今日亮点**  
Unsloth 团队在 AMD ROCm、Intel Vulkan 以及 Apple MLX 后端上实现了显著的稳定性与性能提升，多个 PR 集中解决了启动延迟、非有限 logit 崩溃问题，并优化了内存管理。关键改进包括：Radeon AI PRO R9700 上图像生成速度提升 15%，Tesla T4 上 INT8 推理延迟降低，以及在系统内存受限时对大上下文负载的稳健处理。

#### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性变更。*  
最新稳定版本仍为 `0.1.940-beta`（截至 `2026.12.22`）。未报告迁移说明或配置破坏性更新。

#### **3. 新模型与硬件支持**  
- **AMD ROCm (gfx1201)**：已确认完整支持 Qwen4-35B-A3B 与 MiniMax-H3-Image 模型；近期修复解决了非有限 logit 及提示处理退化问题。  
- **Intel Arc A770 (Vulkan)**：通过 PR #25171 修复可复现的推理失败问题（解决视觉解码期间崩溃）。  
- **Apple MLX (arm64)**：通过 PR #25179 改进长提示上下文处理能力；现已更高效地利用可用内存。  
- **NVIDIA FP8 (RTX 40/50 系列)**：通过 PR #25174 恢复流式量化模型的 LoRA 支持。

#### **4. 性能与优化**  
- **Qwen4-35B-A3B**：在具备充足内存的 Mac 平台上，提示处理速度提升 **12–16%**（PR #25179）。  
- **MiniMax-H3-Image**：得益于优化的注意力核选择，在 Radeon AI PRO R9700 (gfx1201) 上实现 **15% 的推理加速**（PR #25176）。  
- **INT8 推理 (Tesla T4)**：消除图像生成间的 3.5 秒延迟（PR #25168）。  
- **系统内存规划**：通过尊重系统内存限制，防止仅使用 CPU 构建时的内存溢出崩溃（PR #25173）。  
- **Flash Attention 测试**：现在按 GPU 类型缓存——不再每次启动都重新检查（PR #25167）。

#### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 修复 PR | 说明 |
|--------|------|------|--------|------|
| 严重 | Qwen4-35B-A3B 在 ROCm gfx1201 上出现非有限 logit | 打开 (#24619) | N/A | 影响 R9700 与 RX 7900 系列；与推测解码及 MTP 报告相关 |
| 高 | Windows/ROCm 上约 100 个 token 后崩溃（Inkling-2-Mini-GGUF） | 已关闭 (#20480) | N/A | 已在 `2026.11.1` 修复，但用户仍报告不稳定性 |
| 高 | 在 2-GPU 分割下，`llama-server` 在视觉解码时崩溃（ROCm gfx1100） | 打开 (#24663) | N/A | 来自上下文检查点回滚的回归；触发 GGML_ASSERT 失败 |
| 中 | `generate(..., past_key_values=prefix_cache)` 在 transformers 5.24+ 上失败 | 打开 (#24843) | N/A | #497 的回归；影响 Llama/Qwen3/Mistral |
| 中 | 桌面应用在启动画面卡死（WebKit 渲染器） | 打开 (#24580) | N/A | 报告于 Ubuntu + CUDA 系统 |
| 低 | UI 警告让非新手用户感到困惑 | 打开 (#25016) | N/A | 微小用户体验问题 |

> ✅ **正在进行中的修复**：多个 PR 正在处理内存估算错误（如 #24685 中 Metal 过度估算）和 MoE 模型中陈旧权重加载问题（#24824）。

#### **6. 对应用开发者的意义**  
- **对于重度 GPU 推理应用**：优先选用 ROCm 与 Vulkan 构建以适配 AMD/Intel 硬件——近期优化可带来最高 **15% 的图像生成速度提升**，并彻底消除启动卡顿。  
- **当使用 LoRA 或大上下文时**：避免在 AMD GPU 上使用 `--fit-target` 默认值；手动调优以防止过度占用显存（参见 #24637）。  
- **微调工作流**：梯度检查点现在可在因 OOM 失败时重试步骤（PR #25180），提升低显存设备（如 RTX 2080 Ti）上的训练鲁棒性。  
- **模型托管服务**：在内存受限系统上使用 `unsloth studio` 时需谨慎——自动缩放可能导致无 GPU 后端时崩溃（PR #25173）。  
- **自定义模型集成**：图像工具现在尊重本地文件路径，并跳过冗余的 Hugging Face 检查（PR #25170），单模型加载时间最多减少 7 次请求。

👉 **推荐操作**：  
- 升级至 `0.1.940-beta` 以获取最新稳定性修复。  
- 关注 [PR #25167](https://github.com/unslothai/unsloth/pull/25167) 以了解 Flash Attention 缓存优化进展。  
- 在部署前于 ROCm gfx1201/gfx1100 上测试关键工作负载——非有限 logit 仍是已知风险。

---  
*本摘要基于 GitHub 数据整理：[unslothai/unsloth](https://github.com/unslothai/unsloth)*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*