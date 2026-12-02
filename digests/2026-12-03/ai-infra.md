# AI 基础设施日报 2026-12-03

> 生成时间: 2026-12-02 17:48 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-03**

---

### **1. 生态概览**

2026年末，AI基础设施格局正迅速向异构化、代理就绪（agent-ready）系统融合。各项目不再局限于特定硬件或部署模式——vLLM、SGLang 和 Unsloth 正积极扩展对 AMD ROCm、Intel XPU 以及 NVIDIA B200 的支持；而 LiteLLM 与 Ollama 则作为统一网关，连接云与边缘。**代理推理（agentic inference）** 的趋势已十分明显：推测解码、会话感知的 KV 缓存、PD 分离架构以及工具路由已成为核心研发重点。与此同时，性能优化已超越单纯吞吐量——焦点转向内存效率、容错能力与跨平台一致性。

---

### **2. 活动对比**

| 项目       | 问题（开放） | PR（开放/近期） | 发布状态         |
|------------|--------------|-----------------|------------------|
| **vLLM**   | 48           | 78              | 稳定版 v0.33.0；无新发布 |
| **SGLang** | 52           | 91              | v1.0 追踪中；无发布 |
| **llama.cpp** | 64        | 112             | v1.1.0-dev；存在破坏性变更 |
| **Ollama** | 57           | 46              | v0.40.19 待发布（LTS 稳定版） |
| **LiteLLM** | 42          | 63              | v1.113.0-rc.1（RC）；LTS 版本 v1.108.22 |
| **Unsloth** | 53         | 89              | 无发布；开发活跃 |

> ✅ *洞察*：**llama.cpp** 在活动数量上领先（PR 数量），反映出其作为基础运行时的核心角色。**SGLang** 展现出最强的前瞻性动力，其 v1.0 规划及对 B200 的激进集成尤为突出。

---

### **3. 模型支持竞赛**

| 新模型 / 架构                 | 支持项目                              | 说明 |
|-------------------------------|----------------------------------------|------|
| **Inkling 2 Small / Mini**    | vLLM, SGLang, llama.cpp, Ollama, Unsloth | vLLM/SGLang 领先，实现完整推测支持；Ollama 仍存在解析器缺陷 |
| **MiniMax M3.1 Flash**       | vLLM                                   | 唯一具备原生支持的项目 |
| **Qwen3.8-Flash-Next-Quark-MXFP4** | SGLang                             | 首个推出该混合量化变体的项目 |
| **gemma-4-31B-it-speculator.dflash2** | SGLang                          | 实验性 DFlash2 支持 |
| **ERNIE-4.5-VL**              | SGLang, Ollama                         | SGLang 具备更优的工具模式处理能力 |
| **Amazon-FMR/Ergo**           | llama.cpp                              | 唯一支持 GGUF 转换的项目 |
| **Olala v1.0 mini 7A1B**     | llama.cpp                              | 早期实验性支持 |
| **Gemini `gemini-4-live`**   | LiteLLM                                | 完整成本追踪与元数据支持 |
| **Azure `gpt-6.1-terra`**    | LiteLLM                                | 一级支持，推理耗时：无 |
| **Fal AI `veed/reframe`**    | LiteLLM                                | 新增视频到视频端点 |

> 🏆 **胜者**：**SGLang** 与 **LiteLLM** 在前沿模型覆盖方面领先，尤其在**多模态**、**推测性**与**云原生 API 模型**领域表现突出。  
> 🚩 **警示**：**Ollama** 与 **Unsloth** 在 Inkling 2 等新模型的解析与稳定性方面存在明显短板。

---

### **4. 性能前沿**

| 关注领域               | 领先项目                             | 核心创新 |
|------------------------|--------------------------------------|----------|
| **KV 缓存优化**         | vLLM, SGLang, llama.cpp              | TurboQuant, Q2_0M, 每张量视图缓存、可扩展缓存机制 |
| **推测解码**            | vLLM (ReplaySSM), SGLang (NGRAM + DSpark), Unsloth (MTP) | 门控 DeltaNet、树形草稿生成器、插件绑定 |
| **分布式服务**          | vLLM, SGLang                         | 跨超节点 KV 共享、PD 分离、多节点 RL 容错 |
| **硬件专用内核**        | SGLang (B200), vLLM (ROCm gfx950), llama.cpp (Hexagon/Vulkan) | Triton 回退、FP8 复用、融合卷积链 |
| **内存效率**            | llama.cpp (Q2_0M), vLLM (TurboQuant), Ollama (MoE 计账) | 新型量化技术实现最高 50% 显存节省 |

> 🔥 **趋势**：前沿已从单卡峰值性能转向**多节点弹性**、**内存感知执行**与**硬件特化内核融合**——尤其在新兴架构上表现显著。

---

### **5. 层级定位**

| 项目       | 主要层级                          | 角色摘要 |
|------------|------------------------------------|----------|
| **vLLM**   | **服务引擎**                       | 高吞吐、低延迟推理引擎，深度优化 GPU 内核 |
| **SGLang** | **代理推理平台**                   | 下一代代理引擎：支持 PD 分离、超节点 KV 共享、插件集成推测 |
| **llama.cpp** | **本地运行时 / 嵌入式后端**      | 通用推理后端，适用于 CPU/GPU/NPU；适合边缘、移动端与离线场景 |
| **Ollama** | **开发者网关 / CLI 运行时**        | 统一本地体验，支持模型预加载、嵌入式 API 与用户体验优化 |
| **LiteLLM** | **多供应商网关 / 控制平面**       | 整合云服务接口（Azure、Bedrock、Gemini），提供成本追踪、安全护栏与路由健康监控 |
| **Unsloth** | **微调 + 本地代理工作室**         | 混合训练/推理环境，支持 LoRA、ONNX GenAI 及远程连接工具 |

> 📌 **战略洞察**：生态正分化为**执行引擎**（vLLM、SGLang）、**运行时后端**（llama.cpp）、**开发者网关**（Ollama）、**控制平面**（LiteLLM）与**训练/工作室平台**（Unsloth）。

---

### **6. 趋势信号**

#### 🔍 **从当前活动提取的关键行业趋势**
1. **异构硬件就绪性**：所有主要项目均已支持 AMD ROCm、Intel XPU 与 NVIDIA B200 —— 标志着 CUDA 单一生态时代的终结。
2. **以代理为中心的设计**：推测解码、PD 分离、会话感知缓存已不再是实验性功能，而是下一代推理栈的核心。
3. **内存效率成为差异化关键**：新型量化技术（Q2_0M、NVFP4）与缓存优化正成为重要卖点，尤其在长上下文与边缘场景中。
4. **网关融合趋势**：LiteLLM 与 Ollama 正模糊本地运行时与云网关的界限——开发者期望无论后端如何，都能获得统一的 API 体验。
5. **稳定性优先于速度**：尽管持续创新，但**严重回归问题**（崩溃、卡死、无声数据损坏）仍主导问题日志——表明**生产就绪性**已成为首要关注点。

#### 🛠️ **应用开发者应重点关注事项**
- **避免在生产环境中使用前沿构建版本**，除非已针对已知问题完成验证（如 vLLM DeepSeek-V4-Pro 卡死、SGLang B200 核心转储）。
- **优先选择 `lts` 或 `stable` 标签**（LiteLLM、Ollama）以确保可靠性。
- **严格测试模型+后端组合**——例如：Hexagon + Qwen3、macOS MLX + Qwen3.8B、AMD APU + ROCm。
- **监控无声数据损坏**（如 llama.cpp Hexagon RMS_NORM 问题）与**数据类型不匹配**（SGLang HiCache）。
- **早期设计代理工作流**：使用 `OLLAMA_NO_THINK`、`--enable-return-routed-experts` 与 `ReplaySSM` 强制确定性与可扩展性。

> ✅ **最终建议**：采用**模块化与降级路径设计**——目前尚无单一栈能在所有硬件与模型上完全满足生产需求。建议以 **LiteLLM 作为网关**，**vLLM/SGLang 作为引擎**，**llama.cpp/Unsloth 作为后端**，**Ollama 作为开发者沙盒**。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-03**

#### **1. 今日亮点**  
vLLM 项目持续扩展对下一代模型和硬件的支持，ROCm（AMD）与 Intel GPU 的集成工作正加速推进。重点方向包括提升 **KV 缓存正交性**、**多模态抢占支持** 和 **强化学习工作流的容错能力**，同时注意力核函数与量化流水线的性能优化也在持续改进中。

#### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新版本或破坏性变更。*  
然而，围绕 **FlashInfer 内核打包 (#68243)** 和 **Rust 前端采用 (#68784)** 的持续努力，预示着未来将向更模块化、高性能的服务架构演进，尤其适用于高吞吐推理场景。

#### **3. 新模型与硬件支持**  
- **ROCm**：新增对 **Inkling 2 Small** (`thinkingmachines/Inkling-2-Small`) 和 **MiniMax M3.1 Flash** 的支持，采用 `nvfp4_per_token` 量化方案在 MI350X (gfx950) 上实现低延迟推理。  
  🔗 [PR #67685](https://github.com/vllm-project/vllm/pull/67685), [PR #70882](https://github.com/vllm-project/vllm/pull/70882)  
- **Intel GPU**：扩展 Recipes 工具链以支持 **Intel Arc Pro B70 (XPU)**，具备自动硬件检测、调优与布局扫描能力。  
  🔗 [PR #69091](https://github.com/vllm-project/vllm/pull/69091)  
- **多模态**：增强对 **MiniCPM-V 4.6/4.7** 的支持，正确处理 `slice_mode`、`scale_resolution` 与 `use_image_id`。  
  🔗 [PR #70878](https://github.com/vllm-project/vllm/pull/70878)

#### **4. 性能与优化**  
- **注意力核函数**：PR #66963 与 #66972 引入 per-tensor view 缓存机制用于 DiffKV，以及 FlashInfer/ROCm 间的共享 KV 视图，减少冗余内存操作。  
  🔗 [PR #66963](https://github.com/vllm-project/vllm/pull/66963), [PR #66972](https://github.com/vllm-project/vllm/pull/66972)  
- **推测解码**：PR #69775 添加对 `ReplaySSM` 的支持，实现更快的 Gated DeltaNet 推测解码，延续此前 GDN 工作成果。  
  🔗 [PR #69775](https://github.com/vllm-project/vllm/pull/69775)  
- **量化**：正在对 **NVFP4 仅草稿阶段 LM-head 量化** 在 Blackwell GPU 及多种模型家族上的有效性进行验证。  
  🔗 [Issue #66101](https://github.com/vllm-project/vllm/issues/66101)  
- **内存效率**：推进 **TurboQuant KV 缓存** 与 **可扩展 KV 缓存** 研究，旨在降低内存开销并提升利用率。  
  🔗 [Issue #53334](https://github.com/vllm-project/vllm/issues/53334), [Issue #68184](https://github.com/vllm-project/vllm/issues/68184)

#### **5. 稳定性与回归问题**  
- **严重卡死**：v0.28.0 在 2×16 H100 节点上进行分布式推理时，使用 **DeepSeek-V4-Pro** 会无限期卡死——可复现但尚未修复。  
  🔗 [Issue #53894](https://github.com/vllm-project/vllm/issues/53894)  
- **内存回归**：**Qwen3.5 GDN** 相较旧版本出现约 1.9 倍吞吐下降及 +1.15 GiB 内存占用增加。  
  🔗 [Issue #53787](https://github.com/vllm-project/vllm/issues/53787)  
- **GPU 特定问题**：  
  - GLM-5.3-Flash 在 ROCm gfx950 上因 `SparseAttnIndexerKpool.forward_hip()` 中缺少 `gate_score` 导致失败。  
    🔗 [Issue #53943](https://github.com/vllm-project/vllm/issues/53943)  
  - MiMo-V2.6-Flash-MOPD 在 TP > 1 时 DFlash 接受度崩溃。  
    🔗 [Issue #66387](https://github.com/vllm-project/vllm/issues/66387)  
- **输出错误**：**Qwen3-VL-Embedding** 模型在线与离线推理结果不一致。  
  🔗 [Issue #33167](https://github.com/vllm-project/vllm/issues/33167)

#### **6. 对应用开发者的启示**  
- **期待更好的多 GPU 与跨平台可扩展性**：近期对 ROCm 与 Intel XPU 的支持，非常适合异构集群部署。  
- **放心使用 Rust 前端（`vllm serve`）**：其已接近默认状态，提供更低延迟与更优稳定性。  
- **对于智能体系统**，请关注 **会话感知 KV 缓存提示 (#52113)** 与 **强化学习容错能力 (#69590)**，为未来系统韧性做准备。  
- 若使用 DeepSeek-V4-Pro 或 Qwen3.5 GDN，**谨慎使用最新 vLLM 版本**：性能回归可能影响生产环境。  
- 在监管类应用中，建议考虑 **原生水印功能 (#53916)** 与 **结构化输出模式共享 (#58697)**，以满足合规与互操作性要求。

> ✅ *建议*：在回归问题修复前，请锁定至稳定版 v0.33.0；在预发环境测试新模型（如 Inkling、MiniMax M3.1）时，启用 `--enable-auto-tool-choice` 与 `--max-model-len` 调优。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

### **1. 今日亮点**  
SGLang项目持续加速下一代AI推理基础设施的就绪进程，重点聚焦于NVIDIA B200 GPU的兼容性与SM100/SM120架构上的稳定性修复。今日关键PR解决了`--speculative-algorithm NGRAM`启动崩溃、W8A8 int8模型以及FP8 KV缓存不匹配等问题——这些曾是Blackwell硬件部署的主要障碍。与此同时，代理缓存调度（Agentic Cache Scheduling）和PD解耦（PD disaggregation）的持续推进，为可扩展的多节点代理系统铺平了道路。

---

### **2. 发布与破坏性变更**  
*过去24小时内未报告新版本发布或破坏性API/配置变更。*  
然而，**SGLang 1.0正在积极追踪** ([#50045](https://github.com/sgl-project/sglang/issues/50045))，重点在于强化现有功能、强制配置校验，并为1.x系列定义向后兼容策略。从0.5.x升级可能需要代码修改；详见该问题中的[升级说明](#upgrade-notes)。

---

### **3. 新模型与硬件支持**  
- **NVIDIA B200 (SM100/SM120)**：今日多项修复确保对以下特性的支持：
  - `--speculative-algorithm NGRAM` 配合树形草稿生成器
  - 通过Triton实现的W8A8 int8线性核（修复 [#54769](https://github.com/sgl-project/sglang/pull/54769)）
  - FP8 KV缓存（`fp8_e4m3`, `fp8_e5m2`）及正确的后端降级机制 ([#54767](https://github.com/sgl-project/sglang/pull/54767), [#54768](https://github.com/sgl-project/sglang/pull/54768))
- **AMD**：持续优化QSA注意力机制中FP8输入复用 ([#54761](https://github.com/sgl-project/sglang/pull/54761))，显著提升MI45x级别GPU性能。
- **Intel Xeon CPU**：2026年第四季度路线图聚焦MoE执行与扩散工作负载 ([#44675](https://github.com/sgl-project/sglang/issues/44675))。
- **新模型**：已解决对 `Qwen3.8-Flash-Next-Quark-MXFP4-AttnFP8-PLEFP8`、`gemma-4-31B-it-speculator.dflash2` 以及 `ERNIE-4.5-VL`（含`--enable-return-routed-experts`修复）的支持。

---

### **4. 性能与优化**  
- **内核级优化**：
  - **AMD**：在QSA中复用动态FP8输入于QKV与索引投影之间，将冗余量化减少约96%（基于跟踪数据）([#54761](https://github.com/sgl-project/sglang/pull/54761))。
  - **NVIDIA**：在SM100上默认使用Triton注意力处理树形推测草稿，提升运行时效率 ([#54771](https://github.com/sgl-project/sglang/pull/54771))。
- **代理系统设计**：
  - **超节点范围内的KV共享**通过PR #54368启用，允许超节点域内各引擎间共享L1/L2缓存 ([#43098](https://github.com/sgl-project/sglang/issues/43098))。
  - **PD解耦**：当前工作致力于实现预填充请求无需预先知晓引导工作节点（bootstrap worker）即可发起 ([#54655](https://github.com/sgl-project/sglang/issues/54655))，从而支持外部协调器如`llm-d-router`。

---

### **5. 稳定性与回归问题**  
*今日报告的关键稳定性问题包括：*  
1. **B200上的CUDA核心转储** ([#26340](https://github.com/sgl-project/sglang/issues/26340))：CI自动收集的核心转储事件表明在PR测试期间存在持续崩溃。评论数超过395条；目前尚无已知修复方案。严重程度高。  
2. **在ERNIE-4.5-VL上启用`--enable-return-routed-experts`导致启动崩溃** ([#53934](https://github.com/sgl-project/sglang/issues/53934))：配置模式（`moe_k`）与预期字段（`num_experts_per_tok`）不匹配。已在PR #53934中修复，待合并。  
3. **FP16/BF16 HiCache数据损坏** ([#51045](https://github.com/sgl-project/sglang/issues/51045))：以不同`--dtype`重启服务会重用旧的FP16 KV数据，导致返回垃圾作为BF16。需在`hicache_storage.py`中修复。  
4. **macOS CPU设备失败** ([#50915](https://github.com/sgl-project/sglang/issues/50915))：`--device cpu`因macOS上`lscpu`调用错误而失败。目前无可用临时解决方案。

> ✅ *已合并或进行中的修复*：  
> - [#54766](https://github.com/sgl-project/sglang/pull/54766)：启动时拒绝`float16 + DeepEP`  
> - [#54767](https://github.com/sgl-project/sglang/pull/54767)：强制`fp8_e5m2`禁用`trtllm_mha`  
> - [#54768](https://github.com/sgl-project/sglang/pull/54768)：阻止通过FP8 KV缓存执行FA4预填充

---

### **6. 对应用开发者的意义**  
- **在B200上部署？** 使用`--attention-backend fa4`，避免在`fp8_e5m2`场景下使用`trtllm_mha`，当使用`float16`时优先选择Triton作为MoE/MLA后端。除非已应用最新补丁，否则避免使用`--speculative-algorithm NGRAM`。
- **构建带推测能力的代理？** DSpark对插件运行时的绑定（[#54361](https://github.com/sgl-project/sglang/pull/54361)）实现了与NVIDIA插件更紧密的集成——非常适合低延迟、高吞吐的代理场景。
- **使用PD解耦？** 期待路由灵活性提升：PR #54655允许预填充请求仅通过`bootstrap_port`由未知工作节点处理——完美适配基于Envoy/EPP的网关。
- **避免隐藏缺陷？** 注意HiCache dtype不匹配问题（#51045）和macOS上的`lscpu`错误（#50915）。重启前务必验证模型与dtype的一致性。

> 🔗 *保持更新*：通过 [#42752](https://github.com/sgl-project/sglang/issues/42752) 和 [#17050](https://github.com/sgl-project/sglang/issues/17050) 监控CI健康状况，关注不稳定的测试趋势。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 摘要 – 2026-12-03**

---

### **1. 今日亮点**  
最新一轮更新聚焦于 Vulkan、SYCL、CUDA 及 Hexagon 后端的正确性修复与性能调优。关键修复解决了影响 Qwen 模型在 Hexagon（v75/v81）上的 GPU 内核缺陷、Vulkan 性能下降问题，以及 SYCL 张量布局异常。新增对 `Q2_0M` KV 缓存量化和融合 Inkling 2 卷积链的支持，显著提升特定工作负载的效率。

---

### **2. 发布与破坏性变更**  
今日未发布新版本。但多个 PR 引入了破坏性变更或行为变动：  
- **`--spec-type draft-mtp` 在 v1.1.0-dev 中接受率显著下降**，因草稿令牌处理方式变更（参见 [Issue #33126](https://github.com/ggml-org/llama.cpp/issues/33126)）。依赖推测解码的用户可能观察到吞吐量降低。  
- **新增 `ggml_rope_angles()` API** — 引入一种新 RoPE 机制，从张量中读取旋转角度（PR [#33549](https://github.com/ggml-org/llama.cpp/pull/33549)），支持高级注意力模式，但需模型层面适配。

---

### **3. 新模型与硬件支持**  
- ✅ **新模型支持**：  
  - 实验性支持 **Olala v1.0 mini 7A1B**，一种混合 Mamba-3 MIMO + 差分 TPA 架构（PR [#33432](https://github.com/ggml-org/llama.cpp/pull/33432)）。  
  - 通过 GGUF 转换支持 **Amazon-FMR/Ergo**（PR [#33485](https://github.com/ggml-org/llama.cpp/pull/33485)）。  
- ✅ **硬件与后端增强**：  
  - **Hexagon**：优化 IQ2_XSS 网格收集操作（PR [#33407](https://github.com/ggml-org/llama.cpp/pull/33407)）；修复 F8_E4M3 INF 缩放处理问题（PR [#33497](https://github.com/ggml-org/llama.cpp/pull/33497)）。  
  - **Vulkan**：融合 Inkling 2 短卷积链（PR [#33500](https://github.com/ggml-org/llama.cpp/pull/33500)）；短行采用每行一个线程（PR [#33197](https://github.com/ggml-org/llama.cpp/pull/33197)）。  
  - **SYCL**：扩展 K 型验证至 V 型（PR [#32703](https://github.com/ggml-org/llama.cpp/pull/32703)）；支持 OUT_PROD 中非连续的 F32 src0（PR [#33544](https://github.com/ggml-org/llama.cpp/pull/33544)）。  
  - **CPU**：在 VL128/VL256 下为 `ggml_vec_dot_q8_0_q8_0` 添加 SVE i8mm 路径（PR [#33545](https://github.com/ggml-org/llama.cpp/pull/33545)）。

---

### **4. 性能与优化**  
- 🔥 **Inkling 2 Mini（RTX 5070 Ti）**：  
  - `depth_mix_f32` 向量化为 float4 → **深度 0 时解码吞吐提升 5.9%**，**深度 4096 时提升 5.6%**（PR [#33507](https://github.com/ggml-org/llama.cpp/pull/33507)）。  
- 🚀 **Vulkan**：  
  - 融合 Inkling 2 短卷积链减少内核启动开销；改善小序列推理流程。  
  - 每行一个线程优化降低短行共享内存压力（PR [#33197](https://github.com/ggml-org/llama.cpp/pull/33197)）。  
- ⚙️ **Hexagon**：  
  - IQ2_XSS 网格收集优化改善数据访问模式（PR [#33407](https://github.com/ggml-org/llama.cpp/pull/33407)）。  
- 💾 **内存效率**：  
  - 提出 **Q2_0M KV 缓存量化方案**（PR [#33243](https://github.com/ggml-org/llama.cpp/pull/33243)），在 CPU/Vulkan 上长上下文任务中可将显存占用降低高达 50%。

---

### **5. 稳定性与回归问题**  
今日报告多个严重稳定性问题：  
1. **Qwen3.5/Qwen3.8 模型在 Hexagon（HOSTBUF=1）上产生垃圾输出**，因 RMS_NORM 读取错误（Issue [#32994](https://github.com/ggml-org/llama.cpp/issues/32994)）。修复方法：设置 `GGML_HEXAGON_HOSTBUF=0`。  
2. **SYCL：Gemma 4 26B-A4B 专家张量被放置在 CPU** → 在 Intel Arc B70 上提示处理速度慢 10 倍（Issue [#33494](https://github.com/ggml-org/llama.cpp/issues/33494)）。  
3. **RPC + Vulkan 张量拆分导致崩溃**，由生命周期漏洞引起（Issue [#30954](https://github.com/ggml-org/llama.cpp/issues/30954)）。  
4. **Qwen3-ASR 在通过 `llama_batch_ext_add_embd` 注入输入嵌入时输出垃圾数据**（Issue [#33526](https://github.com/ggml-org/llama.cpp/issues/33526)）。  
5. **Vulkan：近期构建版本性能下降**（Issue [#24066](https://github.com/ggml-org/llama.cpp/issues/24066)）—— 用户报告在 RX 6600 上解码速度下降约 10–15%。

> ✅ **修复进行中**：部分回归问题已有修复 PR（如针对 SYCL 的 #33544，Vulkan 的 #33500），但尚未完全解决最严重的几个问题。

---

### **6. 对应用开发者的影响**  
- **在 v1.1.0 修复前避免在生产环境使用 `--spec-type draft-mtp`** — 预期草稿接受率下降 60%。若稳定性关键，请使用 `draft-mtf` 或回退至 b12808。  
- **若使用 Hexagon（Android/Snapdragon）**：请设置 `GGML_HEXAGON_HOSTBUF=0` 以防止 Qwen3 模型出现静默数据损坏。  
- **在 Intel Arc 显卡上实现低延迟推理时**：避免在 `--spec-type draft-mtp` 下使用 `--split-mode layer` — 此组合会引发卡死（Issue [#33282](https://github.com/ggml-org/llama.cpp/issues/33282)）。  
- **若可用，使用 `Q2_0M` KV 缓存** 以减小高上下文大模型的显存占用 — 尤其适用于移动端或边缘部署场景。  
- **监控 Vulkan 性能**：近期版本在 AMD 显卡上出现回归；若依赖稳定吞吐，建议锁定至 `b12808` 或更早版本。

> 🔗 **推荐操作**：  
> - 检查 [GitHub Issues](https://github.com/ggml-org/llama.cpp/issues) 中与您硬件/后端组合相关的问题。  
> - 在 Android 设备上测试 `GGML_HEXAGON_HOSTBUF=0`。  
> - 更新至最新 PR，如 [#33500](https://github.com/ggml-org/llama.cpp/pull/33500)，以获得 Inkling 2 优化支持。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-03**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，开发重点聚焦于稳定性、性能调优及开发者工具改进。关键工作包括修复 Inkling 2 解析器的若干问题（解决工具名称处理和空响应问题）、通过 `/api/embed` 接口增强模型预加载功能，以及优化聊天侧边栏渲染效率。一项重要 PR 引入了 `OLLAMA_NO_THINK` 支持，可全局禁用 LLM 调用中的推理步骤——对需要确定性行为的代理工作流极具价值。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
- **待定**：v0.40.19 预计将包含对 `nohistory` 状态持久化问题（#20097）和聊天历史渲染延迟（#20090）的修复。  
- **注意**：下一次发布可能涉及 Modelfile 中环境变量注入方式的变更（#8607），支持在提示词中动态插入当前日期/时间等上下文信息——尤其对 Windows 部署场景意义重大。

---

### **3. 新模型与硬件支持**  
- **新模型请求**：[Mistral Multimodal Embed 1B (Clipstral)](https://github.com/ollama/ollama/issues/20040) 请求加入库中；该双编码器模型支持文本、图像和视频，采用 Apache-2.0 许可证。  
- **硬件与后端更新**：
  - AMD ROCm 在 Windows 上的支持仍处于审查阶段：在 RX 7800 XT 上完成 GPU 完全卸载后观察到主机内存使用量过高（#19899）。  
  - macOS M4 Pro 上的 MLX 后端在 v0.40.17 中对 Qwen 3.8B 出现严重性能下降（#19866），表明可能存在内核或内存布局问题。

---

### **4. 性能与优化**  
- **聊天侧边栏渲染**：PR #20090 通过批量渲染聊天历史（初始 50 行，后续懒加载）显著改善用户体验，当处理 10,000 条缓存聊天时，平均加载时间从 **1,670ms 降低至约 100ms 以下**。  
- **模型预加载**：文档现已明确说明，调用 `/api/embed` 且不传入输入时会触发嵌入模型的内存预加载（#20101），有助于提升检索密集型应用的冷启动延迟表现。  
- **内存统计**：PR #19632 将上游 MoE VRAM 统计修复扩展至模型分割场景，提升了 GPU 分割精度，并降低了推理过程中的过度分配风险。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR | 备注 |
|------|----------|--------|--------|-------|
| [#19866](https://github.com/ollama/ollama/issues/19866) – macOS M4 Pro MLX Qwen 3.8B 性能下降 | 严重 | 开放 | 无 | v0.40.17 版本引入；严重影响本地推理速度。 |
| [#20074](https://github.com/ollama/ollama/issues/20074) – Inkling 2 Mini 返回空响应 | 高 | 已关闭 | 无 | 模型可正常加载，但无输出，尽管在 llama.cpp 和 Unsloth Desktop 中运行正常。 |
| [#20079](https://github.com/ollama/ollama/issues/20079) – Inkling 2 解析器拒绝包含 `__` 的工具名称 | 中等 | 开放 | 无 | 因命名规范导致与 Home Assistant 集成中断。 |
| [#19696](https://github.com/ollama/ollama/issues/19696) – Windows 上长提示词时 `/api/chat` 偶发 500 错误 | 中等 | 已关闭 | 无 | 约 19 秒后出现；重试通常成功。疑似 TCP keep-alive 或流超时问题。 |

> 🔧 *旨在解决解析边缘情况（如 #20046、#20025）的 PR 有望防止 Gemma 4 与 Inkling 2 模型中静默丢失工具调用的问题。*

---

### **6. 对应用开发者的意义**  
- **使用 `OLLAMA_NO_THINK=true`**（通过 PR #17739）强制依赖结构化工具的代理实现确定性行为——适用于生产系统中因推理不确定性导致输出不稳定的情况。  
- **利用 `/api/embed` 传入空输入**以预热嵌入模型，提升 RAG 流水线的响应速度。  
- **避免使用双下划线命名的工具名**，若使用 Inkling 2 解析器，直至 #20079 修复完成——此问题会影响与 Home Assistant 及类似框架的集成。  
- **密切监控 Windows + ROCm + 大模型组合**：高主机内存占用表明页面映射效率低下；建议降低 `OLLAMA_KEEP_ALIVE` 值或临时切换后端。  
- **在 Windows 上谨慎处理长提示流程**：约 19 秒后可能出现瞬时 500 错误；应在客户端实现重试机制或拆分请求。

👉 *对于构建 CLI 工具或桌面应用的开发者：考虑使用 `--cloud-disabled` 标志以避免意外遥测（例如 ModelPicker 向 ollama.com 发送查询 — #20096）。*

---  
*数据来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 简报 — 2026-12-03**

---

#### **1. 今日重点**  
LiteLLM 生态在 MCP（模型控制平面）和成本追踪系统方面取得了关键稳定性提升，多个 PR 修复了 OAuth 凭证生命周期问题，并新增对 Azure `gpt-6.1-terra` 和 Fal AI `veed/reframe` 等新模型的支持。一项关键修复确保 `llm_as_a_judge` 安全护栏不再无限递归——防止代理因内存溢出被杀，同时加强了 Bedrock、Gemini 与 Anthropic 上游模型的兼容性。

---

#### **2. 发布与破坏性变更**  
- **v1.113.0-rc.1**（发布候选版）：包含近期对 MCP 认证和成本映射的修复。请使用 [cosign](https://github.com/BerriAI/litellm/blob/main/.github/workflows/release.yml) 验证。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.113.0-rc.1)  
- **v1.108.22 (LTS)**：现已指向最新稳定补丁；推荐用于生产环境。请使用 `ghcr.io/berriai/litellm:lts` 以保证稳定性。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.108.22)  
- **v1.112.0**：发布新版，改进多提供方工作流与路由器健康检查的工具支持。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.112.0)

> ⚠️ **迁移提示**：LTS 镜像现已反映为 v1.108.22。仍在使用旧 LTS 版本的团队应尽快升级，以避免团队级限流和 OAuth 处理中的已知回归问题。

---

#### **3. 新模型与硬件支持**  
- ✅ **Azure `gpt-6.1-terra`**：已加入成本映射，支持完整一级追踪及 `reasoning_effort: none`。  
  🔗 [PR #55750](https://github.com/BerriAI/litellm/pull/55750)  
- ✅ **Fal AI `veed/reframe`**：视频转视频接口已加入成本映射，计价 $0.008333/秒。  
  🔗 [PR #55748](https://github.com/BerriAI/litellm/pull/55748)  
- ✅ **Gemini `gemini-4-live` 与 `gemini-4-live-translate`**：已加入成本映射，定价与元数据准确无误。  
  🔗 [PR #55746](https://github.com/BerriAI/litellm/pull/55746)  
- ✅ **Perplexity 网络搜索**：成本映射中已添加标志，待最终合并 (#55310)。

> 🛠️ *注*：这些变更属于统一成本追踪、提升混合推理后端透明度的更大工程的一部分。

---

#### **4. 性能与优化**  
- **成本追踪效率**：新增针对 Azure `gpt-6.1-terra` 与 `gpt-6.2-sol` 的测试用例，确保按工具调用精确计费。  
  🔗 [PR #55521](https://github.com/BerriAI/litellm/pull/55521)  
- **Redis 连接泄漏修复**：已在 `Router.completion` 调用中解决（含 RPM/TPM 限制）——防止内存膨胀与连接耗尽。  
  🔗 [问题 #48589](https://github.com/BerriAI/litellm/issues/48589) | [PR #55730](https://github.com/BerriAI/litellm/pull/55730)  
- **向量存储属性保留**：文件创建过程中，数值型与布尔型字段现可正确保留。  
  🔗 [PR #44616](https://github.com/BerriAI/litellm/pull/44616)  

> 💡 今日未报告延迟或吞吐量指标，但基础设施可靠性提升显著。

---

#### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|---------|------|--------|--------|
| 严重 | `llm_as_a_judge` 安全护栏无限递归 → 内存溢出杀进程 | 开放 | [问题 #55581](https://github.com/BerriAI/litellm/issues/55581) |
| 高 | MCP 自动执行劫持客户端工具（Claude Code） | 开放 | [问题 #37031](https://github.com/BerriAI/litellm/issues/37031) |
| 高 | `/v1/responses` 重排思考块 → Claude 5.x 拒绝对话 | 开放 | [问题 #54855](https://github.com/BerriAI/litellm/issues/54855) |
| 中 | Bedrock Converse 在工具模式中丢失 `null` 值 | 已关闭 | [问题 #55461](https://github.com/BerriAI/litellm/issues/55461) |
| 中 | `token_counter` 在 `tool_call_id` 中误算 Gemini 思考签名 | 开放 | [问题 #55522](https://github.com/BerriAI/litellm/issues/55522) |

> 🔍 **严重警报**：`llm_as_a_judge` 的无限递归漏洞在高负载下可能导致代理崩溃——在修复前请勿使用 `default_on: true`。

---

#### **6. 对应用开发者的意义**  
- **生产部署请使用 `lts` 标签**——v1.108.22 包含对 OAuth 与团队级限流的修复。  
- **除非已升级至 v1.113.0-rc.1 或更高版本，否则避免使用 `gpt-6.1-terra` + `reasoning_effort: none`**——旧版本会拒绝有效请求。  
- **谨慎验证 MCP 工具交互**：自动执行（`require_approval: never`）可能干扰 Claude Code 等智能体客户端。  
- **监控成本准确性**：确保自定义定价条目不丢失 `_above_*` 键——该问题已在 v1.108.22+ 中修复。  
- **及时更新安全护栏**：`llm_as_a_judge` 的递归漏洞可能无声破坏安全流水线——若使用此功能，请立即打补丁。

> 📌 **实用技巧**：部署生产环境前，请务必使用 `cosign verify` 验证所有发布版本——尤其是候选版。  
> 🔗 [验证指南](https://github.com/BerriAI/project-releaser/.github/workflows/release.yml)

---  
*简报生成时间：2026-12-03 | 来源：[BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-03**

#### **1. 今日亮点**  
Unsloth 生态系统持续深化对 AMD ROCm 与混合推理的支持，针对 RDNA 3.5/3.6 APU（Radeon 890M、8060S）的 GPU 崩溃问题进行了关键修复，并持续推进 ONNX GenAI（OGA）及 NPU+iGPU 混合执行的开发。MoE 内核的关键性能提升与 CPU LoRA 训练优化已落地，同时用户界面改进增强了工具可见性与会话管理能力。

#### **2. 发布与破坏性变更**  
*无* – 过去 24 小时内未发布新版本或破坏性变更。

#### **3. 新模型与硬件支持**  
- **AMD 混合执行**：[功能请求 #20835](https://github.com/unslothai/unsloth/issues/20835) 呼吁原生支持 **ONNX Runtime GenAI（OGA）** 与 **NPU + iGPU 混合执行**，适用于 AMD Ryzen AI 处理器，是实现笔记本与边缘设备全硬件加速的重要一步。  
- **ROCm 稳定性**：多个问题（#20432、#20480、#20518）指出在 ROCm 7.1 下，**AMD Radeon 890M（gfx1150）** 与 **8060S（gfx1151）** 上加载模型时出现崩溃，表明正在积极调试 ROCm 后端兼容性。  
- **模型格式扩展**：`gguf_packed = True` 现已支持 `offload_layers = 'auto'` 与 **CPU LoRA 训练**，可在低内存系统上实现高效的微调 ([PR #20820](https://github.com/unslothai/unsloth/pull/20820))。

#### **4. 性能与优化**  
- **MoE 内核**：PRs #20857 与 #20858 优化了 **ROCm 回退配置**，适用于 gfx950（MI350/MI355），改善了 LDS 内存使用并防止专家并行推理过程中的溢出。  
- **推测解码**：MTP（多标记预测）推测解码仍是颠覆性技术；社区对通过 **MTPLX** 实现 Mac 原生速度提升的需求日益增长 ([Issue #20796](https://github.com/unslothai/unsloth/issues/20796))。  
- **批处理优势**：Studio 现已在特定硬件（如 RTX 3090/4090/5090、B200）上实测并展示 **批处理收益**，显著提升图像与文本生成工作流的吞吐量 ([PR #20831](https://github.com/unslothai/unsloth/pull/20831))。  
- **内核级优化**：`int8 LoRA` 现在可尊重 sm75 显卡上的进程内存占比 ([PR #20859](https://github.com/unslothai/unsloth/pull/20859))，而 `GgufExpertParam.packed_grouped_mm` 确保 FP16 专家乘积保持在有效范围内 ([PR #20860](https://github.com/unslothai/unsloth/pull/20860))。

#### **5. 稳定性与回归问题**  
- **AMD ROCm 上的关键崩溃**：  
  - `llama-server` 在 **Radeon 890M/8060S** 上运行约 100 个 token 后崩溃，错误码为 `0xC0000374` 与 `0xC0000409` ([Issue #20432](https://github.com/unslothai/unsloth/issues/20432)，[Issue #20480](https://github.com/unslothai/unsloth/issues/20480))。  
  - 高严重性：影响主流 APU 平台的核心推理稳定性。*暂无修复 PR*。  
- **桌面应用不稳定性**：  
  - 长时间运行会意外崩溃 ([Issue #20495](https://github.com/unslothai/unsloth/issues/20495))。  
  - 重启后项目工作文件夹无法访问 ([Issue #20788](https://github.com/unslothai/unsloth/issues/20788))。  
- **UI/UX 问题**：  
  - 项目聊天中的浏览器面板无法停靠或浮动 ([Issue #20539](https://github.com/unslothai/unsloth/issues/20539))。  
  - “完全访问”模式无法退出沙箱环境 ([Issue #20833](https://github.com/unslothai/unsloth/issues/20833))。

#### **6. 对应用开发者的意义**  
构建本地 LLM 代理的应用开发者应**预期在 AMD ROCm APU 上存在不稳定性**，尤其在使用 `Inkling-2-Mini-GGUF` 或 `Qwen3-Embedding` 模型时。生产环境建议优先选择基于 CUDA 的系统，除非目标明确为 AMD 特有的混合执行（NPU+iGPU）。  
- 利用 `gguf_packed=True` + `offload_layers='auto'` 实现 CPU 或低显存 GPU 上的高效推理。  
- 使用 **Studio 的远程连接功能** ([PR #20450](https://github.com/unslothai/unsloth/pull/20450)) 将工具执行卸载至远程机器，支持分布式代理工作流。  
- 监控 **工具输出路径**——临时文件现已移出项目文件夹 ([PR #20839](https://github.com/unslothai/unsloth/pull/20839))，减少 Git 污染。  
- 设计 RAG 流程时考虑动态检索机制——社区对 **基于工具结果驱动的项目源** 的需求 ([Issue #20745](https://github.com/unslothai/unsloth/issues/20745)) 表明正向上下文感知、多步骤推理方向演进。

---  
*摘要由 GitHub 数据生成：unslothai/unsloth | 2026-12-03*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*