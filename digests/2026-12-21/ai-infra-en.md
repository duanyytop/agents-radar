# AI Infrastructure Digest 2026-12-21

> Generated: 2026-12-21 01:31 UTC | Projects covered: 6

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## Cross-Project Comparison

⚠️ Comparative analysis generation failed.

---

## Per-Project Reports

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

---

### **vLLM Digest — 2026-12-21**

#### **1. Today’s Highlights**  
The vLLM project is accelerating its push toward full multimodal and heterogeneous hardware support, with key progress on GPU-accelerated ViT processing via CUDA graphs (PR #76042) and device-side image normalization (`mm_device_do_normalize`) for BAGEL and Bailing V3 VL (PR #76041). On the performance front, critical optimizations landed for Qwen4-35B-A3B on SM120 (Blackwell), enabling batch-invariant inference, deterministic MoE execution, and coalesced-K QSA kernels—boosting throughput while preserving numerical fidelity.

#### **2. Releases & Breaking Changes**  
None reported in the last 24 hours. No new releases or breaking API/config changes were introduced.

#### **3. New Model & Hardware Support**  
- **Models**: Added support for `Qwen/Qwen4-35B-A3B` (BF16/FP8) and `meta-models/Muse-Glimmer-1.5-30B` (NVFP4) on SM120 (RTX PRO 6000 Blackwell); extended `mm_device_do_normalize` to BAGEL and Bailing V3 VL.  
- **Hardware**: Expanded ROCm support for `gfx942` (MI300X / MI325X) with full Mistral 5 NemoChonk Nano compatibility (Issue #75802).  
- **Backends**: Opt-in `thp` (transparent huge page) and `hugetlbfs` backends added for CPU offloading tiers (PR #74138, #75105).  
- **Quantization**: Full integration of Humming quantization backend across NVIDIA architectures, replacing Marlin (Issue #65560).

#### **4. Performance & Optimization**  
- **SM120 (Blackwell)**: PR #75862 delivers significant gains for `Qwen4-35B-A3B` with coalesced-K QSA, fused MTP decode, low-latency GEMM, and HC tuning; fixes `VLLM_BATCH_INVARIANT=1` across attention types.  
- **DeepSeek-V4.1-Flash**: PR #76072 introduces opt-in SM80 prefill kernels to reduce redundant score computation and mHC boundary traffic.  
- **Multimodal**: PR #76042 enables full ViT CUDA graph capture for BAGEL (fixed SigLIP patch grid), eliminating kernel launch overhead.  
- **LoRA & Expert Parallelism**: PR #76043 adds test coverage for expert-parallel direct reload with adapter state retention.  
- **Context Parallelism**: PR #75453 fixes incorrect block table sizing in PCP mode, improving memory utilization and stability.

#### **5. Stability & Regressions**  
- **Critical Bug**: PR #75863 resolves attention collapse on `Muse-Glimmer-1.5-30B` due to draft LM head quantization misrouting on SM120.  
- **Latency/Throughput**: Issue #74711 reports speculative decoding deadlock under PP=4 + NCCL transport; fix pending.  
- **Accuracy**: Issue #54739 documents Thai orthography corruption in `Qwen3.8-Flash-Next` under vLLM vs clean output in llama.cpp—likely tied to QSA quantization path.  
- **API/Config**: Issue #39462 highlights missing `--index-strategy` option in pip install; documentation update required.

#### **6. What This Means for Application Developers**  
- **Multimodal Apps**: Enable `--mm-device-do-normalize` and `--compilation-config '{"cudagraph_enabled": true}'` to offload image preprocessing and accelerate vision encoders (e.g., BAGEL, Qwen3-VL).  
- **High-Throughput Inference**: Use `VLLM_BATCH_INVARIANT=1` with `Qwen4-35B-A3B` or `Muse-Glimmer-1.5-30B` on Blackwell GPUs for bit-for-bit RL rollout consistency.  
- **Memory Efficiency**: Leverage `cpu_memory_backend: "thp"` or `"hugetlbfs"` for reduced TLB pressure in CPU offloading scenarios.  
- **Quantization Choice**: Transition from Marlin to Humming for broader format support (INT4/INT8 GPTQ/AWQ, FP8, MXFP4/8, NVFP4) and better architecture-specific tuning.  
- **Production Readiness**: Monitor speculative decoding behavior under tensor parallelism (PP=4) and ensure proper adapter handling in EP+MoE workflows.

> 🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-21**

---

### **1. Today’s Highlights**  
The SGLang project continues to strengthen its multi-backend and speculative decoding capabilities, with critical fixes for AMD ROCm and NPU support, including a key patch for DeepSeek-V4.1’s dual-stream MoE path and improved FP8 handling on gfx1151. A major focus remains on stabilizing CI infrastructure, particularly around flaky tests and AMD/RDMA3 build reliability (#42752, #17050), while new RFCs introduce session-aware KV orchestration and adaptive draft token sizing for speculative decoding.

---

### **2. Releases & Breaking Changes**  
*None reported in the last 24 hours.*  
No new releases or breaking API/config changes were published. The latest stable version remains `v1.0.1`, with ongoing work targeting v1.1.0 (planned for Q1 2027) focused on prefill CP maturity and cross-platform stability.

---

### **3. New Model & Hardware Support**  
- **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**: Active upstreaming effort underway via #46900; PRs now include fallback mechanisms for non-XGMI/P2P systems (#59387) and optimized kernel paths for diffusion models (#57935, #56322).  
- **Ascend NPU**: Ongoing integration with Mamba2 state alignment (#52443), BF16 SSM dtype fixes (#40419), and HiSparse adapter extension (#45547).  
- **New Models**: Step-3.5/3.7-Flash variants enabled on Intel Xeon CPUs (#56379); Qwen4-35B-A3B-FP8 now supported with block-FP8 tiles on gfx1151 (#57935).  
- **Quantization**: Unified online quantization contract being refactored (#58327), enabling consistent FP8 behavior across backends.

---

### **4. Performance & Optimization**  
- **CPU**: MXFP4 W4A8 INT8 fast path added for Intel Xeon AMX/AVX-512 (#57155), improving decode throughput by up to 2x over legacy paths.  
- **AMD (gfx1151)**:  
  - Bit-exact RMSNorm fusions enabled for MOSS-Image (#56322), reducing decode latency by ~15%.  
  - Triton dense attention prefill path introduced for diffusion (#46515), boosting performance from 2.06 TFLOPs (non-contiguous) to 18.0 TFLOPs at 16K context.  
- **Qwen4**: HC combine + per-branch RMSNorm fusion reduces redundant memory writes by 79 operations per decode step (#59262).  
- **Elastic EP Scaling**: Prestaging orphaned experts during retiree drain cuts scale-down stall time from 10–30 seconds to near-instantaneous (#58126).

---

### **5. Stability & Regressions**  
- **Critical**:  
  - `Qwen3-VL` crashes under concurrent large image loads due to ViT forward OOMs (#55738) — no fix yet.  
  - `Phi-3-mini-4k-instruct` returns incoherent text on MI300X with `aiter` backend (Triton works) — likely backend-specific bug (#59561).  
- **High Severity**:  
  - `DeepSeek-V4.1-Flash` pre_from_prev + CP8 fails with shape mismatch in MoE gate (#52215).  
  - `GLM-5.3-Flash` MTP + Prefill CP crashes when prompt pads to larger bucket (#56122).  
- **CI Instability**: Flaky tests persist in NVIDIA PR runs (#42752), with 19 flaky and 1 broken test as of 2026-12-21 (#17050).  
- **Fixes in Progress**:  
  - Stop-string flush logic corrected to avoid premature truncation (#58215).  
  - DeepSeek-V4.1 MoE skip_shared_experts now honored in both paths (#59985).

---

### **6. What This Means for Application Developers**  
- **Multi-Backend Deployments**: Expect more robust AMD and NPU support in early 2027. Use `--hicache-storage-backend nixl` cautiously on DSA models—O_DIRECT can silently fail if page alignment is off (#45563).  
- **Speculative Decoding**: Adopt `NgramVerifyInput` with dynamic `draft_token_num` via #59631 to reduce verification overhead under variable load.  
- **Agent Design**: Be cautious with `stop_sequences` in reasoning-heavy flows—fixes in #33152/#33151 ensure stop strings are not prematurely triggered during thinking.  
- **Debugging**: Leverage `debug_utils` PR #59978 to record and replay single-GPU steps for reproducible inference issues.  

> 🔗 [View all open issues](https://github.com/sgl-project/sglang/issues) | [PRs merged this week](https://github.com/sgl-project/sglang/pulls?q=is%3Amerged+sort%3Aupdated-desc)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

⚠️ Summary generation failed.

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

⚠️ Summary generation failed.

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

⚠️ Summary generation failed.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*