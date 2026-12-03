# ArXiv AI Research Digest 2026-12-04

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-03 21:45 UTC

---

---

### **Today's Highlights**  
Recent AI research on ArXiv (2026-12-02) reflects a strong momentum in *embodied intelligence*, with breakthroughs in collaborative robotic navigation (EgoCo), action-conditioned 3D world modeling (AfterMath), and safety-critical control (Actor-Critic Neural Control Barrier Functions). A significant theme is the refinement of *large language models* beyond generation—particularly in grounding, alignment, and inference efficiency—through methods like Unwrite for memory deletion, Cadence for speculative decoding regulation, and StratEdit to cure overthinking. Notably, new frameworks emerge to evaluate and improve model robustness: FLIP offers fast Lipschitz estimation for stability guarantees, while AeroPartBench exposes hidden flaws in neural aerodynamics evaluation. These works collectively point toward more reliable, efficient, and physically grounded AI systems.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Grounded Policy Learning for Computer Use Agents](http://arxiv.org/abs/2612.04357v1) | Hyunseo Yang et al. | Proposes a method to ground LLM actions in real desktop interfaces by aligning visual perception with actual screen states, reducing hallucination in long-horizon tasks. This improves reliability in practical computer use agents. |
| [Unwrite: Deleting Records from Linear Attention Memory without Replay](http://arxiv.org/abs/2612.04321v1) | Yihao Qiao, Sihao Hu | Introduces a technique to delete specific input records from linear attention memory without retraining or replay, enabling privacy-aware language model assistants. Critical for sensitive data handling in real-time systems. |
| [StratEdit: Curing Overthinking via 0.3% Weight Edits Without RL](http://arxiv.org/abs/2612.04220v1) | Qihong Lin et al. | Fixes overthinking in chain-of-thought reasoning via minimal weight perturbations, eliminating loops and self-doubt without reinforcement learning. Offers a lightweight, post-hoc solution to reasoning inefficiency. |
| [JeVLM: System 1.5 Made Easy for VLMs](http://arxiv.org/abs/2612.04177v1) | Shihua Zhang et al. | Unifies fast intuitive judgments (System 1) and deliberate reasoning (System 2) within a single vision-language model. Enables faster, more adaptive decision-making across complex visual tasks. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [EgoCo: From Egocentric Perception to Object-Centric Collaborative Carrying](http://arxiv.org/abs/2612.04361v1) | Qixin Xiao et al. | Presents a hierarchical framework for two humanoids to collaboratively carry objects through unknown environments using egocentric perception and object-centric coordination. Enables robust, decentralized physical collaboration. |
| [AfterMath: Predicting 3D World Motion from Human and Robot Actions](http://arxiv.org/abs/2612.04328v1) | Suyu Ye et al. | Develops a 3D point trajectory predictor that anticipates environmental changes based on agent motion sequences. Enhances physical intelligence in robotics and simulation. |
| [What Survives Preregistered Testing in Multi-Agent Handoffs?](http://arxiv.org/abs/2612.04274v1) | Xiaobo Chen et al. | Evaluates how handoff designs preserve global consistency when subagents pass individual checks. Reveals systemic fragility in distributed planning and highlights need for holistic validation. |
| [Generalist Terminal-Use Agents for Event Extraction in Aviation Accident Investigations](http://arxiv.org/abs/2612.04222v1) | Jaya Adithya Pavuluri et al. | Demonstrates generalist agents can extract standardized safety codes from heterogeneous aviation evidence, improving speed and consistency in accident analysis. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [FLIP: Fast and Accurate Global Lipschitz Estimation for Large Feedforward Networks](http://arxiv.org/abs/2612.04353v1) | Hongbo Chen, Zihao Ren | Introduces FLIP, a scalable method for estimating the global Lipschitz constant of deep networks—critical for robustness and stability—with high accuracy and low computational cost. |
| [AeroPartBench: Error Dilution and Cancellation in the Evaluation of Neural Aerodynamics](http://arxiv.org/abs/2612.04313v1) | Peiyu Zang et al. | Exposes how standard error metrics hide poor local predictions due to error dilution and cancellation in aerodynamic simulations. Calls for more granular evaluation protocols. |
| [Cadence: Regulating the Speculation Externality in LLM Serving](http://arxiv.org/abs/2612.04294v1) | Swapnil Gandhi, Christos Kozyrakis | Addresses latency spikes in speculative decoding by regulating draft token overhead across requests. Enables stable, high-throughput LLM serving on CPU. |
| [Synchro: Learning a Unified Video World Model with View-Time Autoregression](http://arxiv.org/abs/2612.04228v1) | Zun Wang et al. | Proposes Synchro, a video world model that unifies single-player, multi-player, and source-video settings via joint view-time autoregression. Improves context management in dynamic environments. |
| [Fast and Adaptive Visual Memory for Video and World Models](http://arxiv.org/abs/2612.04174v1) | Liyuan Zhu et al. | Introduces CodecMem, a motion-compensated tubelet codec enabling real-time, high-fidelity visual memory at 100+ fps. Critical for long-context video and world modeling. |

#### 📊 Applications (domain-specific, multimodal, code generation)
| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Superlog Photon 1.0: Matching Frontier LLM Accuracy in Log Anomaly Detection at 65,000x Lower Latency on CPU](http://arxiv.org/abs/2612.04258v1) | Arseniy Shishaev, Nicolò Magnante | Achieves frontier anomaly detection accuracy using a compact LLM variant running 65,000× faster on CPU than GPU-based models. Enables real-time log monitoring at scale. |
| [PRiCE: A Two-Expert Hybrid Model for Outage Forecasting over Sensor Networks](http://arxiv.org/abs/2612.04273v1) | Shourya Bose et al. | Combines meteorological and outage sensor data via a hybrid expert model to forecast weather-induced power outages with improved zero-inflation handling. Supports resilient grid planning. |
| [Machine Learning-Based Prediction of MaaS Availabilities for Sustainable, Intermodal Mobility](http://arxiv.org/abs/2612.04245v1) | Uwe Zeltmann et al. | Develops an ML fusion model to predict shared mobility availability, enabling reliable intermodal trip planning for sustainable urban transport. |
| [Crashtral: A Foundation Model for Full-Vehicle Crash Simulation](http://arxiv.org/abs/2612.04257v1) | Benjamin Holzschuh et al. | Presents Crashtral, a foundation model that simulates full-vehicle crashes in minutes instead of days, drastically reducing costs and accelerating vehicle safety development. |

---

### **Research Trend Signal**  
The latest ArXiv submissions reveal a maturing shift from pure model scaling toward *practical robustness, interpretability, and system-level integration*. Key trends include: (1) **physical grounding**, where models must reason about real-world dynamics (e.g., AfterMath, EgoCo, Crashtral); (2) **efficiency-by-design**, with innovations like CodecMem, Cadence, and Superlog Photon targeting real-time deployment without sacrificing accuracy; (3) **alignment beyond instruction tuning**, as seen in grounded policy learning, cognitive profile inference, and semantic supplementation; and (4) **evaluation integrity**, highlighted by AeroPartBench’s critique of misleading error metrics and What the Judge Sees’ investigation into label quality. Together, these reflect a growing focus on *trustworthy, deployable AI*—not just smarter models, but ones that behave reliably in complex, real-world contexts.

---

### **Worth Deep Reading**

1. **[AfterMath: Predicting 3D World Motion from Human and Robot Actions](http://arxiv.org/abs/2612.04328v1)**  
   *Why*: It tackles one of AI’s most fundamental challenges—anticipating physical consequences of actions. The ability to predict 3D point trajectories conditioned on motion sequences is crucial for autonomous systems in robotics, VR, and simulation. Its approach bridges perception, action, and physics in a way few models have achieved.

2. **[AeroPartBench: Error Dilution and Cancellation in the Evaluation of Neural Aerodynamics](http://arxiv.org/abs/2612.04313v1)**  
   *Why*: This paper is a wake-up call for scientific machine learning. By revealing how standard metrics mask local failures, it forces a rethink of evaluation rigor—especially in high-stakes domains like aerospace. It sets a benchmark for future work in model validation.

3. **[Unwrite: Deleting Records from Linear Attention Memory without Replay](http://arxiv.org/abs/2612.04321v1)**  
   *Why*: Privacy and controllability are central to deploying LLMs in production. This paper solves a critical problem—how to remove user data from memory—without costly retraining. It’s a foundational step toward responsible, auditable AI assistants.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*