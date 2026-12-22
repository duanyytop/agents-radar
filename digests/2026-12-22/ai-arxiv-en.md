# ArXiv AI Research Digest 2026-12-22

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-22 06:04 UTC

---

**ArXiv AI Research Digest — December 22, 2026**

---

### **Today's Highlights**

Recent submissions highlight a growing focus on *trustworthy and accountable AI*, particularly in high-stakes domains like healthcare, transportation, and financial systems. Breakthroughs in *reasoning robustness* (e.g., FisherQuant for trajectory-sensitive quantization) and *evaluation rigor* (e.g., FrontierSpatial for spatial reasoning, Hidden Positives in code benchmarks) signal a maturing field moving beyond raw performance toward reliability and interpretability. Notably, new frameworks like PAVER and POISE introduce scalable solutions for multi-LLM consensus and latent influence modeling, while hardware-aware design (MxGemmini) and safety-driven architecture search underscore the push for deployable, efficient AI systems.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality](http://arxiv.org/abs/2612.33656v1) | Ivanova, Kadulin, Babaev et al. | The paper reveals that standard code retrieval benchmarks mislabel valid alternative implementations as negatives, artificially lowering model performance. This systemic flaw undermines fair comparison and calls for re-evaluation of benchmark design. |
| [Beyond Correctness: Measuring Reasoning Diversity in Large Language Models](http://arxiv.org/abs/2612.33618v1) | Mondshine, Amos, Ein-Dor et al. | It proposes metrics to assess not just whether models solve problems correctly, but also the diversity of their reasoning paths—critical for evaluating true cognitive flexibility. |
| [Score-Stratified Risk Control for Large Language Models under Distribution Shift](http://arxiv.org/abs/2612.33482v1) | Ye, Wang, Cheng et al. | This work addresses a critical gap: risk guarantees in selective prediction can fail under distribution shift despite stable uncertainty scores. It introduces a stratified approach to maintain safety in real-world deployment. |
| [Can language models forecast inductively?](http://arxiv.org/abs/2612.33534v1) | d'Aliberti, Mok, Sieck et al. | The study investigates whether LLMs can perform inductive forecasting in data-sparse domains like geopolitics, identifying challenges in generalizing from sparse evidence and contextual knowledge. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Videopus: Parallel Multimodal Evidence Seeking for Long-Horizon Video Understanding](http://arxiv.org/abs/2612.33620v1) | Fang, Qie, Yin et al. | Introduces a parallel agentic framework for video understanding that searches for evidence across long timelines without sequential reprocessing, enabling faster, more coherent narrative inference. |
| [Embodied Hygiene Inspection: Zero-Shot Mobile Swabbing in Poultry Processing Facilities with Vision-Language Foundation Models](http://arxiv.org/abs/2612.33665v1) | Pallerla, Paudel, Wang | Presents a mobile robot using VLMs for zero-shot surface hygiene assessment in poultry plants, reducing human labor and improving consistency in sanitation monitoring. |
| [Plan Length Is Not Difficulty: Matched Planning Tasks and Weisfeiler-Leman Limits for Learned Heuristics](http://arxiv.org/abs/2612.33608v1) | Khandelwal, Sheth | Proposes Trident, a task generator that disentangles plan length, search complexity, and heuristic expressiveness—crucial for fair evaluation of planning algorithms. |
| [Learning to Decompose and Act: Landmark-Based Manager–Worker Policies for Generalized Planning at Scale](http://arxiv.org/abs/2612.33585v1) | Aichmüller, Geffner | Develops scalable, zero-shot generalized planning via landmark-based decomposition, enabling policies trained on small tasks to generalize to much larger instances. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Encode, Mix, then Read: An Adapted Token-Pruning Strategy for Encoder-Free Omnimodal LLMs](http://arxiv.org/abs/2612.33695v1) | Malard, Olvera, Seetharaman et al. | Proposes a novel token-pruning strategy for encoder-free multimodal models, enabling efficient processing of long audio-visual sequences by mixing representations before reading. |
| [Operator-Norm Robust LASSO: A Precise Analysis and an AMP-style Algorithm](http://arxiv.org/abs/2612.33678v1) | Malik, Hassibi | Offers a precise analysis of robust regression under sensing matrix uncertainty and introduces an AMP-style algorithm for improved sparse recovery in noisy, perturbed settings. |
| [Deep Graph Coarsening: Learning to Contract Edges](http://arxiv.org/abs/2612.33658v1) | Marsch, Bergmeister, Jegelka | Presents a learnable graph coarsening method that contracts edges based on structural importance, preserving spectral properties crucial for downstream GNN tasks. |
| [POISE: Approximate Inference in Latent Structure Influence Models via Backward Message Products](http://arxiv.org/abs/2612.33551v1) | Karimi | Introduces POISE, a closed-form approximation for LSIMs using product-form backward messages, enabling faster inference than traditional additive recursions. |
| [FisherQuant: Trajectory-Sensitive Low-Bit Quantization for Reasoning Models](http://arxiv.org/abs/2612.33476v1) | Lin, Wang, Yan | Addresses the collapse of long chains of thought under low-bit quantization by introducing trajectory-sensitive quantization that preserves decision-critical weights. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [IZ-TSP100: An Offline Dataset for Traffic Signal Control with Bus Priority at 100 IntersectionZoo Intersections](http://arxiv.org/abs/2612.33673v1) | Adam, Horn, Gowda et al. | Introduces IZ-TSP100, a large-scale offline dataset for traffic control research, enabling reproducible evaluation of bus-priority policies using reconstructed vehicle-level observations. |
| [CineDirector: Grounding Narrative Progression in Observation for Multi-Shot Video Generation](http://arxiv.org/abs/2612.33548v1) | Li, Du, Chen et al. | Enables consistent story progression across video shots by grounding event states and transitions in observed visual cues, addressing a key challenge in cinematic video generation. |
| [GeneralMark: Residual-Guided Temporal Representation Learning for Generalized Audio Watermark Attribution](http://arxiv.org/abs/2612.33448v1) | Yong, Tew, Leong et al. | Proposes a method to identify unknown watermarking schemes from residual patterns in audio, enabling provenance tracking even when the embedding method is unknown. |
| [DP-Diffuse: Differentially Private Inference for Masked Diffusion Language Models](http://arxiv.org/abs/2612.33609v1) | Thareja, Wu, Vepakomma et al. | Provides a privacy-preserving inference mechanism for masked diffusion models by combining local paraphrasing with differential privacy, protecting sensitive content without utility loss. |

---

### **Research Trend Signal**

The latest ArXiv submissions reveal a clear pivot toward *practical trustworthiness and system-level integration*. Researchers are no longer solely optimizing for accuracy or speed—they are increasingly concerned with *robustness under real-world conditions*: distribution shifts (Score-Stratified Risk), model hallucinations (How Reliable Are LLMs on Arabic Content?), and evaluation bias (Hidden Positives). There’s a strong emphasis on *interpretable and verifiable AI*, seen in frameworks like EquiCert for audit-trail integrity and Assurance-Driven Decomposition for human-in-the-loop systems. Simultaneously, multimodal agents are evolving beyond perception into *coherent action planning* (Videopus, Embodied Hygiene Inspection), supported by new architectural designs (MxGemmini, Encode-Mix-Read) and efficient inference methods (FisherQuant, POISE). The convergence of theoretical advances (e.g., operator-norm robustness, Weisfeiler-Leman limits) with domain-specific datasets (IZ-TSP100, CineDirector) signals maturity in both methodology and application.

---

### **Worth Deep Reading**

1. **[Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality](http://arxiv.org/abs/2612.33656v1)**  
   *Why*: This paper exposes a foundational flaw in how we evaluate code intelligence systems—one that affects nearly all recent benchmarks. Its findings demand a rethinking of comparative studies and could reshape future research priorities in code LLMs.

2. **[FisherQuant: Trajectory-Sensitive Low-Bit Quantization for Reasoning Models](http://arxiv.org/abs/2612.33476v1)**  
   *Why*: As reasoning models become central to AI agents, their deployment constraints grow acute. FisherQuant offers a principled solution to the "chain collapse" problem during quantization—a major hurdle for edge and real-time applications.

3. **[Videopus: Parallel Multimodal Evidence Seeking for Long-Horizon Video Understanding](http://arxiv.org/abs/2612.33620v1)**  
   *Why*: This work tackles one of the most persistent bottlenecks in agentic video understanding: sequential, redundant processing. Its parallel evidence-seeking paradigm could become a blueprint for next-generation video agents.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*