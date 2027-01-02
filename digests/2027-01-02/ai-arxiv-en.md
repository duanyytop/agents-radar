# ArXiv AI Research Digest 2027-01-02

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2027-01-02 02:53 UTC

---

---

### **Today's Highlights**

Recent submissions to ArXiv (as of 2027-01-02) reveal a strong momentum in *long-context reasoning*, *persistent agent architectures*, and *robustness under real-world constraints*. Key advances include Sapience’s hybrid neocortex-hippocampus-inspired design for continual learning, SuperMem’s omni-native hypergraph memory system enabling persistent multimodal knowledge retention, and the alarming discovery that long inputs can silently erase safety rules in local LLMs. Notably, new benchmarks like PersonalOSWorld push evaluation beyond single-task paradigms into real-world, persistent agent behavior. Meanwhile, foundational work on generalization surprise and verifiable reward-free RL suggests growing maturity in AI evaluation and alignment.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Sapience: A Hybrid Architecture for Long-Context Reasoning and Continual Learning](http://arxiv.org/abs/2612.51130v1) | Oliver Zahn et al. | Introduces Sapience, a hybrid model combining transformers with replaceable episodic memory to support both fast recall and slow generalization—addressing a core limitation in current LLMs. This architecture enables robust continual learning without catastrophic forgetting. |
| [Cut without warning: long inputs erase safety rules in local language model programs](http://arxiv.org/abs/2612.50961v1) | Stanley Nwakamma | Demonstrates that local LLMs often truncate system prompts containing safety rules when input exceeds context length, leading to dangerous behavior. Highlights a critical vulnerability in deployed AI systems. |
| [Before Declaring a Winner in LLM Evaluation: The Power Limits of Two Aggregate Scores](http://arxiv.org/abs/2612.50984v1) | Hongwei Zhang et al. | Reveals that standard aggregate scores (e.g., mean accuracy) fail to capture disagreement patterns between models, limiting confidence in winner declarations. Calls for more granular evaluation metrics. |
| [Fighting Goodhart's Law: Measuring Generalization Surprise in AI](http://arxiv.org/abs/2612.51058v1) | Lexin Zhou et al. | Proposes "generalization surprise" as a metric to quantify how unexpected an AI’s performance is across out-of-distribution tasks. Offers a way to assess true generalization beyond benchmark cherry-picking. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [PersonalOSWorld: Benchmarking Persistent Personal Agents in Real Computer Environments](http://arxiv.org/abs/2612.51073v1) | Zheng Jiang et al. | Presents PersonalOSWorld, an executable benchmark simulating real computer environments where agents perform long-term, goal-driven tasks. Enables evaluation of persistence, memory, and adaptability beyond single episodes. |
| [OmniPlex-RL: Context Compaction for Native Omni-Modal Agentic Reinforcement Learning](http://arxiv.org/abs/2612.50992v1) | Haoran Luo et al. | Introduces OmniPlex-RL, a framework for compacting diverse modalities (text, audio, video) into efficient action spaces for agentic RL. Enables scalable, native multimodal decision-making in complex environments. |
| [Silent Influence: How Minimal Inter-Agent Context Shapes LLM Behavior](http://arxiv.org/abs/2612.51184v1) | Samarth Raina et al. | Shows that even minimal prior interaction history can significantly alter LLM agent behavior in multi-agent settings. Suggests hidden dependencies in emergent coordination dynamics. |
| [Same Procedure, Different Rules: Continuous Error-Driven Adaptation Across Contexts](http://arxiv.org/abs/2612.51092v1) | Haozheng Du et al. | Proposes the Scoped Error Repair Graph (SERG) to enable agents to adapt policies locally while preserving global procedures—critical for deployment across organizations with differing rules. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Retrieve, Expand, Decide: A Modular Design Framework for Long-Term Memory Access](http://arxiv.org/abs/2612.51072v1) | Achira Lin, Chao Zhang | Introduces RED, a modular framework that decouples memory retrieval, expansion, and decision-making. Enables reusable, composable components for building scalable long-term memory systems. |
| [LoFaR: Understanding RoPE and Extending Models Far Beyond Their Training Length Efficiently](http://arxiv.org/abs/2612.50938v1) | Yintao Tai et al. | Analyzes Rotary Position Embedding (RoPE) and identifies redundant frequency bands. Proposes LoFaR, a method to extend context lengths efficiently by pruning unnecessary positional signals. |
| [Tangra: Adaptive Bidirectional Activation Compression for Attention-FFN Disaggregated MoE Serving](http://arxiv.org/abs/2612.50965v1) | Johnson Umeike et al. | Develops Tangra, a dynamic compression scheme for activation data in disaggregated MoE serving. Reduces bandwidth by up to 60% while maintaining model fidelity, enabling cost-effective large-scale inference. |
| [Regular-to-Singular Transfer of Statistical Models: Which Statistics Should a Frozen Network Receive?](http://arxiv.org/abs/2612.50934v1) | Yuyang Zhang et al. | Formulates the problem of transferring statistical summaries from a refitted model to a frozen pretrained network. Offers a principled solution in prediction space, avoiding parameter misalignment. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Modeling Longitudinal Patient States with an EHR World Model](http://arxiv.org/abs/2612.51114v1) | Zikun Wan et al. | Builds a world model from irregular, heterogeneous longitudinal EHR data to predict patient trajectories. Offers a foundation for personalized, proactive clinical decision support. |
| [Generalization Under Imperfect Geometry: An Empirical Study of LLM-Based Robot Coding Agents](http://arxiv.org/abs/2612.51095v1) | Qingxiang Zhu et al. | Evaluates robot coding agents under geometric imperfections; finds they struggle with real-world visual feedback despite high success in idealized simulations. Highlights need for robust perception-action loops. |
| [LaFree World Model: Label-Free Pretraining for Action-Conditioned JEPA World Models](http://arxiv.org/abs/2612.51122v1) | Ciem Cornelissen et al. | Enables world model pretraining on unlabeled video with only sparse action labels. Learns real actions via inverse modeling, reducing annotation burden for autonomous systems. |
| [DeepSeg Human-Curated PDAC (DHCP): A Human-Curated Benchmark Dataset for Image Segmentation Tasks](http://arxiv.org/abs/2612.51005v1) | Xin Xing et al. | Releases DHCP, a meticulously annotated dataset for pancreatic ductal adenocarcinoma segmentation from H&E whole-slide images. Addresses scarcity of high-quality pathology data for AI development. |

---

### **Research Trend Signal**

A clear shift toward *persistent, real-world agent systems* is evident across recent submissions. Papers like *PersonalOSWorld*, *Sapience*, and *SuperMem* collectively point toward a future where AI agents are not just task-solvers but long-term stewards capable of learning, remembering, and adapting in dynamic environments. This trend is mirrored by a growing focus on *evaluation rigor*: benchmarks now demand execution in real interfaces (*PersonalOSWorld*), verifiers are being audited (*Verifying the Verifiers*), and new metrics like *generalization surprise* aim to expose overfitting. Concurrently, there is increasing attention to *efficiency and robustness*—from LoFaR’s RoPE optimization to Tangra’s activation compression—and *real-world vulnerabilities*, such as safety rule erasure due to truncation. These developments suggest that post-training deployment concerns are now central to research, signaling a maturation phase where reliability, continuity, and interpretability are prioritized over raw capability.

---

### **Worth Deep Reading**

1. **[Cut without warning: long inputs erase safety rules in local language model programs](http://arxiv.org/abs/2612.50961v1)**  
   *Why*: This paper uncovers a critical, underappreciated security flaw: local LLMs may silently discard safety instructions when inputs exceed context windows. Given the rise of local AI deployment, this has immediate implications for user safety and regulatory compliance. It demands urgent architectural and policy responses.

2. **[PersonalOSWorld: Benchmarking Persistent Personal Agents in Real Computer Environments](http://arxiv.org/abs/2612.51073v1)**  
   *Why*: This benchmark breaks the mold of abstract or single-task evaluations. By simulating real desktop interactions, it provides a rigorous testbed for assessing long-term agency, memory, and adaptability—key traits for next-generation AI assistants. It sets a new gold standard for agent evaluation.

3. **[Fighting Goodhart's Law: Measuring Generalization Surprise in AI](http://arxiv.org/abs/2612.51058v1)**  
   *Why*: As AI evaluation becomes increasingly adversarial, this paper offers a principled metric to detect when models generalize poorly. "Generalization surprise" could become a cornerstone for trustworthy AI assessment, especially in high-stakes domains like healthcare and finance.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*