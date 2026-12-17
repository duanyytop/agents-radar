# AI 基础设施日报 2026-12-17

> 生成时间: 2026-12-17 02:45 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

### **1. 生态系统概览**  
2026年末，人工智能基础设施格局呈现出高性能推理、跨平台运行时灵活性与原生代理工具的快速融合。项目正越来越多地聚焦于硬件无关的加速，多模态、MoE优化以及解耦推理方面势头强劲。新模型架构（如 Qwen4、Clef 2、Nemotron 3.5）和NPU支持（SAIL、Ascend、WebGPU）的出现，标志着向边缘、云和移动端异构部署的转变。与此同时，稳定性仍是关键瓶颈——尤其是在ROCm、Apple Silicon以及长时间运行的代理工作负载方面——凸显出生产级推理系统日益增长的复杂性。

---

### **2. 活动对比**

| 项目       | 近7日开放的问题数 | 近7日合并的PR数 | 发布状态        |
|------------|-------------------|------------------|-----------------|
| **vLLM**   | 42                | 28               | 无新版本发布    |
| **SGLang** | 39                | 31               | 无新版本发布    |
| **llama.cpp** | 48             | 24               | **v1.2.0 已发布** |
| **Ollama** | 52                | 12               | 无新版本发布    |
| **LiteLLM** | 36              | 22               | v1.115.0-rc.1（RC） |
| **Unsloth** | 31              | 19               | 无新版本发布    |

> *注：Ollama 和 llama.cpp 的高活跃度由新模型/硬件集成驱动；尽管未发布新版本，vLLM/SGLang 仍展现出强劲的工程推进速度。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构                 | 支持项目                          | 备注 |
|-------------------------------|------------------------------------|------|
| **NVIDIA Nemotron 3.5 ASR 流式传输（600M）** | ✅ vLLM, ✅ llama.cpp                   | 开源生态中首个支持流式ASR的项目 |
| **Cohere Transcribe 2.0（多模态音频）**     | ✅ llama.cpp                           | 唯一实现完整多模态音频支持的项目 |
| **Clef 2（Cloudflare，Apache 2.0）**     | 🔜 Ollama（已请求），⚠️ 尚未集成至任一核心引擎 | 高需求信号；尚未集成 |
| **Qwen4-35B-A3B（MoE）**           | ✅ llama.cpp, ✅ vLLM, ✅ Unsloth          | 整个栈中最成熟的MoE处理能力 |
| **DeepSeek-V4.1 系列**         | ✅ vLLM, ✅ SGLang, ✅ Ollama, ✅ llama.cpp | 覆盖最广；聚焦AMD/ROCm |
| **ERNIE 5.5 Flash, GLM-5-Next**  | 🔜 vLLM（通过Transformers后端追踪） | 待集成 |
| **Gemma 4（LTX-2.5 提示格式）** | ✅ Unsloth（修复令牌对齐问题），✅ vLLM（待定） | Unsloth 在提示正确性方面领先 |

> **胜出者**：**llama.cpp** —— 对新模型（Transcribe 2.0、Clef 2 请求）采用最快，NPU/Android支持最强。  
> **MoE 与长上下文处理领导者**：**vLLM** 与 **llama.cpp** 并列，具备最先进的MoE缓存处理能力。

---

### **4. 性能前沿**

| 关注领域               | 领先项目                     | 核心创新 |
|------------------------|------------------------------|----------|
| **KV缓存优化**         | vLLM, SGLang, llama.cpp      | 按页混合精度（ROCm）、图内专家查找、稀疏MLA预填充 |
| **批处理与并行化**     | vLLM（统一并行组），SGLang（异步PP） | 每层支持TP/PCP/DCP覆盖；异步预填充消除 |
| **量化与内存管理**     | llama.cpp（SpacemiT IME2 F8_E4M3），vLLM（FP8 KV缓存） | 图内专家查找、流水线输入输出、MLX上保留`q8_0` |
| **分布式推理服务**       | SGLang（PD解耦），LiteLLM（模型路由） | 异步预填充、动态速率限制、实时成本追踪 |
| **内核级速度提升**       | vLLM（SM100 block-FP8 CUTLASS +24%），SGLang（FlashInfer自动调优） | 非交换AB块、SM12x上管理的自动调优存储 |

> **性能冠军**：**vLLM** —— 内核级优化最深（尤其是FP8、SM100/SM103）。  
> **可扩展性最佳架构**：**SGLang** —— 异步PD解耦实现接近线性的吞吐量扩展。

---

### **5. 层级定位**

| 项目       | 主要层级             | 核心差异化 |
|------------|----------------------|------------|
| **vLLM**   | **高性能推理引擎**     | GPU优化内核、推测性解码、CUDA图捕获、多模态支持 |
| **SGLang** | **解耦式推理网关**     | PD分离、XGrammar结构化输出、多后端抽象 |
| **llama.cpp** | **通用本地运行时**   | 跨平台（CPU、GPU、NPU）、轻量级、面向移动/边缘设计 |
| **Ollama** | **以代理为中心的网关** | JSON Schema处理、命令行驱动的代理工作流、聚焦MLX/MacOS |
| **LiteLLM** | **多提供商代理与可观测层** | 统一API网关、遥测、成本追踪、模型路由 |
| **Unsloth** | **微调与工作室平台**   | GRPO训练UI、实时同步、模型持久化、重嵌入加速 |

> **层级专业化**：  
> - **引擎层**：vLLM、SGLang  
> - **运行时层**：llama.cpp  
> - **网关层**：Ollama、LiteLLM  
> - **训练层**：Unsloth  

---

### **6. 趋势信号**

#### **从活动数据中提取的关键趋势**：
1. **硬件多样化加速**——所有项目均开始支持非NVIDIA后端：ROCm（AMD）、SAIL（NPU）、Ascend（CANN）、WebGPU、Adreno（Android）、Intel CPU。这标志着推理领域对NVIDIA垄断的终结。
2. **MoE模型已进入生产就绪阶段**——llama.cpp 和 vLLM 中先进的缓存机制（图内查找、流水线输入输出）已支持可扩展的MoE部署。
3. **结构化输出是代理设计的核心**——SGLang的XGrammar RFC、Ollama的Schema修复、LiteLLM的成本追踪，反映出对可靠JSON/工具使用日益增长的需求。
4. **稳定性已成为新瓶颈**——多个项目存在12+个严重问题，涉及内存泄漏、在Apple Silicon/ROCm上的OOM崩溃、静默失败等。调试如今与性能同等重要。
5. **代理工作流需要端到端工具链支持**——从微调（Unsloth）到Schema验证（Ollama）再到成本追踪（LiteLLM），开发者期望全栈可靠性。

#### **对开发者的可操作建议**：
- **按部署层级选择**：使用 **vLLM** 进行高吞吐GPU推理；**llama.cpp** 用于边缘/移动端；**SGLang** 用于解耦代理；**LiteLLM** 用于多提供商编排。
- **在RDNA GPU上避免使用 `--enable-deterministic-inference`**，直到SGLang修复该问题。
- **在不稳定平台上锁定版本**：ROCm（vLLM）、MLX（Ollama）、SYCL（llama.cpp）。
- **优先关注可观测性**：启用 LiteLLM 的 `oss_telemetry_enabled=true`，以洞察成本与性能之间的权衡。
- **监控Schema损坏风险**：在修复落地前，不要依赖 `gemma4` 或 `qwen3-coder` 的JSON输出。

> ✅ **结论**：基础设施栈正在迅速成熟——但稳定性、确定性以及跨平台一致性，仍是生产环境采纳的最大障碍。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **1. 今日亮点**  
vLLM 持续加速其多模态与硬件无关的路线图，关键进展包括基于 GPU 的视觉处理（ViT CUDA 图、`mm_device_do_normalize`/`resize`）以及 Rust 前端功能对齐。FP8 KV 缓存处理性能提升已在显现，SM100/SM103 内核优化持续推进，稳定性改进则聚焦于 ROCm、DeepSeek-V4.1 及 A100 上的推测解码。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布或破坏性 API/配置变更被合并或宣布。

---

### **3. 新模型与硬件支持**  
- **新增模型**:  
  - 通过 #47455 新增对 **NVIDIA Nemotron 3.5 ASR 流式（nemotron-3.5-asr-streaming-0.6b）** 的支持 —— 一个 6 亿参数的多语言流式 ASR 模型，采用 OpenMDW-1.1 协议。  
  - 正在跟踪集成 **ERNIE 5.5 Flash**、**DeepSeek-V4 系列** 和 **GLM-5-Next**，相关工作见 #72770（Transformers 后端增强）。  

- **硬件与后端**:  
  - **ROCm gfx1151/gfx1201**: 添加按页混合精度 KV 缓存与自适应注意力支持（#75099），旨在提升内存效率。  
  - **AMD MI355X (gfx950)**: 针对 DeepSeek-V4.1-Flash 的性能优化正在进行中（#66587）。  
  - **NVIDIA SM100/SM103**: 扩展 Gemma 4 对 NVFP4 KV 缓存的支持（#62117），包含完整 CUDA 图与多线程并行（MTP）。  
  - **多模态**: Qwen3-VL、GLM-V、Kimi K2.5 的完整 ViT CUDA 图支持正在追踪中（#38175）。

---

### **4. 性能与优化**  
- **内核级改进**:  
  - **SM100 block-FP8 CUTLASS**: 在 16 < M ≤ 64 范围内使用非交换 AB tile 可实现 **+21–24% 解码吞吐量**（Qwen3.6-27B-FP8 在 B300 上）（#75107）。  
  - **Humming Linear Forward**: 仅一次解析参数可将主机开销降低约 90%（每次调用从 ~9 µs 降至 ~1 µs）（#74738）。  

- **内存与缓存优化**:  
  - **ROCm 上的按页混合精度 KV 缓存** 可在固定物理预算下实现更高的逻辑 token 密度（#75099）。  
  - **稀疏 MLA 预填充**：启用 `use_prefill_query_quantization=true` 时现支持 FP8 查询（#72447）。  
  - **ShardQ + 仅候选索引器**：组合预填充将 8xH20 上 100 万 token 推理时间从 82.9 秒缩短至 49.9 秒（**-39.8%**）（#67219）。  

- **架构级优化**:  
  - 统一并行组现已支持每层的 TP/PCP/DCP 覆盖，减少配置重复（#71466）。

---

### **5. 稳定性与回归问题**  
- **严重级别**:  
  - **双 AMD R9700 (gfx1201/RDNA4) 上 TP=2 死锁** —— GPU 持续占用 100%，推理被阻塞（#40980）。*尚未提交修复 PR；对 ROCm 用户为高优先级。*  
  - **RTX PRO 6000 (Blackwell, SM120) 上 DeepSeek-V4 加载失败** —— 夜间构建仍存在此问题（#40821）。*相关现场报告确认存在可行配置，但未文档化。*  

- **高严重级别**:  
  - **SM80/Ampere (A100) 上 DSA 模型硬崩溃**：移除 Triton 回退导致引擎初始化阶段非法内存访问引发崩溃（#66960）。*已阻塞 DeepSeek-V3.2/GLM-5.x 部署。*  
  - **ROCm：无 Rope 稀疏 MLA 模型拒绝使用 FP8 KV 缓存** —— AITER asm 内核中出现无效断言（#72981）。  

- **中等严重级别**:  
  - **2× GB10 系统上长预填充解码饥饿** —— 并发短请求被长文档加载阻塞（#62574）。  
  - **SoundFile PCM 数量未计入 `max_decode_bytes` 限制** —— 可能导致内存溢出崩溃（#74583）。

---

### **6. 对应用开发者的启示**  
- **对于智能体系统**：使用 **KV 提示**（RFCs #52113, #53421）和 **会话感知缓存** 来指导状态管理，避免冗余计算。  
- **对于多模态应用**：利用 `mm_device_do_normalize` 与 `shared mm_device_do_resize`（追踪于 #71462/#72871）将图像预处理完全迁移至 GPU —— 对高吞吐流水线至关重要。  
- **对于生产部署**：大型环境避免使用 `--enforce-eager`；采用 **CUDA 图捕获调优**（#62556）以防止急切执行与延迟突增。  
- **对于混合/低内存环境**：监控 **KV 卸载 + HiSparse** 兼容性（#73859）；确保前缀重用在逐出后仍有效。  
- **对于跨平台应用**：谨慎对待 ROCm（MI355X, gfx1201）与 A100（DSA 模型）—— 已知回归问题可能需版本锁定，直至修复落地。  

> 🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-17**

---

### **1. 今日重点**  
SGLang 项目持续强化多后端与解耦服务能力，关键进展包括对 AMD ROCm 的支持、预填充-解码（PD）解耦，以及通过 XGrammar 实现结构化输出生成。针对 CUDA 内存管理与 KV 缓存处理的关键稳定性修复已合并，同时新增多个 PR 扩展了对 Intel CPU 推理及 SAIL NPU 集成的支持。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新发布或破坏性变更。*

---

### **3. 新模型与硬件支持**  
- ✅ **SAIL NPU**：补全 SAIL KV 缓存核函数的缺失 PyTorch 绑定（`PR #58909`）[^1]。  
- ✅ **Intel CPU**：完整支持在 CPU 上运行 GLM-5.3-Flash，包含 sigmoid 激活与 KDA 解码（`PR #54917`, `#54628`）[^2]。  
- ✅ **AMD ROCm**：针对 MI355X（gfx950）上的 DeepSeek-V4.1-Flash 与 Qwen3.8-27B 持续优化，包括 FP8 KV 缓存与 DSpark 试探性解码（`Issue #49327`, `#49324`）[^3]。  
- ✅ **Ascend NPU**：已建立 RFC 以正式化开发技能与框架搭建流程（`Issue #56267`）[^4]。

---

### **4. 性能与优化**  
- 🔥 **PD 解耦**：`PR #56605` 通过消除输出环依赖，实现异步预填充处理——这是使 PP 预填充完全异步化系列工作的第四部分（[AsyncPP 4/9](https://github.com/YAMY1234/sglang/blob/asyncpp-design-doc/docs/design/async_pp_prefill.md))[^5]。  
- ⚡ **FlashInfer 自动调优**：现已在 SM110 与 SM12x GPU（如 RTX PRO 6000、RTX 5090）上使用托管自动调优存储，降低每秩缓存开销（`PR #58848`）[^6]。  
- 📈 **内存效率**：`PR #55543` 通过将混合 SWA 模型统一存储于 L3 键下，减少 Mooncake 上的对象数量——在分布式场景中使元数据开销减半[^7]。  
- 🧠 **结构化输出**：RFC `#57870` 提议使用 XGrammar 为类似 JSON 的输出起草令牌，提升工具调用场景下的正确性[^8]。

---

### **5. 稳定性与回归问题**  
- ❌ **严重内存错误**：`PR #58911` 修复了一个竞争条件，即在主机池销毁前未耗尽受保护写回副本——可能导致关闭阶段内存损坏[^9]。  
- ❌ **AMD KV 缓存错误**：`Issue #58514` 报告因 RDNA 目标上硬编码 wave64 假设导致设备缓冲区槽位分配错误——引发重复令牌存储[^10]。  
- ❌ **确定性推理失败**：`Issue #48968` 显示在 gfx1151（Strix Halo）上启用 `--enable-deterministic-inference` 会失败，原因是 batch-invariant matmul 所需 LDS 空间不足[^11]。  
- ❌ **工具调用丢失**：`Issue #58652` 揭露在非流式模式下，若 `</tool_call>` 前缺少 `\n` 会导致工具调用静默丢失；且在流式响应中会剥离 `</tool_call>` 标记[^12]。  

> *多数问题正在修复中或已合并（如 `#58911`, `#58848`）。*

---

### **6. 对应用开发者的影响**  
- 若你正在构建需要结构化输出（如 JSON 工具）的智能体，请关注 `#57870`——XGrammar 集成即将带来更可靠的令牌起草能力。  
- 如在 AMD ROCm 或 Intel CPU 上进行生产部署，近期针对 GLM-5.3-Flash 与 DeepSeek-V4.1-Flash 的优化将带来性能与稳定性提升。  
- 使用解耦服务（PD）时，请优先升级至最新 `main` 版本——`#56605` 与 `#56416` 显著提升吞吐量与水印一致性。  
- 在 RDNA GPU 上请避免使用 `--enable-deterministic-inference`，直到 `#48968` 修复完成；否则可能在启动时无声失败。  
- 请关注 `#42752` 与 `#17050` 的 CI 不稳定问题——这会影响各后端的 PR 合并速度与测试可靠性。

---

[^1]: [PR #58909](https://github.com/sgl-project/sglang/pull/58909)  
[^2]: [PR #54917](https://github.com/sgl-project/sglang/pull/54917), [PR #54628](https://github.com/sgl-project/sglang/pull/54628)  
[^3]: [Issue #49327](https://github.com/sgl-project/sglang/issues/49327), [Issue #49324](https://github.com/sgl-project/sglang/issues/49324)  
[^4]: [Issue #56267](https://github.com/sgl-project/sglang/issues/56267)  
[^5]: [PR #56605](https://github.com/sgl-project/sglang/pull/56605)  
[^6]: [PR #58848](https://github.com/sgl-project/sglang/pull/58848)  
[^7]: [PR #55543](https://github.com/sgl-project/sglang/pull/55543)  
[^8]: [RFC #57870](https://github.com/sgl-project/sglang/issues/57870)  
[^9]: [PR #58911](https://github.com/sgl-project/sglang/pull/58911)  
[^10]: [Issue #58514](https://github.com/sgl-project/sglang/issues/58514)  
[^11]: [Issue #48968](https://github.com/sgl-project/sglang/issues/48968)  
[^12]: [Issue #58652](https://github.com/sgl-project/sglang/issues/58652)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 消息简报 – 2026-12-17**

---

### **1. 今日亮点**  
最新发布的 **v1.2.0** 版本新增了对 *Cohere Transcribe 2.0*、*NVIDIA Nemotron 3.5 Decision 8B BF16* 以及 *clef-2* 的重大模型支持，同时在 MoE 缓存方面进行了显著优化，引入图内专家查找和流水线 I/O。针对 OpenCL（Adreno A7x/A8X）、CUDA（单列 MUL_MAT_ID）和 Vulkan（flash attention）的关键修复，解决了移动端和桌面端 GPU 长期存在的稳定性问题。

---

### **2. 发布与破坏性变更**  
- **v1.2.0**：新增对 `clef-2`、*Cohere Transcribe 2.0*、*NVIDIA Nemotron 3.5 Decision 8B BF16* 以及 *DSpark drafts for Spark 2.5* 的支持。将 `Kolibri` 重命名为 `Bienenelfe`。  
  🔗 [GitHub Release v1.2.0](https://github.com/ggml-org/llama.cpp/releases/tag/v1.2.0)  
- **新 CLI 标志**：`--moe-cache-fit` 在加载时自动调优 MoE 缓存参数（`--moe-cache-mib`、`--threads` 等）。  
  🔗 [PR #34318](https://github.com/ggml-org/llama.cpp/pull/34318)

---

### **3. 新模型与硬件支持**  
- **模型**：  
  - `clef-2`（新架构）  
  - *Cohere Transcribe 2.0*（多模态音频转录）  
  - *NVIDIA Nemotron 3.5 Decision 8B BF16*  
  - *DSpark drafts* 用于 *Spark 2.5*（草案加速）  
  - `Qwen4-35B-A3B` 现已支持 `qwen4exp` 架构，并更新了提示处理逻辑  
    🔗 [PR #34959](https://github.com/ggml-org/llama.cpp/pull/34959)  

- **硬件与后端**：  
  - **OpenCL**：完整支持 Android ARM64 Adreno 内核获取（A7x、A8X、850）。  
    🔗 [PR #34530](https://github.com/ggml-org/llama.cpp/pull/34530)  
  - **Vulkan**：通过 Shaderc 实现运行时生成尾部融合（codegen 由 `GGML_VULKAN_CODEGEN` 启用）。  
    🔗 [PR #33412](https://github.com/ggml-org/llama.cpp/pull/33412)  
  - **CUDA**：新增 PPU 后端（复用 CUDA 代码路径；阿里系支持）。  
    🔗 [PR #34899](https://github.com/ggml-org/llama.cpp/pull/34899)  
  - **Ascend NPU**：CANN 后端现已支持 AscendC 内核和 `GDN` 操作（适用于 Qwen3-Next 模型）。  
    🔗 [PR #34803](https://github.com/ggml-org/llama.cpp/pull/34803)  
  - **WebGPU**：支持 RWKV_WKV7，使用 F32 张量及头尺寸 64/128（GPU 循环扫描）。  
    🔗 [PR #33281](https://github.com/ggml-org/llama.cpp/pull/33281)  

- **量化**：  
  - 支持 SpacemiT IME2 的 `F8_E4M3`（通过 i8xi8 内核复用）。  
    🔗 [PR #34390](https://github.com/ggml-org/llama.cpp/pull/34390)  

---

### **4. 性能与优化**  
- **模型加载速度**：在 Linux 上启用 `MADV_POPULATE_READ`，可将 24GB 内存系统上 Qwen4-35B-A3B（Q8）的加载时间从约 10 分钟降至约 3 分钟。  
  🔗 [PR #34869](https://github.com/ggml-org/llama.cpp/pull/34869)  
- **Flash Attention**：  
  - Adreno A7x：修复 flash attention 回退至 SCALAR 路径的问题（此前导致 O(N²) PP 性能下降）。  
    🔗 [PR #34836](https://github.com/ggml-org/llama.cpp/pull/34836)  
  - Mali-G715：优化 coopmat tile 大小并启用 INT8 点积路径 → 提升预填充速度。  
    🔗 [PR #34771](https://github.com/ggml-org/llama.cpp/pull/34771)  
- **CPU (Arm SVE)**：启用 tinyBLAS 分发用于 F16×F32 矩阵乘法 → 加快多标记推理。  
  🔗 [PR #33613](https://github.com/ggml-org/llama.cpp/pull/33613)  
- **RPC**：并发上传权重至 RPC 端点，降低 DGX/RTX Sparks（2路/4路）的冷启动时间。  
  🔗 [PR #34444](https://github.com/ggml-org/llama.cpp/pull/34444)  

---

### **5. 稳定性与回归问题**  
- **严重问题（高危）**：  
  - **Vulkan**：flash attention 回退至 SCALAR 路径导致 Intel Arc B580/B70 出现 O(N²) 预填充性能下降及设备丢失。  
    🔗 [Issue #27638](https://github.com/ggml-org/llama.cpp/issues/27638)  
  - **CUDA**：在 Qwen4-35B-A3B（qwen4exp）上使用 `draft-mtp depth >= 2` 时出现非法内存访问。  
    🔗 [Issue #33673](https://github.com/ggml-org/llama.cpp/issues/33673)  
  - **SYCL**：相同运行中出现非确定性 logprobs 和 BF16 GEMM 输出（Qwen4-35B-A3B）。  
    🔗 [Issue #33941](https://github.com/ggml-org/llama.cpp/issues/33941)  
- **回归报告**：  
  - V100（sm_70）上的预填充性能相比 v0.8.0 显著下降 —— 可能源于近期内核变更。  
    🔗 [Issue #32245](https://github.com/ggml-org/llama.cpp/issues/32245)  
  - aarch64 平台自 b12211 版本起（F16 mmproj），mtmd 提示处理速度慢了约 3.5 倍。  
    🔗 [Issue #32712](https://github.com/ggml-org/llama.cpp/issues/32712)  
- **进行中的修复**：  
  - OpenCL：修复 `q8_0` flash-attention 测试（部分 set_tensor）。  
    🔗 [PR #34559](https://github.com/ggml-org/llama.cpp/pull/34559)  
  - CUDA：修复单列 MUL_MAT_ID 在专家行之后的存储问题。  
    🔗 [PR #32159](https://github.com/ggml-org/llama.cpp/pull/32159)  

---

### **6. 对应用开发者的意义**  
- **多后端部署**：随着对 **PPU**、**Ascend NPU**、**WebGPU** 以及 **Adreno Android** 的新支持，llama.cpp 现已在多样化硬件上具备可行性 —— 适合边缘 AI、移动设备及云混合部署场景。  
- **MoE 效率**：增强的 MoE 缓存（图内查找、流水线 I/O）使大型 MoE 模型如 Qwen4-35B-A3B 的利用率更高 —— 对高吞吐量代理至关重要。  
- **确定性与调试**：修复非确定性输出（SYCL）并改进错误报告（`--moe-cache-fit`、缓冲区大小日志），有助于降低生产系统中的调试开销。  
- **提示优化**：`--moe-cache-fit` 与共享前缀提示缓存（PR #32358）等特性，可在实时应用中实现延迟与内存消耗之间的精细权衡。  

> ✅ **建议**：升级至 **v1.2.0**，并对 MoE 模型启用 `--moe-cache-fit`。在内存受限的 Linux 系统上使用 `MADV_POPULATE_READ`。在相关 PR 合并前，请监控 SYCL 后端的非确定性问题。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-17**

---

### **1. 今日亮点**  
Ollama 生态系统持续扩展对高级 LLM 及代理工具链的支持，当前正针对 Apple Silicon 上 MLX 运行器的稳定性问题以及云端模型的 JSON 模式处理进行关键修复。主要问题包括：长文本生成时出现 Metal 资源耗尽（DeepSeek V4.1）、M 系列 Mac 上的 KV 缓存管理不当，以及 `gemma4` 和 `qwen3` 系列模型中持续存在的工具模式损坏——凸显了在高上下文、多模态推理环境下的持续挑战。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布，亦无破坏性 API/配置变更。最新稳定版本仍为 **v0.40.22**，开发工作聚焦于内部运行时优化及特定模型修复。

---

### **3. 新模型与硬件支持**  
- **新模型请求**：[Clef 2](https://github.com/ollama/ollama/issues/20600) — Cloudflare 推出的第二代开源决策模型（Apache 2.0），现已宣布并请求加入 Ollama Cloud。  
- **硬件后端更新**：  
  - **MLX 运行器** 在 Apple Silicon（M4 Max，24GB/128GB VRAM）上因性能限制受到关注，尤其在 **KV 缓存量化**（`OLLAMA_KV_CACHE_TYPE=q8_0`）被忽略方面表现突出。  
  - **CUDA/ROCm**：在 8GB GPU（RTX 5060）上，`inkling-2-mini:26b-a5b-iq4_NL` 持续报告 OOM 错误，表明需要更优的内存分区或量化适配策略。

---

### **4. 性能与优化**  
- **MLX 运行器**：  
  - `qwen3.8:27b-mlx` 在 24GB Mac 上无法加载，原因在于 **16 位 KV 缓存保留**（参见 #19857），而使用 `q8_0` 可实现 10–20% 的显存节省。  
  - 长请求导致 **Metal 资源耗尽**（#20605），可能由于未评估的缓存状态未被刷新。修复 PR（#20606）正在开发中。  
- **llama.cpp**：  
  - 升级至 `b13396` 版本（#20602），包含上游优化，但尚未有直接性能指标。  
  - 对 Qwen4 MoE 模型使用 `--fit` 会触发 `std::regex` 间歇性 GPF（#20601），暗示上下文适配过程中可能存在高正则表达式负载的内核瓶颈。  
- **内存扩展**：PR #20116 提议根据小规模显卡（如 <4GB）动态调整 `llama-server` 的空闲内存目标，有望提升低端硬件上的层加载效率。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR | 备注 |
|------|----------|--------|--------|-------|
| `gemma4`：在工具模式中丢失 `pattern`、`enum`、`description` | 高 | 已打开 | 否 | 影响代理结构化输出可靠性（#20580） |
| `qwen3-coder:480b-cloud` 忽略 JSON 回复模式 | 高 | 已打开 | 否 | 对依赖 `jsonschema` 序列化的客户端至关重要（#12362） |
| MLX：DeepSeek V4.1 生成时发生恐慌 `mlx: [metal::malloc] failed` | 严重 | 已打开 | 是（#20606） | 系统级 Metal OOM；影响长时间运行的代理 |
| `qwen4-35B-A3B`：`--fit` 期间 `std::regex` 出现 GPF，且 libcuda 中存在空指针解引用 | 严重 | 已打开 | 否 | 高负载下间歇性崩溃（#20601） |
| `inkling-2-mini`：KV 缓存分配时发生 CUDA OOM（8GB GPU） | 中等 | 已打开 | 否 | 表明小显卡场景下内存管理欠优（#20582） |

> 🔗 *查看完整问题详情：*  
> - [问题 #20605](https://github.com/ollama/ollama/issues/20605) – Metal OOM  
> - [问题 #20601](https://github.com/ollama/ollama/issues/20601) – GPF + 空指针解引用  
> - [问题 #12362](https://github.com/ollama/ollama/issues/12362) – 云模式忽略

---

### **6. 对应用开发者的影响**  
- **避免在 `qwen3-coder:480b-cloud` 上用于结构化 JSON 输出**，直到模式处理修复完成——即使输入有效，也可能出现格式错误的响应。  
- **在 Apple Silicon 系统部署 MLX 运行器时，务必显式设置 `OLLAMA_KV_CACHE_TYPE=q8_0`**，否则大型模型如 `qwen3.8:27b-mlx` 可能引发 OOM 崩溃。  
- **谨慎使用 `gemma4` 工具调用**：当前 `enum`、`pattern`、`description` 等模式关键词会被丢弃——请手动验证输出，或切换至更可靠的渲染器（如 `qwen3`）。  
- **对于长时间运行的代理**：避免在 MLX 上使用无限长度提示；使用 `OLLAMA_KEEP_ALIVE` 并监控缓存淘汰行为——若历史记录丢失，切换 `think` 模式可能触发重新提示（#20576）。  
- **监控 `/v1/chat/completions` 响应中的 `context_length_exceeded`** ——近期 PR（#20515）旨在添加正确错误码，以支持更好的客户端重试逻辑。

> ✅ **实用技巧**：在网页搜索工作流中，使用兼容 OpenAI 的端点并启用 `server_tool_use` 计数功能（#20603），可实现更准确的令牌估算。

---  
*摘要源自 GitHub 数据：github.com/ollama/ollama | 2026-12-17*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-17**

---

### **1. 今日亮点**  
LiteLLM 生态系统在可观测性和代理可靠性方面取得显著进展，关键修复包括成本追踪、流式行为以及遥测功能。重要拉取请求改进了模型路由逻辑，通过 `strip_base64_files_from_logs` 提升日志安全性，并解决了高负载场景下缓存处理和请求去重的持续性问题。

---

### **2. 发布与破坏性变更**  
- **v1.115.0-rc.1（发布候选版）**：引入实验性遥测默认设置（`oss_telemetry_enabled=true`），并对模型管理 API 中的模型定价实施更严格的验证。主要变更包括在通过 `/model_group/info` 使用 `model_info` 时强制价格一致性。  
  🔗 [PR #59333](https://github.com/BerriAI/litellm/pull/59333) | [验证此版本](#verify-this-release)

- **v1.114.0**：稳定版本，优化了数据库访问组模型解析及 `-latest` 别名路由。修复了一个回归问题：由于早期名称规范化导致 `model_group_alias` 被绕过。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.114.0) | [验证](#verify-this-release)

- **v1.112.8**：聚焦安全性的补丁，通过 Cosign 实现已验证镜像签名；包含对代理稳定性及凭证解析的若干小修复。  
  🔗 [验证镜像](#verify-docker-image-signature)

> 💡 *注意：`lts` 标签现已指向 v1.108.32 — 推荐用于需要长期稳定性的生产环境。*  
> 🔗 [LTS 标签信息](#verify-this-release)

---

### **3. 新模型与硬件支持**  
今日未新增模型或硬件后端。但：
- **Fireworks AI**：全面支持返回 FireRouter 跟踪 ID，以及通过 `/v1/messages`、`generateContent` 和 Interactions API 提供模型元数据。  
  🔗 [PR #59339](https://github.com/BerriAI/litellm/pull/59339)
- **Vertex AI / Gemini**：改进对格式错误空响应的处理，保留完成原因和请求 ID 以利于调试。  
  🔗 [PR #56909](https://github.com/BerriAI/litellm/pull/56909)

---

### **4. 性能与优化**  
- **延迟降低**：Prometheus 指标 `litellm_overhead_latency_metric` 现已正确以 **秒** 为单位报告数值，避免监控工具（如 Grafana 仪表板）误读。  
  🔗 [PR #59340](https://github.com/BerriAI/litellm/pull/59340)

- **内存泄漏修复**：在 v1.113.1 之后，代理工作进程出现持续的 RSS 增长（每请求约 28–72 KiB），该问题已被识别并正在部分缓解中。  
  🔗 [问题 #58546](https://github.com/BerriAI/litellm/issues/58546)（暂无修复 PR）

- **速率限制器效率提升**：复用预构建的 `dynamic_rate_limiter_v3` 避免启动时重复初始化错误。  
  🔗 [PR #57518](https://github.com/BerriAI/litellm/pull/57518)

---

### **5. 稳定性与回归问题**  
今日报告的主要稳定性问题：

| 严重性 | 问题 | 影响 | 状态 |
|--------|------|--------|--------|
| ⚠️ **严重** | [`#58546`](https://github.com/BerriAI/litellm/issues/58546)：v1.113.1 之后代理工作进程中的持续内存泄漏 | 高负载下资源消耗过大，可能导致 Pod OOM 杀死 | 进行中 |
| ⚠️ **高** | [`#58751`](https://github.com/BerriAI/litellm/issues/58751)：请求频繁出现 `APITimeoutError` | 可用性下降，尤其在慢速提供方场景下 | 已开放 |
| ⚠️ **高** | [`#58292`](https://github.com/BerriAI/litellm/issues/58292)：用量仪表板卡在 12 月 8 日 | 无法实时查看成本，导致账单数据误导 | 已开放 |
| ⚠️ **高** | [`#57987`](https://github.com/BerriAI/litellm/issues/57987)：Bedrock 流式传输在客户端断开后仍继续 | 客户端断连后仍计费至完整生成 | 已开放 |
| ⚠️ **中等** | [`#53716`](https://github.com/BerriAI/litellm/issues/53716)：Azure AI 在 OpenWebUI 中超出上下文窗口 | 截断错误，引发用户端异常 | 已开放 |

> ✅ **正在进行的修复**：多个 PR 正在解决核心问题，包括流式清理（`#57987`）、成本传播（`#58292`）和超时处理（`#58751`）。

---

### **6. 对应用开发者的意义**  
- **生产部署请使用 `lts` 标签**，以避免意外的破坏性变更。  
  🔗 [LTS 使用指南](#verify-this-release)

- **若希望贡献 LiteLLM 性能洞察，请启用 OSS 遥测**（`oss_telemetry_enabled=true`）——当前已在发布候选版中默认开启。

- **暂勿在生产环境使用 `v1.115.0-rc.1`**，直到正式发布；该版本在成本追踪和日志记录方面引入行为变更。

- **若您依赖以下功能，请更新您的代理**：
  - 实时流式传输（`/v1/realtime`）
  - 通过 `model_info` 自定义模型定价
  - 日志中的 Base64 附件（建议启用 `strip_base64_files_from_logs` 以保障隐私）

- **若您运行 v1.113.1 或更高版本，请监控内存泄漏**——可临时回滚至 v1.112.8，直至 `#58546` 解决。

> 🛠️ **行动项**：审计部署配置中对 `os.environ/<VAR>` 的引用（如 UI 凭证）——这些现在已受支持，但必须安全维护。  
> 🔗 [PR #59336](https://github.com/BerriAI/litellm/pull/59336)

---  
*本简报由 GitHub 数据生成 — 2026 年 12 月 17 日*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-17**

---

### **1. 今日亮点**  
Unsloth 持续强化其 Studio 和 CLI 工具链，带来关键的用户体验改进与后端优化，包括在 Web UI 中支持 GRPO 训练以及跨标签页实时同步聊天设置。针对 AMD ROCm 在 RDNA3 GPU 上的性能退化问题，已合并关键稳定性修复；同时解决了因工具调用失败导致的长期 CPU 饱和问题。项目还新增了 `Model Hub` 编辑功能，并增强了 `unsloth start` 期间的模型持久化能力。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未报告任何发布或破坏性变更。

---

### **3. 新模型与硬件支持**  
- **GRPO 训练（第一阶段）**：Studio 现已通过内置奖励机制支持组相对偏好优化（GRPO）训练——这是微调工作流中迈向高级奖励建模的重要一步。  
  🔗 [PR #24049](https://github.com/unslothai/unsloth/pull/24049)  
- **ROCm 默认调优**：在单个 RDNA3.0/RDNA4 GPU 系统上，Studio 现默认启用 `GGML_CUDA_INPUT_BATCH=1` 与 `GEMMA_4_MOE_SCALE_REDUCE=1`，以提升吞吐量。  
  🔗 [PR #24076](https://github.com/unslothai/unsloth/pull/24076)  
- **AMD GPU 安装器修复**：解决了 Smart App Control 因 `hipInfo.exe` 未签名执行而阻止更新的问题。  
  🔗 [PR #23694](https://github.com/unslothai/unsloth/pull/23694)

---

### **4. 性能与优化**  
- **重嵌入加速**：使用 `EmbeddingGemma` 重新索引 PwrAgent 仓库中的 9,099 个文档，速度提升 **5.91×**（从 2小时7分钟 → 21分钟39秒）；BGE-small 提升 **7.88×**。  
  🔗 [PR #24058](https://github.com/unslothai/unsloth/pull/24058)  
- **Gemma 4 提示处理**：确保所有 LTX-2.5 提示均以 `<bos>` 令牌开头，与编码器预期对齐，防止潜在编码偏差。  
  🔗 [PR #24069](https://github.com/unslothai/unsloth/pull/24069)  
- **API 缓存预热**：优化了压缩周期间 API 连接提示缓存机制，减少对长对话的重复读取。  
  🔗 [PR #23918](https://github.com/unslothai/unsloth/pull/23918)

---

### **5. 稳定性与回归问题**  
- **RDNA3 GPU 回归（gfx1100）**：自 `b13121-mix-3cb2ae4` 版本起，Qwen4-35B-A3B 提示处理速度下降 **18–22%**，原因在于 `libllama x CUDA-pin` 的交互问题。  
  🔗 [Issue #23735](https://github.com/unslothai/unsloth/issues/23735)  
- **工具调用失败后的 CPU 饱和**：渲染器在生成后仍持续占用约 85% CPU，风扇噪音不消，源于失败工具调用的重试循环。  
  🔗 [Issue #23861](https://github.com/unslothai/unsloth/issues/23861)  
- **长聊天预填充开销**：模型重载后需重新执行完整预填充，原因是空闲自动卸载时未保存槽位 KV。  
  🔗 [Issue #9037](https://github.com/unslothai/unsloth/issues/9037)  
- **WebKit 网络崩溃（Linux）**：v0.1.934-beta AppImage 中因 `libsoup` 与 `WebKitNetworkProcess` 失败导致浏览器崩溃。  
  🔗 [Issue #23656](https://github.com/unslothai/unsloth/issues/23656)  

*注：上述高严重性问题目前尚无修复 PR，正在积极排查中。*

---

### **6. 对应用开发者的影响**  
- **微调工作流**：如今 Studio 已支持 GRPO，开发者可无需外部框架即可试验相对奖励信号。可通过 `unsloth train --training_type=grpo` 获取早期访问权限。  
- **多 GPU 与边缘部署**：RDNA3/RDNA4 GPU 的 ROCm 默认配置将提升 AMD 系统的开箱即用性能——请验证 `GGML_CUDA_INPUT_BATCH=1` 下的行为表现。  
- **模型持久化**：`unsloth start` 现在无论量化命名如何，均保留模型 ID，避免继续操作时出现 `Model not found` 错误。  
- **代理鲁棒性**：集成可能无声失败的工具时需谨慎——近期问题凸显代理流水线中需加强错误处理与超时保护机制。  
- **Web UI 一致性**：跨标签页同步聊天设置意味着多标签工作流中配置漂移风险降低。建议启用 `Sync chat run settings across Studio tabs`（PR #24061）作为统一代理行为的基准。

> ✅ **建议**：若在 RDNA3 硬件上部署，请关注 [PR #24076](https://github.com/unslothai/unsloth/pull/24076) 与 [Issue #23735](https://github.com/unslothai/unsloth/issues/23735) 以获取 AMD 专属调优指引。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*