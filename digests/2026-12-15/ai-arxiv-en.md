# ArXiv AI Research Digest 2026-12-15

> Source: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 50 papers | Generated: 2026-12-15 07:04 UTC

---

---

### **Today's Highlights**

Recent AI research on ArXiv (Dec 15, 2026) highlights a growing emphasis on *robustness under real-world distribution shifts*, particularly in federated and continual learning settings. Key advances include novel methods for mitigating label and class-proportion shifts, enhancing model reliability in dynamic environments. There is also strong momentum in *agent-centric systems*, with papers exploring adaptive task rewriting, execution-certified hindsight relabeling, and agent-targeted social engineering risks. Meanwhile, multimodal reasoning continues to evolve through improved fusion architectures, hallucination control, and explainability-guided ensembles. Finally, efficiency gains are being pursued not just through model compression but via hardware-aware quantization and speculative decoding optimizations.

---

### **Key Papers**

#### 🧠 Large Language Models (architecture, training, alignment, evaluation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**Language Models Reject Claims Made in Their Own Explanations**](http://arxiv.org/abs/2612.22117v1) | Admoni et al. | This paper reveals that LLMs often contradict claims within their own explanations, challenging the trustworthiness of post-hoc interpretability. It underscores the need for self-consistency checks in alignment and explanation frameworks. |
| [**COHPB: Blocking Hallucination Propagation via Counterfactual-Guided Attention Interventions**](http://arxiv.org/abs/2612.22157v1) | Xiang et al. | The method prevents hallucinations from propagating in long-form multimodal generation by intervening on attention using counterfactual reasoning. This improves factual consistency in accessibility descriptions and agentic pipelines. |
| [**Same Function, Different Edits: Gauge-Invariant Model Editing for SwiGLU Language Models**](http://arxiv.org/abs/2612.22004v1) | Wang et al. | The authors introduce a gauge-invariant editing framework for SwiGLU models that preserves function despite parameter changes, overcoming limitations of standard null-space projection. This enables safer, more predictable model edits. |

#### 🤖 Agents & Reasoning (planning, tool use, multi-agent, chain-of-thought)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**ArtRL: Adaptively Rewriting Tasks Online for Agentic RL**](http://arxiv.org/abs/2612.21970v1) | Wang et al. | ArtRL dynamically rewrites long-horizon tasks as agents improve, preventing performance plateaus by maintaining learning signals. This enables sustained agent evolution in complex environments. |
| [**ExperienceCompiler: Grounding Agent Experience in Verified Instances**](http://arxiv.org/abs/2612.22033v1) | Xu et al. | The framework links reusable agent knowledge to verified execution instances, enabling traceable, auditable, and repairable agent behavior—critical for deployment in high-stakes domains. |
| [**Rescuing Zero-Gradient Groups in Agent Reinforcement Learning**](http://arxiv.org/abs/2612.22000v1) | Shang et al. | This work introduces execution-certified hindsight relabeling to recover learning signal from failed rollouts in software-engineering agents. It significantly improves training efficiency in low-success-rate environments. |

#### 🔧 Methods & Frameworks (new techniques, benchmarks, efficiency improvements)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**FedPDS: Dual-Path Personalized Federated Learning Under Dynamic Class-Proportion Shift**](http://arxiv.org/abs/2612.22223v1) | Xu et al. | FedPDS addresses dynamic class imbalance in federated learning via dual-path supervision guided by local class proportions. It improves personalization accuracy without compromising convergence. |
| [**WETAP: Width-Entropy-Aware Token Tree with Probability-Depth Pruning**](http://arxiv.org/abs/2612.21876v1) | Zheng et al. | WETAP optimizes speculative decoding by pruning low-probability paths based on width and entropy, reducing verification cost while increasing throughput. A key step toward efficient LLM inference. |
| [**QuantModelBench: Can AI Agents Build Financial Models That Generalize?**](http://arxiv.org/abs/2612.22068v1) | Luo et al. | The paper presents a benchmark testing whether AI agents can autonomously construct generalizable financial models—not just execute strategies. It pushes the frontier of autonomous research agents. |
| [**Predict and Intervene: What Interventional Training Adds to a Tabular Foundation Model**](http://arxiv.org/abs/2612.22012v1) | Petrović et al. | By extending TabPFN with intervention states and experimental flags, the model learns to answer causal questions beyond simple prediction. This advances foundation models into causal reasoning. |

#### 📊 Applications (domain-specific, multimodal, code generation)

| Paper | Authors | Summary |
| :--- | :--- | :--- |
| [**Kirchhoff-inspired Graph Neural Network for Building Energy Modeling**](http://arxiv.org/abs/2612.22185v1) | Von Krannichfeldt et al. | The GNN leverages Kirchhoff’s laws to model heat transfer across building zones, enabling accurate multi-zone temperature prediction with physical interpretability. |
| [**SWE-Quant: Benchmarking Coding Agents on Real-World Quantitative Finance Tasks**](http://arxiv.org/abs/2612.21946v1) | Li et al. | SWE-Quant evaluates coding agents on silent, non-crashing quantitative defects in finance systems—highlighting the need for deeper validation beyond syntax. |
| [**Many Views, but When? Fusing Echocardiography Views During or After Pretraining**](http://arxiv.org/abs/2612.21841v1) | Böhi et al. | The study compares pretraining-time vs. post-training fusion of echocardiography views, showing that later fusion yields better diagnostic performance due to richer context integration. |

---

### **Research Trend Signal**

A clear shift is emerging toward *realistic, resilient, and accountable AI systems* in today’s submissions. Researchers are moving beyond idealized benchmarks to address persistent challenges like dynamic data drift (e.g., class-proportion shifts), silent failures in code and reasoning, and model hallucinations. The rise of agent-centric systems—particularly those requiring adaptive task rewriting, execution tracing, and failure recovery—signals a maturing focus on *deployment viability*. Concurrently, there’s growing interest in *causal and interventional reasoning* in tabular and multimodal models, reflecting demand for trustworthy decision support. Physical embedding in models (e.g., Kirchhoff-based GNNs, energy optimization) and domain-specific fine-tuning (medical imaging, finance, building systems) highlight a trend toward hybrid intelligence: combining deep learning with domain physics or structure. Lastly, efficiency innovations—from speculative decoding to hardware-aware quantization—are no longer optional; they’re central to scaling practical AI systems.

---

### **Worth Deep Reading**

1. **[COHPB: Blocking Hallucination Propagation via Counterfactual-Guided Attention Interventions](http://arxiv.org/abs/2612.22157v1)**  
   This paper offers a principled, mechanism-driven approach to combating hallucination propagation—a critical flaw in multimodal generative agents. Its counterfactual attention interventions provide actionable insights into how models can be corrected *in-context*, making it essential reading for developers building reliable LLM pipelines.

2. **[ArtRL: Adaptively Rewriting Tasks Online for Agentic RL](http://arxiv.org/abs/2612.21970v1)**  
   In an era where fixed tasks become obsolete as agents improve, ArtRL solves the "plateau problem" through dynamic task adaptation. The concept of online task rewriting is transformative for long-horizon agent training and deserves deep engagement from researchers in agentic AI.

3. **[QuantModelBench: Can AI Agents Build Financial Models That Generalize?](http://arxiv.org/abs/2612.22068v1)**  
   This benchmark moves beyond code execution to assess true *research autonomy*. By evaluating whether agents can independently construct generalizable financial models, it sets a new standard for evaluating the cognitive depth of AI agents—crucial for future applications in science and finance.

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*