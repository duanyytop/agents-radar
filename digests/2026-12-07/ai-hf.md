# Hugging Face 热门模型周报 2026-12-07

> 数据来源: [Hugging Face Hub](https://huggingface.co/) | 共 30 个模型 | 生成时间: 2026-12-07 03:46 UTC

---

### **今日亮点**

Hugging Face 生态系统在多模态和量化模型领域持续爆发式增长，其中 **Qwen4-35B-A3B** 系列模型占据主导地位。值得注意的是，**Lightricks/LTX-2.5** 在视频生成领域表现卓越，累计获得超过 14,000 次点赞与 310 万次下载，充分体现了对文本转视频能力日益增长的需求。Qwen 和 Ergo 模型的 GGUF 量化版本数量激增，反映出社区对本地推理优化的高度参与。与此同时，未经审查与去安全化微调模型逐渐走红，表明尽管存在伦理考量，开发者对无限制模型访问的兴趣仍在上升。

---

### **热门模型**

#### 🧠 语言模型（LLM、聊天模型、指令微调）

| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | Qwen | 21,084 | 4,305,162 | 基于 Qwen3.5 架构的高人气指令微调大模型，凭借平衡的性能与开源权重，广泛应用于对话式 AI。 |
| [Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo) | Amazon-FMR | 2,497 | 22,534 | 针对对话场景优化的稳健文本生成模型，属于亚马逊新兴开源权重大模型系列的一部分。 |

#### 🎨 多模态与生成模型（图像、视频、音频、文本转 X）

| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | Lightricks | 14,487 | 3,151,674 | 基于扩散单文件架构的突破性文本转视频模型；HF 上增长最快的模型之一，非常适合内容创作者。 |
| [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) | Qwen | 5,910 | 102,783 | 主力多模态模型，支持图文到文本任务，因其 MoE 架构与真实世界推理能力广受好评。 |
| [thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | thinkingmachines | 4,030 | 350,195 | 轻量但强大的多模态代理，专为交互式图像理解与对话响应训练。 |
| [baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) | baidu | 2,500 | 25,432 | 基于 DeepSeek-VL v2 的先进视觉语言模型，在 SVG 渲染与矢量图像解析方面表现优异。 |
| [kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | kandinskylab | 1,147 | 10,023 | 高保真图像超分辨率模型，通过基于扩散的精炼技术提升低分辨率画质。 |

#### 🔧 专用模型（代码、数学、医疗、嵌入向量）

| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | google | 637 | 14,517 | 基于 Gemma4 构建的生物学专用文本生成器，专为细胞级基因组与细胞数据解析而设计。 |
| [google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it) | google | 468 | 5,446 | 多模态医疗模型，结合影像与文本理解能力，用于临床报告生成与辅助诊断。 |
| [mistralai/Mistral-Multimodal-Embed-1B](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B) | mistralai | 715 | 7,498 | 紧凑型多模态嵌入模型，支持高效的视频-文本检索与跨模态搜索。 |

#### 📦 微调与量化模型（社区微调、GGUF、AWQ）

| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [unsloth/Qwen4-35B-A3B-GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF) | unsloth | 2,157 | 11,246,009 | Qwen4-35B-A3B 最受欢迎的 GGUF 版本，通过 llama.cpp 实现快速本地推理。 |
| [AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF) | AtomicChat | 1,113 | 1,876,298 | 广泛采用的无审查 GGUF 变体，支持 Qwen4 无限制本地部署。 |
| [prism-ml/Ternary-Bonsai-2.5-27B-GGUF](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF) | prism-ml | 1,329 | 1,163,594 | 革命性的 2 位量化大模型，采用三元压缩技术，可在消费级硬件上实现近乎理想的效率。 |
| [orcarouter/Qwen4-35B-A3B-abliterated-GGUF](https://huggingface.co/orcarouter/Qwen4-35B-A3B-abliterated-GGUF) | orcarouter | 731 | 228,587 | 经过深度修改的 GGUF 版本，专注于绕过安全过滤机制，吸引寻求完全控制权的开发者。 |
| [SC117/Qwen4-35B-A3B-abliterated-UD-GGUF](https://huggingface.co/SC117/Qwen4-35B-A3B-abliterated-UD-GGUF) | SC117 | 252 | 777,324 | 极具吸引力的无审查、量化变体，采用 U-D（超密集）调优以实现本地性能最大化。 |

---

### **生态信号**

截至 2026 年末，Hugging Face 生态系统呈现出明显的趋势：**开源权重、可本地部署模型**成为主流，尤其集中在 **Qwen** 与 **Ergo** 系列。Qwen 系列在热度与下载量上均占据绝对优势，多个 GGUF 与无审查微调版本推动了基层应用的普及。**GGUF 量化**——尤其是通过 llama.cpp 实现的——在 `unsloth/Qwen4-35B-A3B-GGUF` 与 `prism-ml/Ternary-Bonsai-2.5-27B-GGUF` 等模型的海量下载中得到充分体现，表明对高效、低资源推理的强大需求。与此同时，**无审查与去安全化微调模型**反映了社区对不受限人工智能访问的日益渴望，尽管伴随伦理风险。在生成式 AI 领域，**文本转视频**正成为主导前沿，由 LTX-2.5 的空前采纳所引领。生物医学与多模态嵌入类专用模型也呈现稳步增长，凸显领域专用 AI 的日趋成熟。

---

### **值得探索**

1. **[Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5)** – 下载量超 300 万，点赞数达 14,000，代表了可及、高质量文本转视频生成的最前沿。非常适合内容创作者与研究者探索生成式视频流水线。

2. **[prism-ml/Ternary-Bonsai-2.5-27B-GGUF](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF)** – 2 位量化大模型，突破模型效率边界。其超 110 万次下载凸显关键趋势：面向边缘部署的超轻量模型。

3. **[Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)** – 当前最受欢迎的 Qwen 模型，下载量达 430 万。作为开源多模态推理的基准，是构建通用智能体开发者的必试之选。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*