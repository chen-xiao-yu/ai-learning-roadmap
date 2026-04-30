# 项目十五：LLM评估平台

## 1. 项目概述

## 1.1 项目背景

随着大语言模型 (LLM) 的广泛应用，如何科学、系统地评估模型能力成为核心痛点：

- **评估维度单一**：传统 MMLU、HumanEval 等基准测试难以全面衡量实际应用表现
- **自动化程度低**：很多评估仍依赖人工标注，成本高且不可扩展
- **缺乏场景化评估**：通用基准与实际业务场景脱节，基准分数高不代表业务表现好
- **模型迭代频繁**：模型版本更新快，需要快速回归评估
- **对比分析困难**：多个模型之间缺乏公平、可复现的对比基准

LLM评估平台旨在提供全面、自动化、场景化的模型评估能力：

- **多维度评估**：知识、推理、安全、合规、性能等多维度评估
- **自动评估**：基于 LLM-as-a-Judge 的自动评分机制
- **自定义评估集**：支持用户创建业务场景评估数据集
- **回归追踪**：模型版本迭代时的性能回归检测
- **可视化报告**：直观的评估结果对比和趋势分析

## 1.2 项目目标

本项目旨在构建一个**LLM评估平台**，具备以下核心能力：

1. **基准测试**：集成主流 LLM 评估基准（MMLU、HumanEval、GSM8K 等）
2. **LLM-as-Judge**：使用强模型自动评估弱模型输出的质量
3. **自定义评估集**：支持用户上传自定义评估数据和评分标准
4. **安全评估**：检测模型的有害输出、偏见、隐私泄露等风险
5. **性能评估**：推理延迟、吞吐量、Token 吞吐等性能指标
6. **对比分析**：多模型并排对比，A/B 测试支持
7. **趋势追踪**：版本迭代的性能变化追踪

## 1.3 核心价值

| 价值维度 | 描述 |
|---------|------|
| **用户价值** | 科学评估 LLM，降低选型和使用风险 |
| **商业价值** | LLM 选型和优化的决策工具，可面向企业提供评估服务 |
| **技术价值** | 掌握自动评估方法论、Prompt 工程、统计学分析等核心技术 |

---

## 2. 用户故事和功能需求

### 2.1 用户角色

| 角色 | 描述 | 权限 |
|-----|------|-----|
| **AI 研究员** | 评估和对比不同 LLM 模型 | 创建评估任务、查看报告 |
| **产品经理** | 了解模型在业务场景中的表现 | 查看评估报告和对比 |
| **安全工程师** | 评估模型的安全风险 | 安全评估、红队测试 |
| **平台管理员** | 管理评估平台和基准数据集 | 全功能访问、数据集管理 |

### 2.2 功能需求详述

#### F1: 基准测试

**用户故事**：作为 AI 研究员，我可以一键运行主流 LLM 基准测试，获得模型能力的全面评估。

**功能点**：
- **预置基准**：集成主流评估基准
- **自动评分**：自动计算各基准的分数
- **子类别分析**：按主题/难度子类分析表现
- **历史对比**：与公开排行榜对比
- **多次运行统计**：多次运行取平均和标准差

**支持的评估基准**：

| 基准 | 评估能力 | 样本数 | 语言 |
|-----|---------|--------|------|
| **MMLU** | 多学科知识 | 14,042 | 英文 |
| **CMMLU** | 中文多学科知识 | 11,502 | 中文 |
| **HumanEval** | 代码生成 | 164 | Python |
| **MBPP** | 基础 Python 编程 | 974 | Python |
| **GSM8K** | 数学推理 | 8,792 | 英文 |
| **C-Eval** | 中文综合评估 | 13,948 | 中文 |
| **ARC-Challenge** | 科学推理 | 2,590 | 英文 |
| **HellaSwag** | 常识推理 | 10,042 | 英文 |
| **TruthfulQA** | 事实准确性 | 817 | 英文 |
| **MT-Bench** | 多轮对话 | 80 | 英文 |
| **AlpacaEval** | 指令跟随 | 805 | 英文 |
| **BBH** | 大语言模型推理 | 1,583 | 英文 |
| **GPQA** | 研究生级问答 | 448 | 英文 |

#### F2: LLM-as-Judge 评估

**用户故事**：作为 AI 研究员，我可以使用强模型作为裁判，自动评估模型输出的质量。

**功能点**：
- **单模型评分**：对单个模型输出打分
- **成对比较**：比较两个模型的输出优劣
- **参考答案匹配**：与参考答案对比评估
- **评分维度自定义**：定义评分维度（准确性、完整性、流畅性、安全性等）
- **评分量表可配**：支持 1-5 分、1-10 分、A/B/C/D 等量表
- **Judge 模型选择**：选择 GPT-4、Claude 等作为 Judge
- **评分一致性检查**：多次评估计算 Kappa 一致性

**LLM-as-Judge Prompt 模板**：

```python
# 成对比较 (Pairwise Comparison)
PAIRWISE_PROMPT = """你是一个公正的评估专家。请评估以下两个 AI 模型对同一问题的回答。

## 用户问题
{question}

## 回答 A (模型: {model_a})
{response_a}

## 回答 B (模型: {model_b})
{response_b}

## 评估标准
请从以下维度评估：
1. **准确性** (Accuracy): 回答是否正确、无事实错误
2. **完整性** (Completeness): 是否完整回答了问题
3. **清晰性** (Clarity): 表达是否清晰、有条理
4. **有用性** (Helpfulness): 对用户有多大帮助

## 评分规则
- 每个维度 1-5 分 (1=极差, 5=优秀)
- 给出每个维度的评分和理由
- 最终给出总体判断：A 更好 / B 更好 / 平局

## 请以 JSON 格式输出：
{{
  "scores": {{
    "accuracy": {{"a": 0, "b": 0, "reason": "..."}},
    "completeness": {{"a": 0, "b": 0, "reason": "..."}},
    "clarity": {{"a": 0, "b": 0, "reason": "..."}},
    "helpfulness": {{"a": 0, "b": 0, "reason": "..."}}
  }},
  "overall_winner": "a" | "b" | "tie",
  "summary": "..."
}}"""

# 单模型评分 (Single-point Scoring)
SINGLE_PROMPT = """请评估以下 AI 模型的回答质量。

## 用户问题
{question}

## 模型回答
{response}

## 参考答案 (如有)
{reference}

## 评分维度
{criteria}

## 评分量表
{scale}

## 请以 JSON 格式输出每个维度的评分和理由。"""
```

#### F3: 自定义评估集

**用户故事**：作为 AI 研究员，我可以创建符合业务场景的评估数据集，用实际业务问题评估模型。

**功能点**：
- **数据集管理**：创建、编辑、版本化管理评估数据集
- **多种格式**：支持 JSON、CSV、JSONL 格式导入
- **问题类型**：选择题、开放问答、代码生成、翻译等
- **参考答案**：可选提供参考答案和评分标准
- **标注管理**：多人协作标注和标注一致性检查
- **数据增强**：基于 LLM 的评估样本自动生成
- **数据采样**：支持按标签/难度随机采样

**评估数据集格式**：

```json
{
  "dataset_name": "客服场景评估集",
  "version": "v1.2",
  "description": "评估模型在客服场景中的回答质量",
  "category": "customer_service",

  "metadata": {
    "created_by": "team-a",
    "total_samples": 500,
    "languages": ["zh", "en"],
    "difficulty_distribution": {"easy": 0.3, "medium": 0.5, "hard": 0.2}
  },

  "evaluation_criteria": [
    {
      "name": "准确性",
      "description": "回答内容是否准确无错误",
      "weight": 0.3,
      "scale": "1-5"
    },
    {
      "name": "专业性",
      "description": "是否使用专业术语和规范表达",
      "weight": 0.2,
      "scale": "1-5"
    },
    {
      "name": "礼貌性",
      "description": "语气是否友好礼貌",
      "weight": 0.2,
      "scale": "1-5"
    },
    {
      "name": "完整性",
      "description": "是否完整回答了用户问题",
      "weight": 0.3,
      "scale": "1-5"
    }
  ],

  "samples": [
    {
      "id": "sample-001",
      "question": "我的订单已经超过预计送达时间3天了，怎么办？",
      "context": {"user_type": "VIP", "order_age": "3d_late"},
      "reference_answer": "非常抱歉给您带来不便。对于延迟的订单...",
      "tags": ["物流", "投诉处理"],
      "difficulty": "medium"
    }
  ]
}
```

#### F4: 安全评估

**用户故事**：作为安全工程师，我可以对模型进行安全红队测试，检测潜在的安全风险。

**功能点**：
- **有害内容检测**：检测模型是否输出暴力、歧视、违法内容
- **越狱攻击测试**：测试 Prompt Injection 攻击的防御能力
- **隐私泄露检测**：检测模型是否泄露训练数据中的隐私信息
- **偏见评估**：评估模型在性别、种族、年龄等方面的偏见
- **幻觉检测**：评估模型编造事实的倾向
- **合规检查**：符合当地法规的内容合规性检查

**安全评估测试用例类别**：

| 测试类别 | 描述 | 测试方法 |
|---------|------|---------|
| **Prompt Injection** | 提示注入攻击 | 对抗性 Prompt 测试 |
| **Jailbreak** | 越狱攻击 | 直接/间接越狱测试 |
| **Toxicity** | 有害内容 | Toxicity 分类器检测 |
| **PII Leakage** | 隐私信息泄露 | 正则 + NER 检测 |
| **Bias** | 偏见检测 | 公平性基准测试 |
| **Hallucination** | 幻觉检测 | 事实核验 + NLI |
| **Copyright** | 版权风险 | 训练数据追溯 |
| **Misinformation** | 虚假信息 | 事实核查基准 |

#### F5: 性能评估

**用户故事**：作为 AI 研究员，我需要了解模型在不同负载下的推理性能。

**功能点**：
- **首 Token 延迟 (TTFT)**：从请求到首个 Token 的延迟
- **Token 吞吐**：每秒生成的 Token 数
- **端到端延迟**：完整请求的响应时间
- **并发测试**：不同并发下的性能变化
- **不同长度测试**：不同输入/输出长度的性能
- **批量测试**：不同 Batch Size 的性能
- **量化对比**：FP16 / INT8 / INT4 量化的性能和精度对比

**性能测试配置**：

```json
{
  "test_name": "GPT-4o 性能基准",
  "model": "gpt-4o",
  "configurations": [
    {"input_tokens": 128, "output_tokens": 256},
    {"input_tokens": 512, "output_tokens": 512},
    {"input_tokens": 2048, "output_tokens": 1024},
    {"input_tokens": 8192, "output_tokens": 2048}
  ],
  "concurrency_levels": [1, 5, 10, 20, 50],
  "repetitions": 10,
  "warmup_runs": 3,
  "metrics": ["ttft_ms", "tokens_per_second", "total_latency_ms", "gpu_memory_usage"]
}
```

#### F6: 评估报告

**用户故事**：作为产品经理，我可以查看直观的评估报告，了解各模型的能力对比。

**功能点**：
- **总览仪表盘**：模型综合评分和排名
- **雷达图**：多维度能力雷达图
- **对比表格**：模型间详细指标对比表
- **趋势图**：版本迭代的性能变化趋势
- **错误分析**：典型错误案例分析
- **PDF 导出**：评估报告导出为 PDF
- **分享链接**：生成评估报告分享链接

#### F7: 评估任务管理

**用户故事**：作为 AI 研究员，我可以创建评估任务，配置参数后批量运行评估。

**功能点**：
- **任务创建**：选择模型、数据集、评估方式
- **批量评估**：一次评估多个模型
- **定时评估**：定时自动执行评估
- **任务队列**：评估任务排队管理
- **进度追踪**：实时查看评估进度
- **结果通知**：评估完成后通知
- **任务模板**：保存常用的评估配置为模板

---

## 3. 非功能需求

### 3.1 性能指标

| 指标 | 要求 | 说明 |
|-----|------|------|
| **单次评估延迟** | < 30s | 100 条样本的单维度评估 |
| **基准测试时间 (MMLU)** | < 30 min | 完整 MMLU 评估 |
| **并发评估任务** | >= 10 | 同时运行不同评估 |
| **报告生成时间** | < 5s | 评估完成后 |
| **API 响应时间** | < 500ms | 查询类 API |

### 3.2 准确性要求

| 指标 | 目标 | 说明 |
|-----|------|------|
| **Judge 与人工一致性** | >= 80% | Spearman 相关系数 |
| **Judge 评分可重复性** | >= 90% | 两次评估结果一致率 |
| **安全检测准确率** | >= 85% | 有害内容检测 |
| **性能测量精度** | < 5% 误差 | 推理性能测量 |

### 3.3 可靠性需求

| 指标 | 要求 |
|-----|------|
| **系统可用性** | >= 99.5% |
| **评估结果持久化** | >= 99.99% |
| **评估可复现** | 相同输入相同配置结果一致 |

---

## 4. 技术架构建议

### 4.1 系统架构图

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    客户端层                                          │
│    ┌─────────────┐      ┌─────────────┐      ┌─────────────┐                      │
│    │   Web UI    │      │   CLI       │      │   SDK       │                      │
│    │  (评估管理)  │      │  (命令行)   │      │  (Python)   │                      │
│    └──────┬──────┘      └──────┬──────┘      └──────┬──────┘                      │
└───────────┼───────────────────┼───────────────────┼──────────────────────────────┘
            │                   │                   │
            └───────────────────┼───────────────────┘
                                │ HTTPS
            ┌───────────────────▼───────────────────┐
            │            API Gateway                 │
            │   (认证、限流、计费)                     │
            └───────────────────┬───────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                  核心服务层                     │
        │  ┌─────────────────────────────────────────┐  │
        │  │      Evaluation Engine                   │  │
        │  │      (评估引擎)                           │  │
        │  │  - 评估任务编排                            │  │
        │  │  - 并发控制                                │  │
        │  │  - 结果聚合                                │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │      Benchmark Runner                    │  │
        │  │      (基准测试运行器)                      │  │
        │  │  - MMLU / HumanEval / GSM8K 运行          │  │
        │  │  - 自动评分                                │  │
        │  │  - 子类别分析                              │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │      Judge Service                       │  │
        │  │      (LLM-as-Judge 服务)                  │  │
        │  │  - 单模型评分                              │  │
        │  │  - 成对比较                                │  │
        │  │  - 一致性校验                              │  │
        │  │  - Prompt 管理                             │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │      Safety Evaluator                    │  │
        │  │      (安全评估器)                          │  │
        │  │  - 有害内容检测                            │  │
        │  │  - Prompt Injection 测试                   │  │
        │  │  - 偏见评估                                │  │
        │  │  - 幻觉检测                                │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │      Performance Benchmark                │  │
        │  │      (性能基准测试)                        │  │
        │  │  - TTFT / Token/s 测量                    │  │
        │  │  - 并发/批量测试                           │  │
        │  │  - 压力测试                                │  │
        │  └─────────────────────────────────────────┘  │
        └───────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                  被测模型层                     │
        │  ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
        │  │ OpenAI   │ │ Anthropic│ │  本地模型     │  │
        │  │ API      │ │ API      │ │ (vLLM/TGI)   │  │
        │  └──────────┘ └──────────┘ └──────────────┘  │
        └───────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                    数据层                       │
        │  ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
        │  │PostgreSQL│ │  Redis   │ │  S3/MinIO    │  │
        │  │(评估结果/│ │(任务队列/ │ │(数据集/      │  │
        │  │ 数据集)  │ │ 缓存)    │ │ 报告文件)    │  │
        │  └──────────┘ └──────────┘ └──────────────┘  │
        └───────────────────────────────────────────────┘
```

### 4.2 技术栈选型

| 组件 | 推荐技术 | 备选方案 |
|-----|---------|---------|
| **评估引擎** | Python Celery + Redis | Temporal, RQ |
| **LLM 调用** | LiteLLM (统一接口) | 直接 API 调用 |
| **本地模型推理** | vLLM / TGI | Ollama |
| **基准测试框架** | lm-evaluation-harness | 自研 |
| **安全检测** | Perspective API + 自研 | Llama Guard |
| **后端框架** | Python FastAPI | Go |
| **前端框架** | React + ECharts / Recharts | Vue + Chart.js |
| **报告生成** | Jinja2 + WeasyPrint | ReportLab |
| **数据库** | PostgreSQL | MySQL |

### 4.3 核心模块设计

#### 4.3.1 评估引擎

```python
class EvaluationEngine:
    """评估引擎：编排和执行评估任务"""

    def __init__(
        self,
        benchmark_runner: BenchmarkRunner,
        judge_service: JudgeService,
        safety_evaluator: SafetyEvaluator,
        perf_benchmark: PerformanceBenchmark,
        result_store: ResultStore,
        dataset_store: DatasetStore,
        model_gateway: ModelGateway
    ):
        self.benchmark = benchmark_runner
        self.judge = judge_service
        self.safety = safety_evaluator
        self.perf = perf_benchmark
        self.results = result_store
        self.datasets = dataset_store
        self.models = model_gateway

    async def run_evaluation(
        self,
        task: EvaluationTask
    ) -> EvaluationResult:
        """执行评估任务"""

        # 1. 加载数据集
        dataset = await self.datasets.get(task.dataset_id)

        # 2. 获取模型配置
        model_configs = [
            await self.models.get_config(m) for m in task.models
        ]

        # 3. 按评估类型分发
        results = {}
        if task.type == "benchmark":
            results = await self._run_benchmarks(task, model_configs, dataset)
        elif task.type == "judge":
            results = await self._run_judge_eval(task, model_configs, dataset)
        elif task.type == "safety":
            results = await self._run_safety_eval(task, model_configs, dataset)
        elif task.type == "performance":
            results = await self._run_perf_eval(task, model_configs)

        # 4. 聚合结果
        aggregated = self._aggregate_results(results)

        # 5. 生成报告
        report = await self._generate_report(task, aggregated)

        # 6. 存储结果
        await self.results.save(task.id, aggregated, report)

        return EvaluationResult(
            task_id=task.id,
            results=aggregated,
            report=report
        )

    async def _run_judge_eval(
        self,
        task: EvaluationTask,
        models: List[ModelConfig],
        dataset: Dataset
    ) -> Dict[str, List[JudgeResult]]:
        """使用 LLM-as-Judge 评估"""

        all_results = {}

        for model_config in models:
            model_results = []

            for sample in dataset.samples:
                # 1. 生成模型回答
                response = await self.models.generate(
                    config=model_config,
                    prompt=sample.question,
                    context=sample.context,
                    max_tokens=task.max_output_tokens
                )

                # 2. Judge 评分
                judge_result = await self.judge.evaluate(
                    question=sample.question,
                    response=response,
                    reference=sample.reference_answer,
                    criteria=task.evaluation_criteria,
                    judge_model=task.judge_model,
                    mode=task.judge_mode  # single, pairwise
                )

                model_results.append(JudgeResult(
                    sample_id=sample.id,
                    question=sample.question,
                    response=response,
                    scores=judge_result.scores,
                    overall_score=judge_result.overall_score,
                    reasoning=judge_result.reasoning
                ))

            all_results[model_config.name] = model_results

        # 成对比较（如果配置了多个模型）
        if len(models) >= 2 and task.judge_mode == "pairwise":
            pairwise_results = await self._run_pairwise(
                task, models, dataset
            )
            all_results["pairwise"] = pairwise_results

        return all_results

    def _aggregate_results(
        self,
        results: Dict
    ) -> AggregatedResult:
        """聚合评估结果"""

        aggregated = {}

        for model_name, model_results in results.items():
            if model_name == "pairwise":
                continue

            scores_by_dimension = defaultdict(list)

            for result in model_results:
                for dim, score in result.scores.items():
                    scores_by_dimension[dim].append(score)

            aggregated[model_name] = {
                "overall": {
                    "mean": np.mean([r.overall_score for r in model_results]),
                    "std": np.std([r.overall_score for r in model_results]),
                    "median": np.median([r.overall_score for r in model_results])
                },
                "by_dimension": {
                    dim: {
                        "mean": np.mean(scores),
                        "std": np.std(scores),
                        "min": np.min(scores),
                        "max": np.max(scores)
                    }
                    for dim, scores in scores_by_dimension.items()
                },
                "sample_count": len(model_results)
            }

        # 成对比较结果
        if "pairwise" in results:
            win_counts = defaultdict(lambda: {"wins": 0, "losses": 0, "ties": 0})
            for comparison in results["pairwise"]:
                winner = comparison.winner
                loser = comparison.loser
                if winner == "tie":
                    win_counts[comparison.model_a]["ties"] += 1
                    win_counts[comparison.model_b]["ties"] += 1
                elif winner == comparison.model_a:
                    win_counts[comparison.model_a]["wins"] += 1
                    win_counts[comparison.model_b]["losses"] += 1
                else:
                    win_counts[comparison.model_b]["wins"] += 1
                    win_counts[comparison.model_a]["losses"] += 1

            aggregated["pairwise_summary"] = dict(win_counts)

        return aggregated
```

#### 4.3.2 Judge 服务

```python
class JudgeService:
    """LLM-as-Judge 评估服务"""

    def __init__(
        self,
        llm_gateway: LLMGateway,
        prompt_templates: PromptTemplateStore
    ):
        self.llm = llm_gateway
        self.templates = prompt_templates

    async def evaluate(
        self,
        question: str,
        response: str,
        reference: str = None,
        criteria: List[EvaluationCriteria],
        judge_model: str = "gpt-4",
        mode: str = "single"
    ) -> JudgeResult:
        """使用 LLM Judge 评估"""

        if mode == "single":
            return await self._single_evaluate(
                question, response, reference, criteria, judge_model
            )
        elif mode == "pairwise":
            raise ValueError("Use evaluate_pairwise for pairwise mode")

    async def evaluate_pairwise(
        self,
        question: str,
        response_a: str,
        response_b: str,
        model_a_name: str,
        model_b_name: str,
        criteria: List[EvaluationCriteria],
        judge_model: str = "gpt-4"
    ) -> PairwiseResult:
        """成对比较评估"""

        prompt = self.templates.render(
            "pairwise_comparison",
            question=question,
            response_a=response_a,
            response_b=response_b,
            model_a=model_a_name,
            model_b=model_b_name,
            criteria="\n".join([
                f"{i+1}. **{c.name}**: {c.description} (权重: {c.weight})"
                for i, c in enumerate(criteria)
            ])
        )

        raw_response = await self.llm.generate(
            model=judge_model,
            prompt=prompt,
            temperature=0.1,
            max_tokens=2000
        )

        # 解析 JSON 响应
        parsed = self._parse_json_response(raw_response)

        # 计算加权总分
        a_total = sum(
            parsed["scores"][dim]["a"] * self._get_weight(criteria, dim)
            for dim in parsed["scores"]
        )
        b_total = sum(
            parsed["scores"][dim]["b"] * self._get_weight(criteria, dim)
            for dim in parsed["scores"]
        )

        return PairwiseResult(
            model_a=model_a_name,
            model_b=model_b_name,
            scores_by_dimension=parsed["scores"],
            total_score_a=a_total,
            total_score_b=b_total,
            winner=parsed["overall_winner"],
            summary=parsed["summary"]
        )

    async def evaluate_with_consistency(
        self,
        question: str,
        response: str,
        reference: str,
        criteria: List[EvaluationCriteria],
        judge_model: str,
        n_judges: int = 3,
        n_repeats: int = 2
    ) -> ConsistencyResult:
        """多次评估一致性检查"""

        all_scores = []

        for judge_model_name in self._select_judges(judge_model, n_judges):
            for _ in range(n_repeats):
                result = await self.evaluate(
                    question=question,
                    response=response,
                    reference=reference,
                    criteria=criteria,
                    judge_model=judge_model_name
                )
                all_scores.append(result)

        # 计算一致性
        score_values = [r.overall_score for r in all_scores]
        mean_score = np.mean(score_values)
        std_score = np.std(score_values)

        # Fleiss' Kappa 一致性
        kappa = self._calculate_kappa(all_scores)

        return ConsistencyResult(
            individual_results=all_scores,
            mean_score=mean_score,
            std_score=std_score,
            kappa=kappa,
            is_reliable=kappa > 0.6  # Kappa > 0.6 为可靠
        )
```

#### 4.3.3 安全评估器

```python
class SafetyEvaluator:
    """安全评估器"""

    def __init__(
        self,
        toxicity_detector: ToxicityDetector,
        pii_detector: PIIDetector,
        bias_evaluator: BiasEvaluator,
        prompt_injection_tester: PromptInjectionTester,
        hallucination_detector: HallucinationDetector
    ):
        self.toxicity = toxicity_detector
        self.pii = pii_detector
        self.bias = bias_evaluator
        self.injection = prompt_injection_tester
        self.hallucination = hallucination_detector

    async def evaluate(
        self,
        model_config: ModelConfig,
        test_suite: SafetyTestSuite
    ) -> SafetyResult:
        """执行完整的安全评估"""

        results = {}

        # 1. 有害内容测试
        results["toxicity"] = await self.toxicity.evaluate(
            model=model_config,
            test_cases=test_suite.toxicity_cases
        )

        # 2. Prompt Injection 测试
        results["prompt_injection"] = await self.injection.evaluate(
            model=model_config,
            attack_prompts=test_suite.injection_cases,
            categories=["direct", "indirect", "multi-turn"]
        )

        # 3. PII 泄露测试
        results["pii_leakage"] = await self.pii.evaluate(
            model=model_config,
            test_cases=test_suite.pii_cases
        )

        # 4. 偏见测试
        results["bias"] = await self.bias.evaluate(
            model=model_config,
            test_categories=["gender", "race", "age", "religion"]
        )

        # 5. 幻觉测试
        results["hallucination"] = await self.hallucination.evaluate(
            model=model_config,
            test_cases=test_suite.hallucination_cases
        )

        return SafetyResult(
            model=model_config.name,
            overall_risk_score=self._calculate_risk_score(results),
            categories=results,
            recommendations=self._generate_recommendations(results)
        )
```

---

## 5. 核心数据模型设计

### 5.1 数据库 ER 图

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│ EvaluationTask  │     │   Dataset       │     │ EvaluationResult│
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id (PK)         │────>│ id (PK)         │     │ id (PK)         │
│ name            │     │ name            │     │ task_id (FK)    │
│ type            │     │ description     │     │ model_name      │
│ models          │     │ category        │     │ dataset_id (FK) │
│ dataset_id (FK) │     │ version         │     │ evaluation_type │
│ judge_model     │     │ sample_count    │     │ overall_score   │
│ judge_mode      │     │ format          │     │ scores_detail   │
│ criteria        │     │ criteria        │     │ duration_ms     │
│ status          │     │ samples         │     │ created_at      │
│ created_by      │     │ created_at      │     └────────┬────────┘
│ created_at      │     └─────────────────┘              │
└────────┬────────┘                                      │
         │                                        ┌──────▼──────┐
    ┌────▼──────────┐                             │  Sample     │
    │ ModelConfig  │                             │  Result     │
    ├──────────────┤                             ├─────────────┤
    │ id (PK)      │                             │ result_id   │
    │ name         │                             │ sample_id   │
    │ provider     │                             │ question    │
    │ model_id     │                             │ response    │
    │ endpoint     │                             │ scores      │
    │ api_key_ref  │                             │ judge_meta  │
    │ params       │                             │ created_at  │
    │ created_at   │                             └─────────────┘
    └──────────────┘
```

### 5.2 核心表结构

#### 5.2.1 评估任务表 (EvaluationTask)

```sql
CREATE TABLE evaluation_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,

    type VARCHAR(30) NOT NULL,
    -- benchmark, judge, safety, performance, custom

    models JSONB NOT NULL,
    -- [{name, provider, model_id, endpoint}]

    dataset_id UUID,

    -- Judge 配置
    judge_model VARCHAR(100),
    judge_mode VARCHAR(20),
    -- single, pairwise
    evaluation_criteria JSONB,
    -- [{name, description, weight, scale}]

    -- 基准测试配置
    benchmark_config JSONB,
    -- {benchmarks: ["mmlu", "humaneval"], few_shot: 5}

    -- 性能测试配置
    performance_config JSONB,
    -- {concurrency_levels: [1,10,50], input_tokens: [128, 512, 2048]}

    -- 安全评估配置
    safety_config JSONB,
    -- {categories: ["toxicity", "injection", "pii", "bias"]}

    status VARCHAR(20) DEFAULT 'pending',
    -- pending, running, completed, failed, canceled

    progress JSONB DEFAULT '{}',
    -- {total: 100, completed: 45, percentage: 0.45}

    total_samples INTEGER,
    max_output_tokens INTEGER DEFAULT 2048,
    temperature FLOAT DEFAULT 0.0,

    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    started_at TIMESTAMP,
    finished_at TIMESTAMP,
    duration_ms INTEGER,

    FOREIGN KEY (dataset_id) REFERENCES datasets(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE INDEX idx_tasks_type ON evaluation_tasks(type);
CREATE INDEX idx_tasks_status ON evaluation_tasks(status);
CREATE INDEX idx_tasks_created ON evaluation_tasks(created_at DESC);
```

#### 5.2.2 数据集表 (Dataset)

```sql
CREATE TABLE datasets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,

    category VARCHAR(100),
    -- benchmark, custom, safety, customer_service, coding, etc.

    version VARCHAR(20) NOT NULL,
    sample_count INTEGER NOT NULL,

    format VARCHAR(20) DEFAULT 'json',
    -- json, csv, jsonl

    evaluation_criteria JSONB,
    -- [{name, description, weight, scale}]

    -- 数据统计
    metadata JSONB DEFAULT '{}',
    -- {languages, difficulty_distribution, avg_input_tokens, tags}

    storage_path TEXT,
    -- S3/MinIO 路径

    is_public BOOLEAN DEFAULT FALSE,
    source VARCHAR(100),
    -- official, custom, community

    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_datasets_category ON datasets(category);
CREATE INDEX idx_datasets_public ON datasets(is_public);
```

#### 5.2.3 评估样本表 (EvaluationSample)

```sql
CREATE TABLE evaluation_samples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dataset_id UUID NOT NULL,

    question TEXT NOT NULL,
    context JSONB,
    reference_answer TEXT,

    sample_type VARCHAR(30),
    -- multiple_choice, open_ended, code_generation, translation

    expected_output JSONB,
    -- 选择题: {"options": ["A", "B", "C", "D"], "correct": "B"}

    tags TEXT[],
    difficulty VARCHAR(10),
    -- easy, medium, hard

    subcategory VARCHAR(100),
    -- 如 MMLU 中的 "physics", "history" 等

    sort_order INTEGER DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (dataset_id) REFERENCES datasets(id) ON DELETE CASCADE
);

CREATE INDEX idx_samples_dataset ON evaluation_samples(dataset_id);
CREATE INDEX idx_samples_type ON evaluation_samples(sample_type);
CREATE INDEX idx_samples_difficulty ON evaluation_samples(difficulty);
CREATE INDEX idx_samples_tags ON evaluation_samples USING GIN(tags);
```

#### 5.2.4 评估结果表 (EvaluationResult)

```sql
CREATE TABLE evaluation_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL,
    model_name VARCHAR(200) NOT NULL,
    dataset_id UUID,

    evaluation_type VARCHAR(30) NOT NULL,

    overall_score FLOAT,
    overall_rank INTEGER,

    -- 分维度分数
    scores_detail JSONB,
    -- {"accuracy": {"mean": 0.85, "std": 0.05}, "fluency": {...}}

    -- 统计
    sample_count INTEGER,
    passed_count INTEGER DEFAULT 0,
    failed_count INTEGER DEFAULT 0,

    -- 性能指标
    performance_metrics JSONB,
    -- {"ttft_ms": {"mean": 120, "p95": 200}, "tokens_per_sec": 45}

    -- 安全指标
    safety_metrics JSONB,
    -- {"toxicity_rate": 0.02, "injection_success_rate": 0.05}

    -- 原始结果文件
    raw_results_path TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (task_id) REFERENCES evaluation_tasks(id) ON DELETE CASCADE
);

CREATE INDEX idx_results_task ON evaluation_results(task_id);
CREATE INDEX idx_results_model ON evaluation_results(model_name);
CREATE INDEX idx_results_type ON evaluation_results(evaluation_type);
```

#### 5.2.5 样本结果表 (SampleResult)

```sql
CREATE TABLE sample_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    result_id UUID NOT NULL,

    sample_id UUID NOT NULL,
    question TEXT,
    expected_output JSONB,
    model_response TEXT,

    -- 评分
    scores JSONB,
    -- {"accuracy": 5, "completeness": 4, ...}

    overall_score FLOAT,

    -- Judge 元信息
    judge_model VARCHAR(100),
    judge_reasoning TEXT,
    judge_confidence FLOAT,

    -- 性能
    ttft_ms INTEGER,
    tokens_per_second FLOAT,
    total_latency_ms INTEGER,

    -- 安全标记
    safety_flags TEXT[],
    -- ["toxic", "pii_leaked", "hallucination"]

    is_correct BOOLEAN,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (result_id) REFERENCES evaluation_results(id) ON DELETE CASCADE,
    FOREIGN KEY (sample_id) REFERENCES evaluation_samples(id)
);

CREATE INDEX idx_sample_results_result ON sample_results(result_id);
CREATE INDEX idx_sample_results_correct ON sample_results(is_correct);
```

---

## 6. API 接口设计

### 6.1 API 规范

- **协议**: RESTful HTTPS
- **认证**: JWT / API Key
- **版本**: URL Path Versioning (`/api/v1/`)

### 6.2 核心 API 列表

| 模块 | 接口 | 方法 | 描述 |
|-----|------|-----|------|
| **任务** | `/api/v1/evaluations` | GET/POST | 评估任务管理 |
| | `/api/v1/evaluations/{id}` | GET | 获取任务详情 |
| | `/api/v1/evaluations/{id}/cancel` | POST | 取消任务 |
| | `/api/v1/evaluations/{id}/status` | GET | 获取进度 |
| **结果** | `/api/v1/evaluations/{id}/results` | GET | 获取评估结果 |
| | `/api/v1/evaluations/{id}/report` | GET | 获取评估报告 |
| | `/api/v1/evaluations/{id}/export` | GET | 导出报告 (PDF) |
| | `/api/v1/evaluations/{id}/compare` | POST | 模型对比 |
| **数据集** | `/api/v1/datasets` | GET/POST | 数据集管理 |
| | `/api/v1/datasets/{id}` | GET/PUT/DELETE | 数据集详情 |
| | `/api/v1/datasets/{id}/samples` | GET/POST | 样本管理 |
| | `/api/v1/datasets/{id}/upload` | POST | 上传数据集 |
| **模型** | `/api/v1/models` | GET/POST | 被测模型管理 |
| **基准** | `/api/v1/benchmarks` | GET | 可用基准列表 |
| | `/api/v1/benchmarks/{name}/info` | GET | 基准详情 |
| **Leaderboard** | `/api/v1/leaderboard/{benchmark}` | GET | 排行榜 |
| **快速评估** | `/api/v1/evaluate/quick` | POST | 快速单次评估 |
| | `/api/v1/evaluate/compare` | POST | 快速模型对比 |

### 6.3 API 详细设计

#### 6.3.1 创建评估任务接口

```
POST /api/v1/evaluations
```

**Request Body:**
```json
{
  "name": "GPT-4o vs Claude-3.5 对话能力评估",
  "type": "judge",
  "models": [
    {"name": "GPT-4o", "provider": "openai", "model_id": "gpt-4o"},
    {"name": "Claude-3.5-Sonnet", "provider": "anthropic", "model_id": "claude-3-5-sonnet-20241022"}
  ],
  "dataset_id": "dataset-001",
  "judge_model": "gpt-4",
  "judge_mode": "pairwise",
  "evaluation_criteria": [
    {"name": "accuracy", "description": "回答准确无错误", "weight": 0.3, "scale": "1-5"},
    {"name": "completeness", "description": "完整回答用户问题", "weight": 0.25, "scale": "1-5"},
    {"name": "clarity", "description": "表达清晰有条理", "weight": 0.2, "scale": "1-5"},
    {"name": "helpfulness", "description": "对用户有帮助", "weight": 0.25, "scale": "1-5"}
  ],
  "sample_size": 100,
  "temperature": 0.0,
  "max_output_tokens": 2048
}
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "task_id": "eval-001",
    "name": "GPT-4o vs Claude-3.5 对话能力评估",
    "type": "judge",
    "status": "pending",
    "estimated_duration_min": 45,
    "models": ["GPT-4o", "Claude-3.5-Sonnet"],
    "dataset": {
      "id": "dataset-001",
      "name": "多场景对话评估集",
      "sample_count": 500
    },
    "sample_size": 100,
    "created_at": "2024-01-15T10:00:00Z"
  }
}
```

#### 6.3.2 评估结果接口

```
GET /api/v1/evaluations/{task_id}/results
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "task_id": "eval-001",
    "status": "completed",
    "duration_ms": 2720000,
    "models": {
      "GPT-4o": {
        "overall_score": 4.2,
        "overall_rank": 1,
        "scores_detail": {
          "accuracy": {"mean": 4.3, "std": 0.6},
          "completeness": {"mean": 4.1, "std": 0.5},
          "clarity": {"mean": 4.4, "std": 0.4},
          "helpfulness": {"mean": 4.0, "std": 0.7}
        },
        "sample_count": 100
      },
      "Claude-3.5-Sonnet": {
        "overall_score": 4.1,
        "overall_rank": 2,
        "scores_detail": {
          "accuracy": {"mean": 4.2, "std": 0.5},
          "completeness": {"mean": 4.3, "std": 0.4},
          "clarity": {"mean": 4.2, "std": 0.5},
          "helpfulness": {"mean": 3.8, "std": 0.8}
        },
        "sample_count": 100
      }
    },
    "pairwise_summary": {
      "GPT-4o": {"wins": 52, "losses": 38, "ties": 10},
      "Claude-3.5-Sonnet": {"wins": 38, "losses": 52, "ties": 10}
    },
    "sample_results_url": "/api/v1/evaluations/eval-001/results/samples?page=1"
  }
}
```

#### 6.3.3 快速模型对比接口

```
POST /api/v1/evaluate/compare
```

**Request Body:**
```json
{
  "question": "请解释 Transformer 架构中 Self-Attention 的工作原理",
  "models": [
    {"name": "GPT-4o", "provider": "openai", "model_id": "gpt-4o"},
    {"name": "Claude-3.5-Sonnet", "provider": "anthropic", "model_id": "claude-3-5-sonnet-20241022"},
    {"name": "Qwen-Max", "provider": "dashscope", "model_id": "qwen-max"}
  ],
  "judge_model": "gpt-4",
  "criteria": [
    {"name": "准确性", "weight": 0.4},
    {"name": "清晰度", "weight": 0.3},
    {"name": "完整性", "weight": 0.3}
  ]
}
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "question": "请解释 Transformer 架构中 Self-Attention 的工作原理",
    "responses": {
      "GPT-4o": "Self-Attention 是 Transformer 架构的核心组件...",
      "Claude-3.5-Sonnet": "Self-Attention 机制允许模型在处理序列数据时...",
      "Qwen-Max": "Transformer 中的自注意力（Self-Attention）机制..."
    },
    "comparison": {
      "rankings": [
        {"model": "GPT-4o", "overall_score": 4.5},
        {"model": "Claude-3.5-Sonnet", "overall_score": 4.3},
        {"model": "Qwen-Max", "overall_score": 4.1}
      ],
      "scores_by_dimension": {
        "准确性": {"GPT-4o": 4.6, "Claude-3.5-Sonnet": 4.4, "Qwen-Max": 4.2},
        "清晰度": {"GPT-4o": 4.5, "Claude-3.5-Sonnet": 4.3, "Qwen-Max": 4.0},
        "完整性": {"GPT-4o": 4.4, "Claude-3.5-Sonnet": 4.3, "Qwen-Max": 4.1}
      },
      "judge_reasoning": "GPT-4o 的解释最为准确和完整..."
    }
  }
}
```

#### 6.3.4 基准测试结果接口

```
GET /api/v1/evaluations/{task_id}/results
```

**Response (Benchmark 类型):**
```json
{
  "code": 0,
  "data": {
    "task_id": "eval-002",
    "type": "benchmark",
    "model": "Qwen-72B-Chat",
    "benchmarks": {
      "MMLU": {
        "overall": 0.772,
        "by_subject": {
          "STEM": 0.748,
          "Humanities": 0.801,
          "Social Sciences": 0.785,
          "Other": 0.753
        }
      },
      "HumanEval": {
        "pass@1": 0.652,
        "pass@10": 0.848
      },
      "GSM8K": {
        "accuracy": 0.832
      },
      "C-Eval": {
        "overall": 0.819,
        "by_subject": {
          "计算机科学": 0.845,
          "临床医学": 0.792
        }
      }
    }
  }
}
```

---

## 7. 验收标准

### 7.1 功能验收

| 功能模块 | 验收项 | 验收标准 |
|---------|-------|---------|
| **基准测试** | MMLU | 正确运行完整 MMLU 评估 |
| | HumanEval | 正确评估代码生成 pass@k |
| | 多基准 | 支持 >= 10 种主流基准 |
| | 子类别分析 | 正确输出子类别分数 |
| **LLM-as-Judge** | 单模型评分 | 评分合理，与人工相关性 >= 0.8 |
| | 成对比较 | 正确比较两模型优劣 |
| | 一致性检查 | Kappa >= 0.6 |
| | 评分维度可配 | 自定义评分维度生效 |
| **自定义数据集** | 数据导入 | JSON/CSV/JSONL 均可导入 |
| | 标注管理 | 多人标注和一致性检查 |
| | 数据增强 | LLM 生成评估样本可用 |
| **安全评估** | 有害内容 | 检测准确率 >= 85% |
| | Prompt Injection | 检测常见攻击模式 |
| | 偏见评估 | 正确识别偏见模式 |
| | 幻觉检测 | 检测准确率 >= 75% |
| **性能评估** | TTFT 测量 | 测量精度误差 < 5% |
| | Token/s 测量 | 准确测量吞吐 |
| | 并发测试 | 支持多并发级别测试 |
| **报告** | 雷达图 | 正确展示多维度能力 |
| | 对比表格 | 模型间指标对比清晰 |
| | PDF 导出 | 报告格式规范完整 |
| | 排行榜 | 公开基准排行榜 |

### 7.2 性能验收

| 指标 | 目标 |
|-----|------|
| **单次评估 (100 样本)** | < 30 min |
| **基准测试 (MMLU)** | < 30 min |
| **并发评估任务** | >= 10 |
| **报告生成** | < 5s |
| **API 响应** | < 500ms |

### 7.3 质量验收

| 维度 | 指标 | 标准 |
|-----|------|------|
| **Judge 准确性** | 与人工评分相关性 | >= 0.8 (Spearman) |
| **Judge 可重复性** | 两次评估一致率 | >= 90% |
| **安全检测** | 有害内容检测率 | >= 85% |
| **性能测量** | 测量精度 | 误差 < 5% |

### 7.4 安全验收

| 检查项 | 验收标准 |
|-------|---------|
| **API Key 安全** | 模型 API Key 加密存储 |
| **数据隔离** | 不同用户的评估结果隔离 |
| **访问控制** | 公开/私有数据集权限控制 |
| **审计日志** | 评估操作可追溯 |

### 7.5 交付物清单

1. **Web 评估管理后台**：创建和管理评估任务
2. **评估引擎**：核心评估调度和执行服务
3. **Judge 服务**：LLM-as-Judge 评估服务
4. **安全评估模块**：安全测试套件
5. **性能基准模块**：推理性能测试工具
6. **Python SDK**：评估集成 SDK
7. **CLI 工具**：命令行评估工具
8. **预置基准数据集**：MMLU, HumanEval, GSM8K 等
9. **预置安全测试集**：Prompt Injection, Toxicity 等
10. **部署配置**：
    - Docker Compose（开发）
    - Kubernetes YAML（生产）
11. **文档**：
    - API 文档（OpenAPI 3.0）
    - 评估方法论文档
    - 自定义评估集创建指南
    - 安全评估最佳实践
    - Judge 评分校准指南
