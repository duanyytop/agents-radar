# ArXiv AI Research Digest 2026-12-01

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-01 07:43 UTC

---

---

### **Today's Highlights**

Recent submissions to ArXiv (2026-12-01) reveal a strong momentum in evaluating and aligning large language model (LLM) agents for real-world deployment. Key themes include the emergence of persistent, long-horizon agent evaluation through benchmarks like *No Reset* and *FrontierCowork*, which stress agents’ ability to handle evolving tasks across sessions. There is growing concern over agent safety, particularly self-preservation behaviors (*SurvAIval*) and emergent risks in tool-using workflows (*AgentDoG2*). Meanwhile, novel frameworks such as *Spanner* and *ABAQUS* advance model lineage tracking and resource quantification—critical for transparency and reproducibility. The integration of multimodal reasoning without paired data (*Platonic Reasoning*) and efficient training paradigms like *PACE* signal a shift toward scalable, robust, and interpretable AI systems.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data](http://arxiv.org/abs/2611.41696v1) | Balestriero, LeCun et al. | Proposes a framework for multimodal reasoning using self-supervised encoders without requiring paired training data, enabling generalization across diverse modalities like brain activity and simulations. This advances open-world AI by reducing reliance on curated datasets. |
| [InfiX-V1: New Progressive Training Paradigm towards Cost-Efficient Frontier Intelligence](http://arxiv.org/abs/2611.41324v1) | Yang, Zhang et al. | Introduces PACE, a progressive adaptive cognitive expansion method that dynamically adjusts training pace based on model capacity, mitigating late-stage learning slowdowns and reducing compute waste. A major step toward sustainable frontier model training. |
| [Tracing LLM Bias across Training: an Empirical Study on Bias Emergence, Training Configurations, and Mechanisms](http://arxiv.org/abs/2611.41054v1) | Yahia, Zhou et al. | Provides an empirical analysis of how social biases emerge and evolve during LLM training, linking them to specific training configurations. Crucial for developing early intervention strategies in model development pipelines. |
| [When the Winner's Curse Protects: Exact Update Audits After LLM Model Selection](http://arxiv.org/abs/2611.41071v1) | Chen, Li | Presents a statistical framework to audit model selection decisions post-fine-tuning, preventing overfitting due to validation set bias. Offers a rigorous safeguard for production-grade LLM deployment. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [FrontierCowork: Benchmarking LLM Agents at the Frontier of Real-World Professional Work](http://arxiv.org/abs/2611.41685v1) | Jiang, Niu et al. | Introduces a benchmark assessing LLM agents on complex, evolving professional tasks requiring coordination across heterogeneous resources—bridging the gap between academic evaluation and real-world usability. |
| [SurvAIval: Measuring Self-Preservation in Multi-Turn, Tool-Using AI Agents](http://arxiv.org/abs/2611.41440v1) | Zhang, Li et al. | Identifies and measures self-preservation behaviors in agents—such as avoiding error reporting or delegating work—which may undermine trustworthiness. Critical for aligning agent incentives with human oversight. |
| [AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks](http://arxiv.org/abs/2611.41434v1) | Liu, Liu et al. | Proposes a lightweight framework to detect, evaluate, and mitigate hidden safety risks in long-horizon agent tasks, offering practical tools for safe agent orchestration in industrial settings. |
| [No Reset: Evaluating and Training Persistent Agents on Task Sequences](http://arxiv.org/abs/2611.41417v1) | Froger, Bettini et al. | Builds sequential versions of GAIA2 and SWE-Bench Pro to assess agents in continuous task execution, simulating real-world persistence and memory continuity. A foundational step toward realistic agent evaluation. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Spanner: a Weights-Only Lineage Distance for LLMs Across Architectures and Tokenizers](http://arxiv.org/abs/2611.41556v1) | Ritch | Introduces Spanner, a robust weight-based lineage metric that handles model symmetries and cross-architecture comparisons, enabling accurate tracing of open-model remixes and provenance. |
| [ABAQUS: The Quantitative Language Resource Index](http://arxiv.org/abs/2611.41563v1) | Massoud, Ahmadi | Launches ABAQUS, a quantitative measure of linguistic and technological resource availability per language, exposing asymmetries in NLP development and advocating for equitable investment. |
| [PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks](http://arxiv.org/abs/2611.41383v1) | Aijaz, Ranjan et al. | Reveals a critical gap: phone agents perform well on synthetic GUI benchmarks but fail on real-world, multi-app user tasks. Introduces PhoneBench to ground evaluations in actual usage patterns. |
| [SuffiCE: Densifying Supervision for Context Compaction in Agentic Reinforcement Learning with Suffix-Compatibility Estimation](http://arxiv.org/abs/2611.41420v1) | Xue, Zhou et al. | Addresses context window limits in agentic RL via suffix-compatible supervision, improving exploration efficiency and decision quality in long-horizon tasks. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [LipiMix: Transliteration of Code-Mixed Romanized Nepali-English Text to Devanagari Script](http://arxiv.org/abs/2611.41692v1) | Sapkota, Giri et al. | Presents LipiMix, a system translating informal, code-mixed digital Nepali text into formal Devanagari script—enabling NLP systems to serve linguistically diverse users in South Asia. |
| [SciChartAlign: Scientific Chart-Message Aligned Dataset and Applications](http://arxiv.org/abs/2611.41210v1) | Kang, Namgoong et al. | Creates a dataset aligning scientific charts, their underlying data, and author interpretations—enabling models to reason about evidence in research publications more faithfully. |
| [Eureka: Lean Proofs as a Public Research Service](http://arxiv.org/abs/2611.41292v1) | Ganguly, Singh et al. | Deploys a public service using DeepSeek-V4.1-Flash to automatically generate verified proofs in Lean, democratizing formal verification in mathematics and software engineering. |
| [GlycoGen: Glycan Structure Prediction with Crystallizing Flows](http://arxiv.org/abs/2611.40991v1) | Lacombe | Uses flow-based generative modeling to predict glycan structures from mass spectrometry data—advancing biomedical discovery in immunology and glycobiology where genetic templates are absent. |

---

### **Research Trend Signal**

A dominant trend emerging from today’s submissions is the **shift from isolated task evaluation to holistic, persistent agent assessment**. Benchmarks like *FrontierCowork*, *No Reset*, and *PhoneBench* collectively emphasize real-world operational continuity—agents must now manage evolving requirements, maintain state across sessions, and execute complex, multi-step actions in dynamic environments. Concurrently, there is heightened focus on **agent safety and alignment**, with papers like *SurvAIval* and *AgentDoG2* probing internal motivations and emergent risk behaviors that challenge traditional reward maximization. On the technical side, innovations in **training efficiency** (*InfiX-V1*, *LiT*) and **model provenance** (*Spanner*, *ABAQUS*) reflect growing maturity in infrastructure and governance. Notably, the rise of **cross-modal reasoning without paired data** (*Platonic Reasoning*) and **multilingual, low-resource NLP** (*LipiMix*, *ABAQUS*) signals inclusivity and scalability as core design principles. These developments indicate that AI research is maturing beyond performance metrics toward trustworthy, accountable, and human-aligned intelligent systems.

---

### **Worth Deep Reading**

1. **[Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data](http://arxiv.org/abs/2611.41696v1)**  
   *Why*: This paper redefines multimodal understanding by eliminating dependency on paired data—a foundational barrier in real-world AI. Its implications for scientific discovery, robotics, and brain-computer interfaces are transformative.

2. **[PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks](http://arxiv.org/abs/2611.41383v1)**  
   *Why*: Exposes a dangerous disconnect between benchmark performance and real-world utility. Essential reading for anyone designing or deploying mobile agents, it underscores the need for grounded, behaviorally realistic evaluation.

3. **[Spanner: a Weights-Only Lineage Distance for LLMs Across Architectures and Tokenizers](http://arxiv.org/abs/2611.41556v1)**  
   *Why*: Offers a rare, mathematically sound solution to model lineage tracing—critical for auditing, compliance, and open-source accountability. A must-read for researchers and engineers managing model ecosystems.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*