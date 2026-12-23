# ArXiv AI Research Digest 2026-12-23

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-23 02:52 UTC

---

---

### **Today's Highlights**  
Recent submissions on arXiv highlight a surge in research focused on *agent safety, robustness, and real-world deployment*. Notably, multiple papers address adversarial vulnerabilities in LLM agents—especially through prompt injection and voice-based red-teaming—underscoring growing concerns about trustworthiness in deployed systems. Advances in *multi-agent reasoning*, *structured decision-making*, and *efficient inference* are converging to enable more autonomous, auditable, and scalable AI agents. A strong theme of *efficiency-aware design* emerges across architectures (e.g., KV cache compression), training (e.g., test-time scaling), and hardware integration (e.g., kernel optimization). Additionally, new benchmarks like *SpeechDecisionBench* and *MedPreceptor* reflect a shift toward evaluating AI not just for accuracy, but for *actionable, context-sensitive performance* in high-stakes domains.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [LEAH: Jointly Training LLM Agents to Act and Revise Their Harness](http://arxiv.org/abs/2612.36154v1) | Peng et al. | LEAH trains LLM agents to dynamically revise their own harnesses during execution, enabling adaptive interaction with tools and environments. This improves task resilience and reduces reliance on static, pre-defined structures. |
| [Bayesian Active Ranking from Pairwise Comparisons: A Unified Framework for LLM Leaderboards](http://arxiv.org/abs/2612.36136v1) | He et al. | The paper proposes a Bayesian framework that efficiently updates LLM rankings using human judgments while quantifying uncertainty and revising reliability over time. This enables live, adaptive leaderboards with minimal human effort. |
| [MedPreceptor: Decoupled Process Supervision for Active Clinical Inquiry](http://arxiv.org/abs/2612.36143v1) | Wu et al. | MedPreceptor introduces a process supervision mechanism that decouples clinical reasoning from model fine-tuning, allowing better diagnosis tracking and preventing premature conclusions in multi-turn consultations. |
| [HILT: Hazard-Informed Localized Teaching for Safer Language Models](http://arxiv.org/abs/2612.35995v1) | Wei et al. | HILT uses hazard signals to guide targeted safety training, identifying unsafe behaviors early and improving corrective learning without sacrificing task performance. This enhances safety in tool-using agents. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [TAGGRAPH v2: Hierarchical 5W Filtering for Auditable Agent Memory Retrieval](http://arxiv.org/abs/2612.36145v1) | Chen et al. | TAGGRAPH v2 enables precise, auditable retrieval from long agent histories by indexing interactions with grounded hierarchical metadata (Who, What, When, Where, Why). This supports transparent, context-aware decision-making. |
| [The Winner Effect in LLM Multi-Agent Systems](http://arxiv.org/abs/2612.36104v1) | Li et al. | This study reveals that past success biases future outcomes in LLM multi-agent systems, creating self-reinforcing hierarchies. It warns of emergent social dynamics that may undermine fairness and robustness. |
| [Neuro-Symbolic LLM Agents for Social Deduction Games: Belief Tracking under Deception](http://arxiv.org/abs/2612.36094v1) | Zhang et al. | The authors present a neuro-symbolic agent capable of planning under deception by maintaining dynamic belief states over hidden roles. This advances strategic reasoning in adversarial social settings. |
| [MicroAgent: Agentic Learning for Microstructure Quantification from Diffusion MRI](http://arxiv.org/abs/2612.36086v1) | Zheng et al. | MicroAgent is a physics-informed agentic framework that autonomously optimizes data representation and training for microstructure quantification in diffusion MRI. It demonstrates how agents can improve scientific discovery. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [CoverPipe: A New Communication Protocol for Low-Bandwidth Pipeline Parallelism](http://arxiv.org/abs/2612.36109v1) | Jung et al. | CoverPipe reduces inter-stage communication overhead in pipeline-parallel LLM training via extreme compression and efficient routing. It enables scalable training on bandwidth-constrained networks. |
| [BridgeChain: Online Bridge-Evidence Recovery for Constant-Budget KV Cache Compression](http://arxiv.org/abs/2612.36074v1) | Cui et al. | BridgeChain recovers lost bridge evidence during KV cache compression by leveraging online, query-aware reconstruction. This preserves multi-hop reasoning fidelity without increasing memory cost. |
| [Self-Persisting Prompt Injection and Suffix-Cache Staleness in Context Language Models](http://arxiv.org/abs/2612.36131v1) | Politis & Pappas | This paper exposes a critical vulnerability: prompt edits in CLMs can persist malicious injections due to suffix cache reuse. It highlights the need for secure, stateful prompt management. |
| [Agentic Optimization for Hardware-Aware LLM Compression](http://arxiv.org/abs/2612.36110v1) | Huang et al. | The paper presents an agentic system that automatically selects optimal compression policies (quantization, sparsity, KV representations) based on hardware and workload constraints. This enables end-to-end model optimization. |

#### 📊 Applications (domain-specific, multimodal, code generation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [VE-Coder: Harnessing Coding Agents for Video Editing](http://arxiv.org/abs/2612.36125v1) | Zhang et al. | VE-Coder integrates a general-purpose coding agent into a video-editing workflow, enabling instruction-driven changes while preserving temporal consistency and source content. This opens new pathways for automated video production. |
| [SpeechDecisionBench: Evaluating Structured Decisions from Speech](http://arxiv.org/abs/2612.36113v1) | Liu et al. | SpeechDecisionBench evaluates speech systems not just on recognition, but on the quality of downstream decisions they make. It fills a critical gap in benchmarking real-world interactive AI. |
| [Within-Day Movement of Wildfire Ignition Risk: A Forecast-Driven Detection and Intensity Framework](http://arxiv.org/abs/2612.36067v1) | Esparza & Mostafavi | The paper develops a forecast-driven model that captures diurnal variations in wildfire ignition risk, enabling more precise, hour-by-hour resource allocation for emergency response. |
| [NILES: A Circuit Language for Foundation Models in Generative Physical Design](http://arxiv.org/abs/2612.36133v1) | Hassibi et al. | NILES encodes physical circuits as aligned token sequences, enabling foundation models to generate and reason about circuit designs. It offers a new paradigm for generative engineering. |

---

### **Research Trend Signal**  
A dominant trend emerging from today’s submissions is the **transition from isolated model capabilities to integrated, accountable, and adaptive agent ecosystems**. Research is increasingly focused on *real-world operationalization*: how models interact with environments, maintain auditability (via TAGGRAPH v2, HILT), and handle adversarial threats (CK-Red, Self-Persisting Prompt Injection). There’s also a strong emphasis on *efficiency at scale*, with innovations in KV caching (BridgeChain), pipeline communication (CoverPipe), and hardware-aware compression (Agentic Optimization). Crucially, the rise of *structured evaluation frameworks*—such as SpeechDecisionBench and Bayesian ranking—signals a maturing field moving beyond accuracy metrics toward assessing *actionable, reliable behavior*. The convergence of neuroscience-inspired architectures (CR-CBM), formal verification (Efficient Prover-Estimator Debate), and domain-specific agent design (MedPreceptor, MicroAgent) indicates a shift toward trustworthy, explainable, and purpose-driven AI systems.

---

### **Worth Deep Reading**
1. **[LEAH: Jointly Training LLM Agents to Act and Revise Their Harness](http://arxiv.org/abs/2612.36154v1)** – This paper redefines agent architecture by treating the harness as a learnable, dynamic component. Its implications for autonomous adaptation and tool use are profound, offering a blueprint for next-generation intelligent agents.

2. **[Self-Persisting Prompt Injection and Suffix-Cache Staleness in Context Language Models](http://arxiv.org/abs/2612.36131v1)** – A critical security insight: even safe-looking prompt edits can propagate malicious behavior via cached states. This paper uncovers a fundamental flaw in modern LLM inference, making it essential reading for any system deploying real-time prompt editing.

3. **[SpeechDecisionBench: Evaluating Structured Decisions from Speech](http://arxiv.org/abs/2612.36113v1)** – As voice agents move beyond transcription to action, this benchmark sets a new standard for evaluating real-world decision-making. It’s a must-read for researchers building AI assistants in customer service, healthcare, or emergency response.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*