# AI 基础设施日报 2026-12-15

> 生成时间: 2026-12-15 07:04 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-15**

---

### **1. 生态概览**  
2026年末，AI推理基础设施领域正迅速向**异构硬件支持**、**生产级解耦架构**以及**原生代理运行时集成**收敛。各项目不再仅关注原始吞吐量，而是愈发重视**端到端可靠性**、**内存安全性**以及在分布式和边缘环境中的**运维韧性**。MoE模型、推测性解码与物理AI工作负载的兴起，推动了更深层次的内核级优化，并强化了服务引擎、运行时与网关层之间的紧密耦合。

---

### **2. 活动对比**

| 项目       | 开放问题数 (↑) | 合并的PR数 (↑) | 发布状态         |
|------------|----------------|----------------|------------------|
| vLLM       | 87 (↑3)        | 42 (↑9)        | 无（无新版本）   |
| SGLang     | 142 (↑5)       | 37 (↑11)       | 无               |
| llama.cpp  | 156 (↑6)       | 24 (↑7)        | dev分支存在破坏性变更 (`b13304+`) |
| Ollama     | 214 (↑8)       | 19 (↑4)        | v0.40.23-rc0（补丁版） |
| LiteLLM    | 208 (↑7)       | 14 (↑3)        | v1.113.5 / v1.112.7（安全补丁） |
| Unsloth    | 247 (↑12)      | 15 (↑5)        | 无新发布；存在严重回归 |

> 🔍 *洞察*：Unsloth在问题数量上领先——表明开发活跃，但稳定性隐患也在增加。vLLM与SGLang展现出强劲的工程推进速度，高PR吞吐量体现其持续迭代能力。LiteLLM的补丁发布反映出企业网关对稳定性的紧急修复需求。

---

### **3. 模型支持竞赛**

| 新模型 / 架构             | 支持项目                          | 备注 |
|----------------------------|------------------------------------|------|
| **Qwen4-35B-A3B (MoE, NVFP4)** | vLLM, SGLang, Ollama, Unsloth（部分）, llama.cpp | vLLM与SGLang在完整MoE + draft-vocab支持上领先；Ollama受限于显存容量 |
| **Qwen3.8-Flash-Next (AMD/ROCm)** | vLLM（gfx950/MI355X），SGLang（T-Head PPU路线图） | vLLM已具备早期ROCm支持；SGLang正聚焦T-Head PPU |
| **Kimi-K3.1 (多模态)**     | vLLM（FlashInfer批处理不变内核） | 目前仅vLLM在RL部署中支持该模态 |
| **DeepSeek V4 (Blackwell SM120)** | SGLang（Triton内核优化） | SGLang在Blackwell特定调优方面处于领先地位 |
| **EmpirioLabs模型**       | LiteLLM（新增定价目录） | LiteLLM为代理层引入更多厂商多样性 |
| **Gemma 工具调用解析**     | Unsloth（已报告缺陷） | Unsloth展现出早期对代理工具链的关注 |

> 🏆 **胜者**：**vLLM** 在量化格式、模态与硬件目标覆盖范围上保持最广。**SGLang** 在下一代GPU优化（Blackwell）方面领先。**LiteLLM** 在多供应商兼容性上占据主导地位。

---

### **4. 性能前沿**

| 优化方向               | 领先项目                     | 关键进展 |
|------------------------|------------------------------|----------|
| **KV缓存效率**         | vLLM, SGLang                 | HiCache FP4，分层卸载，校验和感知布局 |
| **内核融合与专用化**   | vLLM（RFCs），SGLang（GDN/Mamba融合） | ROCm上的MoE融合，Triton内核合并 |
| **推测性解码（MTP）**   | llama.cpp（n-first matmul），Ollama（DFlash2） | Qwen4 GGUF中嵌入式起草器支持 |
| **低精度量化**         | vLLM（NVFP4），SGLang（MXFP4），Ollama（MLX） | AMD/XPU支持快速扩展 |
| **分布式服务与解耦**   | vLLM（MooncakeConnector），SGLang（HiCache） | 生产就绪的P/D分离架构初现 |

> ⚙️ **趋势**：内核专用化与内存感知调度成为主流。性能前沿已从“更快解码”转向**负载下可预测、可复现且具备韧性的执行**。

---

### **5. 层级定位**

| 项目       | 主要层级                        | 差异化优势 |
|------------|----------------------------------|------------|
| **vLLM**   | 高性能服务引擎                  | 与FlashInfer深度集成，生产级P/D解耦能力 |
| **SGLang** | 下一代推理引擎                  | 针对Blackwell优化，强GDN/Mamba融合能力，支持物理AI流水线 |
| **llama.cpp** | 本地推理运行时                | 跨平台（Vulkan/CUDA/SYCL），底层优化，支持CPU/GPU混合 |
| **Ollama** | 开发者友好的本地运行时 + 代理中心 | 原生 `ollama run` 代理执行，专注Apple Silicon MLX |
| **LiteLLM** | LLM网关 / 代理层              | 企业可观测性，成本追踪，护栏集成（RealmGuard） |
| **Unsloth** | 工作室 + 代理编排平台          | 通过Telegram实现代理持久化，RAG数据完整性问题，扩展macOS后端 |

> 🧩 **定位洞察**：技术栈正趋于模块化：**引擎（vLLM/SGLang）** → **运行时（llama.cpp/Ollama）** → **网关（LiteLLM）** → **代理层（Unsloth）**。

---

### **6. 趋势信号**

#### ✅ **新兴行业趋势**
1. **异构优先**：项目如今并行支持ROCm、XPU与Apple Silicon——不再局限于NVIDIA。
2. **原生代理基础设施**：`ollama run`、`unsloth claw` 与统一视觉-语言-动作策略，标志着向**持久化、自主代理**作为第一公民的转变。
3. **生产级可靠性**：实时重配置RFC、KV校验和、严格预算控制，反映对**可部署系统**而非仅基准测试的需求。
4. **量化对等性**：NVFP4、MXFP4、AWQ在vLLM/SGLang/Ollama间实现对齐，支持跨平台部署而无性能损失。
5. **物理AI融合**：SGLang与Unsloth对机器人与扩散模型的支持，预示着大模型与现实世界执行的融合。

#### 📌 **开发者应重点关注**
- **vLLM的实时引擎重配置RFC (#73184)**：对长周期RL系统与代理工作流至关重要。
- **SGLang的CI不稳定性 (#42752)**：影响贡献者信任度——在扩大贡献前请密切关注修复进展。
- **Unsloth的RAG数据损坏问题 (#23609)**：在回滚机制实现前避免用于生产环境。
- **LiteLLM的支出追踪缺陷 (#13245, #34732)**：高并发部署中不可依赖计费指标。
- **Ollama的MoE卸载缺口**：在 `OLLAMA_MOE_OFFLOAD` 功能落地前，低显存设备仍需手动进行CPU卸载。

> 💡 **最终观点**：追求“最快推理”的时代已终结。新的基准是**具备韧性、可审计、面向代理**的AI基础设施。选择工具不仅看速度，更应看重**运维成熟度**。

---  
*生成时间：2026-12-15 | 数据来源：GitHub项目摘要*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-15**

---

### **1. 今日亮点**  
vLLM 项目正深入整合多模态与异构推理工作负载，重点推进 Qwen3.8-Flash-Next 和 FlashInfer 批次无关内核在 ROCm/AMD GPU 上的支持。生产级 P/D 分离架构的优化持续进行，通过 MooncakeConnector 的改进和卸载优化实现；同时，新 RFC 推动了实时引擎重配置与支持强化学习（RL）的量化对齐愿景。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何发布或破坏性变更。*

---

### **3. 新模型与硬件支持**  
- **ROCm/AMD**：新增对 `Qwen3.8-Flash-Next gfx950 / MI355X` 的支持，并跟踪性能优化进展（#59575）。  
- **Intel GPU (XPU)**：为 XPU 增加 Triton W4A16 内核支持（#72563），并为 Arc Pro B60 添加 MXFP4 线性内核支持（#74518），以实现低精度推理。  
- **多模态**：FlashInfer 现已支持 Kimi-K3.1 的批次无关内核（#70948），可在强化学习回放中实现逐位可复现。  
- **硬件特定功能**：针对 AMD Ryzen AI Halo CI（#66915）和 Intel GPU 序列并行融合 GEMM-聚合操作（#61626）的 RFC 正在进行中。

---

### **4. 性能与优化**  
- **内核融合与专用化**：关于专用解码（#60904）以及在 ROCm 上启用 EPLB 的 MoE 层（#74531）的 RFC，旨在释放面向特定模型的内核融合优势。  
- **KV 卸载与分层**：PR 优化了标准 KV 卸载布局选择（#66510），减少主机内存浪费（#53042），并改进滑动窗口块查找效率（#73881）。  
- **内存效率**：`ShmTensorArena.write_tensor` 现在避免在引擎步骤中阻塞关键路径（#71938），显著降低高负载下的延迟波动。  
- **吞吐量**：初步基准测试显示，在 2× RTX 3090（TP=2）上，`Qwen4-35B-A3B` 实现约 120 tokens/sec，使用 draft-vocab 补丁（#72030）。

---

### **5. 稳定性与回归问题**  
- **严重崩溃**：`Qwen4-35B-A3B NVFP4 TP2` 在 RTX 5060 Ti（sm_120）上因 `qsa_select_paged_decode` 中非法内存访问而崩溃（#72074）。*修复待定。*  
- **内存泄漏**：`--kv-offloading-size N` 会分配 1.92 倍于请求值的不可回收共享内存，对内存受限部署构成风险（#53042）。  
- **API 服务器卡死**：收到 `SIGTERM` 后，API 服务器仍继续处理请求直至清理完成，返回 500 错误（#70844）。*PR 正在审查中。*  
- **误导性基准结果**：`vllm bench serve` 即使客户端输入非零，也报告提示词为零；该问题已合并修复（#67537）。

---

### **6. 对应用开发者的启示**  
- **构建异构兼容能力**：随着 ROCm/XPU 支持不断增强，开发者应尽早测试模型在 AMD 与 Intel GPU 上的表现——尤其涉及量化或混合架构（如 Qwen4、GLM-5）时更需注意。  
- **启用生产级分离架构**：在大规模 P/D 部署中，使用 `MooncakeConnector` 并开启 `enable_kv_checksum=True`（#74530）以保障端到端完整性。  
- **优化低延迟场景**：除非已对 `write_tensor` 争用情况进行性能分析，否则在高吞吐场景中应避免启用 `--enable-shm-tensor-arena`（#71938）。  
- **准备热更新支持**：`Live Engine Reconfiguration` RFC（#73184）预示即将支持热重载——这对长期运行的智能体与强化学习系统至关重要。  
- **警惕量化缺陷**：在新型硬件（如 sm_120）上使用 `NVFP4`、`MXFP4`、`AWQ` 时需谨慎，部署前务必验证相关补丁。

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-15**

---

### **1. 今日亮点**  
SGLang 项目持续加速对下一代 LLM 服务的优化，过去 24 小时内落地多项高影响力性能与稳定性修复。关键进展包括：**针对 NVIDIA Blackwell 平台的 Qwen4 与 DeepSeek V4 的 Triton 内核优化**、**CI 基础设施不稳定问题的关键修复**，以及推进**通过扩散模型与机器人集成实现物理 AI 支持**的新工作。

---

### **2. 发布与破坏性变更**  
无。过去 24 小时内未发布新版本或破坏性 API/配置变更。

---

### **3. 新模型与硬件支持**  
- **T-Head PPU（Zhenwu 810/810E/M890P）**：高优先级路线图 (#37519) 正在追踪上游支持的推进；目前尚无 PR，但已启动积极规划。  
- **寒武纪 MLU 后端**：路线图 (#45615) 已启动，旨在扩展硬件覆盖范围，超越 NVIDIA 和 AMD。  
- **Intel XPU Vision 注意力修复**：PR #44670 修复了 `MiniCPM-o-2_6` 在 XPU 上因 cu_seqlens 对齐错误导致的图像生成损坏问题——现已稳定。  

> 🔗 [T-Head PPU 支持路线图](https://github.com/sgl-project/sglang/issues/37519) | [寒武纪 MLU 后端](https://github.com/sgl-project/sglang/issues/45615)

---

### **4. 性能与优化**  
今日落地多项针对 **NVIDIA Blackwell (SM120)** 与 **AMD gfx1250** 的性能增强：

- ✅ **Qwen4-35B-A3B 解码速度提升**：PR #58344 将 `qwen4` 分支中的单请求栈优化移植至 `main`，可在 RTX PRO 6000 上实现更快解码。  
- ✅ **DeepSeek V4 优化**：  
  - PR #58342 为 `pack_query` 添加位精确 Triton 内核，降低预填充开销。  
  - PR #58340 为 `deepgemm_mxfp8_input` 加入 BF16 权重防护，防止无效操作。  
- ✅ **GDN 与 Mamba 融合**：  
  - PR #55489 将 GDN 验证卷积、ReplaySSM 提交与验证步骤融合为更少内核。  
  - PR #48157 在 XPU 上将 Mamba-1 预填充选择性扫描融合为单一 Triton 内核——预填充吞吐量提升至约 220 tokens/s。  
- ✅ **HiCache 优化**：  
  - PR #55481 启用基于 token 缩放的 FP4 KV 缓存（`MHATokenToKVPoolFP4Host`），提升内存效率。  
  - PR #53712 跟踪 HiCache 链接阶段的加载回写与备份性能。  

> 🔗 [Qwen4 SM120 移植](https://github.com/sgl-project/sglang/pull/58344) | [GDN 验证融合](https://github.com/sgl-project/sglang/pull/55489) | [HiCache FP4 支持](https://github.com/sgl-project/sglang/pull/55481)

---

### **5. 稳定性与回归问题**  
今日报告多个关键稳定性问题：

- ⚠️ **CI 不稳定与基础设施失败** ([#42752](https://github.com/sgl-project/sglang/issues/42752))：479 条评论指出在 PR 审查期间频繁出现 `PR Test Base/Extra` 失败——严重阻碍贡献者工作流。  
- ⚠️ **调度器在空闲循环中崩溃**：PR #42508 报告 `session_held_tokens` 遍历中出现 `double free or corruption`，导致服务器永久挂起。  
- ⚠️ **客户端断连导致引擎崩溃**：PR #39216 显示，客户端在请求中途断连时，未捕获的 `asyncio.CancelledError` 会引发整个引擎崩溃。  
- ⚠️ **混合 GDN 缓存漂移**：PR #41351 报告在混合 GDN Radix 缓存中重复分支评分时可能出现日志概率漂移。  
- ⚠️ **FlashInfer 预填充不变性缺陷**：PR #46259 显示，在 Qwen3.5 混合 GDN 模型上，分块预填充或 Radix 缓存命中时，贪婪输出会出现不可预测翻转。

> 🔗 [CI 不稳定性追踪器](https://github.com/sgl-project/sglang/issues/42752) | [调度器崩溃](https://github.com/sgl-project/sglang/issues/42508) | [客户端断连崩溃](https://github.com/sgl-project/sglang/issues/39216)

---

### **6. 对应用开发者的影响**  
- **使用最新构建版本时，预期在 Blackwell GPU（RTX PRO 6000）和 AMD gfx1250 上获得更高吞吐与更低延迟**——尤其适用于 Qwen4 与 DeepSeek V4 模型。  
- **避免对混合模型使用 `--disable-radix-cache`** —— 已知会导致启动失败（PR #44355）。在 #51901 修复前，请谨慎使用 `--hybrid-cache-checkpoints-level 2`。  
- **若参与贡献，请关注 CI 稳定性**——#42752 中的不稳定的测试可能延后合并。  
- **仅在旧版聊天路由下使用 `--route-by-uncached-tokens`** —— 在重新组织路由下已禁用（PR #49137）。  
- **对于物理 AI/机器人应用**，请跟踪 #53203，以获取即将推出的统一视觉-语言-动作策略服务支持，覆盖 `dVLA`、`WAM` 与 `miles_diffusion`。

> ✅ **建议**：升级至 `main` 版本，时间点为 2026-12-15 或之后，以享受近期性能提升与缺陷修复——但请勿在生产系统部署，直至 #42752 修复完成。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-12-15**

---

### **1. 今日亮点**  
最新更新聚焦于 AMD GCN（Vulkan）和 NVIDIA（CUDA）后端的关键性能提升，特别是在提示处理和推测解码（MTP）方面。主要改进包括：AMD GPU 上更快的 `n-first` 量化矩阵乘法、CUDA tile 内核中优化的 `q4_0`/`q8_0` K/V 处理，以及修复在 MoE 张量拆分过程中导致栈溢出的问题——这对 Qwen4-35B-A3B 等大模型至关重要。

---

### **2. 发布与破坏性变更**  
今日未发布新的稳定版本。但开发中已激活若干**破坏性变更**：  
- `b13304`：Vulkan 现在对 AMD GCN 启用 *n-first* 量化矩阵乘法模式，在 Radeon 8060S 上将提示延迟降低约 27%（*PR #34335*）。  
- `b13269`：CUDA 现在为较旧的 NVIDIA GPU（Maxwell/Pascal/Volta）启用隐式 GEMM，移除对较慢直接内核的回退（*PR #34625*）。  
- `b13265`：Vulkan 着色器现在通过 Shaderc 按需编译，减少启动时间并支持跨设备 SPIR-V 缓存（*PR #33639*）。

> 🔗 [PR #34335](https://github.com/ggml-org/llama.cpp/pull/34335) | [PR #34625](https://github.com/ggml-org/llama.cpp/pull/34625) | [PR #33639](https://github.com/ggml-org/llama.cpp/pull/33639)

---

### **3. 新模型与硬件支持**  
- **硬件**：  
  - Hexagon HVX 现在支持打包的 1D 权重 DMA 与对齐的矩阵乘法内核，加速高通 AI 芯片上的推理（*PR #34650*）。  
  - Intel Arc A770（Xe-HPG）获得改进的 SYCL 支持，修复了 grouped-MoE GEMM 堆损坏问题（*PR #34314*）。  
- **后端**：  
  - HRX 后端新增完整元素级操作（ADD、SUB、MUL、CONCAT、PAD）及 F32/RMS_NORM/ROPE/SOFTMAX 内核（*PR #34244*）。  
  - Vulkan 现在因正确性问题禁用 Turnip Adreno 6xx GPU 上的整数点积（*PR #33922*）。  
- **模型**：  
  - Qwen4-35B-A3B 现在可受益于嵌入式 MTP 草稿生成器支持，但仅限 `b13077` 之后的构建版本（*Issue #34117*）。

> 🔗 [PR #34650](https://github.com/ggml-org/llama.cpp/pull/34650) | [PR #34244](https://github.com/ggml-org/llama.cpp/pull/34244) | [Issue #34117](https://github.com/ggml-org/llama.cpp/issues/34117)

---

### **4. 性能与优化**  
- **AMD GCN（Vulkan）**：  
  - `n-first` 矩阵乘法将 Radeon 8060S 上的提示延迟从 **120.18 μs → 86.82 μs**（-27.8%）（*PR #34335*）。  
- **CUDA**：  
  - `q4_0`/`q8_0` K/V 块现在在 flash attention tile 的共享内存中进行反量化，提升吞吐量（*PR #31234*）。  
  - 隐式 GEMM 路径移除了 pre-Turing NVIDIA GPU 上 5–30 倍的性能瓶颈（*PR #34625*）。  
- **CPU**：  
  - ARMv8.2-A 重排现在将剩余行填充至 4 行块，避免低效的 `gemv` 回退（*PR #34776*）。  
- **SYCL**：  
  - 默认批处理线程现在在 Windows 混合 CPU 上自动扩展至所有逻辑核心（*PR #34777*）。

> 🔗 [PR #34335](https://github.com/ggml-org/llama.cpp/pull/34335) | [PR #31234](https://github.com/ggml-org/llama.cpp/pull/31234) | [PR #34777](https://github.com/ggml-org/llama.cpp/pull/34777)

---

### **5. 稳定性与回归问题**  
今日报告了若干关键稳定性问题：  
1. **在多 GPU 设置下使用 `--split-mode tensor` 时，`ggml_backend_meta_get_split_state` 出现栈溢出**，影响 Qwen4-35B-A3B（*Issue #34355*）。  
   > ✅ 修复待定（尚未提交 PR）；严重影响 MoE 推理的可扩展性。  
2. **Android arm64 平台在使用 `--mmproj` 时，CUDA 在 `mtmd_get_memory_usage()` 处崩溃**（*Issue #31939*）。  
   > ⚠️ 近期版本中的回归问题；影响移动端多模态应用。  
3. **SYCL 在预填充阶段达到 260,096 个 token 时中止，原因是 `lightning-indexer` ID 溢出**（*Issue #34326*）。  
   > ⚠️ 所有构建版本均可复现；限制长上下文使用场景。  
4. **Vulkan 标量 flash attention 在头大小为 256 时寄存器溢出**，导致超过 1k KV 时性能下降 30 倍（*Issue #34519*）。

> 🔗 [Issue #34355](https://github.com/ggml-org/llama.cpp/issues/34355) | [Issue #31939](https://github.com/ggml-org/llama.cpp/issues/31939) | [Issue #34326](https://github.com/ggml-org/llama.cpp/issues/34326) | [Issue #34519](https://github.com/ggml-org/llama.cpp/issues/34519)

---

### **6. 对应用开发者的意义**  
- **使用 `b13304+` 及以后版本**以获得最佳 AMD GCN 性能——尤其适用于部署 Qwen4 或其他高提示负载的 MoE 模型。  
- **在 `#34355` 合并前避免使用 `--split-mode tensor`**——可能在生产环境中引发无声崩溃。  
- **启用 `--fit` 并配合 `--moe-cache-mib`、`--cpu-moe` 与 `--ubatch-size` 调优**（功能请求 #34285），以更好地管理低显存系统上的内存。  
- **注意 MTP 草稿生成器误用**：若使用带嵌入草稿器的 Qwen4 GGUF 文件，请确保构建版本 ≥ `b13077`，否则可能静默丢弃加速效果（*Issue #34117*）。  
- **针对移动端/网页部署**，请谨慎测试 Android arm64 构建——当前 `--mmproj` 会触发 SIGSEGV（*Issue #31939*）。  

> 📌 小贴士：在 Linux 上使用大型上下文检查点时，可设置 `LLAMA_SERVER_CACHE_HUGEPAGE=1` 提升性能（*PR #32758*）。

---  
*摘要由 GitHub 数据生成（2026-12-15）*  
🔗 [llama.app](https://llama.app) | [GitHub Repository](https://github.com/ggml-org/llama.cpp)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-15**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，关键改进体现在模型服务效率提升以及原生代理运行时支持。值得注意的是，PR #20443 引入了原生代理运行时（`ollama run`），支持在项目中直接执行 AI 代理，无需依赖外部工具。与此同时，针对 MLX 运行器 DFlash2 模型的性能修复（PR #20521）解决了草稿模型回滚过程中的前缀缓存丢失问题，显著提升了长上下文推理的稳定性。

---

### **2. 发布与破坏性变更**  
- **v0.40.23-rc0**：今日发布，包含少量文档更新和后端优化。  
  - *文档*：新增 5 个错误码并改善上下文清晰度 ([#20368](https://github.com/ollama/ollama/pull/20368))。  
  - *MLX 运行器*：将 Qwen4 和 3.8 Flash Next PLE 行从主机文件中移出，不再由 MLX 线程处理 ([#20343](https://github.com/ollama/ollama/pull/20343)) — 提升 Apple Silicon 平台上的内存调度效率。

> 📌 本次发布无破坏性 API 或配置变更。无需迁移。

---

### **3. 新模型与硬件支持**  
- **新模型**：  
  - `qwen4:35b-a3b-dflash2-nvfp4`、`qwen4:35b-a3b-nvfp4` — 通过 MLX 运行器支持，但受限于 32GB Mac 上的显存可用性 ([#20177](https://github.com/ollama/ollama/issues/20177))。  
  - **模型请求**：[Terminus 1 (1.7B, spark2_5)](https://github.com/ollama/ollama/issues/20528) — 多语言、混合注意力机制，支持高达 100 万上下文位置（待社区集成）。

- **硬件与后端**：  
  - ROCm 7.1 / AMD Radeon 8060S (gfx1151)：Windows 平台上仍存在 GPU 回退问题 ([#10993](https://github.com/ollama/ollama/issues/10993), [#20481](https://github.com/ollama/ollama/issues/20481))；HIP 驱动已确认安装但未启用。  
  - Apple Silicon (M5)：MLX 运行器现在能更有效地管理使用 NVFP4 量化的大规模 MoE 模型，但仍受总内存预算限制。

---

### **4. 性能与优化**  
- **内存效率**：  
  - MoE 模型默认完全加载至 VRAM — 用户正请求通过 `OLLAMA_MOE_OFFLOAD` 实现 CPU 卸载策略 ([#11772](https://github.com/ollama/ollama/issues/11772), [#17557](https://github.com/ollama/ollama/issues/17557))。这对在 8GB GPU 上运行 16B/35B MoE 模型避免 OOM 至关重要。  
  - PR #20521 修复了草稿窗口回滚后 DFlash2 前缀缓存丢失问题 — 避免完整提示重新解析，降低长对话延迟。

- **延迟与吞吐量**：  
  - 流式使用报告现已保留毫秒级小数部分（PR #20510）— 解决了子毫秒评估中报告零吞吐量的问题 ([#20509](https://github.com/ollama/ollama/issues/20509))。  
  - `max_completion_tokens` 现已在 OpenAI 兼容端点中生效（PR #20513）— 确保生成限制在提示 + 响应范围内强制执行。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|-------|--------|--------|
| 🔴 高 | `qwen4:35b-a3b-nvfp4` 在 32GB M5 Mac 上因需 33.4GiB 显存而无法加载（仅 24.5GiB 可用） | 开放 | N/A |
| 🔴 高 | AMD Radeon 8060S (gfx1151) 在 Windows 上尽管安装了 ROCm 7.1 仍崩溃或回退至 CPU | 开放 | N/A |
| 🟡 中等 | `think: "high"` 在 `qwen3.8` 中静默降级为 `medium` 而非 `xhigh` | 开放 | N/A |
| 🟡 中等 | 对 `type: "custom"` 工具返回 `function_call` 而非 `custom_tool_call` | 开放 | [PR #20524](https://github.com/ollama/ollama/pull/20524) |
| 🟡 中等 | 提示加载陷入无限等待状态（`Loading...`） | 开放 | [PR #20469](https://github.com/ollama/ollama/issues/20469) |

> ⚠️ GPU 卸载行为和工具调用序列化方面的关键回归问题依然存在，影响生产环境代理的可靠性。

---

### **6. 对应用开发者的启示**  
- **代理开发**：新的原生代理运行时（`ollama run`）可实现无需外部工具的项目级 AI 工作流 — 适用于本地代码助手和 RAG 流水线 ([PR #20443](https://github.com/ollama/ollama/pull/20443))。  
- **工具集成**：仅在使用更新版本的 Ollama 时，才应正确使用 `custom_tool_call` 响应；否则预期收到 `function_call` 中的 JSON 编码 `arguments`。确保客户端在输出达到限制时能处理 `incomplete` 状态 ([PR #20514](https://github.com/ollama/ollama/pull/20514))。  
- **内存约束**：对于低显存设备上的 MoE 模型，需手动通过 `ggml` 风格配置实现 CPU 卸载，直至 `OLLAMA_MOE_OFFLOAD` 功能上线。密切监控 `ollama list` 和 UI 中的文件大小显示以跟踪显存使用情况 ([PR #20518](https://github.com/ollama/ollama/pull/20518))。  
- **流式准确性**：仅在 v0.40.23-rc0 及以上版本中信任 `usage` 指标 — 旧版本可能对快速请求报告零吞吐量。

> ✅ 小贴士：启用 `openai_compatible:<model>` 模式，并使用 [FullThrottle](https://github.com/FullThrottle-CLI/fullthrottle) 或 [localdive](https://github.com/localdive/localdive) 等工具在本地验证配置。

---  
*摘要生成时间：2026-12-15 | 来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **1. 今日亮点**  
LiteLLM 最新更新聚焦于成本追踪、预算控制及代理可靠性等关键稳定性修复——尤其针对并发请求处理、Redis 集成以及支出会计延迟问题。新增功能包括通过 `no_log_mode: redact` 实现更精细的日志控制、改进 Azure Data Lake 的文件夹结构，以及支持 RealmGuard 作为命名守卫提供方，进一步强化企业级可观测性与合规能力。

---

### **2. 发布与破坏性变更**  
- **v1.113.5 与 v1.112.7** 已发布，经 cosign 完成安全验证（详见 [发布验证说明](https://github.com/BerriAI/litellm#verify-this-release)）。  
  未宣布任何破坏性变更；此为修复回归问题与边缘情况稳定性的补丁版本。  
  🔐 *使用以下命令验证签名：*  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.113.5
  ```

---

### **3. 新模型与硬件支持**  
- ✅ **EmpirioLabs 模型**已加入 `model_prices_and_context_window.json`，路径为 `empiriolabs/<model_id>`（支持聊天与嵌入）。  
  来源：[PR #58747](https://github.com/BerriAI/litellm/pull/58747)  
- 🛠️ **RealmGuard** 已集成至代理配置中，作为命名守卫提供方。  
  支持来自 Realm Labs AI 安全平台的基于策略的内容脱敏/阻断功能。  
  参见：[PR #58258](https://github.com/BerriAI/litellm/pull/58258)  

今日未引入新的硬件后端（CUDA/ROCm/Metal/CPU）或量化格式。

---

### **4. 性能与优化**  
- ⚡ **`stream_ttft_timeout` 现已应用于同步 `Router.completion(stream=True)`**，通过 [PR #58734](https://github.com/BerriAI/litellm/pull/58734)，确保异步/同步流式路径下的超时行为一致。  
- 📊 **支出会计延迟的可见性**现已在“用量”标签页中展示，通过 [PR #54365](https://github.com/BerriAI/litellm/pull/54365)，帮助用户识别账本滞后（最高可达 5 分钟延迟阈值）。  
- 🧠 **图像生成健壮性增强**：空值/空字符串的 `input_tokens_details` 字段现可被妥善处理 ([PR #58739](https://github.com/BerriAI/litellm/pull/58739))，降低上游校验失败风险。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 修复状态 |
|---------|------|-------------|-----------|
| 🔴 高 | [#34281](https://github.com/BerriAI/litellm/issues/34281) | 当主机离线时（临时实验室环境），健康检查会直接失败 | 开放 – 影响可用性监控 |
| 🔴 高 | [#13245](https://github.com/BerriAI/litellm/issues/13245) | 客户端断开连接时，非流式 Bedrock 调用的支出追踪不完整 | 开放 – 存在计费不准确风险 |
| 🔴 高 | [#34732](https://github.com/BerriAI/litellm/issues/34732) | 并发请求可能在支出记录前绕过 `max_budget_per_session` 限制 | 开放 – 严重的预算控制缺陷 |
| 🟡 中 | [#48145](https://github.com/BerriAI/litellm/issues/48145) | JSON 定义的提供方若模型不在目录中，则丢失 `tools` 配置 | 开放 – 影响智能体工具链 |
| 🟡 中 | [#33021](https://github.com/BerriAI/litellm/issues/33021) | 组件化启动忽略 YAML 中设置的池超时与后端限制 | 开放 – 连接池行为不一致 |

> ⚠️ **重要提醒**：多个开放问题影响成本追踪完整性、并发控制与健康检查韧性——对生产推理网关场景尤为关键。

---

### **6. 对应用开发者的启示**  
- ✅ **使用 `no_log_mode: redact`**（`PR #58679`）在保护敏感数据的同时维持日志可审计性——适用于受监管环境。  
- 🔄 若依赖稳定的健康检查、成本追踪或多用户并发控制，请立即升级至 v1.113.5/v1.112.7。  
- ⚠️ **避免依赖未经验证的支出指标**，直至 [#13245](https://github.com/BerriAI/litellm/issues/13245) 与 [#34732](https://github.com/BerriAI/litellm/issues/34732) 修复完成——客户端断连或高并发场景下计费可能失准。  
- 🔒 通过配置启用 RealmGuard，以在智能体工作流中强制执行外部策略合规。  
- 📈 **持续监控“用量”标签页中的支出延迟指示器**（[PR #54365](https://github.com/BerriAI/litellm/pull/54365)），尽早发现账本漂移。

> 💡 **实用建议**：使用团队密钥的团队请注意，[PR #32005](https://github.com/BerriAI/litellm/pull/32005) 默认强制实施个人预算——请在升级后确认配置符合预期的支出策略。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-15**

---

### **1. 今日亮点**  
Unsloth 项目持续快速演进，重点聚焦于 Studio 稳定性、模型互操作性以及代理层级能力。关键进展包括对 Qwen4-MoE 和 MLX 运行时支持的修复，以及新增功能，支持通过 Telegram 实现跨平台远程代理编排。`studio/backend` 模块的一波底层缺陷修复解决了可能导致静默失败或状态损坏的数据完整性和任务调度问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，当前在 PR 中的工作表明，由于对量化元数据（如 `nvfp4` 缩放张量）和分词器一致性检查的严格验证，模型加载行为可能存在潜在的破坏性变更。开发者应关注后续更新中 `unsloth_cli/config.py` 与 `tokenizer_utils.py` 的可能架构或配置变动。

---

### **3. 新模型与硬件支持**  
- ✅ **Qwen4-MoE (qwen4_moe)**：支持正在积极开发中——问题 #21543 指出，`unsloth/Qwen4-35B-A3B-MLX-4bit` 因捆绑的 MLX 运行时缺少 MoE 架构支持而无法加载。  
- 🚀 **MLX 运行时扩展**：PR #23633 引入了驻留 MLX 批次的性能优化，尽管逐令牌对数概率仍未能完全捕获。  
- 🍏 **macOS 推理引擎**：功能请求 #21528 呼吁在 Apple Silicon（macOS 15+）上原生支持 **oMLX** 与 **Splash**，表明用户对 llama.cpp 之外的替代推理后端兴趣日益增长。

> 🔗 [问题 #21543](https://github.com/unslothai/unsloth/issues/21543) | 🔗 [PR #21528](https://github.com/unslothai/unsloth/pull/21528)

---

### **4. 性能与优化**  
- ⚙️ **Qwen4-35B-A3B 优化**：PR #23590 提议在单 GPU 配置（如 RTX 6000 Ada 48GB）上增加微批次大小，并在 PCIe 3 x4 链路上保留更多专家缓存——直接针对当前 Auto 计划中未充分利用的计算资源。  
- 💡 **MLX 批次效率提升**：PR #23633 通过跳过驻留 MLX 批次路径中的冗余对数概率处理，提升了吞吐量，当请求 `n_probs` 时降低了开销。  
- 📈 **Gemini 流式延迟优化**：PR #23632 支持为 Gemini 流式传输配置首令牌超时时间，显著提升实时应用中的响应速度。

> 🔗 [PR #23590](https://github.com/unslothai/unsloth/pull/23590) | 🔗 [PR #23633](https://github.com/unslothai/unsloth/pull/23633) | 🔗 [PR #23632](https://github.com/unslothai/unsloth/pull/23632)

---

### **5. 稳定性与回归问题**  
今日报告的关键回归问题：

1. **llama.cpp 升级后 GPU 不可用**  
   - **问题 #22854**：在更新至 v0.1.933-beta 后，RX 6800 XT 的推理速度从 49 t/s 降至 18–20 t/s。很可能由更新后的 `llama.cpp` 分支引入的回归引起。  
   - **影响**：更新后 AMD 显卡性能严重下降。  
   - 🔗 [问题 #22854](https://github.com/unslothai/unsloth/issues/22854)

2. **Windows 上的 CUDA 崩溃**  
   - **问题 #21945**：`b13029-mix` 版本报告检测到 GPU 但不可用，自动回退至 CPU；此前的 `b12966-mix` 版本运行正常。  
   - **影响**：RTX 3090 系统完全无法进行推理。  
   - 🔗 [问题 #21945](https://github.com/unslothai/unsloth/issues/21945)

3. **RAG 流水线中的数据损坏**  
   - **问题 #23609**：文档处理中途失败时，部分分块摄入会提交不完整数据——目前无回滚机制。  
   - **风险**：大规模 RAG 工作流中可能出现静默数据丢失。  
   - 🔗 [问题 #23609](https://github.com/unslothai/unsloth/issues/23609)

4. **分词与解析错误**  
   - **问题 #23616**：`check_tokenizer` 错误统计多角色特殊标记，导致分词器被静默损坏。  
   - **问题 #23613**：Gemma 工具调用解析器在裸值后吞没带引号的键，破坏结构化输出。  
   - **问题 #23611**：OXC 验证器忽略 `target_columns` 中首个以外的条目。  
   - 🔗 [问题 #23616](https://github.com/unslothai/unsloth/issues/23616) | 🔗 [问题 #23613](https://github.com/unslothai/unsloth/issues/23613) | 🔗 [问题 #23611](https://github.com/unslothai/unsloth/issues/23611)

> ⚠️ 以上高严重性问题尚未提交修复 PR。

---

### **6. 对应用开发者的启示**  
- **模型部署**：在未在目标硬件上测试前，避免更新 `unsloth-desktop` 或 `llama.cpp` 分支——近期变更已引入显著性能回归（如 AMD RX 6800 XT、CUDA 13.3）。  
- **代理设计**：借助新功能如 `unsloth claw`（PR #23523），开发者现在可通过 Telegram 使用本地模型构建持久、可调度的个人代理——非常适合长期自主工作流。  
- **数据完整性**：在 #23609 修复前，请勿依赖 RAG 流水线的自动回滚机制。对摄入作业实施外部验证步骤。  
- **分词器验证**：使用 `check_tokenizer` 时需谨慎——它可能静默接受损坏的分词器。建议手动验证，或使用可信来源的预训练分词器。  
- **跨平台集成**：新增 OAuth 连接器（PR #23589）及浏览器功能增强（如全文阅读、链接处理），使代理能更丰富地与外部服务交互——对构建 AI 驱动工作流至关重要。

> 🔗 [PR #23523](https://github.com/unslothai/unsloth/pull/23523) | 🔗 [PR #23589](https://github.com/unslothai/unsloth/pull/23589)

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*