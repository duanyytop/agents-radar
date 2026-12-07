# Hugging Face Trending Models Weekly 2026-12-07

> Source: [Hugging Face Hub](https://huggingface.co/) | 30 models | Generated: 2026-12-07 03:46 UTC

---

---

### **Today's Highlights**

The Hugging Face ecosystem continues to see explosive growth in multimodal and quantized models, with **Qwen4-35B-A3B** variants dominating the charts. Notably, **Lightricks/LTX-2.5** stands out as a top performer in video generation, amassing over 14K likes and 3.1M downloads—evidence of rising demand for text-to-video capabilities. The surge in GGUF-quantized versions of Qwen and Ergo models reflects strong community-driven optimization for local inference. Meanwhile, uncensored and abliterated fine-tunes are gaining traction, signaling growing interest in unrestricted model access despite ethical considerations.

---

### **Trending Models**

#### 🧠 Language Models (LLMs, chat models, instruction-tuned)

| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | Qwen | 21,084 | 4,305,162 | A highly popular instruction-tuned LLM based on Qwen3.5 architecture, widely used for conversational AI due to its balanced performance and open weights. |
| [Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo) | Amazon-FMR | 2,497 | 22,534 | A robust text-generation model optimized for conversational use, part of Amazon’s emerging open-weight LLM portfolio. |

#### 🎨 Multimodal & Generation (image, video, audio, text-to-X)

| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | Lightricks | 14,487 | 3,151,674 | A breakthrough text-to-video model leveraging diffusion single-file architecture; one of the fastest-growing models on HF, ideal for creators. |
| [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) | Qwen | 5,910 | 102,783 | A flagship multimodal model supporting image-text-to-text tasks, praised for its MoE architecture and real-world reasoning capabilities. |
| [thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | thinkingmachines | 4,030 | 350,195 | A lightweight yet powerful multimodal agent trained for interactive image understanding and conversational responses. |
| [baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) | baidu | 2,500 | 25,432 | An advanced vision-language model built on DeepSeek-VL v2, excelling at SVG rendering and vector-based image interpretation. |
| [kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | kandinskylab | 1,147 | 10,023 | A high-fidelity image super-resolution model that enhances low-res visuals using diffusion-based refinement. |

#### 🔧 Specialized Models (code, math, medical, embeddings)

| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | google | 637 | 14,517 | A biology-specialized text generator built on Gemma4, tailored for cell-level genomic and cellular data analysis. |
| [google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it) | google | 468 | 5,446 | A multimodal medical model combining imaging and text understanding for clinical report generation and diagnosis support. |
| [mistralai/Mistral-Multimodal-Embed-1B](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B) | mistralai | 715 | 7,498 | A compact multimodal embedding model enabling efficient video-text retrieval and cross-modal search. |

#### 📦 Fine-tunes & Quantizations (community fine-tunes, GGUF, AWQ)

| Model | Author | Likes | Downloads | Summary |
| :--- | :--- | ---: | ---: | :--- |
| [unsloth/Qwen4-35B-A3B-GGUF](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF) | unsloth | 2,157 | 11,246,009 | The most downloaded GGUF version of Qwen4-35B-A3B, optimized for fast local inference via llama.cpp. |
| [AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF) | AtomicChat | 1,113 | 1,876,298 | A widely adopted uncensored GGUF variant enabling unrestricted local deployment of Qwen4. |
| [prism-ml/Ternary-Bonsai-2.5-27B-GGUF](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF) | prism-ml | 1,329 | 1,163,594 | A groundbreaking 2-bit quantized LLM using ternary compression, enabling near-ideal efficiency on consumer hardware. |
| [orcarouter/Qwen4-35B-A3B-abliterated-GGUF](https://huggingface.co/orcarouter/Qwen4-35B-A3B-abliterated-GGUF) | orcarouter | 731 | 228,587 | A heavily modified GGUF version focused on bypassing safety filters, attracting developers seeking full control. |
| [SC117/Qwen4-35B-A3B-abliterated-UD-GGUF](https://huggingface.co/SC117/Qwen4-35B-A3B-abliterated-UD-GGUF) | SC117 | 252 | 777,324 | A highly sought-after uncensored, quantized variant with U-D (ultra-dense) tuning for maximum local performance. |

---

### **Ecosystem Signal**

The Hugging Face ecosystem in late 2026 reveals a clear shift toward **open-weight, locally deployable models**, particularly around the **Qwen** and **Ergo** families. Qwen variants dominate both popularity and download metrics, with multiple GGUF and uncensored fine-tunes driving grassroots adoption. The rise of **GGUF quantization**—especially via llama.cpp—is evident in the massive download counts of models like `unsloth/Qwen4-35B-A3B-GGUF` and `prism-ml/Ternary-Bonsai-2.5-27B-GGUF`, indicating strong demand for efficient, low-resource inference. Meanwhile, **uncensored and abliterated fine-tunes** reflect a growing community desire for unfiltered AI access, despite ethical risks. In generative AI, **text-to-video** is emerging as a dominant frontier, led by LTX-2.5’s unprecedented adoption. Specialized models in **biomedicine** and **multimodal embeddings** also show steady growth, underscoring the maturation of domain-specific AI.

---

### **Worth Exploring**

1. **[Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5)** – With over 3 million downloads and 14K likes, this model represents the cutting edge of accessible, high-quality text-to-video generation. Ideal for content creators and researchers exploring generative video pipelines.

2. **[prism-ml/Ternary-Bonsai-2.5-27B-GGUF](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF)** – A 2-bit quantized LLM pushing the boundaries of model efficiency. Its 1.1M+ downloads highlight a pivotal trend: ultra-lightweight models for edge deployment.

3. **[Qwen/Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)** – The most popular Qwen model to date, with 4.3M downloads. It serves as a benchmark for open-source multimodal reasoning and is a must-try for developers building generalist agents.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*