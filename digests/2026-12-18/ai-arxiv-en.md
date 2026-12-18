# ArXiv AI Research Digest 2026-12-18

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-18 01:42 UTC

---

---

### **Today's Highlights**  
Recent AI research on ArXiv (2026-12-18) reveals a strong momentum in *agent-centric systems*, particularly in robotics, multimodal reasoning, and self-improving AI. A notable shift is toward *embodied intelligence*—where agents learn through interaction and memory, as seen in late-bound manipulation and articulated memory for vision-language tasks. Parallel advances in *language model evaluation* highlight growing concern over alignment, safety, and citation grounding, with new benchmarks like SPAL-EU and ViOMuRe pushing the boundaries of multilingual and medical QA rigor. Additionally, foundational work in *representation learning*—from latent semantics in VAEs to geometric constraints in 3D molecular alignment—underscores a deeper focus on interpretability, structure, and mathematical soundness in AI models.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Are we aligned yet?](http://arxiv.org/abs/2612.27075v1) | Shiyun Dong et al. | Finds strong correlation between LLM activation patterns and human neural responses, suggesting computational similarity between brains and models—raising implications for alignment and cognitive modeling. |
| [Do Language Models Cite What They Say?](http://arxiv.org/abs/2612.27085v1) | Dai Ba Nguyen et al. | Introduces ViOMuRe, the first Vietnamese benchmark for citation-grounded QA, exposing risks of hallucinated or unsupported claims in LLM outputs. |
| [SPAL-EU: Measuring Multilingual Alignment](http://arxiv.org/abs/2612.27083v1) | Avyav Kumar Singh et al. | Presents a minimal-pair benchmark across 12 European languages to detect over-refusal and under-refusal in LLM safety evaluations, enabling fine-grained cross-lingual alignment analysis. |
| [Conformal Prediction Under Calibration Data Leakage](http://arxiv.org/abs/2612.27189v1) | Renjitha Kulavil et al. | Reveals that calibration data leakage undermines conformal prediction reliability in language models, calling for stricter data hygiene in uncertainty quantification. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [MOSAIC: Benchmarking Late-Bound Robotic Manipulation](http://arxiv.org/abs/2612.27226v1) | Tingyi Yang et al. | Proposes a new paradigm where robots collect experience before task instructions arrive, challenging traditional perception-action loops and enabling adaptive planning. |
| [CARI: Chain-Aware Recursive Induction](http://arxiv.org/abs/2612.27114v1) | Chengtai Li et al. | Introduces CAVR, a benchmark requiring multi-step rule propagation in visual reasoning, moving beyond superficial pattern matching to test true logical coherence. |
| [Act to See: Evolving Articulated Memory](http://arxiv.org/abs/2612.27082v1) | Yifeng Liu et al. | Develops an articulated memory system that updates kinematic knowledge during robot interactions, crucial for long-term manipulation planning. |
| [Lyncia-o1: Learning Multi-Session Counseling](http://arxiv.org/abs/2612.27068v1) | Shihao Xu et al. | Advances interactive RL for multi-session therapy, enabling agents to adapt interventions based on client feedback across sessions. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Sampling a Language Model by Perturbing Its Weights](http://arxiv.org/abs/2612.27227v1) | Akshat Gupta et al. | Introduces weight-space sampling—a novel method to generate diverse outputs by perturbing model weights, bypassing token-level randomness and offering new control over generation. |
| [PathMark: Structured Encoding for Multi-Bit LLM Watermarking](http://arxiv.org/abs/2612.27116v1) | Yupeng Qiu et al. | Proposes a two-stage decoding framework that enables robust recovery of multi-bit watermarks even with single-bit errors, critical for source attribution in LLM outputs. |
| [ExpertFetch: Predictive Prefetching for LLMs](http://arxiv.org/abs/2612.27039v1) | Abhishek Tyagi et al. | Solves MoE inference bottlenecks via predictive prefetching and deterministic caching, significantly improving throughput without altering model architecture. |
| [Fast 4D Image Registration with Time-Conditioned INRs](http://arxiv.org/abs/2612.27099v1) | Davis Marc Vigneault et al. | Accelerates 4D medical image registration using lightweight time-conditioned implicit neural representations, reducing optimization time and memory footprint. |
| [Search-and-Learn Faster by Rerooting Levin Tree Search](http://arxiv.org/abs/2612.27053v1) | Laurent Orseau et al. | Enhances Levin Tree Search by rerooting, dramatically improving search efficiency in combinatorial domains like Rubik’s Cube and Sokoban. |

#### 📊 Applications (domain-specific, multimodal, code generation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [BrainTRACE v2: Benchmarking VLMs on Longitudinal Brain MRI](http://arxiv.org/abs/2612.27086v1) | Qizhen Lan et al. | Creates a longitudinal, multi-disease benchmark for vision-language models in neuroimaging, addressing limitations of static slice-based evaluations. |
| [TrialCopilot: Agentic AI for Target Trial Emulation](http://arxiv.org/abs/2612.27064v1) | Jonas Schröder et al. | Builds an autonomous agent that constructs rigorous trial emulations from real-world data, accelerating evidence generation in clinical decision-making. |
| [NIFTSy: Private Tabular Synthesis with Text Generation](http://arxiv.org/abs/2612.27110v1) | Gabriel Díaz Ramos et al. | Combines private tabular synthesis with context-aware LLM-generated text, enabling privacy-preserving, high-fidelity data sharing for healthcare and finance. |
| [Skydive Duo: Differentiable Latent Harness for Multimodality](http://arxiv.org/abs/2612.27098v1) | Qize Yu et al. | Proposes a differentiable framework to bridge modalities without forcing raw alignment, preserving LLM intelligence while enabling full-duplex speech and vision integration. |

---

### **Research Trend Signal**  
The latest ArXiv submissions signal a maturing focus on *embodied, interactive, and accountable AI*. A clear trend is the rise of *agentic systems* that operate in dynamic environments—whether robotic manipulators collecting experience before task arrival (MOSAIC), or counseling agents adapting across sessions (Lyncia-o1). These models are increasingly coupled with *structured memory* and *evolving representation*, moving beyond static embeddings. Simultaneously, there is growing emphasis on *trustworthiness*: benchmarks like SPAL-EU and ViOMuRe target safety and alignment at a granular level, while tools like PCBUnit and ExpertFetch address hardware and inference reliability. In parallel, foundational advances in representation learning—such as latent geometry in SO(3) rotations or weight-space sampling—reflect a deeper push toward mathematically principled, interpretable models. This convergence suggests a shift from pure performance gains to *robust, responsible, and explainable AI systems* capable of sustained interaction in complex, real-world settings.

---

### **Worth Deep Reading**
1. **[Reckless Self-Improvement: Measuring If AIs Can Be Trusted With AI Development](http://arxiv.org/abs/2612.27214v1)**  
   *Why*: This paper confronts one of the most existential questions in AI safety—can recursive self-improvement be safely managed? It introduces a measurable framework to assess whether AIs can be trusted to design future AIs, making it essential reading for researchers in AI governance and long-term risk mitigation.

2. **[Sampling a Language Model by Perturbing Its Weights](http://arxiv.org/abs/2612.27227v1)**  
   *Why*: A paradigm-shifting idea—sampling not in token space but in weight space—opens new avenues for controllable, diverse generation. This could redefine how we think about LLM output diversity and prompt engineering, with implications for creative AI, adversarial testing, and model introspection.

3. **[CARI: Chain-Aware Recursive Induction](http://arxiv.org/abs/2612.27114v1)**  
   *Why*: By introducing CAVR, this work moves visual reasoning beyond isolated tasks into coherent, interdependent chains of logic. The benchmark forces models to reason through dependencies, directly addressing the "pattern-matching" weakness of current AVRs and setting a new standard for evaluating true reasoning capability.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*