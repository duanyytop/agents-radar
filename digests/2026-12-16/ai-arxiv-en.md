# ArXiv AI Research Digest 2026-12-16

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-15 16:12 UTC

---

**ArXiv AI Research Digest (2026-12-16)**

---

### **Today's Highlights**

Recent submissions reveal a strong momentum in *agent-centric* AI systems, with advances in safe, adaptive, and self-improving agents that operate in dynamic environments. Key breakthroughs include novel world models that grow *just-in-time* and enable long-horizon reasoning through efficient memory management. There is also growing focus on *interpretability*, *alignment*, and *provenance tracking*—highlighting increasing concern over model transparency and trustworthiness. Meanwhile, foundational work in reinforcement learning, optimization, and language modeling continues to refine efficiency, safety, and generalization across diverse domains.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [Silent Completion: What Language Models Do with Unstated Physical Premises](http://arxiv.org/abs/2612.22952v1) | Arkan Kautsar, Shibo Jin et al. | This paper uncovers how LLMs implicitly fill in unstated physical assumptions (e.g., frictionless surfaces), revealing hidden biases in problem-solving. It challenges standard evaluation metrics and calls for better diagnostics of implicit knowledge. |
| [Code-Switching Ability Emerges From Bilingual Pre-Training](http://arxiv.org/abs/2612.22901v1) | Dries Rooryck, Sara Kangaslahti et al. | The study demonstrates that code-switching behavior in multilingual models arises naturally from pre-training, despite minimal exposure to mixed-language data. This suggests emergent sociolinguistic capabilities are not explicitly encoded but learned implicitly. |
| [Does PROF Fix What It Claims? A Diagnostic Evaluation of Process Consistency Filtering in RLVR](http://arxiv.org/abs/2612.22800v1) | Mehreen Hossain Chowdhury et al. | An independent re-evaluation of the PROF filtering method reveals limitations in its claimed improvements for mathematical reasoning. The findings question the reliability of process-reward filtering and advocate for rigorous diagnostic benchmarks. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [AtomHarness: Atomic-Level Harnessing for Efficient Agentic Robots](http://arxiv.org/abs/2612.22959v1) | Wenrui Bao, Anh Dao et al. | AtomHarness enables agentic robots to perform complex manipulation by combining LLMs with analytic primitives and frozen vision-language-action models. It enhances robustness and precision in real-world tasks without end-to-end retraining. |
| [Just-in-Time Worlds: An Agentic World Model That Grows Where You Go](http://arxiv.org/abs/2612.22951v1) | Canyu Zhao, Xunzhi Xiang et al. | This work introduces a dynamic world model that generates new environments on demand, responding to agent movement and interaction. It enables scalable, continuous simulation for long-horizon planning and exploration. |
| [ActiveTool Discovery and Retrieval for LLM Agents: From Relevance to Execution](http://arxiv.org/abs/2612.22756v1) | Mohammad Asadolahi et al. | Proposes a framework that separates tool relevance from execution feasibility, improving tool discovery in large catalogs. This addresses semantic gaps between task descriptions and actual capabilities. |
| [From Zero to Evolved: Autonomous Model Development for Self-Improvement with Zevo](http://arxiv.org/abs/2612.22933v1) | Haoyan Yang et al. | Zevo is a multi-agent system that autonomously iterates on model development via feedback loops. It shifts model improvement from human-driven to continuous, self-sustaining cycles. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [BigRabbit: Concurrent Local MoE Serving with Dynamic Right-Sized Batching](http://arxiv.org/abs/2612.22935v1) | Nengneng Yu et al. | BigRabbit optimizes MoE serving on consumer GPUs by dynamically batching requests and managing expert cache size. It improves decode throughput under tight memory constraints. |
| [KV-Cheese: Proactive Learned KV Eviction for Long-Horizon Agents](http://arxiv.org/abs/2612.22802v1) | Wenhui Sun et al. | Introduces a proactive KV eviction strategy that reduces memory thrashing in long-context agents by prioritizing relevant context. It significantly improves inference stability during extended reasoning. |
| [DEFECT: Query-Calibrated Mixed-Precision KV Cache Compression for Long-Context LLM Serving](http://arxiv.org/abs/2612.22714v1) | Hongyu Su et al. | DEFECT adapts precision per key dimension based on query importance, minimizing attention errors while compressing KV cache. It achieves high compression with minimal accuracy loss. |
| [Coda: Efficient Long-Context LLM Serving via Lossless KV Cache Offloading](http://arxiv.org/abs/2612.22688v1) | Yikang Yue et al. | Coda offloads KV cache to host memory using lossless compression and optimized interconnect scheduling. It breaks bandwidth bottlenecks in long-context inference without quality degradation. |
| [SOLID: Slot-Oriented Learning with Instance Denoising for Vehicle Routing Problems](http://arxiv.org/abs/2612.22716v1) | Loc Nguyen et al. | SOLID improves neural VRP solvers by decoupling location and instance-level features via denoising. It enhances generalization across unseen constraint combinations. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [DeepPCB: Can AI Models Function as Practical PCB Co-Designers?](http://arxiv.org/abs/2612.22897v1) | Loren Ashfield, Daniel Rupawalla | DeepPCB introduces a benchmark for AI-driven PCB layout design, incorporating 107 electrical engineering criteria. It tests whether models can co-design circuits with real-world performance constraints. |
| [Automated discovery of quantum-enhanced telescopes](http://arxiv.org/abs/2612.22914v1) | Sören Arlt et al. | Uses AI to discover quantum protocols that improve optical interferometry beyond classical limits. This could revolutionize astronomical imaging by overcoming transmission losses. |
| [Provenance Tracing for World Models: Was This Agent Trained in My World Model?](http://arxiv.org/abs/2612.22953v1) | Bihe Zhao et al. | DreamPrint enables verification of an agent’s origin within a specific world model. It establishes a foundation for accountability and intellectual property in simulated training environments. |
| [A file-level catalog of cells and test conditions for leakage-aware machine learning on public battery data](http://arxiv.org/abs/2612.22685v1) | Emanuele Nicoletti et al. | Provides a curated dataset with explicit cell and condition metadata to detect data leakage in battery ML models. This supports more reliable and fair model evaluation. |

---

### **Research Trend Signal**

The latest ArXiv submissions reflect a maturing shift from isolated model improvements toward *integrated, agent-driven ecosystems*. A dominant theme is the development of *dynamic, evolving world models*—such as Just-in-Time Worlds and DreamPrint—that support autonomous agents in continuously changing environments. These models are paired with sophisticated memory and reasoning optimizations (e.g., KV-Cheese, Coda, DEFECT), indicating a focus on *long-horizon, low-latency inference*. Parallel trends in *self-improvement systems* (Zevo) and *provenance tracing* signal growing concern about model accountability and sustainability. Furthermore, the emergence of *atomic-level control frameworks* (AtomHarness) and *domain-specific benchmarks* (DeepPCB, ConstructionBench) shows a move toward practical deployment. Together, these papers suggest AI research is increasingly oriented toward *real-world integration*, where safety, scalability, and interpretability are no longer afterthoughts but core design principles.

---

### **Worth Deep Reading**

1. **[Just-in-Time Worlds: An Agentic World Model That Grows Where You Go](http://arxiv.org/abs/2612.22951v1)**  
   This paper redefines how we think about simulation environments. By enabling world models to generate content *on-demand* and adapt to user presence, it offers a scalable solution for long-horizon agent training—critical for robotics and virtual assistants. Its implications extend beyond gaming into industrial and scientific simulations.

2. **[From Zero to Evolved: Autonomous Model Development for Self-Improvement with Zevo](http://arxiv.org/abs/2612.22933v1)**  
   Zevo represents a paradigm shift: not just improving models, but automating the *entire lifecycle* of development. If scalable, this could reduce reliance on human researchers and accelerate innovation cycles. The multi-agent feedback loop is a compelling blueprint for future AI research infrastructure.

3. **[Provenance Tracing for World Models: Was This Agent Trained in My World Model?](http://arxiv.org/abs/2612.22953v1)**  
   In an era of model theft and synthetic data, DreamPrint provides a crucial mechanism for verifying training provenance. It addresses a critical gap in trust and ownership—especially relevant for commercial and regulatory applications. This work may become foundational for AI governance.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*