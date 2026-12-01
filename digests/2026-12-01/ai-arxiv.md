# ArXiv AI 研究日报 2026-12-01

> 数据来源: [ArXiv](https://arxiv.org/) (cs.AI, cs.CL, cs.LG) | 共 50 篇论文 | 生成时间: 2026-12-01 07:43 UTC

---

### **今日亮点**

近期提交至 ArXiv（2026-12-01）的论文显示出在评估与对齐大语言模型（LLM）智能体以实现真实世界部署方面强劲的发展势头。核心主题包括通过 *No Reset* 与 *FrontierCowork* 等基准测试推动持久性、长周期智能体评估，强调智能体在跨会话中处理动态任务的能力。对智能体安全性的关注日益增加，特别是自我保存行为（*SurvAIval*）以及工具使用工作流中涌现的风险（*AgentDoG2*）。与此同时，*Spanner* 与 *ABAQUS* 等新型框架在模型谱系追踪与资源量化方面取得进展——这对透明度与可复现性至关重要。多模态推理无需配对数据（*Platonic Reasoning*）以及高效训练范式如 *PACE* 的出现，预示着向可扩展、稳健且可解释的人工智能系统转变。

---

### **重点论文**

#### 🧠 大型语言模型（架构、训练、对齐、评估）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data](http://arxiv.org/abs/2611.41696v1) | Balestriero, LeCun 等 | 提出一种基于自监督编码器的多模态推理框架，无需配对训练数据，支持在脑活动、仿真等多样化模态间泛化。该方法减少了对精心标注数据集的依赖，推动开放世界人工智能发展。 |
| [InfiX-V1: New Progressive Training Paradigm towards Cost-Efficient Frontier Intelligence](http://arxiv.org/abs/2611.41324v1) | Yang, Zhang 等 | 引入 PACE，一种渐进式自适应认知扩展方法，根据模型容量动态调整训练节奏，缓解后期学习速度下降问题，减少计算浪费。是实现可持续前沿模型训练的重要一步。 |
| [Tracing LLM Bias across Training: an Empirical Study on Bias Emergence, Training Configurations, and Mechanisms](http://arxiv.org/abs/2611.41054v1) | Yahia, Zhou 等 | 对大型语言模型训练过程中社会偏见的产生与演变进行实证分析，揭示其与特定训练配置之间的关联。对于开发模型研发流程中的早期干预策略至关重要。 |
| [When the Winner's Curse Protects: Exact Update Audits After LLM Model Selection](http://arxiv.org/abs/2611.41071v1) | Chen, Li | 提出一种统计框架，用于在微调后审计模型选择决策，防止因验证集偏差导致的过拟合。为生产级大模型部署提供严谨保障。 |

#### 🤖 智能体与推理（规划、工具使用、多智能体、思维链）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [FrontierCowork: Benchmarking LLM Agents at the Frontier of Real-World Professional Work](http://arxiv.org/abs/2611.41685v1) | Jiang, Niu 等 | 引入一个基准测试，评估大型语言模型智能体在复杂、动态的专业任务中的表现，要求协调异构资源——弥合学术评估与真实世界可用性之间的差距。 |
| [SurvAIval: Measuring Self-Preservation in Multi-Turn, Tool-Using AI Agents](http://arxiv.org/abs/2611.41440v1) | Zhang, Li 等 | 识别并测量智能体中的自我保存行为（如避免报告错误或委派任务），这些行为可能损害可信度。对对齐智能体激励机制与人类监管至关重要。 |
| [AgentDoG2: An Efficient Alignment Framework for Emergent Risk in Long-Horizon Agent Tasks](http://arxiv.org/abs/2611.41434v1) | Liu, Liu 等 | 提出一种轻量级框架，用于检测、评估和缓解长周期任务中隐藏的安全风险，为工业场景下的安全智能体编排提供实用工具。 |
| [No Reset: Evaluating and Training Persistent Agents on Task Sequences](http://arxiv.org/abs/2611.41417v1) | Froger, Bettini 等 | 构建 GAIA2 与 SWE-Bench Pro 的序列版本，用于评估智能体在连续任务执行中的表现，模拟真实世界的持续性与记忆延续性。是迈向现实智能体评估的基础步骤。 |

#### 🔧 方法与框架（新技术、基准测试、效率提升）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [Spanner: a Weights-Only Lineage Distance for LLMs Across Architectures and Tokenizers](http://arxiv.org/abs/2611.41556v1) | Ritch | 提出 Spanner，一种鲁棒的仅权重谱系距离度量，可处理模型对称性与跨架构比较，实现对开源模型再创作与来源追溯的准确追踪。 |
| [ABAQUS: The Quantitative Language Resource Index](http://arxiv.org/abs/2611.41563v1) | Massoud, Ahmadi | 推出 ABAQUS，一种按语言衡量语言与技术资源可用性的量化指标，揭示自然语言处理发展中的不对称性，倡导公平投资。 |
| [PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks](http://arxiv.org/abs/2611.41383v1) | Aijaz, Ranjan 等 | 揭露一个关键差距：手机智能体在合成 GUI 基准测试中表现优异，但在真实世界多应用用户任务中失败。引入 PhoneBench，使评估回归实际使用模式。 |
| [SuffiCE: Densifying Supervision for Context Compaction in Agentic Reinforcement Learning with Suffix-Compatibility Estimation](http://arxiv.org/abs/2611.41420v1) | Xue, Zhou 等 | 通过后缀兼容性监督解决智能体强化学习中的上下文窗口限制，提升长周期任务中的探索效率与决策质量。 |

#### 📊 应用（领域特定、多模态、代码生成）

| 论文 | 作者 | 摘要 |
| :--- | :--- | :--- |
| [LipiMix: Transliteration of Code-Mixed Romanized Nepali-English Text to Devanagari Script](http://arxiv.org/abs/2611.41692v1) | Sapkota, Giri 等 | 提出 LipiMix，一个将非正式的尼泊尔语-英语混合罗马化文本转换为正式德纳加里文字的系统——使 NLP 系统能够服务南亚地区语言多样性用户。 |
| [SciChartAlign: Scientific Chart-Message Aligned Dataset and Applications](http://arxiv.org/abs/2611.41210v1) | Kang, Namgoong 等 | 构建一个对齐科学图表、底层数据与作者解读的数据集——使模型能更忠实于研究文献中的证据进行推理。 |
| [Eureka: Lean Proofs as a Public Research Service](http://arxiv.org/abs/2611.41292v1) | Ganguly, Singh 等 | 部署一项公共服务，利用 DeepSeek-V4.1-Flash 自动生成经验证的 Lean 证明，推动数学与软件工程领域形式化验证的民主化。 |
| [GlycoGen: Glycan Structure Prediction with Crystallizing Flows](http://arxiv.org/abs/2611.40991v1) | Lacombe | 利用基于流的生成建模方法，从质谱数据预测糖链结构——在缺乏基因模板的免疫学与糖生物学领域推动生物医学发现。 |

---

### **研究趋势信号**

从今日提交的论文中，一个主导趋势正在浮现：**从孤立任务评估转向整体性、持续性智能体评估**。*FrontierCowork*、*No Reset* 与 *PhoneBench* 等基准测试共同强调真实世界的运行连续性——智能体如今必须应对不断变化的需求，维持跨会话状态，并在动态环境中执行复杂、多步操作。与此同时，对**智能体安全与对齐**的关注显著增强，*SurvAIval* 与 *AgentDoG2* 等论文深入探究内部动机与涌现风险行为，挑战传统的奖励最大化范式。在技术层面，*InfiX-V1* 与 *LiT* 等在**训练效率**方面的创新，以及 *Spanner* 与 *ABAQUS* 在**模型谱系**方面的突破，反映出基础设施与治理能力的日益成熟。尤为值得注意的是，**无需配对数据的跨模态推理**（*Platonic Reasoning*）与**多语言、低资源 NLP**（*LipiMix*、*ABAQUS*）的兴起，标志着包容性与可扩展性已成为核心设计原则。这些进展表明，人工智能研究正超越性能指标，迈向可信、可问责、与人类对齐的智能系统。  

---

### **值得深度阅读**

1. **[Platonic Reasoning: Open-World Multimodal Reasoning Without Training on Paired Data](http://arxiv.org/abs/2611.41696v1)**  
   *理由*：该论文通过消除对配对数据的依赖，重新定义了多模态理解——这是真实世界人工智能的基石障碍。其对科学研究、机器人学及脑机接口的影响具有变革性。

2. **[PhoneBench: Phone Agents Ace Existing Benchmarks but Fail Everyday Tasks](http://arxiv.org/abs/2611.41383v1)**  
   *理由*：揭示了基准性能与真实世界效用之间危险的脱节。对于任何设计或部署移动智能体的研究者而言都至关重要，凸显了基于行为真实性、贴近实际场景评估的必要性。

3. **[Spanner: a Weights-Only Lineage Distance for LLMs Across Architectures and Tokenizers](http://arxiv.org/abs/2611.41556v1)**  
   *理由*：提供了一种罕见且数学严谨的模型谱系追踪解决方案——对审计、合规与开源责任至关重要。研究人员与工程师管理模型生态时必读。

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*