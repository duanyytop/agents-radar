# Hugging Face 热门模型周报 2026-11-30

> 数据来源: [Hugging Face Hub](https://huggingface.co/) | 共 30 个模型 | 生成时间: 2026-11-30 03:40 UTC

---

### **今日亮点**  
2026年11月下旬，Hugging Face 生态系统由高性能、量化后的多模态模型主导——尤其是基于 *Inkling-2-Mini* 与 *Qwen3.8* 系列的模型。**Qwen3.8-27B** 模型以超过550万次下载量领跑，反映出其在图像-文本-文本任务中的广泛采用。与此同时，**Lightricks/LTX-2.5**（一款文本生成视频模型）下载量接近310万次，凸显生成式视频工具日益增长的需求。热门模型的量化 GGUF 版本正迅速普及，表明向本地推理和边缘部署的明确转变。

---

### **热门模型**

#### 🧠 语言模型（LLM、聊天模型、指令微调）
| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | Qwen | 22,077 | 5,507,087 | 经高度优化的270亿参数模型，专为图像-文本-文本生成任务微调；其庞大的下载量反映了其在多模态应用中的广泛应用。 |
| [DeepSeek-V4.1-Flash-1017](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) | deepseek-ai | 6,929 | 553,656 | DeepSeek V4系列的快速高效变体，在图像-文本推理方面表现优异；深受注重速度与精度的开发者青睐。 |
| [DavidAU/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-...-NEO-CODER-MAX-MTP-GGUF](https://huggingface.co/DavidAU/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NEO-CODER-MAX-MTP-GGUF) | DavidAU | 4,547 | 1,976,924 | 针对编码与创意任务深度修改的未受限制GGUF版本，其极高的受欢迎程度反映出对强大且可本地部署的LLM的强烈需求。 |

#### 🎨 多模态与生成模型（图像、视频、音频、文本到X）
| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | Lightricks | 13,986 | 3,063,511 | 单文件扩散模型，支持高质量图像转视频生成；其巨大下载量表明人们对AI驱动视频创作的兴趣持续上升。 |
| [black-forest-labs/flux-3-image-klein-comfy](https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy) | black-forest-labs | 4,924 | 827,872 | 适配ComfyUI的flux图像编辑与生成模型；因其灵活集成能力，被广泛用于创意工作流。 |
| [SulphurAI/Sulphur-3](https://huggingface.co/SulphurAI/Sulphur-3) | SulphurAI | 1,523 | 888,085 | 基于MiniMax-H3的基底模型，作为轻量级替代方案在区域化与低资源部署中逐渐获得关注。 |
| [Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | kandinskylab | 415 | 1,744 | 通过扩散技术提升图像质量的超分辨率模型；以其对后期处理与美学保真度的关注而著称。 |

#### 🔧 专用模型（代码、数学、医疗、嵌入向量）
| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [llamaindex/OCRia-nano-1](https://huggingface.co/llamaindex/OCRia-nano-1) | llamaindex | 462 | 12,632 | 基于ONNX的超轻量级OCR模型，专为PDF与文档解析优化；适用于移动或嵌入式系统。 |
| [inworld/voice-isolator](https://huggingface.co/inworld/voice-isolator) | inworld | 1,088 | 25,148 | 语音增强模型，可从嘈杂背景中分离出人声；在实时通信应用中日益普及。 |
| [apple/DepthPro2](https://huggingface.co/apple/DepthPro2) | apple | 1,429 | 0 | 苹果最新单目深度估计模型，支持度量深度与视频序列；虽尚未被下载，但彰显其企业级计算机视觉布局。 |

#### 📦 微调与量化模型（社区微调、GGUF、AWQ）
| 模型 | 作者 | 点赞数 | 下载量 | 简介 |
| :--- | :--- | ---: | ---: | :--- |
| [unsloth/Inkling-2-Mini-GGUF](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF) | unsloth | 1,756 | 3,926,671 | Inkling-2-Mini最流行的GGUF变体之一，因在消费级GPU上的速度与MoE效率备受赞誉。 |
| [AtomicChat/Inkling-2-Mini-Uncensored-GGUF](https://huggingface.co/AtomicChat/Inkling-2-Mini-Uncensored-GGUF) | AtomicChat | 1,168 | 1,470,331 | 社区构建的未受限制GGUF版本，专为开放对话优化；凸显对无限制本地模型日益增长的需求。 |
| [ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF) | ISTA-DASLab | 432 | 139,677 | 采用混合精度GSQ+RCO量化；代表了先进压缩技术在模型尺寸与性能边界上的突破。 |
| [nari-labs/Qwen3.8-27B-NariQ-GGUF](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF) | nari-labs | 319 | 43,939 | Qwen3.8-27B的紧凑量化版本，采用NariQ压缩；展示了针对特定硬件的细分优化管道的兴起。 |

---

### **生态信号**  
2026年底，Hugging Face 生态系统呈现出向**本地化、高效化、可定制化模型**的决定性转向。**Qwen** 与 **Inkling-2-Mini** 在多个类别中的主导地位，表明它们已成长为基础平台，尤其在多模态与对话式AI领域。像 **GGUF** 这样的量化格式已成为本地推理的默认标准，如今已有数百个社区微调版本可供使用。这一趋势凸显了从云中心化AI向**设备端智能**的转变，背后动因是隐私顾虑与硬件限制。值得注意的是，**未受限制及“异端”变体**正迅速走红，反映出尽管存在伦理风险，用户对无过滤、高容量模型的渴求仍在增长。开源权重模型持续超越专有模型，但苹果、英伟达、Meta等公司正通过专用工具（如 DepthPro2、Nemotron-Labs-Image）强化其存在感。微调、量化与任务特化模型的激增，反映出开发生态日趋成熟，开发者更注重性能、兼容性与控制力。

---

### **值得探索**
1. **[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)** – 超过550万次下载，是HF上最广泛采用的多模态LLM。其能力与易用性的平衡，使其成为图像-文本理解领域原型设计、生产部署与研究的理想选择。
2. **[Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5)** – 视频领域下载量第一，体现了生成内容的下一个前沿。非常适合探索AI驱动动画与叙事的创作者。
3. **[unsloth/Inkling-2-Mini-GGUF](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF)** – 对寻求在消费级硬件上实现最大效率的开发者而言，该GGUF变体结合了近似推理速度与MoE架构，是实时应用的理想之选。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*