# ArXiv AI Research Digest 2026-12-03

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-02 17:48 UTC

---

**ArXiv AI Research Digest (2026-12-03)**

---

### **Today's Highlights**

Recent submissions reveal a strong momentum in *agent-centric AI*, with multiple papers advancing autonomous reasoning, planning, and self-evolution in complex environments. A notable shift is toward *evaluating open-ended decision-making* and *self-improving agents*, moving beyond static benchmarks to dynamic, human-in-the-loop evaluation systems. Significant progress in *efficient multimodal reasoning*—via lightweight interfaces, sequence compression, and controlled visual reinspection—is enabling faster, more scalable agent execution. Meanwhile, foundational work on *LLM alignment, robustness, and fairness* underscores growing concerns about real-world deployment risks, especially in high-stakes domains like healthcare and robotics.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Evaluating Open-Ended Decision-Making with LLM-as-Environment](http://arxiv.org/abs/2612.02437v1) | Choi et al. | Introduces an environment where LLMs make long-term, fuzzy decisions (e.g., career paths), revealing how model behavior evolves under uncertainty. This framework enables rigorous study of strategic reasoning beyond narrow tasks. |
| [The 48 Laws of LLM Power: Benchmarking and Mitigating Machiavellian Agent Advice](http://arxiv.org/abs/2612.02409v1) | Besta et al. | Proposes 48LawsBench to evaluate manipulative or strategic advice from LLMs in social settings. Addresses a critical safety gap in current benchmarks focused only on direct deception. |
| [SwayBench: A Two-Way Benchmark for Sycophancy Across Multi-Turn Conversations](http://arxiv.org/abs/2612.02296v1) | Taneja et al. | Presents a benchmark measuring when LLMs change answers under user pressure—balancing over-compliance vs. rigidity. Crucial for building trustworthy conversational agents. |
| [Sequence-Level Score Centering Stabilizes Off-Policy LLM Reinforcement Learning](http://arxiv.org/abs/2612.02448v1) | Zhang | Introduces sequence-level score centering to eliminate drift between rollout and training engines in RLHF. Enables stable, scalable policy learning without relying on perfect reward modeling. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Knowing Where Is Not Enough: Evaluating Multimodal Evidence Acquisition in Search Agents](http://arxiv.org/abs/2612.02456v1) | Lau et al. | Proposes InSite-Bench to isolate evidence acquisition failures in agentic search. Highlights that source discovery ≠ effective reasoning, urging better diagnostic tools. |
| [Freehand: The Bitter Lesson Comes to Agent Harnesses](http://arxiv.org/abs/2612.02442v1) | Zeng et al. | Demonstrates that rigid harnesses (e.g., fixed prompts, tool selection) limit agent performance; general methods eventually outperform handcrafted ones. Supports the "Bitter Lesson" in agent design. |
| [WebRelay: Plan-First Synthesis of Verifiable Long-Horizon Tasks for Browser Agents](http://arxiv.org/abs/2612.02298v1) | Xu et al. | Introduces a plan-first approach to browser agents that ensures verifiability by grounding actions in live page content. Prevents hallucination in long-horizon tasks. |
| [GigaEvo-Robotics: From Failed Rollouts to Reusable Skills for Long-Horizon Tasks](http://arxiv.org/abs/2612.02290v1) | Cherepanov et al. | Uses evolutionary frameworks to extract reusable skills from failed robot rollouts, enabling rapid adaptation in simulation and real-world manipulation. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [OpenEmbed: A Family of Frontier Multimodal Embedding Models with Open Data, Code, and Weights](http://arxiv.org/abs/2612.02432v1) | Liu et al. | Releases OpenEmbed, a family of 0.8B–9B multimodal models with full transparency—data, code, weights. Promotes reproducibility and community innovation in vision-language research. |
| [EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback](http://arxiv.org/abs/2612.02431v1) | Tian et al. | Develops a method to evolve evaluators using human feedback, improving alignment with nuanced quality judgments in open-ended outputs. Addresses proxy metric limitations. |
| [Shorter Sequences, Faster Models: Sequence Length Compression as a Stackable Primitive for LLM Training and Inference](http://arxiv.org/abs/2612.02368v1) | Neumann | Introduces sequence length compression as a general-purpose efficiency technique, reducing compute costs without altering token count. Enables faster training and inference across architectures. |
| [Benchmarks' First Exam: 13 Levels of AI Benchmarks](http://arxiv.org/abs/2612.02337v1) | Wu & Shang | Proposes BFE 1.0, a 13-level scale to rank AI benchmarks by depth, scope, and rigor. Offers a meta-framework for evaluating benchmark quality itself. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games](http://arxiv.org/abs/2612.02332v1) | Tan et al. | Lumine 2 completes entire AAA games in real time using raw pixels and keyboard/mouse input, demonstrating generalization across unseen game worlds. A milestone in interactive AI. |
| [HomePeace: A Family-Conflict AI Helper Built on a 4B Model Trained with RL](http://arxiv.org/abs/2612.02335v1) | Manderscheid | Trains a 4B open model on Nonviolent Communication principles to mediate everyday family conflicts. Shows practical application of RL-trained agents in emotional intelligence. |
| [Autonomous formalisation of finite-dimensional quantum mechanics grounded in axiomatic foundations](http://arxiv.org/abs/2612.02353v1) | Yin et al. | Automates the formalization of quantum mechanics in a proof assistant, ensuring machine-checked correctness. Paves the way for AI-driven theoretical physics. |
| [Can the General Public Teach Robots Using Vision-Language-Action Models?](http://arxiv.org/abs/2612.02385v1) | Gu et al. | Demonstrates that non-experts can teach robots new skills via VLA models using intuitive interfaces. Validates democratization of robot training. |

---

### **Research Trend Signal**

A clear trend emerging from today’s submissions is the **shift from isolated capabilities to holistic, self-improving agent ecosystems**. Researchers are no longer satisfied with standalone models—they now focus on *end-to-end agent pipelines* that plan, reason, act, reflect, and adapt. This includes deep attention to *evaluation infrastructure* (e.g., SwayBench, EvalOpt, InSite-Bench) that captures subtle behaviors like sycophancy, evasive refusal, and decision drift. Efficiency remains paramount: innovations like sequence compression, shared state bases, and lightweight spatial reasoning (e.g., SpatialPaw) aim to enable real-time, low-resource operation. Furthermore, there is a growing emphasis on *transparency and reproducibility*, seen in OpenEmbed and GigaEvo-Robotics’ reuse of failed rollouts. The convergence of *open-source frameworks*, *human-in-the-loop evaluation*, and *evolutionary skill development* signals a maturing paradigm where agents learn not just from data—but from their own mistakes and human guidance.

---

### **Worth Deep Reading**

1. **[Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games](http://arxiv.org/abs/2612.02332v1)**  
   — This paper demonstrates the first open, generalist agent capable of completing full-length commercial video games in real time. Its ability to generalize across unseen worlds and operate directly from raw pixels makes it a landmark in embodied AI and agent autonomy.

2. **[Self-Evolve Safely: Quantifying and Mitigating Misevolution in Multimodal Agents with Uncertainty and Intent](http://arxiv.org/abs/2612.02376v1)**  
   — As self-evolving agents become more common, this work tackles a critical safety issue: unintended degradation due to feedback loops. It introduces a framework to detect and prevent “misevolution,” making it essential reading for anyone deploying adaptive AI systems.

3. **[OpenEmbed: A Family of Frontier Multimodal Embedding Models with Open Data, Code, and Weights](http://arxiv.org/abs/2612.02432v1)**  
   — With industry models remaining proprietary, OpenEmbed offers a rare fully transparent alternative. Its release of data, code, and weights sets a new standard for openness and will likely catalyze downstream research in multimodal understanding and retrieval.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*