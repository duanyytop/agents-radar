# Hugging Face Trending Models Weekly 2026-11-30

> Source: [Hugging Face Hub](https://huggingface.co/) | 30 models | Generated: 2026-11-30 03:40 UTC

---

---

### **Today's Highlights**  
The Hugging Face ecosystem in late November 2026 is dominated by high-performance, quantized multimodal models—especially those built on the *Inkling-2-Mini* and *Qwen3.8* families. The **Qwen3.8-27B** model leads with over 5.5 million downloads, reflecting strong adoption for image-text-to-text tasks. Meanwhile, **Lightricks/LTX-2.5**, a text-to-video generator, has surged with nearly 3.1 million downloads, highlighting growing demand for generative video tools. Quantized GGUF versions of popular models are proliferating rapidly, indicating a clear shift toward local inference and edge deployment.

---

### **Trending Models**

#### 🧠 Language Models (LLMs, chat models, instruction-tuned)
| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | Qwen | 22,077 | 5,507,087 | A highly optimized 27B parameter model fine-tuned for image-text-to-text generation; its massive download count reflects widespread use in multimodal applications. |
| [DeepSeek-V4.1-Flash-1017](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) | deepseek-ai | 6,929 | 553,656 | A fast, efficient variant of DeepSeek’s V4 series with strong performance in image-text reasoning; popular among developers prioritizing speed and accuracy. |
| [DavidAU/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-...-NEO-CODER-MAX-MTP-GGUF](https://huggingface.co/DavidAU/Qwen3.8-27B-TURBO-Fable-Cold-Fusion-735-882-Heretic-Uncensored-NEO-CODER-MAX-MTP-GGUF) | DavidAU | 4,547 | 1,976,924 | A heavily modified, uncensored GGUF version of Qwen3.8-27B tailored for coding and creative tasks; its extreme popularity signals demand for powerful, locally deployable LLMs. |

#### 🎨 Multimodal & Generation (image, video, audio, text-to-X)
| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | Lightricks | 13,986 | 3,063,511 | A single-file diffusion model enabling high-quality image-to-video generation; its massive downloads indicate rising interest in AI-driven video creation. |
| [black-forest-labs/flux-3-image-klein-comfy](https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy) | black-forest-labs | 4,924 | 827,872 | A ComfyUI-compatible flux model for image editing and generation; widely used in creative workflows due to its integration flexibility. |
| [SulphurAI/Sulphur-3](https://huggingface.co/SulphurAI/Sulphur-3) | SulphurAI | 1,523 | 888,085 | A base model derived from MiniMax-H3, gaining traction as a lightweight alternative for regional and low-resource deployments. |
| [Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | kandinskylab | 415 | 1,744 | A super-resolution model enhancing image quality via diffusion; notable for its focus on post-processing and aesthetic fidelity. |

#### 🔧 Specialized Models (code, math, medical, embeddings)
| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [llamaindex/OCRia-nano-1](https://huggingface.co/llamaindex/OCRia-nano-1) | llamaindex | 462 | 12,632 | An ultra-lightweight ONNX-based OCR model optimized for PDF and document parsing; ideal for mobile or embedded systems. |
| [inworld/voice-isolator](https://huggingface.co/inworld/voice-isolator) | inworld | 1,088 | 25,148 | A speech enhancement model that isolates voices from noisy backgrounds; increasingly adopted in real-time communication apps. |
| [apple/DepthPro2](https://huggingface.co/apple/DepthPro2) | apple | 1,429 | 0 | Apple’s latest monocular depth estimation model supporting metric depth and video sequences; though not yet downloaded, it signals enterprise-grade computer vision ambitions. |

#### 📦 Fine-tunes & Quantizations (community fine-tunes, GGUF, AWQ)
| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [unsloth/Inkling-2-Mini-GGUF](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF) | unsloth | 1,756 | 3,926,671 | One of the most downloaded GGUF variants of Inkling-2-Mini, praised for speed and MoE efficiency on consumer GPUs. |
| [AtomicChat/Inkling-2-Mini-Uncensored-GGUF](https://huggingface.co/AtomicChat/Inkling-2-Mini-Uncensored-GGUF) | AtomicChat | 1,168 | 1,470,331 | A community-built uncensored GGUF version optimized for open-ended conversation; highlights growing demand for unrestricted local models. |
| [ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF](https://huggingface.co/ISTA-DASLab/Inkling-2-Mini-GSQ-RCO-GGUF) | ISTA-DASLab | 432 | 139,677 | Features mixed-precision GSQ+RCO quantization; represents advanced compression techniques pushing boundaries in model size vs. performance. |
| [nari-labs/Qwen3.8-27B-NariQ-GGUF](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF) | nari-labs | 319 | 43,939 | A compact, quantized version of Qwen3.8-27B with NariQ compression; demonstrates the rise of niche optimization pipelines for specific hardware. |

---

### **Ecosystem Signal**  
The Hugging Face ecosystem in late 2026 shows a decisive pivot toward **local, efficient, and customizable models**. The dominance of **Qwen** and **Inkling-2-Mini** across multiple categories indicates their emergence as foundational platforms—especially in multimodal and conversational AI. Quantization formats like **GGUF** have become the de facto standard for local inference, with hundreds of community fine-tunes now available. This trend underscores a shift from cloud-centric AI to **on-device intelligence**, driven by privacy concerns and hardware limitations. Notably, **uncensored and "heretic" variants** are surging in popularity, suggesting a growing appetite for unfiltered, high-capacity models despite ethical risks. Open-weight models continue to outpace proprietary ones, but companies like Apple, NVIDIA, and Meta are reinforcing their presence through specialized tools (e.g., DepthPro2, Nemotron-Labs-Image). The proliferation of fine-tuned, quantized, and task-specific models reflects a maturing ecosystem where developers prioritize performance, compatibility, and control.

---

### **Worth Exploring**
1. **[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)** – With over 5.5M downloads, this model is the most widely adopted multimodal LLM on HF. Its balance of capability and accessibility makes it ideal for prototyping, production, and research in image-text understanding.
2. **[Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5)** – As the top-downloaded model in the video space, it exemplifies the next frontier in generative content. Perfect for creators exploring AI-powered animation and storytelling.
3. **[unsloth/Inkling-2-Mini-GGUF](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF)** – For developers seeking maximum efficiency on consumer hardware, this GGUF variant delivers near-inference speeds with MoE architecture—ideal for real-time applications.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*