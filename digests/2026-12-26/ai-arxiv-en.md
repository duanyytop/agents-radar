# ArXiv AI Research Digest 2026-12-26

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-26 02:36 UTC

---

---

### **Today's Highlights**  
Recent submissions on ArXiv (2026-12-24) reflect a maturing AI research ecosystem focused on *agent autonomy, real-world reliability, and systematic evaluation*. Key advances include novel frameworks for recursive self-improvement (RSI), such as RSI-Galaxy and RSIBench, which explore how agents can evolve their own execution harnesses. There is growing emphasis on *safe, auditable, and robust agent behavior*, with papers addressing bias in LLM judges, audit starvation under budget constraints, and verifiable reasoning via action-level corrections. In multimodal and code generation domains, benchmarks like MurdokuBench and 3DGameAgentBench introduce rigorous testing of compositional reasoning and dynamic requirement adaptation. Notably, the integration of language-centric causal world models and efficient long-context architectures signals a shift toward more interpretable and scalable AI systems.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Auditing LLM-as-a-Judge Biases in Decision Models](http://arxiv.org/abs/2612.41429v1) | Deng, Xu, Zhao et al. | Reveals that LLM judges exhibit positional, majority, and authority biases in decision-making, undermining fairness in automated systems. This calls for new auditing protocols to detect and correct such biases in high-stakes applications. |
| [Do LLM Reviewers Favor LLM-Rewritten Papers?](http://arxiv.org/abs/2612.41229v1) | Jie Ying | Presents empirical evidence that LLM reviewers may favor papers rewritten by LLMs, even when content is identical. Raises critical concerns about fairness and equity in scientific publishing ecosystems. |
| [Cross-Carrier Composition Attacks: A Novel Attack Surface in Pluggable LLM Agent Harnesses](http://arxiv.org/abs/2612.41397v1) | Deng, Zhang, Wang et al. | Identifies a new security risk in modular LLM agents where third-party components from different carriers interact maliciously. Highlights the need for cross-component validation in open-agent architectures. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure](http://arxiv.org/abs/2612.41435v1) | Mo, Cheng, Ding | Introduces Ramulus, a multi-agent system that autonomously manages long-term research projects—from idea generation to closure—using LLMs to coordinate literature review, hypothesis testing, and proof writing. Demonstrates progress toward AI-driven scientific discovery. |
| [RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](http://arxiv.org/abs/2612.41368v1) | Li, Liu, Jiang et al. | Proposes a framework for recursive self-improvement of agent harnesses, enabling agents to autonomously refine their own planning, memory, and tool-use strategies. Represents a step toward self-sustaining, general-purpose AI agents. |
| [Self-Evolving Agentic Verification of Driving VLAs via Action-Level Prior Corrections](http://arxiv.org/abs/2612.41273v1) | Choi, Kumar BG, Garg et al. | Develops a budgeted agentic verification method for driving vision-language-action models that adaptively selects experiments and uses prior corrections to improve safety and performance. Enables efficient, scalable testing in complex environments. |
| [Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning](http://arxiv.org/abs/2612.41432v1) | Elsayed, Heakl, Shaker et al. | Introduces a novel paradigm where LLMs write algorithmic steps directly into transformer weights, then execute them iteratively. Enables long-horizon reasoning without relying on sequential text generation. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [MurdokuBench: Interactive Multimodal Reasoning with Verifiable Solutions](http://arxiv.org/abs/2612.41301v1) | Yan, Yang, Liu | Presents a benchmark of 1,000 logic puzzles paired with floor plans and written descriptions, requiring agents to reason across modalities and verify solutions through code execution. Sets a new standard for multimodal reasoning evaluation. |
| [3DGameAgentBench: Evaluating Coding Agents under Changing Game Requirements](http://arxiv.org/abs/2612.41291v1) | Xiao, Zhang, Wang et al. | Introduces a dynamic benchmark where users iteratively modify game requirements; tests coding agents’ ability to adapt while preserving prior functionality. Addresses a key gap in evaluating real-world software development agents. |
| [CDLM-Solver: Continuous Diffusion Language Models Can Generate One Thousand Tokens in 16 Steps](http://arxiv.org/abs/2612.41338v1) | Zhang, Luo, Hu et al. | Demonstrates that continuous diffusion language models can generate long texts (1k tokens) in just 16 inference steps via probability-flow ODE solvers. Offers a path to highly parallel, low-latency text generation. |
| [HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models](http://arxiv.org/abs/2612.41283v1) | Qiu, Zhong, Gu et al. | Proposes HyLin, a hybrid attention mechanism that dynamically balances full and sparse attention across modalities, reducing quadratic complexity while maintaining performance on long sequences. A major leap for scalable multimodal models. |
| [DuetQ: Jointly Optimizing Codebooks and Assignments for Low-Bit Post-Training Quantization](http://arxiv.org/abs/2612.41241v1) | Gu, Yang, Wang et al. | Introduces DuetQ, a joint optimization framework for post-training quantization that improves model fidelity at ultra-low bit widths (e.g., 2–4 bits). Enables deployment of LLMs on edge devices with minimal quality loss. |

#### 📊 Applications (domain-specific, multimodal, code generation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Learning to Trade Efficiently with Financial World Models](http://arxiv.org/abs/2612.41421v1) | Merchant, Levy, Balestriero | Shows that learning predictive world models outperforms direct policy learning in financial markets under fixed compute budgets. Highlights the value of modeling uncertainty before decision-making. |
| [At the Edge of Medical Understanding: Benchmark for Prediction and Insight Generation on Anomalous Cases](http://arxiv.org/abs/2612.41423v1) | Littor, Naik, Horvitz et al. | Introduces a benchmark using real clinical case reports to train AI models to detect and interpret rare medical anomalies. Promotes AI systems that expand medical knowledge rather than just replicate it. |
| [eCREAM-medCorpus-v1.1, a freely accessible dataset of 9.3 million clinical notes from emergency departments of five Italian hospitals](http://arxiv.org/abs/2612.41323v1) | Ferrazzi, Calderaro, Campana et al. | Releases a large-scale, de-identified dataset of emergency department notes—critical for training and validating clinical NLP systems while respecting privacy. A major resource for healthcare AI research. |
| [Scalable Deterministic and Agentic Investigation of FAERS Pharmacovigilance Safety Signals in Hematologic Cancers](http://arxiv.org/abs/2612.41316v1) | Sholehrasa, Xu, Raza et al. | Combines deterministic signal detection with agentic investigation to scale pharmacovigilance in hematologic cancers. Enables rapid, reliable identification of drug-event associations from massive FAERS data. |
| [Waterproof River: An AI Tutor for Waterproof](http://arxiv.org/abs/2612.41392v1) | Arends, Otte, Pujanek et al. | Describes an LLM-based tutor that supports students in writing formal proofs in controlled natural language. Bridges the gap between education and AI-assisted learning in logic and mathematics. |

---

### **Research Trend Signal**  
A clear trend emerging from today’s submissions is the **transition from isolated AI capabilities to integrated, self-sustaining agent systems**. Researchers are no longer focusing solely on model accuracy or generation quality but are instead designing *end-to-end agent pipelines* that handle long-horizon tasks with dynamic inputs, evolving goals, and safety constraints. The rise of recursive self-improvement (RSI) frameworks like RSI-Galaxy and RSIBench indicates a growing interest in *autonomous agent evolution*, where the agent’s own “harness” — its planning, memory, and tool-use logic — becomes the target of improvement. Simultaneously, there’s a strong push toward *verifiability and accountability*: benchmarks like MurdokuBench and 3DGameAgentBench emphasize compositional reasoning and dynamic requirement changes, while papers on audit starvation and LLM judge bias highlight systemic risks in oversight. Efficiency remains central, with innovations in attention mechanisms (HyLin), quantization (DuetQ), and diffusion generation (CDLM-Solver) enabling scalable deployment. These developments collectively point to a future where AI agents are not just tools, but collaborative, adaptive, and auditable partners in complex real-world domains.

---

### **Worth Deep Reading**  
1. **[RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents](http://arxiv.org/abs/2612.41368v1)**  
   *Why*: This paper tackles one of the most pressing challenges in agent AI — the fragility of long-horizon task execution due to suboptimal harness design. By proposing a framework for internalizing and evolving the agent’s own scaffolding, it lays the groundwork for truly autonomous, self-improving systems. Its implications extend beyond robotics to scientific discovery, software engineering, and personalized AI assistants.

2. **[MurdokuBench: Interactive Multimodal Reasoning with Verifiable Solutions](http://arxiv.org/abs/2612.41301v1)**  
   *Why*: As multimodal agents become more prevalent in professional settings, robust evaluation is essential. MurdokuBench sets a new gold standard by combining spatial and textual reasoning with executable verification. It forces agents to not only solve puzzles but also *prove* their solutions — a critical step toward trustworthy AI in law, architecture, and urban planning.

3. **[Auditing LLM-as-a-Judge Biases in Decision Models](http://arxiv.org/abs/2612.41429v1)**  
   *Why*: This work uncovers a subtle but dangerous flaw in AI governance: LLM judges may systematically favor certain answer types or positions. Given the increasing use of LLMs in peer review, hiring, and legal decisions, this finding demands immediate attention. It underscores the need for transparency and bias auditing in *all* AI evaluative systems, not just generative ones.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*