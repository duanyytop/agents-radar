# ArXiv AI Research Digest 2026-12-11

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-11 11:45 UTC

---

---

### **Today's Highlights**

Recent AI research on ArXiv (Dec 11, 2026) reveals a growing emphasis on *agentic systems*, *physical and temporal grounding*, and *scalable, reliable AI evaluation*. Notably, the rise of fully open models like **FM-Pochi-32B**—achieving IMO-level math reasoning with full transparency—signals a shift toward reproducibility and trust in frontier LLMs. Simultaneously, breakthroughs in *physically plausible video generation* (SoPhy), *multi-objective warehouse coordination*, and *self-distillation for autonomous reasoning* highlight advances in real-world applicability and internal consistency. A recurring theme is the need to move beyond surface-level performance: papers like *PhysHow* and *Video and World Models Should Understand the Arrow of Time* expose how current models cheat via artifacts or lack causal understanding, demanding deeper alignment with physical and temporal laws.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**FM-Pochi-32B: Beyond Open Weights With A Fully Open IMO-Medalist LLM**](http://arxiv.org/abs/2612.17241v1) | Yi-Chia Chen et al. | Presents FM-Pochi-32B, the first fully open LLM (weights, data, code, checkpoints) to achieve an IMO medal in math reasoning. This sets a new standard for transparency and reproducibility in high-stakes benchmarking. |
| [**Smoke on the AI Waters: Benevolent Intentions, Unintended Consequences**](http://arxiv.org/abs/2612.17306v1) | Augusto Camargo | Argues that AI alignment is not just technical but political—deciding whose values guide models requires legitimacy and accountability, not just safety mechanisms. Challenges the assumption that control equals ethical progress. |
| [**Anytime-Valid LLM Evaluation with Cost-Aware Adaptive Generation Depth**](http://arxiv.org/abs/2612.17256v1) | Tatiana Bielakova | Introduces a statistically valid, cost-aware method for LLM evaluation that adapts generation depth based on uncertainty. Enables efficient, trustworthy assessment without wasting compute on redundant responses. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**Mini-Frontier-Lab: Can Agents Automate AI Research?**](http://arxiv.org/abs/2612.17333v1) | Jiacheng Zhu et al. | Demonstrates that AI agents can autonomously train language models from scratch using recursive self-improvement. Challenges prior limits by scaling RSI beyond small models and constrained hardware. |
| [**Intervened partial replay for multi-turn agent trajectory repair**](http://arxiv.org/abs/2612.17271v1) | Hanav Modasiya et al. | Proposes a novel method to repair failed multi-turn agent trajectories by selectively intervening in past actions. Addresses context-dependent failures that plague real-world agent deployment. |
| [**ASSAY: Testing Harness Edits Where the Agent Fails**](http://arxiv.org/abs/2612.17171v1) | Yang Meng et al. | Introduces a feedback loop where failed agent trajectories directly inform prompt/tool/memory edits. Moves beyond static testing toward adaptive, self-correcting agent systems. |
| [**Typed Plans, Lightweight Judges: Rethinking Representation and Verification**](http://arxiv.org/abs/2612.17231v1) | Akshat Pandey et al. | Proposes a lightweight verification framework for tool-calling agents using typed plans and minimal reviewer models. Reduces overhead while improving reliability in complex workflows. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**SoPhy: Physically Plausible Video Generation via Self-Distillation**](http://arxiv.org/abs/2612.17344v1) | Md Haider Zama et al. | Uses self-distillation from pretrained video understanding models to enforce physical plausibility in generated motion. Solves a key limitation in diffusion-based video synthesis. |
| [**On-Policy Self Distillation As Automatisation**](http://arxiv.org/abs/2612.17319v1) | Tommaso Green et al. | Shows that on-policy self-distillation can outperform reinforcement learning with verifiable rewards. Suggests self-teaching may be a more scalable path to reasoning autonomy. |
| [**PipeTempo: Stagewise Accumulation for Asynchronous Pipeline-Parallel Training**](http://arxiv.org/abs/2612.17260v1) | Artavazd Maranjyan et al. | Introduces a technique to improve hardware utilization in large-scale model training by enabling asynchronous accumulation. Boosts throughput without sacrificing model quality. |
| [**Weighted Copula-Veto for Robust and Efficient Layer Pruning**](http://arxiv.org/abs/2612.17189v1) | Miyeon Kim et al. | Proposes a novel layer pruning method using copula-based dependency modeling across metrics. Achieves better accuracy-efficiency trade-offs than single-metric approaches. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**MI-MMSearch: Multi-Image Vision Centric Benchmark for Multimodal Agentic Search**](http://arxiv.org/abs/2612.17347v1) | Kartik Narayan et al. | Introduces a benchmark for multimodal agentic search using multiple images, pushing beyond single-image retrieval. Highlights limitations in current MLLMs' deep multimodal reasoning. |
| [**Agentic Video Motion Editing with Point Tracks**](http://arxiv.org/abs/2612.17336v1) | Cheng-De Fan et al. | Enables precise motion editing in videos by manipulating point tracks, preserving visual fidelity while altering event causality. Opens new possibilities for content creation and simulation. |
| [**MatterGen2: Inverse design of inorganic materials with up to 100 atoms**](http://arxiv.org/abs/2612.17224v1) | Daniel Zügner et al. | Presents a diffusion model capable of generating stable, symmetric inorganic structures with up to 100 atoms—overcoming prior scalability limits. Accelerates materials discovery. |
| [**RealHDR: AIGC-Synthesized Realistic Degradations for Historical Document Restoration**](http://arxiv.org/abs/2612.17201v1) | Huiguo He et al. | Uses generative AI to synthesize realistic degradation patterns for training document restoration models. Solves the lack of paired clean-degraded data in historical imaging. |

---

### **Research Trend Signal**

A clear trend emerging from today’s submissions is the **transition from capability demonstration to robustness and accountability**. While earlier work focused on scaling models and enabling new tasks, recent papers prioritize *internal consistency*, *physical plausibility*, and *verifiability*. The repeated focus on "cheating" via compression artifacts (*Video and World Models Should Understand the Arrow of Time*) and misaligned incentives (*Smoke on the AI Waters*) reflects a maturing field confronting its own limitations. Concurrently, there’s a surge in *autonomous agent frameworks*—Mini-Frontier-Lab, ASSAY, and intervened replay—indicating that self-improving systems are no longer theoretical. Efficiency gains through novel training methods (PipeTempo, Weighted Copula-Veto) and evaluation strategies (Anytime-Valid LLM Evaluation) suggest a shift toward practical deployment. Most significantly, the rise of *fully open models* (FM-Pochi-32B) and *auditable architectures* (Membrane Intelligence) signals a growing demand for transparency, especially as AI systems operate in high-stakes domains.

---

### **Worth Deep Reading**

1. **[FM-Pochi-32B: Beyond Open Weights With A Fully Open IMO-Medalist LLM](http://arxiv.org/abs/2612.17241v1)**  
   *Why*: It redefines what “open” means in LLMs—not just weights, but full training lineage. Its achievement of an IMO medal under expert evaluation makes it a landmark for both capability and integrity. Essential reading for anyone concerned with trustworthy AI.

2. **[SoPhy: Physically Plausible Video Generation via Self-Distillation](http://arxiv.org/abs/2612.17344v1)**  
   *Why*: Addresses a fundamental flaw in video generation—lack of physical realism. By leveraging self-distillation from understanding models, it offers a principled path to causally grounded synthesis, crucial for robotics, simulation, and media.

3. **[ASSAY: Testing Harness Edits Where the Agent Fails](http://arxiv.org/abs/2612.17171v1)**  
   *Why*: Introduces a closed-loop system for agent improvement that learns from failure. It represents a paradigm shift—from static testing to dynamic, adaptive refinement—making it vital for deploying reliable agentic systems in practice.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*