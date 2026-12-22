# ArXiv AI 研究日报 2026-12-22

> 数据来源: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 共 50 篇论文 | 生成时间: 2026-12-22 06:04 UTC

---

**ArXiv AI 研究简报 — 2026 年 12 月 22 日**

---

### **今日亮点**

近期提交的论文凸显出对 *可信且可问责 AI* 的日益关注，尤其集中在医疗、交通和金融系统等高风险领域。在 *推理鲁棒性*（如针对轨迹敏感量化方法的 FisherQuant）和 *评估严谨性*（如用于空间推理的 FrontierSpatial，代码基准中的 Hidden Positives）方面的突破，标志着该领域正从单纯追求性能转向可靠性与可解释性。值得注意的是，新框架如 PAVER 和 POISE 提出了多大语言模型共识与潜在影响建模的可扩展解决方案，而硬件感知设计（MxGemmini）与安全驱动的架构搜索则凸显了对可部署、高效 AI 系统的持续追求。

---

### **重点论文**

#### 🧠 大型语言模型（架构、训练、对齐、评估）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality](http://arxiv.org/abs/2612.33656v1) | Ivanova, Kadulin, Babaev 等 | 该论文揭示，标准代码检索基准会将有效的替代实现误标为负样本，人为降低模型表现。这一系统性缺陷破坏了公平比较，呼吁重新审视基准设计。 |
| [Beyond Correctness: Measuring Reasoning Diversity in Large Language Models](http://arxiv.org/abs/2612.33618v1) | Mondshine, Amos, Ein-Dor 等 | 提出衡量模型不仅是否正确解决问题，还包括其推理路径多样性的指标——这对评估真正的认知灵活性至关重要。 |
| [Score-Stratified Risk Control for Large Language Models under Distribution Shift](http://arxiv.org/abs/2612.33482v1) | Ye, Wang, Cheng 等 | 针对一个关键问题：尽管不确定性评分稳定，选择性预测的风险保证在分布偏移下仍可能失效。本文提出分层策略以确保真实部署中的安全性。 |
| [Can language models forecast inductively?](http://arxiv.org/abs/2612.33534v1) | d'Aliberti, Mok, Sieck 等 | 研究大型语言模型能否在数据稀疏领域（如地缘政治）执行归纳预测，识别出从稀疏证据和上下文知识中泛化所面临的挑战。 |

#### 🤖 代理与推理（规划、工具使用、多代理、思维链）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [Videopus: Parallel Multimodal Evidence Seeking for Long-Horizon Video Understanding](http://arxiv.org/abs/2612.33620v1) | Fang, Qie, Yin 等 | 提出一种并行代理框架，用于长时程视频理解，可在不进行顺序重处理的情况下跨长时间线搜索证据，实现更快、更连贯的叙事推断。 |
| [Embodied Hygiene Inspection: Zero-Shot Mobile Swabbing in Poultry Processing Facilities with Vision-Language Foundation Models](http://arxiv.org/abs/2612.33665v1) | Pallerla, Paudel, Wang | 展示一款移动机器人利用视觉-语言基础模型，在家禽加工厂中实现零样本表面卫生评估，减少人工劳动并提升卫生监测的一致性。 |
| [Plan Length Is Not Difficulty: Matched Planning Tasks and Weisfeiler-Leman Limits for Learned Heuristics](http://arxiv.org/abs/2612.33608v1) | Khandelwal, Sheth | 提出 Trident，一种任务生成器，可解耦计划长度、搜索复杂度与启发式表达能力——这对公平评估规划算法至关重要。 |
| [Learning to Decompose and Act: Landmark-Based Manager–Worker Policies for Generalized Planning at Scale](http://arxiv.org/abs/2612.33585v1) | Aichmüller, Geffner | 通过基于地标分解的可扩展零样本广义规划方法，使在小任务上训练的策略能推广至更大规模实例。 |

#### 🔧 方法与框架（新技术、基准、效率改进）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [Encode, Mix, then Read: An Adapted Token-Pruning Strategy for Encoder-Free Omnimodal LLMs](http://arxiv.org/abs/2612.33695v1) | Malard, Olvera, Seetharaman 等 | 针对无编码器多模态模型提出一种新型令牌剪枝策略，通过混合表示后再读取，实现对长音频-视觉序列的高效处理。 |
| [Operator-Norm Robust LASSO: A Precise Analysis and an AMP-style Algorithm](http://arxiv.org/abs/2612.33678v1) | Malik, Hassibi | 对传感矩阵不确定下的鲁棒回归进行精确分析，并引入一种类似 AMP 的算法，提升在噪声扰动环境下的稀疏恢复性能。 |
| [Deep Graph Coarsening: Learning to Contract Edges](http://arxiv.org/abs/2612.33658v1) | Marsch, Bergmeister, Jegelka | 提出一种可学习的图粗化方法，根据结构重要性收缩边，保留对下游 GNN 任务至关重要的谱特性。 |
| [POISE: Approximate Inference in Latent Structure Influence Models via Backward Message Products](http://arxiv.org/abs/2612.33551v1) | Karimi | 提出 POISE，一种基于乘积形式后向消息的闭式近似方法，用于潜结构影响模型，相比传统加法递归实现更快的推断速度。 |
| [FisherQuant: Trajectory-Sensitive Low-Bit Quantization for Reasoning Models](http://arxiv.org/abs/2612.33476v1) | Lin, Wang, Yan | 针对低比特量化下长思维链坍缩的问题，提出轨迹敏感量化方法，有效保留决策关键权重。 |

#### 📊 应用（领域特定、多模态、代码生成）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [IZ-TSP100: An Offline Dataset for Traffic Signal Control with Bus Priority at 100 IntersectionZoo Intersections](http://arxiv.org/abs/2612.33673v1) | Adam, Horn, Gowda 等 | 引入 IZ-TSP100，一个大规模离线数据集，用于交通信号控制研究，支持基于重构车辆级观测的公交优先策略可复现评估。 |
| [CineDirector: Grounding Narrative Progression in Observation for Multi-Shot Video Generation](http://arxiv.org/abs/2612.33548v1) | Li, Du, Chen 等 | 通过将事件状态与转换锚定于观察到的视觉线索，实现跨视频镜头的一致叙事推进，解决影视视频生成中的关键挑战。 |
| [GeneralMark: Residual-Guided Temporal Representation Learning for Generalized Audio Watermark Attribution](http://arxiv.org/abs/2612.33448v1) | Yong, Tew, Leong 等 | 提出一种从音频残差模式中识别未知水印方案的方法，即使嵌入方式未知，也能实现溯源追踪。 |
| [DP-Diffuse: Differentially Private Inference for Masked Diffusion Language Models](http://arxiv.org/abs/2612.33609v1) | Thareja, Wu, Vepakomma 等 | 通过结合本地改写与差分隐私，为掩码扩散语言模型提供隐私保护的推理机制，在不损失效用的前提下保护敏感内容。 |

---

### **研究趋势信号**

最新 ArXiv 提交论文表明，研究重心已明确转向 *实际可信性与系统级集成*。研究人员不再仅优化准确率或速度，而是愈发关注 *真实场景下的鲁棒性*：分布偏移（Score-Stratified Risk）、模型幻觉（How Reliable Are LLMs on Arabic Content?）以及评估偏差（Hidden Positives）。对 *可解释与可验证 AI* 的强调尤为突出，体现在 EquiCert 等审计追踪完整性框架及 Assurance-Driven Decomposition 等人机协同系统设计中。与此同时，多模态代理正从感知迈向 *连贯行动规划*（Videopus、Embodied Hygiene Inspection），得益于新架构设计（MxGemmini、Encode-Mix-Read）与高效推断方法（FisherQuant、POISE）。理论进展（如算子范数鲁棒性、Weisfeiler-Leman 极限）与领域专用数据集（IZ-TSP100、CineDirector）的融合，标志着方法论与应用层面的双重成熟。

---

### **值得深度阅读**

1. **[Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality](http://arxiv.org/abs/2612.33656v1)**  
   *为何*：该论文揭露了我们评估代码智能系统时的一个根本性缺陷——几乎影响所有近期基准。其发现要求重新思考对比研究，并可能重塑未来代码大模型的研究重点。

2. **[FisherQuant: Trajectory-Sensitive Low-Bit Quantization for Reasoning Models](http://arxiv.org/abs/2612.33476v1)**  
   *为何*：随着推理模型成为智能体的核心，其部署约束日益严峻。FisherQuant 为量化过程中的“思维链坍缩”问题提供了原则性解决方案——这是边缘与实时应用的重大障碍。

3. **[Videopus: Parallel Multimodal Evidence Seeking for Long-Horizon Video Understanding](http://arxiv.org/abs/2612.33620v1)**  
   *为何*：该工作攻克了代理视频理解中最持久的瓶颈之一：顺序冗余处理。其并行证据搜寻范式有望成为下一代视频智能体的设计蓝图。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*