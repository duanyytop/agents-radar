# AI 基础设施日报 2026-11-29

> 生成时间: 2026-11-29 03:12 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-11-29**

---

### **1. 生态概览**

截至2026年末，AI基础设施格局由高性能推理引擎、原生代理工作流以及深度硬件优化共同定义。各项目正沿着功能路径快速分化：vLLM 和 SGLang 在支持 MoE 与混合模型的生产级服务方面持续突破；llama.cpp 仍是边缘与异构部署场景下的主流本地运行时；Ollama 持续巩固其用户友好的入口地位，但在高负载下稳定性问题日益凸显；LiteLLM 正演变为具备增强安全性和可观测性的企业级代理层；Unsloth 则聚焦微调与代理工具链，对 QAT-LoRA 及多用户治理有深入投入。生态正日益分裂为**优化的推理后端**与**应用层编排**两大阵营，Rust 的采用和零拷贝 gRPC 成为构建低延迟系统的关键使能技术。

---

### **2. 活跃度对比**

| 项目        | 开放问题（高/严重） | 近7日 PR 数 | 发布状态       |
|-------------|----------------------|--------------|----------------|
| **vLLM**    | 5 (3 严重)           | 8            | 无新版本发布   |
| **SGLang**  | 5 (2 严重)           | 6            | v1.0 RC 版（1.0 路线图） |
| **llama.cpp** | 6 (3 严重)         | 6            | 补丁版本（b12843+） |
| **Ollama**  | 5 (3 严重)           | 4            | v0.40.20-rc0（RC） |
| **LiteLLM** | 5 (2 严重)           | 5            | v1.113.0-dev.2（开发版） |
| **Unsloth** | 5 (1 严重)           | 5            | 无新版本发布   |

> *注：高严重性 = ≥3 个开放严重问题。PR 数反映活跃开发速度。发布状态体现成熟度与稳定性就绪程度。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构             | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **OpenELM**                | ✅   | ❌     | ❌        | ❌     | ❌      | ❌      |
| **DeepSeek-V4.1 / HY4 Flash** | ✅ (ROCm AITER) | ✅ (H200 FP8 MoE) | ❌ | ❌ | ❌ | ❌ |
| **MiniCPM5 MoE**           | ❌   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Qwen3.8-Flash-Next (qwen4_exp)** | ✅ | ❌     | ❌        | ❌     | ❌      | ❌      |
| **GMI Cloud `hy4-flash`**  | ❌   | ❌     | ❌        | ❌     | ✅      | ❌      |
| **Apple Neural Accelerators** | ❌   | ❌     | ✅ (动态检测) | ❌ | ❌ | ❌ |

> ✅ **领先者：vLLM** — 在 ROCm 与 CUDA 平台上对 MoE 模型的支持处于领先地位，尤其在 DeepSeek-V4.1 与 HY4 Flash 优化方面表现突出。  
> 🏆 **亚军：SGLang** — 在 Hopper (SM90) 与 H200 上的 FP8 MoE 推理性能卓越，预填充速度超越 FA2。  
> ⚠️ **落后者**：尽管市场需求高涨，Ollama 与 LiteLLM 仍缺乏对前沿 MoE 模型的原生支持。

---

### **4. 性能前沿**

| 优化重点              | vLLM                     | SGLang                    | llama.cpp               | Ollama                 | LiteLLM                | Unsloth               |
|------------------------|--------------------------|---------------------------|--------------------------|------------------------|------------------------|------------------------|
| **KV 缓存与内存**     | FP8 数据损坏修复（SM89），MFU 指标 | 滑动窗口注意力漏洞 | Vulkan 输出损坏 | VRAM 报告错误（macOS） | Redis 敏感信息脱敏 | 统一内存加载失败 |
| **批处理与批处理效率** | AITER FlyDSL 路由器（批大小 ≤768） | 多项评分（MIS） | DDP/TP 扩展性 | 并行度可见性 | 流式成本计算准确性 | 解码批处理剪枝 |
| **量化**              | W4A8 数据损坏修复，FP8 模拟 | Tiny BF16 GEMV 对齐 | MMQ 重新启用（SYCL） | N/A | 成本映射更新 | QAT-LoRA 合并（MoE） |
| **分布式服务**        | ROCm 分阶段执行，Intel SP RFC | Mooncake 解耦架构 | DDP/TP（HIP） | N/A | 代理层路由 | N/A |
| **内核级优化**        | Triton Split-K（64 段），SM120 MXFP4 | DSA 密集预填充，Inkling2Attention | Vulkan 协作矩阵，Hexagon HMX | N/A | Rust 网关 | CUDA Graph 重录制 |

> 🔥 **关键洞察**：vLLM 与 SGLang 在**面向硬件的内核融合**（AITER、FlyDSL、DSA、GEMV）方面处于领先地位。  
> 💡 **新兴焦点**：针对 MoE 的优化（融合专家散列、路由、全归约复用）在 vLLM 与 SGLang 中占据主导。

---

### **5. 层级定位**

| 项目        | 主要层级             | 核心功能                                 | 差异化优势                                  |
|-------------|----------------------|------------------------------------------|---------------------------------------------|
| **vLLM**    | **推理引擎**         | 生产级、多后端服务（CUDA/ROCm）          | 完整支持 MoE + FP8 + Rust 前端功能对齐      |
| **SGLang**  | **推理引擎 + 网关**  | 统一内存、代理工作流、Hopper/H200 调优    | 预编译 CUDA Graph、Mooncake 解耦架构        |
| **llama.cpp** | **本地运行时 / 嵌入式** | 跨平台 GGUF 推理（CPU/GPU/Vulkan/Metal） | CPU/Metal/Intel GPU 支持业界最佳            |
| **Ollama**  | **网关 / CLI 工具**  | 简化模型服务、UI/CLI 使用体验             | 用户中心设计，但高端硬件上稳定性差          |
| **LiteLLM** | **LLM 网关 / 代理**  | 多提供方路由、成本追踪、安全控制         | 企业级认证、审计日志、国际化就绪            |
| **Unsloth** | **微调 + 代理工具链** | QAT-LoRA、MLX/SFT、Studio UX             | 支持 MoE 训练、按账户权限管理               |

> 📊 **战略分野**：  
> - **工程师**：vLLM、SGLang、llama.cpp（底层控制力强）  
> - **开发者**：Ollama、LiteLLM（快速原型验证）  
> - **研究者**：Unsloth（微调、代理流水线）

---

### **6. 趋势信号**

#### **从今日活动提取的行业趋势**
1. **MoE 是新前沿**：vLLM 与 SGLang 正大力投入**专用于 MoE 的内核优化**（融合路由、专家散列、减少 TP 全归约），表明 MoE 模型将成为下一代推理效率的核心。
2. **Rust 正成为默认选择**：vLLM 即将推出的 Rust 前端（`vllm-rs`）与 LiteLLM 的 Rust 核心，标志着向**零拷贝、低延迟 gRPC 接口**的生产系统转型。
3. **硬件特定优化主导**：ROCm 的进步（vLLM）、Hopper BF16（SGLang）、Apple MPS（Unsloth）显示，**性能差异化如今取决于后端专属调优**。
4. **安全与合规不可妥协**：LiteLLM 的签名发布、会话令牌修复、`LITELLM_ENFORCE_SAFETY_IDENTIFIER` 等特性，反映出企业在部署中对**可审计性与身份强制**的日益重视。
5. **代理工作流驱动 API 演进**：vLLM 的 `Render` API 与 Unsloth 的 RBAC 系统表明，**代理编排正在重塑我们设计推理层的方式**。

#### **应用开发者应关注的要点**
- ✅ **若延迟敏感，建议采用 vLLM 的 Rust 前端** —— 预计不久将成为默认选项。
- ✅ **使用 `vllm.Render`** 以在网关中实现确定性的本地渲染（如结构化输出、工具调用）。
- ✅ **避免在 DGX Spark/M2 Pro 上使用 `v0.40.18+`** —— Ollama 存在系统性稳定性问题。
- ✅ **在 llama.cpp 中锁定 `b12843+`** 以确保长上下文推理的稳定性。
- ✅ **关注 LiteLLM v1.113.0 发布** —— 预期将强化认证机制与流式成本核算。
- ✅ **准备通过 Unsloth 实现支持 MoE 的 QAT-LoRA 导出** —— 适用于高效代理蒸馏。

> 🔮 **结论**：未来属于**专业化、安全且支持代理的基础设施**。根据你的技术栈选择：  
> - **性能关键的生产环境？** → vLLM 或 SGLang  
> - **边缘/本地推理？** → llama.cpp  
> - **快速原型开发？** → Ollama（需谨慎）  
> - **企业级网关？** → LiteLLM  
> - **微调代理？** → Unsloth  

*报告生成时间：2026-11-29 | 来源：GitHub 项目摘要*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-11-29**

---

#### **1. 今日亮点**  
vLLM 项目正快速演进，朝着具备生产就绪能力、支持多后端推理的引擎方向发展，重点聚焦于 **Rust 前端功能对齐**、**强化学习/智能体工作流集成**，以及针对 MoE 模型的 **ROCm 特定性能提升**。近期关键进展包括：`vllm.Render` 在网关中实现本地渲染，新增对 OpenELM 的支持，以及在 ROCm 平台上对 DeepSeek-V4.1 和 HY4 Flash 的重大优化。社区正在积极填补 RL 后训练工具链的空白，并为 Rust 前端默认启用做准备。

---

#### **2. 发布与破坏性变更**  
过去 24 小时内未报告任何发布或破坏性变更。  
*注：暂无新版本发布；当前工作重心在于功能完备性（如 Rust 前端）和内部重构（如淘汰旧版 Llama/Qwen2 原生模型）。*

---

#### **3. 新模型与硬件支持**  
- ✅ **OpenELM**：通过 PR #69908 添加原生支持——可在 vLLM 中直接服务 Apple 的 OpenELM 系列模型，无需外部转换。[PR #69908](https://github.com/vllm-project/vllm/pull/69908)  
- 🔧 **DeepSeek-V4.1 与 HY4 Flash 针对 ROCm 的优化**：多个 PR 引入基于 AITER 的融合 MoE 内核、FlyDSL 路由机制，以及针对 gfx942/gfx950 平台小解码批次的分阶段执行路径。[PR #70567](https://github.com/vllm-project/vllm/pull/70567), [PR #68997](https://github.com/vllm-project/vllm/pull/68997), [PR #68998](https://github.com/vllm-project/vllm/pull/68998)  
- 📦 **Qwen3.8-Flash-Next (qwen4_exp)**：在解决五个阻塞问题后，现已支持 DFlash/DSpark 撰写器。[Issue #56088](https://github.com/vllm-project/vllm/issues/56088)  
- ⚙️ **Intel GPU / Eager SP**：RFC #61626 提出采用融合 GEMM-集合操作的急切模式序列并行，以提升可扩展性。

---

#### **4. 性能与优化**  
- **SM120 MXFP4 MoE 解码**：融合输入量化 + 专家散列使低并发场景下的延迟降低最高达 **~15%**。[PR #70567](https://github.com/vllm-project/vllm/pull/70567)  
- **ROCm HY4 Flash**：复用 `LatentUpProjection` 可跳过冗余的 TP all-reduce，提升多 GPU 配置下的吞吐量。[PR #70565](https://github.com/vllm-project/vllm/pull/70565)  
- **DeepSeek-V4.1-Flash**：可选的 AITER FlyDSL 路由器提升了批量大小 ≤768 时的解码效率。[PR #68997](https://github.com/vllm-project/vllm/pull/68997)  
- **Triton Split-K 注意力**：测试覆盖范围扩展至 64 段（此前为 16），适用于长上下文负载，增强对 SM12x 稳定性的信心。[PR #70486](https://github.com/vllm-project/vllm/pull/70486)  
- **MFU 指标**：量化配置现在报告权重字节数，以更准确地估算自定义格式下的 MFU。[PR #65143](https://github.com/vllm-project/vllm/pull/65143)

---

#### **5. 稳定性与回归问题**  
- ❌ **SM89 上的 FP8 KV 缓存损坏**：Triton FP32→FP8（e4m3）转换过程发生两次舍入，导致数值偏移一个 e4m3 步长。影响 NVFP4 模拟和 FP8 KV 缓存。[Issue #69199](https://github.com/vllm-project/vllm/issues/69199)  
- ❌ **DFlash2 树验证失败**：Qwen3.5/GDN 模型运行器 V2 因缺少显式开启标志，无法验证最优优先树。[Issue #70057](https://github.com/vllm-project/vllm/issues/70057)  
- ❌ **可扩展 KV 缓存内存泄漏**：8GB 显卡上约 2.7 GiB 空闲内存，导致在 max_model_len=4096 时无法启动 4B 模型。[Issue #68184](https://github.com/vllm-project/vllm/issues/68184)  
- ⚠️ **Marlin W4A8 数据损坏**：负组缩放因子导致 int8 激活（W4A8）路径出现数据损坏。[Issue #48905](https://github.com/vllm-project/vllm/issues/48905)  
- ⚠️ **工具解析器崩溃**：当 `tool.properties` 不是字典类型时，Step3 工具解析器返回 HTTP 500 错误。[Issue #70542](https://github.com/vllm-project/vllm/issues/70542)  
- 🔥 **DSA 间隔注意力在 SM80 上硬性失败**：移除 Triton 回退机制导致 A100（sm_80）上 DSA 模型无法运行；无可用后端可选。[Issue #66960](https://github.com/vllm-project/vllm/issues/66960)  

> *相关修复已在进行中或处于审查状态（例如 #65058 修复 SM12x 上的 FP8 崩溃问题）。*

---

#### **6. 对应用开发者的启示**  
- **Rust 前端日趋成熟**：预计不久后 Rust API（`vllm-rs`）将成为默认选项。建议从 Python API 迁移，以利用更低延迟、零拷贝 gRPC 接口。[Issue #44280](https://github.com/vllm-project/vllm/issues/44280), [Issue #68784](https://github.com/vllm-project/vllm/issues/68784)  
- **构建本地渲染器**：使用 `vllm.Render` 在网关中实现本地化、确定性的标记生成——适用于结构化输出、工具调用及 Anthropic 风格的消息路由。[Issue #65503](https://github.com/vllm-project/vllm/issues/65503)  
- **为强化学习工作流做好准备**：若使用 prime-rl 或 verl 等 RL 框架，预计即将推出用于 LoRA 重载和容错的公共 API。未来将不再需要修改 vLLM 内部逻辑。[Issue #70525](https://github.com/vllm-project/vllm/issues/70525), [Issue #69590](https://github.com/vllm-project/vllm/issues/69590)  
- **关注 ROCm 性能提升**：若在 AMD GPU 上部署 MoE 模型（如 DeepSeek-V4.1、HY4 Flash），请启用 `VLLM_ROCM_USE_AITER_FLYDSL_ROUTER=1` 并设置 `--moe-backend aiter_mega_moe`，可实现高达 **30% 的 TTFT 降低**。  
- **规避已知陷阱**：在 #65058 合并前，请避免在 SM12x 上使用 `--quantization fp8_per_block`；不要假设 `kv_load_failure_policy="recompute"` 在 V2 运行器中始终可靠。  

> ✅ **可操作提示**：审计部署中是否使用了 `VLLM_MARLIN_INPUT_DTYPE=int8` —— 若使用 W4A16 检查点，请避免该设置，除非已验证负缩放处理逻辑。  

---  
*数据来源：[vllm-project/vllm GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-11-29**

---

### **1. 今日重点**  
SGLang 项目持续推进至 **1.0 稳定里程碑**，核心聚焦于 CI 可靠性与统一内存架构。关键进展包括修复不稳定的测试（#42752）、新增 PR 以启用 **Hopper tiny BF16 GEMV** 对齐检查（#53767），以及针对 H200 上的 **Mooncake 分离式缓存** 和 **Hy4-Flash FP8 MoE 推理** 的性能优化。团队还在通过 `diffusion` 堆栈深化对物理 AI 服务的支持。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。  
- **SGLang 1.0 路线图 (#50045)** 保持活跃：该版本将强制执行更严格的配置验证，消除静默变更，并为 1.x 系列定义向后兼容策略。从 0.5.x 升级可能需要代码调整——详见 [升级说明](#upgrade-notes)。  
- **`--completion-template` 问题修复 (#53810)**：现在能正确处理列表提示，并拒绝带有 FIM 后缀的无效 token-id 提示。

---

### **3. 新模型与硬件支持**  
- **Hopper (SM90) Tiny BF16 GEMV**：新增对齐强制机制，防止数据指针错位问题（#53767）。  
- **Mooncake 分离式缓存**：直接从索引运行构建传输范围（#53809），提升分布式 KV 缓存中的 CPU 效率。  
- **Ascend NPU**：在设置 Mooncake L3 前，现强制预热 DeepSeek-V4 AiCPU 内核（#53084）。  
- **Qwen4-Exp PLE**：在 Ascend NPU 上支持嵌入层卸载与 UVA（#41530）。

---

### **4. 性能与优化**  
- **H200 (TP4) 上的 Hy4-Flash FP8 MoE**：添加专用 Triton 3.8.0 配置，避免回退到低效默认分块（#53699），相比使用 FP8 KV 的 FA2 实现最高 **2.35× 的预填充加速**。  
- **Mooncake PD**：直接从索引运行构建传输范围，减少临时列表分配（#53809）。  
- **Inkling2Attention**：源组化 qkvr 权重可避免预填充中 3× 的 FLOP 损耗（#53372）。  
- **多项目评分 (MIS)**：在启用 `--enable-mis` 时重新启用可中断的预填充 CUDA 图，降低 CPU 启动开销（#50616）。  
- **SM120**：DSA 密集预填充现支持基于阈值的切换（#51473）。

---

### **5. 稳定性与回归问题**  
- **严重**：当未提供后缀时，`--completion-template` 会将字面量 `"None"` 注入提示中（#53766）——已由 #53810 修复。  
- **高严重性**：`hy_v4` 强依赖 FlashInfer JIT（nvcc），在非 CUDA 加速器上阻塞解码 CUDA 图捕获（#53683）。  
- **中等**：滑动窗口注意力内核在确定性模式下读取了错误的树掩码位（#51096）。  
- **CI 基础设施**：每日 GitHub API 速率限制（15k/h）在约 UTC 08:55–09:20 被耗尽，导致工作流失败（#53552）。  
- **不稳定测试**：在 NVIDIA PR 测试基础/额外流水线中持续观察到 CI 不稳定（#42752, #17050）。

---

### **6. 对应用开发者的启示**  
- **预期更少的静默配置漂移**：SGLang 1.0 将对无效设置显式报错。  
- **避免误用 `--completion-template`** —— 使用列表提示时，请确保设置 `suffix`。  
- **利用优化后的 MoE 与混合模型**：在 H200/SM120 上结合 FP8 与 DSA 预填充支持。  
- **谨慎使用非 CUDA 后端** —— 当前 `hy_v4` 在 FlashInfer 不可用时会阻塞 CUDA 图捕获。  
- **若参与贡献，请关注 CI 稳定性**：GitHub token 限额可能导致测试工作流中断（#53552）。  

> 🔗 [SGLang 1.0 路线图](https://github.com/sgl-project/sglang/issues/50045) | [CI 失败追踪器](https://github.com/sgl-project/sglang/issues/17050) | [统一内存路线图](https://github.com/sgl-project/sglang/issues/49944)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 消息简报 – 2026-11-29**

---

### **1. 今日亮点**  
最新更新聚焦于长上下文推理的关键稳定性修复，以及针对 Vulkan、Metal 和 SYCL 后端的性能优化。主要改进包括修复 Gemma 4 QAT 在 Vulkan 上的回归问题，该问题曾导致预填充速度下降高达 60%、解码速度下降 37%，并成功在 Intel Arc Alchemist dGPU 上通过 Vulkan 启用协作矩阵（coopmat）。此外，新增对 MiniCPM5 MoE 模型的支持，以及通过 Unicode 优化提升分词速度，均为重要进展。

---

### **2. 版本发布与破坏性变更**  
- **b12843**: 修复 `llama-perplexity` 中使用 `--chunks` 时 `--kl-divergence` 的行为；现在评估过程正确尊重分块设置。  
  🔗 [PR #32257](https://github.com/ggml-org/llama.cpp/pull/32257)  
- **b12842**: 优化 Unicode 分词性能；移除冗余断言并改进字节编码路径。  
  🔗 [PR #33164](https://github.com/ggml-org/llama.cpp/pull/33164)  
- **b12840**: 使 Metal ADD 链融合独立于批大小，提升残差加法操作的内存布局效率。  
  🔗 [PR #33217](https://github.com/ggml-org/llama.cpp/pull/33217)  
- **b12839**: 为 HIP 后端实现 DDP（分布式数据并行）路径用于求和归约，支持宽度 2、4、8 和 16。  
  🔗 [PR #32215](https://github.com/ggml-org/llama.cpp/pull/32215)  
- **b12835**: 启用 TP（张量并行）将数据分配至单一设备，提升多 GPU 环境下的可扩展性。  
  🔗 [PR #32983](https://github.com/ggml-org/llama.cpp/pull/32983)

---

### **3. 新模型与硬件支持**  
- ✅ **MiniCPM5 MoE**: 完全支持 MiniCPM5 的专家混合（Mixture-of-Experts）架构，涵盖门控 GQA、密集 FFN 层及路由专家。  
  🔗 [PR #32644](https://github.com/ggml-org/llama.cpp/pull/32644)  
- ✅ **基于 Bert 的嵌入模型**: 在 GGUF 转换中新增对 Sentence Transformers 密集输出投影层（`dense_2.weight`）的支持。  
  🔗 [PR #33280](https://github.com/ggml-org/llama.cpp/pull/33280)  
- ✅ **Intel Arc Alchemist (Xe1) dGPU**: 经过性能修复后，Vulkan 现可在这些独立显卡上启用协作矩阵（coopmat）。  
  🔗 [PR #32706](https://github.com/ggml-org/llama.cpp/pull/32706)  
- ✅ **Haiku OS**: 新增构建支持，仅需少量头文件/预处理器改动。  
  🔗 [PR #33168](https://github.com/ggml-org/llama.cpp/pull/33168)  
- ✅ **Apple Neural Accelerators**: Metal 后端现通过检测 GPU 家族动态识别未来 Apple 芯片，不再硬编码 M5/M6/A19/A20。  
  🔗 [PR #33272](https://github.com/ggml-org/llama.cpp/pull/33272)

---

### **4. 性能与优化**  
- 🚀 **Unicode 分词**: 通过优化字节编码并移除冗余检查，实现显著提速。  
  🔗 [PR #33164](https://github.com/ggml-org/llama.cpp/pull/33164)  
- ⚡ **SYCL 后端**: 因修复了未初始化临时缓冲区填充问题，重新启用 Q4_0/Q4_1/Q5_0/Q5_1/Q8_0 的 MMQ（多量子）功能。  
  🔗 [PR #32961](https://github.com/ggml-org/llama.cpp/pull/32961)  
- 💻 **Hexagon (v73)**: Flash attention 现默认使用 FP16 HMX 内核处理 Q8_0 K/V，相较 INT-HMX W8A8 提升预填充与解码速度。  
  🔗 [PR #33278](https://github.com/ggml-org/llama.cpp/pull/33278)  
- 📈 **WebGPU**: 对 `MUL_MAT` 与 `MUL_MAT_ID` 应用权重缩放处理，防止像 Gemma 4 Q8_0 专家这类带缩放权重的情况回退至 CPU。  
  🔗 [PR #33266](https://github.com/ggml-org/llama.cpp/pull/33266)  
- 🧠 **CPU 优化**: S390x 向量内建函数针对 IBM Z 系统进行优化，提升性能表现。  
  🔗 [PR #32253](https://github.com/ggml-org/llama.cpp/pull/32253)

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 影响 | 状态 | 修复 PR |
|--------|------|-------|--------|--------|
| 🔴 高 | **Gemma 4 QAT 在 Vulkan 上**：自 #28898 起，预填充速度慢约 60%，解码慢约 37% | 提示词处理与生成性能下降 | 开放 | ❌ 尚未修复 |
| 🔴 高 | **Intel Arc B 系列在长上下文 / RAG 提示下出现 Vulkan 输出损坏** | 即使启用 `GGML_VK_DISABLE_COOPMAT` 仍持续存在 | 开放 | ❌ 尚未修复 |
| 🔴 高 | **gfx1201（RDNA4）上长上下文闪存注意力输出垃圾数据** | 立即终止生成（EOS）、逻辑值损坏、模型停止解码 | 开放 | ❌ 尚未修复 |
| 🟡 中等 | **Inkling-2-Mini DFlash/DSpark 草稿模型因词汇表大小不匹配（补全前后）无法加载** | 阻止推测解码 | 开放 | ❌ 尚未修复 |
| 🟡 中等 | **`unicode_regex_split_stl` 在超长连续字符序列（约 26K 字符）下触发 SIGSEGV** | 分词器栈溢出崩溃 | 开放 | ❌ 尚未修复 |
| 🟡 中等 | **CUDA gpt-oss-120b 使用 IQ1_M 专家且批大小 > 8 时产生 NaN（"GGGG"）** | 反量化阶段浮点溢出，触发 cuBLAS 回退 | 开放 | ❌ 尚未修复 |

> 🔗 查看主要问题：[#33246](https://github.com/ggml-org/llama.cpp/issues/33246), [#33263](https://github.com/ggml-org/llama.cpp/issues/33263), [#30951](https://github.com/ggml-org/llama.cpp/issues/30951), [#31828](https://github.com/ggml-org/llama.cpp/issues/31828), [#27783](https://github.com/ggml-org/llama.cpp/issues/27783)

---

### **6. 对应用开发者的意义**  
- **使用 `b12843+` 进行困惑度计算**，当启用 `--chunks` 时——早期版本会忽略分块对 KL 散度的影响。  
- **在解决 [#33091](https://github.com/ggml-org/llama.cpp/issues/33091) 前避免对 Inkling-2-Mini 等 MoE 模型使用 `--fit`**；确保草稿模型的词汇表大小与补全后一致。  
- **若使用 Metal 处理多标记批处理，请升级至 `b12840+`** —— ADD 链融合现已正确跨批大小缩放。  
- **在 Intel Arc B 系列与 RDNA4 GPU 上使用 Vulkan 时务必谨慎** —— 请避免启用 Flash Attention 或长上下文，直至相关回归修复。  
- **在 Intel Arc Alchemist dGPU 上通过 Vulkan 启用 coopmat**，以获得大规模推理下的更好性能。  
- **对 SYCL 用户而言**，近期变更提升了量化推理性能——尤其适用于 Intel Xeon 与 Arc 平台。  
- **构建代理类应用时**，建议使用新修复的 `--bash-completion` 与 UI 中后台命令执行功能（`#33211`），实现更流畅的工作流集成。

👉 **推荐**：为保证稳定性，特别是涉及长上下文或 MoE 模型的生产推理管线，建议锁定在 `b12843` 或更高版本。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

### **Ollama Digest — 2026-11-29**

#### **1. 今日亮点**  
最新发布的 `v0.40.20` 版本对 `llama-server` 进行了关键升级，修复了在高端硬件（特别是 DGX Spark (GB10) 和 M2 Pro Mac）上的多个稳定性问题。近期在 CUDA、ROCm 与 MLX 后端均报告大量严重回归问题，包括 `inkling-2-mini` 崩溃及显存使用量错误报告，表明当前版本存在系统性不稳定性。

#### **2. 发布与破坏性变更**  
- **v0.40.20-rc0**：发布包含更新的 `llama-server` 依赖项 ([PR #19953](https://github.com/ollama/ollama/pull/19953))。  
  - *注意*：此版本为候选发布版；在 DGX Spark 或 M2 Pro 系统上使用的用户应谨慎操作，因仍存在持续的稳定性问题。  
  - 未检测到破坏性 API 变更，但模型渲染和内存计数行为的变化可能影响下游集成。

#### **3. 新模型与硬件支持**  
- **MLX**：通过 PR [#19994](https://github.com/ollama/ollama/pull/19994) 改进 M5 Pro/M2 Pro 上长对话的支持，修复了 KV 缓存保留逻辑。  
- **ROCm**：PR [#19981](https://github.com/ollama/ollama/pull/19981) 提升混合 NVIDIA/AMD 主机上的 GPU 检测优先级，防止在缺少 NVIDIA 驱动时仅安装 ROCm。  
- **新模型请求**：功能请求 [#19978](https://github.com/ollama/ollama/issues/19978) 希望在 `llama.cpp` 中增加对 `gigachat4` 架构的支持。

#### **4. 性能与优化**  
- **内存效率**：PR [#19991](https://github.com/ollama/ollama/pull/19991) 在 MLX 中引入隐藏状态快照的紧凑存储，降低历史记录保留带来的显存压力。  
- **并行度可见性**：PR [#19988](https://github.com/ollama/ollama/pull/19988) 在 `/api/ps` 与 `ollama ps` 中新增 `num_parallel` 报告，便于监控有效并发度。  
- **GPU 发现**：PR [#19907](https://github.com/ollama/ollama/pull/19907) 通过纳入内核报告的空闲 + 可释放内存，改进 macOS 上可用内存估算。  
- **吞吐量**：PR [#19769](https://github.com/ollama/ollama/pull/19769) 对 DFlash2 的草稿提案进行批处理，提升高负载下的吞吐性能。

#### **5. 稳定性与回归问题**  
今日报告中高严重性问题占主导地位：

| 问题 | 严重性 | 状态 | 影响 | 修复 PR？ |
|------|----------|--------|--------|---------|
| [#19879](https://github.com/ollama/ollama/issues/19879)：`inkling-2-mini` 导致 DGX Spark 崩溃（内存溢出，CPU 突增） | 严重 | 已关闭 | 系统无响应，需强制重启 | ❌ |
| [#19927](https://github.com/ollama/ollama/issues/19927)：从 0.34.4 升级至 0.40.18 导致所有模型系统冻结 | 严重 | 开放 | GB10 上全系统死锁 | ❌ |
| [#19900](https://github.com/ollama/ollama/issues/19900)：`inkling-2-mini` 在 M2 Pro（MLX）上崩溃 | 高 | 开放 | 无法在 Apple Silicon 上运行 | ❌ |
| [#17251](https://github.com/ollama/ollama/issues/17251)：`ollama ps` 报告的 VRAM 使用量与 `rocm-smi` 不符 | 中等 | 开放 | 监控数据误导 | ❌ |
| [#17916](https://github.com/ollama/ollama/issues/17916)：`n_threads` 忽略 cgroup CPU 限制 | 中等 | 开放 | 容器中吞吐量下降约 45 倍 | ❌ |

> 🔥 **严重提醒**：多位用户报告，在 DGX Spark 上升级至 `v0.40.18+` 即使不使用 `inkling` 模型也会导致系统范围不稳定，暗示底层推理运行时存在回归问题。

#### **6. 对应用开发者的启示**  
- 在使用 DGX Spark、M2 Pro 或容器化环境的生产系统中，应避免使用 `v0.40.18–v0.40.20-rc0`，直到稳定性修复落地。  
- 若 `inkling2` 模型引发意外令牌计费，可通过设置 `OLLAMA_NO_THINK=true`（来自 PR [#17739](https://github.com/ollama/ollama/pull/17739)）全局禁用推理帧。  
- 仔细监控 `ollama ps` 输出——VRAM 报告不可靠；请以 `rocm-smi` 或 `nvidia-smi` 为准进行验证。  
- 对于容器化工作负载，显式设置 `n_threads` 并使用 cgroups 以避免因 CPU 限流导致的卡顿。  
- 若运行在旧显卡或异构显卡环境中，建议暂时锁定至 `v0.34.4`。

👉 **行动项**：升级前，请审查开放问题 [#19927](https://github.com/ollama/ollama/issues/19927)、[#19879](https://github.com/ollama/ollama/issues/19879) 与 [#19900](https://github.com/ollama/ollama/issues/19900)。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 消息简报 — 2026-11-29**

#### **1. 今日重点**  
LiteLLM 项目持续快速演进，聚焦安全加固、代理与网关层稳定性提升，以及与 Lens 的深度集成以增强可观测性。关键进展包括通过基于 Rust 的核心逻辑强化认证流程，修复头信息泄露和会话令牌滥用等严重问题，优化流式响应失败处理及成本核算机制。`v1.113.0-dev.2` 版本的发布标志着向稳定版 v1.113.0 的积极开发进程，特别强调可审计性与合规性。

#### **2. 发布与破坏性变更**  
- **v1.113.0-dev.2**（最新开发版本）：包含未来企业级功能的基础工作，如更严格的身份验证机制和改进的日志完整性。请使用 `cosign verify` 验证镜像完整性：  
  [验证 `v1.113.0-dev.2`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **v1.112.0-rc.2**：RC 版候选，修复了路由与护栏钩子的稳定性问题；建议用于测试类生产环境部署。  
  [验证 `v1.112.0-rc.2`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **v1.111.1**（补丁版）：解决与未认证请求泛滥及仪表板会话泄露相关的安全敏感问题。  
  [验证 `v1.111.1`](https://github.com/BerriAI/litellm/blob/main/README.md#verify-docker-image-signature)  
- **LTS 更新**：`ghcr.io/berriai/litellm:lts` 现已指向 `v1.108.21`，确保长期支持用户始终运行在稳定且经过审计的基础版本上。  

> 🔒 *注意*：所有发布版本均通过 GitHub Actions OIDC + Cosign 签名。部署前务必验证签名。

#### **3. 新模型与硬件支持**  
- 在成本映射中新增 **GMI Cloud 的 `gmi/tencent/hy4-flash`** 模型，按每 token 定价（输入 `7e-08`，输出 `2.81e-07`）。此举拓展了 LiteLLM 对新兴中国云服务商高吞吐、低延迟推理的支持能力。  
  [PR #53484](https://github.com/BerriAI/litellm/pull/53484)  
- **NVIDIA NIM** 支持目前仍可用，但因存在一个回归问题导致 `max_retries` 设置被忽略，正受到审查——后续补丁将予以修复。  
  [Issue #54967](https://github.com/BerriAI/litellm/issues/54967)

#### **4. 性能与优化**  
- **流式成本准确性**：修复确保部分或提前终止的流式响应现在可正确计费（与 Python 后端一致），消除欠费风险。  
  [PR #54989](https://github.com/BerriAI/litellm/pull/54989)  
- **网关层优化**：基于 Rust 构建的网关现在能更精确地记录失败详情（通过 `CallFailure`），实现更丰富的诊断信息，且无运行时开销。  
  [PRs #54521, #54527, #54535](https://github.com/BerriAI/litellm/pulls?q=is%3Aopen+sort%3Aupdated-desc+label%3Afeat%28gateway%29)  
- **缓存安全性**：Redis 写入值现已从错误日志中屏蔽，降低缓存失败时凭据泄露风险。  
  [PR #39225](https://github.com/BerriAI/litellm/pull/39225)

#### **5. 稳定性与回归问题**  
| 问题 | 严重程度 | 状态 | 修复 PR |
|------|----------|--------|--------|
| **未认证客户端导致任意支出日志无限增长**（认证绕过） | 🔴 严重 | 已关闭 | [PR #42689](https://github.com/BerriAI/litellm/pull/42689) |
| **过期的 UI 会话令牌被记录为失败的 LLM 请求** | 🔴 严重 | 已关闭 | [PR #35789](https://github.com/BerriAI/litellm/pull/35789) |
| **`pass_through_endpoints` 转发代理的 `Authorization` 头部**（密钥泄露） | 🔴 高 | 开放 | [Issue #32202](https://github.com/BerriAI/litellm/issues/32202) |
| **`nvidia_nim` 忽略 `max_retries` 设置** | 🟡 中等 | 开放 | [Issue #54967](https://github.com/BerriAI/litellm/issues/54967) |
| **Bedrock Converse 全局重写工具名称，跨键生效** | 🟡 中等 | 开放 | [Issue #54172](https://github.com/BerriAI/litellm/issues/54172) |

> ⚠️ **严重漏洞**：两个涉及未经授权支出和密钥泄露的高危问题已修复。若仍在使用 `v1.111.0` 及更早版本，请立即升级。

#### **6. 对应用开发者的影响**  
- **强制不可变用户追踪**：启用 `LITELLM_ENFORCE_SAFETY_IDENTIFIER = TRUE` 以防止 `user_id` 被覆盖，对合规性与审计追踪至关重要。  
  [Issue #14505](https://github.com/BerriAI/litellm/issues/14505)  
- **避免头信息泄露**：若使用 `forward_headers: true`，请确保未向上游暴露内部代理凭据——仅使用 `x-pass-*` 前缀，并避免转发 `Authorization`。  
  [Issue #32202](https://github.com/BerriAI/litellm/issues/32202)  
- **监控流式成本**：确保你的计费系统能处理提前终止的流式请求——`v1.113.0-dev.2` 已修复此缺口。  
- **升级 LTS 版本**：对于需要稳定性的生产系统，建议使用 `ghcr.io/berriai/litellm:lts` 维持在 `v1.108.21`，直至完整版 v1.113.0 发布。  
- **关注国际化支持**：多语言仪表板支持正在开发中（[#19730](https://github.com/BerriAI/litellm/issues/19730)）——适合全球团队部署 LiteLLM。

---  
*简报生成时间：2026-11-29 | 来源：[BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-11-29**

#### **1. 今日亮点**  
Unsloth 团队持续深化与先进推理后端及微调工作流的集成，关键 PR 推进了 **MoE 专家堆栈上的 QAT-LoRA 合并** 和 **原生 FP8 量化稳定性**。当前重点在于通过账户级权限（PR #20225）提升 Studio 的 **多用户治理能力**，同时针对 **Apple MPS 上的扩散模型性能优化** 以及 **卸载后 CUDA Graph 重录制** 的改进，解决了关键的延迟与内存问题。

#### **2. 发布与破坏性变更**  
*过去 24 小时内无报告*  
未发布新版本或破坏性 API/配置变更。用户应继续使用 `unslothai/llama.cpp` 发布版中的最新稳定构建（v0.1.924+）。

#### **3. 新模型与硬件支持**  
- **AMD ROCm / Strata Engine 集成**：提案 (#16626) 提出在 Unsloth Studio 中可选原生集成 [Strata](https://github.com/Niko1221/Strata) 作为推理引擎——目标是实现 MoE 流式处理与 AMD GPU 加速。  
- **Apple MPS 优化**：PR #20170 在主机内存允许时，启用 GGUF DiT 模型在 MPS 上保留密集权重，减少重复反量化操作，图像生成吞吐量提升 1.2–1.7 倍，且输出位级一致。  
- **MLX SFT 支持**：PR #20011 在 MLX 上进行 SFT 训练时，为普通提示/补全行添加了 EOS token 处理，行为与 HF/Torch 路径对齐。

#### **4. 性能与优化**  
- **MoE 上的 QAT-LoRA 合并**：PRs #20232、#20238 与 #20151 实现了在打包的 MoE 专家堆栈（如 Qwen3-MoE）上直接训练并导出合并后的 QAT-LoRA 权重，确保量化导出结果真实反映训练参数。  
- **CUDA Graph 重录制**：PR #20235 修复了扩散流水线中因卸载钩子移动权重导致的 warm-home 崩溃问题——对长时间运行的 Studio 会话至关重要。  
- **解码批处理效率**：PR #20211 在非 vLLM 回滚场景（FastModel）中移除已完成的行，降低内存压力，提升 CPU/AMD 环境下的吞吐量。  
- **bitsandbytes 替代方案**：PR #20207 确认 torch.compile 兼容的替代实现与真实 bitsandbytes 性能在 Colab T4/L4 上表现一致，无需依赖 `bitsandbytes` 即可实现更快的 QLoRA 训练。

#### **5. 稳定性与回归问题**  
- **OffBackward 优化器严重崩溃** (#20106)：`step()` 过程中异常导致 `_done` 字段被填充，后续反向传播出现虚假的 `RuntimeError`。*修复待定*。  
- **AMD 统一内存加载失败** (#19309)：在 Ryzen 8700G + Radeon 780M 上内存加载错误；可在 `cuda13-portable` 预编译版 llama.cpp 上复现。*修复 PR 正在审查中*。  
- **预编译包缺失 CUDA Runtime** (#19341)：`cuda13-portable` 归档未包含 CUDA runtime，静默降级至 CPU。*存在安全与兼容性风险*。  
- **间歇性 MCP 头部不匹配** (#19876)：远程 GitHub MCP 服务器调用中，大尺寸 `create_or_update_file` 请求出现“missing Mcp-Param-owner header”错误。*影响工作流可靠性*。  
- **LaTeX 预览缺失** (#20237)：Studio UI 中格式化预览无法渲染 LaTeX 数学公式——内容展示层面的用户可见回归。

#### **6. 对应用开发者的意义**  
基于 Unsloth 构建 AI 代理或工具的开发者应：  
- 为即将推出的合并导出（#20232、#20238）做好准备，支持 **面向 MoE 的 QAT-LoRA 训练**，适用于高效、生产就绪的模型蒸馏。  
- 关注 **Studio 演进中的 RBAC 系统**（PR #20225）：在托管账户中预期获得对 MCP、训练与导出权限的细粒度控制。  
- 在 MLX 上处理原始 SFT 数据时，显式处理 EOS token（PR #20011），避免模型行为异常。  
- 在 #19341 修复前，避免使用 `cuda13-portable` 预编译版本——改用官方 `llama.cpp` 构建。  
- 规划 **增强的 Studio UX**，包括文件下载（#19140）、嵌套项目（#17431）和 LaTeX 支持（#20237）等近期更新功能。

> 🔗 **关键链接**：  
> - [功能：文件下载界面](https://github.com/unslothai/unsloth/issues/19140)  
> - [MoE 上的 QAT-LoRA](https://github.com/unslothai/unsloth/pull/20238)  
> - [MPS 扩散模型优化](https://github.com/unslothai/unsloth/pull/20170)  
> - [账户级权限](https://github.com/unslothai/unsloth/pull/20225)  
> - [CUDA Graph 重录制修复](https://github.com/unslothai/unsloth/pull/20235)

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*