# Hugging Face 热门模型周报 2026-12-21

> 数据来源: [Hugging Face Hub](https://huggingface.co/) | 共 30 个模型 | 生成时间: 2026-12-21 01:31 UTC

---

### **今日亮点**

Hugging Face Hub 在多模态与量化模型方面持续爆发式增长，其中 **Qwen4-35B-A3B** 在受欢迎程度和下载量上遥遥领先。社区驱动的 GGUF 量化版本（尤其是针对 Qwen 和 DeepSeek 模型）激增，带动了巨大的下载热潮，*unsloth/Qwen4-35B-A3B-GGUF* 的下载量已突破 **3800万次**。值得注意的是，**Lightricks/LTX-2.5**——一个用于图像转视频生成的单文件扩散模型——以 16,533 个点赞和 342 万次下载脱颖而出，预示着生成式视频工具正迎来强劲发展势头。与此同时，去中心化与微调变体逐渐流行，反映出消费者与开发者生态对可定制、高性能 AI 的强烈需求。

---

### **热门模型**

#### 🧠 语言模型（LLM、聊天模型、指令微调）

| 模型 | 作者 | 点赞数 | 下载量 | 简述 |
| :--- | :--- | ---: | ---: | :--- |
| [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) | Qwen | 10,930 | 439,362 | 最新推出的基于 MoE 架构的 Qwen4 变体，在多语言推理与代码生成方面表现卓越，获得社区广泛采纳。 |
| [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) | deepseek-ai | 4,322 | 121,760 | DeepSeek V4.1 系列的高效率版本，专为快速推理与实时对话优化，是部署密集型场景的首选。 |
| [nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) | nvidia | 452 | 4,868 | NVIDIA 最新的级联架构，聚焦复杂推理任务，展现出企业级结构化决策流程中的强大能力。 |

#### 🎨 多模态与生成（图像、视频、音频、文本到X）

| 模型 | 作者 | 点赞数 | 下载量 | 简述 |
| :--- | :--- | ---: | ---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | Lightricks | 16,533 | 3,420,061 | 一个单文件扩散模型，支持高质量图像转视频生成，设置极简——非常适合创作者与设计师实现即插即用的视频合成。 |
| [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy) | ideogram-ai | 1,448 | 492,524 | 专为 ComfyUI 集成设计，该图像到图像模型在风格迁移与细节保留编辑方面表现出色，深受视觉艺术家欢迎。 |
| [ACE-Music/ACE-Music-V1-Flash](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash) | ACE-Music | 1,281 | 11,706 | 轻量级音乐生成模型，能够从文本提示生成连贯歌曲，在独立音乐制作圈中备受关注。 |

#### 🔧 专用模型（代码、数学、医疗、嵌入）

| 模型 | 作者 | 点赞数 | 下载量 | 简述 |
| :--- | :--- | ---: | ---: | :--- |
| [SteelmanLabs/Dexter-1-0.8B](https://huggingface.co/SteelmanLabs/Dexter-1-0.8B) | SteelmanLabs | 703 | 5,021 | 一款紧凑的 VLA（视觉-语言-智能体）模型，专为 GUI 交互与浏览器自动化训练，适用于构建自主数字助手。 |
| [banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF](https://huggingface.co/banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF) | banyohavlusu23 | 582 | 599,064 | 针对编码任务优化的蒸馏版、GGUF 量化 Qwen4，可在本地设备实现低延迟执行。 |

#### 📦 微调与量化（社区微调、GGUF、AWQ）

| 模型 | 作者 | 点赞数 | 下载量 | 简述 |
| :--- | :--- | ---: | ---: | :--- |
| [unsloth/Qwen4-35B-A3B-GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF) | unsloth | 4,467 | 38,873,202 | Qwen4-35B 最流行的 GGUF 量化版本，可在消费级硬件上高效本地推理——现已支撑海量个人 AI 部署。 |
| [AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF) | AtomicChat | 4,506 | 15,903,735 | 去中心化、经过 GGUF 优化的 Qwen4 变体，社区采纳度极高——其开放特性使其成为无限制 AI 实验的首选。 |
| [ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF) | ISTA-DASLab | 2,557 | 6,218,214 | 采用先进的 GSQ + RCO 混合精度量化技术，以更低内存开销实现接近全模型保真度——对边缘部署至关重要。 |

---

### **生态信号**

截至 2026 年底，Hugging Face 生态系统正经历一场关键转变：**开源权重、可本地部署模型** 成为主流趋势，主要由 **Qwen** 与 **DeepSeek** 系列推动。这些模型不仅在原始性能上领先，更在社区驱动的适配方面占据主导地位——尤其是通过 GGUF 量化，实现了在消费级显卡乃至苹果自研芯片（Apple Silicon）上通过 MLX 无缝运行。**去中心化与蒸馏变体的兴起**，凸显用户对可定制性、透明度与可及性的日益增长的需求，超越了企业层面的管控壁垒。值得注意的是，**unsloth** 已成为关键推手，通过提供优化且用户友好的 GGUF 构建，加速了模型部署进程。与此同时，**多模态创作** 持续升温，如 **LTX-2.5** 和 **FLiTo** 这类图像转视频与图像转 3D 模型吸引了高度关注。这反映出一种更广泛的趋势：用户不再仅仅是 AI 的使用者，而是正在**本地化地构建与工程化** 自己的 AI，借助如 GGUF 与 ComfyUI 工作流等模块化、互操作性强的格式。

---

### **值得探索**

1. **[unsloth/Qwen4-35B-A3B-GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF)** – 下载量超 3800 万次，是本地部署强大 MoE 型 LLM 的首选入口。其兼容 `llama.cpp` 与 `mlx`，非常适合开发者构建私有 AI 助手或聊天应用。

2. **[Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5)** – 作为首批被广泛采用的单文件图像转视频模型之一，它让视频创作更加民主化。内容创作者无需依赖云端即可快速获得高质量输出，理想之选。

3. **[AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF)** – 对于希望探索边界行为的用户而言，这一去中心化、量化版本提供了前所未有的自由度，并成为关于模型控制与安全伦理技术辩论的重要基准。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*