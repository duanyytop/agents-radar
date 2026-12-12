# AI 基础设施日报 2026-12-12

> 生成时间: 2026-12-12 11:57 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-12**

---

### **1. 生态概览**  
2026年末，AI推理与服务生态呈现出高度专业化、硬件感知优化以及本地运行时效率与云规模编排日益融合的特征。项目之间的竞争已不再局限于吞吐量——而是转向实现确定性行为、生产级稳定性，并在混合架构（GPU/MLX/ROCm/AMD NPU）中实现无缝集成。大规模推测解码、MoE内核融合及多模态卸载的出现，表明技术前沿已从单纯的模型规模转向智能资源分配与跨层一致性。

---

### **2. 活动对比**

| 项目       | 开放问题（高/严重） | 近24小时合并的PR | 发布版本 | 状态 |
|---------------|-----------------------------|------------------------|----------|--------|
| **vLLM**      | 4 (1 严重)              | 9                      | 无     | 持续开发；聚焦正确性与SM12x支持 |
| **SGLang**    | 3 (2 高)                  | 7                      | 无     | PD发布后的稳定性修复；硬件支持强劲 |
| **llama.cpp** | 6 (3 严重)              | 8                      | 无     | CUDA/Vulkan后端高不稳定；存在严重内存问题 |
| **Ollama**    | 3 (2 高)                  | 5                      | 无     | 专注MLX/Apple Silicon；并发回归问题主导 |
| **LiteLLM**   | 5 (1 P1)                    | 6                      | v1.114.0-rc.3 | 安全补丁 + 代理重构进行中 |
| **Unsloth**   | 5 (3 高)                  | 6                      | v0.1.934-beta | Beta版，性能大幅提升；存在回归风险 |

> ✅ *趋势*：**vLLM** 在工程严谨性上领先，而 **llama.cpp** 与 **Unsloth** 面临最严峻的稳定性挑战——尤其在GPU后端和特定模型边缘情况方面。

---

### **3. 模型支持竞赛**

| 新模型 / 架构         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| Qwen3.8-Flash-Next (FP8)        | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| GLM-5.3-Flash (HiSparse)         | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Qwen4-35B-A3B (MoE, FP8)         | ✅ | ✅ | ❌ | ✅ | ❌ | ✅ |
| Inkling 2:small (GGUF)           | ❌ | ❌ | ❌ | ✅ | ❌ | ✅ |
| Qwen2.5VL:7b (视觉语言)   | ❌ | ❌ | ❌ | ✅ (部分) | ❌ | ❌ |
| FLUX.2 / MiniMax-H3 (扩散模型)  | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Strata Engine (.strata 文件)     | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| AMD Ryzen AI Halo (Strix Halo)   | ✅ (RFC) | ❌ | ❌ | ❌ | ❌ | ❌ |
| ROCm DSA MXFP4 KV 编码       | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |

> 🏆 **领先者**：**SGLang** 与 **Unsloth** 在小众模型支持（扩散模型、GGUF训练）方面领先，而 **vLLM** 在前沿的MoE/FP8/Flash注意力模型覆盖上占据主导地位。尽管存在部分失败，**Ollama** 在Apple Silicon视觉语言模型方面仍处于领先地位。

---

### **4. 性能前沿**

| 优化重点               | vLLM                          | SGLang                        | llama.cpp                     | Ollama                        | LiteLLM                       | Unsloth                       |
|------------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|-------------------------------|
| **KV缓存效率**            | ✅ 使用上限控制，分层卸载 | ✅ `int64`偏移量，溢出修复 | ✅ 零拷贝稀疏卸载   | ⚠️ 非连续槽位影响性能 | ✅ 工具缓存TTL             | ✅ FP8 MoE专家缓存     |
| **批处理与推理模式**  | ✅ 批处理无关，推测解码 | ✅ 预填充-解码分离 | ⚠️ Draft-MTP回归       | ⚠️ 并发请求污染 | ✅ 流跳过（原始字节）   | ✅ 实时监控 + 时序指标 |
| **量化与内核融合**   | ✅ FP8，HiSparse，融合内核 | ✅ MXFP4，FA3后端          | ✅ BF16，SYCL/XMX优化 | ✅ 融合MXFP8投影     | ✅ MCP工具列表缓存       | ✅ IQ3_XXS，FP8专家路由 |
| **分布式 / 多GPU**        | ✅ SM12x，混合卸载   | ✅ PD分离，PCIe加速 | ⚠️ 多GPU崩溃（Vulkan/CUDA） | ⚠️ 时钟降频（P8模式） | ✅ 代理级别路由         | ✅ ROCm AdamW优化    |
| **边缘与本地运行时**           | ❌                            | ❌                            | ✅ CPU，Vulkan，Metal，SYCL    | ✅ MLX，Apple Silicon          | ❌                            | ✅ Mac M系列最高快72% |

> 🔥 **前沿领导者**：  
> - **vLLM**：硬件感知的批处理无关推理与推测解码  
> - **Unsloth**：Mac及低内存系统上的本地运行时速度  
> - **SGLang**：通过PD + PCIe优化实现的分布式服务可扩展性

---

### **5. 层级定位**

| 项目       | 主要层级                     | 次要角色                         | 核心差异化 |
|---------------|-----------------------------------|----------------------------------------|--------------------|
| **vLLM**      | 高吞吐推理引擎  | 模型服务，推测解码   | 针对大规模、高延迟工作负载优化 |
| **SGLang**    | 生产级LLM/扩散模型服务器 | PD分离，物理AI栈   | 统一机器人/LLM服务；分布式设计最强 |
| **llama.cpp** | 本地运行时 / CPU/GPU推理 | 跨平台GGUF执行         | 边缘/本地部署最易用 |
| **Ollama**    | 开发友好型本地网关   | MLX运行器，Apple Silicon优化 | 本地代理与原型开发最佳用户体验 |
| **LiteLLM**   | LLM网关 / 代理                | 成本控制，可观测性，MCP      | 多提供商路由与监控的中心枢纽 |
| **Unsloth**   | 微调 + 本地推理      | 训练加速，实时监控 | 唯一结合训练速度与实时可观测性的平台 |

> 📊 **定位洞察**：  
> - **vLLM/SGLang** → 云端规模推理引擎  
> - **llama.cpp/Ollama** → 以本地优先为核心的运行时网关  
> - **LiteLLM** → 代理型基础设施层  
> - **Unsloth** → 训练+推理融合平台

---

### **6. 趋势信号**

#### **新兴行业趋势（源自当前活动）：**
1. **硬件特定优化已成为必须**  
   —— SM12x（RTX 5090）、ROCm gfx1100、AMD RDNA 与 Apple M系列不再是“锦上添花”。项目现需按架构提供内核级修复。

2. **推测解码正迈向生产就绪**  
   —— vLLM 与 SGLang 正积极优化 EAGLE/MTP 等生成器，但也暴露出新故障模式（如静默输出损坏）。

3. **确定性是智能体的刚性要求**  
   —— 多个项目报告非确定性贪婪解码（vLLM #54521）、上下文混乱（Ollama #20402）及束搜索下错误输出——这对智能体工作流至关重要。

4. **多模态卸载仍不稳固**  
   —— 混合模型（GLM-5.3-Flash、Qwen2.5VL）存在前缀缓存丢失与状态驱逐问题——表明对混合模态支持尚未完善。

5. **可观测性已嵌入核心设计**  
   —— LiteLLM（Langfuse追踪）、SGLang（queue_time指标）、Unsloth（实时监控UI）均表明，生产环境中实时性能可视性已成为基本期待。

#### **应用开发者应关注事项：**
- ✅ **在修复落地前，避免在混合模型上使用推测解码 + PD**（SGLang #57460，vLLM #54521）。
- ✅ **若在AMD/NVIDIA上使用Qwen4，建议锁定beta版本**（Unsloth v0.1.934-beta）。
- ✅ **立即升级以修补 `CVE-2025-4565`**（LiteLLM v1.113.3+），并避开不稳定的后端。
- ✅ **在Ollama中使用并行请求时启用 `--kv-unified`**，以缓解槽位效率低下问题。
- ✅ **利用实时监控工具**（Unsloth、SGLang）在生产前发现细微性能退化。

> 🔮 **最终结论**：AI基础设施栈正超越单纯的速度追求——正变得**可预测、可观测、强健**。胜出者将是那些能在创新与运营安全之间取得平衡的项目。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-12**

---

### **1. 今日亮点**  
vLLM 项目持续推动面向下一代硬件的激进优化，重点聚焦于 **批处理无关推理**、**推测解码效率** 和 **多模态卸载**。关键进展包括修复 Qwen3.8-Flash-Next 在稀疏注意力边缘情况下的非确定性贪婪解码问题，以及多项新提交（PR）针对 RTX 5090/PRO 6000（SM12x）和 AMD ROCm 平台的 GPU 特定性能提升。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性变更。*

---

### **3. 新模型与硬件支持**  
- ✅ **Qwen3.8-Flash-Next (FP8)**：正在修复稀疏注意力下 `indexer_budget` 阈值触发的确定性行为问题；#54521 和 #71356 指出 `persistent_topk` 与网关回环仍存在挑战。
- ✅ **GLM-5.3-Flash (HiSparse)**：#72828 报告在使用 HiSparse + KV 卸载时前缀缓存丢失 —— 表明混合模型中支持尚不完整。
- ✅ **AMD Ryzen AI Halo (Strix Halo)**：RFC #66915 呼吁将此新兴 AI 加速平台集成至上游 CI 流水线。
- ✅ **NIXL 1.6.0**：PR #73741 升级 NIXL 依赖，以提升 Intel GPU 上的 KV 连接器兼容性与稳定性。
- ✅ **ROCm (gfx1100)**：PR #60657 为 Qwen4Exp 引入融合的 `combine_and_mix` 内核，优化多层 HyperConnection 执行效率。

---

### **4. 性能与优化**  
- 🔥 **推测解码**：PR #73417 为超出 `draft_vocab_size` 的块添加闭式快捷路径，降低拒绝采样开销 —— 对剪枝型草稿生成器如 EAGLE/MTP 至关重要。
- 🔥 **MoE 优化**：PR #73735 利用 Ergo MoE 内核中的激活稀疏性；依赖 humming 库更新。初步结果表明计算压力有所下降。
- 🔥 **SM12x (RTX 5090/PRO 6000)**：多项 PR 聚焦内核级改进：
  - #71803：向 SM12x K-group 内核添加视觉线性偏置（Inkling 2）。
  - #72289：消除小批量 MoE 对齐内核中的共享内存银行冲突。
  - #71480：旨在合并 SM120 设备上碎片化的 Fused-MoE 后端路径。
- 📈 **KV 缓存效率**：PR #72869 限制存储对主缓存的使用上限，防止分层卸载场景下的“饥饿晋升”问题。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 摘要 | 修复状态 |
|--------|------|------|----------|
| 严重 | [#54521](https://github.com/vllm-project/vllm/issues/54521) | 当提示词接近 `indexer_budget` 时，`Qwen3.8-Flash-Next` 出现非确定性贪婪解码 | 开放 —— 影响生产环境中代理工作流的正确性 |
| 高 | [#72828](https://github.com/vllm-project/vllm/issues/72828) | 混合模型 GLM-5.3-Flash 因 Mamba 状态部分卸载导致前缀缓存命中丢失 | 开放 —— 影响长上下文效率 |
| 中 | [#46710](https://github.com/vllm-project/vllm/issues/46710) | PR #46025 后，内联系统消息输出错误 | 开放 —— DeepSeekV4-Flash 出现回归 |
| 中 | [#55250](https://github.com/vllm-project/vllm/issues/55250) | XPU 上使用 `--dtype float16` 时，DFlash2 草稿接受率降为 0% | 开放 —— 仅在 Intel GPU 上可复现 |

---

### **6. 对应用开发者的启示**  
- **代理类负载**：使用 `--enable-prompt-tokens-details` 时需谨慎搭配束搜索 —— PR #73839 修复了在线束搜索中缺失 `prompt_tokens_details` 的问题。
- **多模态应用**：启用 `mm_device_do_normalize` 与 `mm_device_do_resize`（PR #71462），将图像预处理完全卸载至 GPU —— 对高吞吐视频/图像流水线至关重要。
- **长上下文 / 卸载场景**：注意 `kv_load_failure_policy="recompute"` 在混合模型中可能无法完全恢复（#47812）。需警惕无声缓存缺失。
- **部署安全性**：若需跨批次保持一致的 top logprobs，避免使用 `VLLM_BATCH_INVARIANT=1` —— PR #68446 已定位根本原因，但尚未合并。
- **未来兼容性**：关注 **会话感知 KV 提示**（#52113）、**共享 GPU 缩放/分块**（#71462）和 **AMD Octave KV**（#59773）的进展，以解锁新一代硬件的更高吞吐能力。

> 💡 **实用技巧**：对于依赖确定性输出的代理，建议在提示词接近 `indexer_budget` 时，对 `Qwen3.8-Flash-Next` 进行验证。在 #54521 修复前，可临时禁用 `persistent_topk`。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

### **SGLang Digest — 2026-12-12**

#### **1. 今日亮点**  
SGLang 项目持续深化对大规模、生产级 LLM 与扩散模型服务的支持，重点推进 **Prefill-Decode 分离（PD）** 与 **物理 AI/机器人栈统一**。关键稳定性改进包括修复高并发场景下的 CUDA 内存访问错误，以及对 logits 布局契约的重大重构，以支持未来扩展。两个高影响力 PR 已合并：一个解决了在 PD + EAGLE 预测解码下出现的无声输出损坏问题（`#57460`），另一个新增对 RTX PRO 5000 72GB Triton MoE 配置的支持（`#57498`）。

#### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。但内部契约的持续变更——如 **统一的 `LogitsLayout` 接口**（`#56903`）和 **HiCache L3 key-scheme 标志重命名**（`#56250`）——可能需要下游工具链更新。未引入任何不兼容的 API 变更。

> 🔗 [统一 LogitsLayout](https://github.com/sgl-project/sglang/pull/56903)  
> 🔗 [HiCache Key-Scheme 重命名](https://github.com/sgl-project/sglang/pull/56250)

#### **3. 新模型与硬件支持**  
- **RTX PRO 5000 72GB（SM120）** 现已通过 `#57498` 完全支持 Triton MoE 内核，可高效运行 Qwen4-35B-A3B 等模型的 FP8 推理。
- **AMD ROCm DSA**：新增 MXFP4 隐式 KV 编码及 Triton 稀疏 MLA 读取器，支持 Kimi-K3.1 及类似模型（`#54178`）。
- **扩散模型**：通过 ComfyUI 集成扩展对 FLUX.2 与 FLUX.2 Klein 的支持（`#43878`），并针对 MiniMax-H3 与 Qwen-Image-2.1 实现端到端流水线优化（`#55584`, `#55589`）。

> 🔗 [RTX PRO 5000 MoE 支持](https://github.com/sgl-project/sglang/pull/57498)  
> 🔗 [ROCm DSA MXFP4 KV 编码](https://github.com/sgl-project/sglang/pull/54178)  
> 🔗 [FLUX.2 支持](https://github.com/sgl-project/sglang/pull/43878)

#### **4. 性能与优化**  
- **扩散模型服务**：管道级 TP2 PCIe 对等部分现在使用 copy-engine push（`#55589`），避免了对等读取期间的 SM 停顿，降低延迟。
- **视觉注意力**：Qwen-VL 模型的整图层现可在 Hopper 上通过 FA3 后端运行（`#55584`），吞吐量提升 1.5–1.8 倍。
- **KV Cache**：内核偏移扩大至 `int64`，以支持每层缓存池超过 2 GiB（`#57310`，修复于 `#57331`），防止长上下文场景下的溢出问题。
- **基准测试**：引入累加型 `queue_time` 指标，准确捕捉开放环路 SLA 中等待许可的延迟（`#57335`），修正了此前在 TTFT/E2E 指标中不可见的问题。

> 🔗 [Copy-Engine PCIe Push](https://github.com/sgl-project/sglang/pull/55589)  
> 🔗 [FA3 视觉注意力](https://github.com/sgl-project/sglang/pull/55584)  
> 🔗 [Queue Time 指标](https://github.com/sgl-project/sglang/pull/57335)

#### **5. 稳定性与回归问题**  
今日报告高严重性问题：
- **无声输出损坏**：在混合 GDN/Mamba 模型上启用 PD 分离 + EAGLE 预测解码时，尽管返回 `200`，仍会产生乱码 token（`#57460`）。**修复待完成**。
- **CUDA 非法内存访问**：使用 DP 注意力、专家并行与 NEXTN 时，服务器在负载下崩溃，涉及 `Qwen3.6-35B-A3B` 模型；约 22% 的启动会触发，**暂无修复方案**（`#56751`）。
- **Mamba 状态淘汰中的内存损坏**：带有非 64 倍数前缀的混合模型因错误的 fork 处理导致重复状态淘汰（`#55741`）。修复已合并（`#55741`）。

> 🔗 [无声输出损坏](https://github.com/sgl-project/sglang/issues/57460)  
> 🔗 [CUDA 内存访问崩溃](https://github.com/sgl-project/sglang/issues/56751)  
> 🔗 [Mamba 状态淘汰修复](https://github.com/sgl-project/sglang/pull/55741)

#### **6. 对应用开发者的意义**  
- **对于生产部署**：在混合模型上组合使用 PD 分离与预测解码（EAGLE/NEXTN）时需谨慎，直至 `#57460` 修复前应严格验证输出。
- **对于高并发应用**：使用 `--max-concurrency` 时需注意，`queue_time`（`#57335`）现已可测量，可用于精准追踪 SLO。
- **对于扩散工作负载**：充分利用新的 FA3 视觉注意力与 copy-engine PCIe 优化，加速图像生成流水线。
- **对于边缘/AMD 用户**：新引入的 MXFP4 KV 编码可减少约 39% 存储占用，非常适合低内存环境下部署 DSA 模型。

> ✅ **可操作建议**：立即更新您的基准测试脚本以使用 `queue_time`，并审计所有涉及 Mamba/GDN 混合模型的 PD+预测解码配置。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-12-12**

---

### **1. 今日重点**  
最新动态聚焦于多 GPU 和推测解码工作流的关键稳定性修复，尤其集中在 `draft-mtp` 以及 CUDA/Vulkan 后端。关键 PR 解决了 MoE 模型中的内存损坏风险，并提升了 AMD（Vulkan）和 Intel（SYCL）硬件上的 GPU 利用率，同时新增的磁盘缓存支持与 UI 改进显著提升了服务器可用性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布，亦无破坏性 API/配置变更。项目仍处于积极开发中，`server` 和 `ggml` 核心持续优化。

---

### **3. 新模型与硬件支持**  
- **AMD RDNA Vulkan**：针对标量路径启用 Flash Attention shmem 阶段（`#28507`）——提升 AMD GPU 性能，包括头大小 ≥256 的场景。
- **Intel Arc (SYCL)**：为 `conv_2d_dw`（`#34476`）和 Gated Delta Net 层（`#34215`）添加 BF16 支持，提升 Qwen4 系列的精度与吞吐。
- **IBM zDNN**：新增 mmap 支持（`#34478`），加载模型时内存开销降低约 2.45 倍。
- **Apple Metal / Ascend NPU / OpenVINO**：通过基于 SYCL 的内核持续推进优化（`#31313`, `#34215`）。

> 🔗 [PR #34476](https://github.com/ggml-org/llama.cpp/pull/34476) | [PR #34215](https://github.com/ggml-org/llama.cpp/pull/34215) | [PR #34478](https://github.com/ggml-org/llama.cpp/pull/34478)

---

### **4. 性能与优化**  
- **CPU 优化**：AVX512-VNNI 分块微内核经权重/缩放广播改进（`#34472`）——在 MSVC 上对 IQ2_XXS 模型性能提升 19%。
- **CUDA/MoE**：引入零拷贝主机映射稀疏 KV 卸载（`#33774`）——在保持大 KV 缓存完整访问的同时减轻显存压力。
- **服务器基准测试**：修复多轮 SPEED-Bench 中因不当阶段加权导致的吞吐量误报问题（`#34474`）。
- **Flash Attention**：通过分块内核优化 `q4_0`/`q8_0` K/V 处理（`#31234`），加速 CUDA/HIP 上的预填充速度。
- **SYCL**：闪电索引器向量/XMX 优化（`#31313`）旨在提升 Intel Arc GPU 上的索引速度。

> 🔗 [PR #34472](https://github.com/ggml-org/llama.cpp/pull/34472) | [PR #33774](https://github.com/ggml-org/llama.cpp/pull/33774) | [PR #34474](https://github.com/ggml-org/llama.cpp/pull/34474)

---

### **5. 稳定性与回归问题**  
今日报告的关键问题包括：

1. **CUDA 非法内存访问**：在 Qwen3.6-35B MoE + 部分专家卸载的 Flash-Attn 过程中，`cudaStreamSynchronize` 出现崩溃（`#26609`，已关闭但未解决）。*所有构建均可复现。*
2. **Vulkan 在 RX 580 上崩溃**：因内存使用增加导致命令提交失败（`#34033`）。
3. **Vulkan 垃圾输出**：GLM-OCR 视觉编码器在 Intel Arc A380 上输出异常（`#31836`）。
4. **Draft-MTP 回归**：在多 GPU 层拆分场景下，提示处理速度大致减半（`#27428`）。
5. **SYCL 在 MoE 模型上崩溃**：`ggml_sycl_op_mul_mat` 从构建 b13039 起开始失败（`#34214`）。
6. **CPU 解码变慢**：在使用 GCC ≥14 的 Intel 混合 CPU 上，解码速度下降约 30–45%，源于 OpenMP 自旋计数重置（`#31516`）。

> ✅ 部分问题已有修复 PR：
> - `#34471` 修复低内存系统上 `--cpu-moe` 的崩溃问题（`#34470`）
> - `#34449` 移除冗余提示哈希逻辑
> - `#34475` 通过配置启用可选浏览器工具

> 🔗 [Issue #26609](https://github.com/ggml-org/llama.cpp/issues/26609) | [Issue #34033](https://github.com/ggml-org/llama.cpp/issues/34033) | [Issue #34470](https://github.com/ggml-org/llama.cpp/issues/34470)

---

### **6. 对应用开发者的启示**  
- **在内存受限设备上谨慎使用 `--cache-ram`** —— 默认 8GB 可能导致 CPU MoE 专家被驱逐，引发数秒延迟（`#33970`）。
- **在多 GPU 环境中避免使用 `draft-mtp`**，直至 `#27428` 修复；预计提示处理速度最多下降 50%。
- **对大型 MoE 模型启用 `--kv-offload-sparse`**，以避免高负载下的 GPU OOM。
- **监控 Intel Arc 上的 SYCL 构建**——近期回归影响 MoE 与 BF16 推理（`#34214`, `#33940`）。
- **利用新磁盘缓存功能（`#32303`）**，在生产服务器中实现重启后模型状态持久化。
- **注意使用 GCC ≥14 时，Intel 混合 CPU 解码变慢**——建议使用旧版编译器或调整 OpenMP 设置。

> 📌 实用提示：使用 `--ui-config '{"browserTools": false}'` 默认禁用客户端工具（`#34475`）。

---  
*摘要生成自 2026-12-12 的 GitHub 数据*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-12**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，MLX 运行器在性能和 GPU 资源管理方面取得关键进展，尤其针对苹果芯片上的 Qwen4 与 MoE 模型。已合并 `qwen2.5vl:7b`（视觉语言模型）和 `qwen4:35b-a3b-nvfp4` 的关键稳定性修复，解决了模型加载失败和并发问题。并发请求处理仍是重点，近期报告了两个高严重性问题：非连续槽位情况下存在上下文污染和 KV 缓存效率低下。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新版本发布。*  
- **API 更新**：OpenAPI 规范（`docs/openapi.yaml`）现已在 `ChatStreamEvent` 最终数据块中补全缺失的 `usage` 字段（问题 #14680，已修复）。依赖流式使用量指标的客户端需相应更新解析逻辑。  
- **安全/配置**：`OLLAMA_HOST=ollama.com` 现在即使带有路径也保留 HTTPS 协议（PR #20406），防止意外降级至 HTTP。

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - 通过 PR #20371 新增 `inkling2:small` —— 一种无循环结构的轻量版 Inkling 2，适用于边缘部署。  
  - `qwen2.5vl:7b` 已实现初步支持（仍因 `mmproj` 加载错误而失败；问题 #20353）。  
- **硬件后端**：  
  - **MLX 运行器**：为 Qwen4 和 Qwen3.8 扩展 Metal 内核优化（PRs #20339、#20342、#20340），包括融合的 MXFP8 投影、稀疏注意力及路由专家内核。  
  - **ROCm**：增强文档说明如何通过 `rocminfo` 与 `ROCR_VISIBLE_DEVICES` 选择 GPU UUID（PR #20399）。  
  - **Windows**：支持通过连接点（junctions）创建模型存储符号链接（问题 #19989，待 GitHub 权限审批）。

---

### **4. 性能与优化**  
- **并发与吞吐**：  
  - **严重回归**：当设置 `OLLAMA_NUM_PARALLEL=4` 时，对 `qwen4:35b-a3b-nvfp4` 的并发请求出现上下文混乱（问题 #20402）。单个请求仍正常。  
  - **KV 缓存效率**：非连续槽位导致解码吞吐下降约 43%（问题 #20398）。建议：当 `OLLAMA_NUM_PARALLEL > 1` 时，默认启用 `--kv-unified`。  
- **内核级优化**：  
  - Qwen MoE 路由专家已卸载至 Metal 内核（PR #20340），减少启动次数并提升预填充效率。  
  - Qwen4/3.8 引入 Flash Attention 与投影融合（PRs #20339、#20342），旨在提升 M 系列芯片上的每令牌解码速度。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 修复 PR |  
|--------|------|-------|-------|  
| 🔴 高 | `qwen2.5vl:7b` 加载失败：`unknown model architecture: 'qwen25vl'` | 开放 | [PR #20353](https://github.com/ollama/ollama/issues/20353) |  
| 🔴 高 | 并发请求中 `qwen4:35b-a3b-nvfp4` 出现上下文混乱 | 开放 | [Issue #20402](https://github.com/ollama/ollama/issues/20402) |  
| 🟡 中 | 因跳过零内存伪设备导致设备索引错位 | 开放 | [PR #18773](https://github.com/ollama/ollama/pull/18773) |  
| 🟡 中 | 配额耗尽后网页搜索返回空 JSON 响应 | 已关闭 | [Issue #16045](https://github.com/ollama/ollama/issues/16045) |

---

### **6. 对应用开发者的影响**  
- **对于智能体与工具链**：在 MLX 上使用 `qwen2.5vl` 与 `qwen4` 模型时需谨慎，避免并发请求，直到 #20402 解决。可临时使用 `OLLAMA_NUM_PARALLEL=1` 作为规避方案。  
- **对于本地部署**：在苹果芯片上若使用多并发请求，建议启用 `--kv-unified`；如观察到性能下降，可考虑全局配置开启。  
- **对于集成开发**：确保客户端能正确处理网页搜索接口在配额耗尽后的空 JSON 响应。同时验证流式响应中最终数据块包含 `usage` 字段（已应用 OpenAPI 修复）。  
- **对于模型托管**：关注即将推出的模型加载行为变更——特别是 MoE 与视觉语言模型——建议在正式上线前用 `qwen2.5vl:7b` 进行充分测试。

> 🔗 完整详情：[GitHub ollama/ollama](https://github.com/ollama/ollama)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-12**

---

### **1. 今日重点**  
LiteLLM 项目持续快速演进，聚焦稳定性、安全性与可观测性提升。关键更新包括 MCP 网关可靠性的重要修复、守卫机制错误传播的改进，以及与 Langfuse OpenTelemetry 的更紧密集成。新发布的 `v1.114.0-rc.3` 在代理的身份验证与会话管理层引入基础性变更，预示着即将进入生产就绪状态。

---

### **2. 发布与破坏性变更**  
- **`v1.114.0-rc.3`（发布候选版）**：围绕 MCP 会话指纹识别（`PR #58094`）和团队成员权限强制执行（`PR #58133`）进行内部重构。预计本版本将于下周正式发布为 `v1.114.0`。  
  🔗 [GitHub Release v1.114.0-rc.3](https://github.com/BerriAI/litellm/releases/tag/v1.114.0-rc.3)  
- **安全补丁**：`v1.113.3` 与 `v1.112.5` 版本修复了与过时 `protobuf`（5.29.6）相关的高危 CVE（`CVE-2025-4565`），该问题存在于已发布镜像中。用户被强烈建议立即升级。  
  🔗 [GitHub Release v1.113.3](https://github.com/BerriAI/litellm/releases/tag/v1.113.3)  
- **验证命令**：所有发布版本均通过 Cosign 签名；请使用以下命令验证：  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.114.0-rc.3
  ```

---

### **3. 新模型与硬件支持**  
- **新增提供方**：  
  - `aistupidlevel`：正式支持 AI Stupid Level 作为 OpenAI 兼容提供方（`PR #47336`）。  
  - `vercel_ai_gateway`：现已通过 `/v4/extract` 接口支持提取模型（`PR #58153`）。  
- **模型更新**：  
  - `zai/glm-5.4`、`zai/glm-5-turbo` 与 `opencode_go/step-5` 已加入成本映射与路由支持（`PR #58096`）。  
- **硬件/后端**：今日未新增任何硬件后端（CUDA/ROCm/Metal/CPU）或量化格式支持。

---

### **4. 性能与优化**  
- **MCP 工具缓存利用**：`mcp_tool_search` 与 `mcp_tool_call` 现在尊重 `LITELLM_MCP_TOOLS_LIST_CACHE_TTL` 配置，将上游工具列表延迟从每服务器 2–7 秒降至更低（`PR #58181`）。  
- **流式效率提升**：`streamGenerateContent` 现在跳过 SSE 包装，直接流式输出原始字节（`PR #28784`），显著提升实时智能体流水线吞吐量。  
- **延迟降低**：语义路由层构建去重机制防止请求取消时重复调用嵌入模型（`PR #58054`），在高并发场景下冷启动开销减少约 30%。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR | 描述 |
|------|----------|--------|--------|-------------|
| [#57987](https://github.com/BerriAI/litellm/issues/57987) | P2 | 开放 | — | 尽管设置 `ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0`，Bedrock 流式传输在客户端断开后仍继续。 |
| [#57184](https://github.com/BerriAI/litellm/issues/57184) | P2 | 开放 | — | 通过 GitHub Copilot 代理时，Claude Code 自动模式因未处理 `safeguards` 字段而失败。 |
| [#55854](https://github.com/BerriAI/litellm/issues/55854) | P1 | 开放 | — | 所有已发布镜像均受 `protobuf` 5.29.6 中的严重漏洞（`CVE-2025-4565`）影响，需立即修补。 |
| [#50125](https://github.com/BerriAI/litellm/issues/50125) | P2 | 开放 | — | `max_budget` 因支出刷新延迟，允许超出预算高达 11%。 |
| [#44535](https://github.com/BerriAI/litellm/issues/44535) | P2 | 开放 | — | Anthropic 响应缺少 `usage` 对象时触发重试循环并返回 HTTP 500 错误。 |

> ✅ **已在 PR 中修复**：  
> - `PR #58274`：以类型化错误暴露 Bedrock 守卫扫描失败。  
> - `PR #58091`：在 Langfuse 跟踪中发出 `gen_ai.usage.cost`。  
> - `PR #58089`：正确计费 OpenRouter `/alpha/extractions` 调用。  

---

### **6. 对应用开发者的启示**  
- **立即升级**：通过升级至 `v1.113.3+` 来修补 `protobuf` 漏洞（`CVE-2025-4565`）。  
- **MCP 集成**：使用 `dcr_bridge` 时需谨慎——会话指纹现采用密封主体（sealed principals），避免令牌刷新时出现 403 错误。  
- **可观测性**：利用 `langfuse_otel` 增强功能（`PR #58095`, `#58091`），在自托管 Langfuse 部署中准确捕获成本及输入/输出大小。  
- **智能体可靠性**：监控分离流耗尽情况，避免 Bedrock 流式问题；生产环境中可考虑禁用长时间运行的流。  
- **成本控制**：注意 `max_budget` 检查可能存在延迟——确保预算强制策略与 Redis 刷新周期同步。

➡️ **行动项**：  
- 升级至 `v1.114.0-rc.3`，为即将到来的稳定版做准备。  
- 审核所有 `mcp` 与 `cost_map` 配置。  
- 启用 `langfuse_otel` 的 OpenTelemetry 跟踪，并验证成本准确性。

🔗 [LiteLLM GitHub](https://github.com/BerriAI/litellm) | 🔐 [安全通告](https://github.com/BerriAI/litellm/security/advisories)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-12**

---

#### **1. 今日亮点**  
Unsloth 发布了 **v0.1.934-beta**，修复了 Qwen4 GGUF 推理的关键问题，并新增了实时性能监控的 **Monitor 页面**。本次更新还实现了在 Mac 上将 Qwen4 速度提升高达 **72%**，并在 Kaggle 的双 T4 配置下，通过优化训练管道使 22GB GPU 的性能提升 **1.4 倍**。这些改进进一步强化了 Unsloth 在多样化硬件上实现高效本地 LLM 服务的核心定位。

---

#### **2. 版本发布与破坏性变更**  
- **v0.1.934-beta**：补丁版本，修复了 Qwen4 推理问题，包括在 llama.cpp 更新后 AMD GPU 上生成速度出现回归的问题。  
  [发行说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.934-beta)  
- **v0.1.933-beta**：引入实时 Monitor UI、角色语音支持，以及在 RTX GPU 上对 QLoRA 的性能提升。  
  [发行说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.933-beta)  

> 🔔 *使用 RX 6800 XT 和 RTX 3060 的用户建议测试 v0.1.934-beta，因报告存在速度下降问题。*

---

#### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B (IQ3_XXS)**：全面支持跨平台的 GGUF 训练与推理，现已可在 **Kaggle 的双 T4** 上高效运行。  
  [GGUF 训练指南](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/gguf-training)  
- **Strata Engine**：改进了对 `.strata` 模型文件的处理（已跟踪于 #22388），但目前在 Windows 上发现仍有限。  
- **ROCm 支持**：通过 Triton 实现更优的多 GPU 协调与 AdamW 优化（PR #23102）。  
- **AMD ROCm + RDNA**：在视频下载规划器中添加了正确的 int8 路由逻辑（PR #23101）。  

> ✅ *新增支持的量化格式：IQ3_XXS（Qwen4），FP8 MoE 专家路由（通过 `UNSLOTH_FP8_EXPERTS_KEEP_SM80`)*

---

#### **4. 性能与优化**  
- 在 Kaggle T4 上，通过 v0.1.933-beta 优化，22GB GPU 上的 Qwen4 GGUF 训练速度提升 **1.4 倍**。  
- 在搭载 M 系列芯片的 Mac 上，Qwen4 解码速度最高提升 **72%**。  
- **FP8 MoE 专家缓存**：设置 `UNSLOTH_FP8_EXPERTS_KEEP_SM80=1` 后，可在 A100/A10/RTX 30xx 上进行 LoRA 训练，无需将专家反量化至 FP16（PR #23114）。  
- **ROCm AdamW 优化**：从 bitsandbytes 的逐权重内核切换为 Unsloth 的 Triton 实现，使 7900 XTX 上优化器步时间从 **320 ms → 7 ms**。  
  [PR #23102](https://github.com/unslothai/unsloth/pull/23102)  
- **内核级 GEMV 修复**：在 NF4 行 GEMV 中提前加入偏置再进行舍入，提升了精度与吞吐量（PR #23108）。

---

#### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 受影响平台 | 状态 | PR/解决方案 |
|---------|------|------------------------|--------|---------------|
| ⚠️ 高 | Qwen4-35B-A3B 速度从 49 t/s 下降至 18–20 t/s（llama.cpp 更新后） | RX 6800 XT | 已开放 (#22854) | 等待 v0.1.934-beta 补丁 |
| ⚠️ 高 | 多 GPU GGUF 解码在 Windows 上慢约 12 倍（GPU 停留在 P8 模式） | Windows, NVIDIA 多 GPU | 已开放 (#22281) | 可能为驱动或时钟策略问题 |
| ⚠️ 高 | RTX 3060 速度严重下降：70 t/s → 20 t/s（更新后） | RTX 3060 | 已开放 (#22937) | 运行时层可能引入回归 |
| ⚠️ 中 | audio.cpp 模型中的 VRAM 估算值被高估，导致加载失败 | 所有平台 | 已开放 (#22815) | 影响小型模型可用性 |
| 🟡 低 | Strata engine 无法发现 .strata 模型文件 | Windows | 已开放 (#22388) | 文件扩展名或加载路径问题 |

> ❗ *多个稳定性问题源于近期 llama.cpp 集成；开发者应密切跟踪更新。*

---

#### **6. 对应用开发者的意义**  
- **构建健壮的智能体系统**：利用新推出的 **实时 Monitor**（v0.1.933+）追踪生产工作流中的每秒词元吞吐量、延迟和内存使用情况。  
- **充分利用 FP8 MoE 缓存**（`UNSLOTH_FP8_EXPERTS_KEEP_SM80`）在 A100/RTX 30xx 上实现高效的 LoRA 微调——这对降低训练期间的显存压力至关重要。  
- **避免回归问题**：若在 AMD 或旧版 NVIDIA 显卡上使用 Qwen4-35B-A3B，建议锁定至 **v0.1.934-beta**。  
- **设计具备多 GPU 抗压能力的系统**：当前 GPU 时钟降频（P8 模式）问题表明，应用需验证电源配置或考虑手动时钟控制。  
- **为未来 3D/视频 AI 集成做好准备**：即将推出的功能如 `H3 视频下载`、`带种子的图像批处理` 和 `3D 模型标签页`（PR #23065），预示着向多模态智能体工具链的拓展。

> 💡 *构建 LLM 网关或自主智能体的开发者应优先使用最新 beta 版本进行测试，并借助新 API 时序指标（PR #23110）实现可观测性。*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*