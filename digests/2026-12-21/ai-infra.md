# AI 基础设施日报 2026-12-21

> 生成时间: 2026-12-21 01:31 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

⚠️ 横向对比生成失败。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-21**

#### **1. 今日亮点**  
vLLM 项目正加速推进对全模态与异构硬件的全面支持，关键进展包括通过 CUDA graphs 实现 GPU 加速的 ViT 处理（PR #76042），以及为 BAGEL 和 Bailing V3 VL 添加设备端图像归一化（`mm_device_do_normalize`）功能（PR #76041）。在性能方面，针对 SM120（Blackwell）上的 Qwen4-35B-A3B 模型落地多项关键优化，实现批处理无关推理、确定性 MoE 执行以及合并 K 的 QSA 内核，显著提升吞吐量的同时保持数值精度。

#### **2. 发布与破坏性变更**  
过去 24 小时内未报告任何发布或破坏性变更。无新版本发布，也未引入新的破坏性 API/配置变更。

#### **3. 新模型与硬件支持**  
- **模型**：新增对 `Qwen/Qwen4-35B-A3B`（BF16/FP8）和 `meta-models/Muse-Glimmer-1.5-30B`（NVFP4）在 SM120（RTX PRO 6000 Blackwell）上的支持；扩展 `mm_device_do_normalize` 至 BAGEL 与 Bailing V3 VL。  
- **硬件**：为 `gfx942`（MI300X / MI325X）扩展 ROCm 支持，实现完整 Mistral 5 NemoChonk Nano 兼容性（Issue #75802）。  
- **后端**：为 CPU offloading 层新增可选的 `thp`（透明大页）与 `hugetlbfs` 后端（PR #74138, #75105）。  
- **量化**：在 NVIDIA 架构上全面集成 Humming 量化后端，替代 Marlin（Issue #65560）。

#### **4. 性能与优化**  
- **SM120（Blackwell）**：PR #75862 为 `Qwen4-35B-A3B` 带来显著性能提升，包含合并 K 的 QSA、融合 MTP 解码、低延迟 GEMM 及 HC 调优；修复了所有注意力类型下 `VLLM_BATCH_INVARIANT=1` 的兼容性问题。  
- **DeepSeek-V4.1-Flash**：PR #76072 引入可选的 SM80 预填充内核，减少冗余分数计算与 mHC 边界通信开销。  
- **多模态**：PR #76042 实现 BAGEL 完整的 ViT CUDA graph 捕获（修复 SigLIP patch grid 问题），彻底消除内核启动开销。  
- **LoRA 与专家并行**：PR #76043 增加对专家并行直接重载且保留适配器状态的测试覆盖。  
- **上下文并行**：PR #75453 修复 PCP 模式下块表尺寸错误问题，提升内存利用率与系统稳定性。

#### **5. 稳定性与回归问题**  
- **严重缺陷**：PR #75863 修复了因 SM120 上草稿语言模型头量化路由错误导致的 `Muse-Glimmer-1.5-30B` 注意力坍塌问题。  
- **延迟/吞吐**：Issue #74711 报告在 PP=4 + NCCL 传输场景下发生推测解码死锁；修复待完成。  
- **准确性**：Issue #54739 记录 `Qwen3.8-Flash-Next` 在 vLLM 中出现泰语拼写错误，而 llama.cpp 输出正常——可能与 QSA 量化路径相关。  
- **API/配置**：Issue #39462 指出 pip 安装时缺少 `--index-strategy` 选项；需更新文档。

#### **6. 对应用开发者的启示**  
- **多模态应用**：启用 `--mm-device-do-normalize` 与 `--compilation-config '{"cudagraph_enabled": true}'`，将图像预处理卸载至设备端，并加速视觉编码器（如 BAGEL、Qwen3-VL）性能。  
- **高吞吐推理**：在 Blackwell GPU 上使用 `Qwen4-35B-A3B` 或 `Muse-Glimmer-1.5-30B` 时配合 `VLLM_BATCH_INVARIANT=1`，实现比特级一致的 RL 推演结果。  
- **内存效率**：在 CPU offloading 场景中，使用 `cpu_memory_backend: "thp"` 或 `"hugetlbfs"` 以降低 TLB 压力。  
- **量化选择**：从 Marlin 迁移至 Humming，以获得更广的格式支持（INT4/INT8 GPTQ/AWQ、FP8、MXFP4/8、NVFP4）及更优的架构特定调优能力。  
- **生产就绪**：监控张量并行（PP=4）下的推测解码行为，并确保在 EP+MoE 工作流中正确处理适配器。

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 摘要 – 2026-12-21**

---

### **1. 今日亮点**  
SGLang 项目持续强化多后端支持与推测解码能力，针对 AMD ROCm 及 NPU 支持完成关键修复，包括 DeepSeek-V4.1 双流 MoE 路径的重要补丁，以及 gfx1151 平台上的 FP8 处理优化。当前重点仍在于稳定 CI 基础设施，尤其关注不稳定的测试和 AMD/RDMA3 构建可靠性问题（#42752, #17050），同时新提交的 RFC 引入了会话感知的 KV 协调机制及推测解码中的自适应草稿令牌尺寸调整。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告。*  
无新版本发布或破坏性 API/配置变更。最新稳定版本仍为 `v1.0.1`，当前工作正聚焦于 v1.1.0（计划于 2027 年第一季度发布），重点提升预填充阶段（prefill CP）成熟度与跨平台稳定性。

---

### **3. 新模型与硬件支持**  
- **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**：上游化工作正在进行中（#46900）；相关 PR 已加入对非 XGMI/P2P 系统的降级机制（#59387），并优化了扩散模型的内核路径（#57935, #56322）。  
- **Ascend NPU**：持续集成中，推进 Mamba2 状态对齐（#52443）、BF16 SSM 数据类型修复（#40419），以及 HiSparse 适配器扩展（#45547）。  
- **新模型**：Intel Xeon CPU 上启用 Step-3.5/3.7-Flash 变体（#56379）；Qwen4-35B-A3B-FP8 现已在 gfx1151 上支持块级 FP8 tiles（#57935）。  
- **量化**：统一在线量化合约正在重构（#58327），实现各后端间一致的 FP8 行为。

---

### **4. 性能与优化**  
- **CPU**：为 Intel Xeon AMX/AVX-512 添加 MXFP4 W4A8 INT8 快速路径（#57155），解码吞吐量相较旧路径最高提升 2 倍。  
- **AMD (gfx1151)**：  
  - 启用 MOSS-Image 的位级精确 RMSNorm 融合（#56322），解码延迟降低约 15%。  
  - 为扩散模型引入 Triton 密集注意力预填充路径（#46515），在 16K 上下文场景下性能从 2.06 TFLOPs（非连续内存）跃升至 18.0 TFLOPs。  
- **Qwen4**：HC 合并 + 每分支 RMSNorm 融合，使每解码步减少 79 次冗余内存写入（#59262）。  
- **弹性 EP 扩展**：在退休专家清理阶段预加载孤立专家，将缩容停顿时间从 10–30 秒降至近乎即时（#58126）。

---

### **5. 稳定性与回归问题**  
- **严重级别**：  
  - `Qwen3-VL` 在并发加载大图像时因 ViT 前向计算内存溢出而崩溃（#55738）——暂无修复方案。  
  - `Phi-3-mini-4k-instruct` 在 MI300X 上使用 `aiter` 后端返回非连贯文本（Triton 正常）——疑似后端特定问题（#59561）。  
- **高严重性**：  
  - `DeepSeek-V4.1-Flash` 预填充 `pre_from_prev` + CP8 在 MoE 门控处出现形状不匹配（#52215）。  
  - `GLM-5.3-Flash` MTP + 预填充 CP 在提示填充至更大桶时发生崩溃（#56122）。  
- **CI 不稳定**：NVIDIA PR 运行中仍存在不稳定的测试（#42752），截至 2026-12-21 共有 19 个不稳定测试和 1 个失败测试（#17050）。  
- **进行中的修复**：  
  - 停止字符串刷新逻辑已修正，避免提前截断（#58215）。  
  - DeepSeek-V4.1 MoE 路径中 `skip_shared_experts` 现在在两条路径中均被正确识别（#59985）。

---

### **6. 对应用开发者的启示**  
- **多后端部署**：预计 2027 年初将获得更稳健的 AMD 与 NPU 支持。在 DSA 模型上谨慎使用 `--hicache-storage-backend nixl`——若页对齐不当，`O_DIRECT` 可能无声失败（#45563）。  
- **推测解码**：建议通过 #59631 采用 `NgramVerifyInput` 并结合动态 `draft_token_num`，以在负载波动时降低验证开销。  
- **智能体设计**：在推理密集型流程中注意 `stop_sequences` 的使用——#33152/#33151 的修复确保停止字符串不会在思考过程中被过早触发。  
- **调试技巧**：利用 PR #59978 中的 `debug_utils` 记录并重放单 GPU 步骤，以复现和排查推理问题。

> 🔗 [查看所有开放问题](https://github.com/sgl-project/sglang/issues) | [本周合并的 PR](https://github.com/sgl-project/sglang/pulls?q=is%3Amerged+sort%3Aupdated-desc)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM Digest – 2026-12-21**

---

### **1. Today's Highlights**  
The LiteLLM ecosystem continues to mature with critical fixes around memory management, cost tracking accuracy, and API compatibility—particularly for Bedrock, Vertex AI, and Azure providers. Key PRs address long-standing issues in model routing (`#60123`, `#60122`) and proxy stability under load, while new support for local cost map loading (`#60125`) enables air-gapped deployments.

---

### **2. Releases & Breaking Changes**  
*No new releases in the last 24 hours.*  
- **Critical config fix**: `LITELLM_MODEL_COST_MAP_URL` now supports `file://` URLs via PR [#60125](https://github.com/BerriAI/litellm/pull/60125), enabling offline deployment of pinned cost maps without network access.  
- **Admin UI regression fixed**: The `/ui` endpoint now works correctly after v1.114.0 upgrade (PR [#59894](https://github.com/BerriAI/litellm/pull/59894)), resolving a 404 issue caused by missing `_experimental/out` assets.

---

### **3. New Model & Hardware Support**  
*No new models or hardware backends added today.*  
- **Pending support**: Microsoft Azure Foundry GPT-6.1-terra pricing is still missing from the cost map (Issue [#48571](https://github.com/BerriAI/litellm/issues/48571)); community has requested official entry.  
- **Model aliasing**: Support for unprefixed `base_model` names (e.g., `claude-opus-5.5`) now preserves `custom_llm_provider` context across endpoints (PR [#60123](https://github.com/BerriAI/litellm/pull/60123)).

---

### **4. Performance & Optimization**  
- **Memory leak mitigation**: Issue [#12685](https://github.com/BerriAI/litellm/issues/12685) reports persistent RAM growth over days due to uncollected async tasks; no fix yet but widely reported (61 comments).  
- **Request batching**: PR [#53086](https://github.com/BerriAI/litellm/pull/53086) extends `max_parallel_requests` slot expiry during active calls, preventing premature rejection of valid requests under sustained load.  
- **Cost precision**: Fixes to TPM reservation logic (Issue [#59666](https://github.com/BerriAI/litellm/issues/59666)) ensure audio input metadata is not misclassified as text, improving budget enforcement accuracy.

---

### **5. Stability & Regressions**  
| Severity | Issue | Description | Fix Status |
|---------|------|-------------|------------|
| 🔴 P1 | [#59922](https://github.com/BerriAI/litellm/issues/59922) | `AttributeError: 'NoneType' object has no attribute '__aiter__'` after update to 1.114.1 | Open |
| 🔴 P1 | [#59341](https://github.com/BerriAI/litellm/issues/59341) | Admin UI missing in PyPI wheels post-v1.114.0 | Fixed in PR [#59894](https://github.com/BerriAI/litellm/pull/59894) |
| 🟡 P2 | [#59899](https://github.com/BerriAI/litellm/issues/59899) | Vertex AI Claude prompt cache misses due to incorrect message ordering | Open; affects ~40% of multi-turn turns |
| 🟡 P2 | [#49366](https://github.com/BerriAI/litellm/issues/49366) | Bedrock Converse forwards `temperature` to Grok/Kimi models that reject it | Open; despite `drop_params=True` |
| 🟡 P2 | [#55684](https://github.com/BerriAI/litellm/issues/55684) | OTel span writes after closure during failure paths | Open |

---

### **6. What This Means for Application Developers**  
- **Avoid v1.114.0 if using Admin UI** — ensure you’re on a version ≥1.114.1 with the patch applied, or use source install until the next release.  
- **Monitor memory usage closely** — high RAM consumption over time (Issue [#12685](https://github.com/BerriAI/litellm/issues/12685)) may require periodic restarts unless patched.  
- **Validate cost estimates carefully** — audio inputs are being misclassified as text in TPM reservations (Issue [#59666](https://github.com/BerriAI/litellm/issues/59666)); consider disabling `TPM_TOKEN_RESERVATION_ENABLED` temporarily if overspending occurs.  
- **Use `file://` cost maps** for secure, air-gapped environments via PR [#60125](https://github.com/BerriAI/litellm/pull/60125).  
- **Ensure correct provider mapping** when using `base_model` without prefixes — PRs [#60123](https://github.com/BerriAI/litellm/pull/60123) and [#60122](https://github.com/BerriAI/litellm/pull/60122) now preserve `custom_llm_provider` context across routes.

> ✅ *Recommendation*: Pin to a stable release until v1.115.0 is issued, especially if relying on the Admin UI, cost tracking, or long-running inference workloads.

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

⚠️ 摘要生成失败。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*