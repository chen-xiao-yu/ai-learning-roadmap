# 项目十四：CI-CD自动化流水线

## 1. 项目概述

## 1.1 项目背景

AI 工程项目的持续集成和持续部署面临独特挑战：

- **模型文件大**：AI 模型文件动辄数 GB，传统 CI/CD 流水线难以高效处理
- **GPU 测试环境**：模型训练和推理测试需要 GPU 资源，传统 CI Runner 无法满足
- **多模态验证**：需要验证模型精度、推理性能、数据管道等多维度指标
- **部署流程复杂**：模型部署涉及容器构建、模型加载、A/B 测试等特殊步骤
- **实验追踪**：需要关联代码变更、模型版本、实验指标之间的因果关系

AI 项目的 CI/CD 自动化流水线需要提供：

- **代码 CI**：代码检查、单元测试、集成测试自动化
- **模型 CD**：模型训练触发、验证、部署的自动化流水线
- **GPU 调度**：动态分配 GPU 资源给 CI/CD 任务
- **质量门禁**：基于模型精度、推理性能等指标的自动决策
- **发布管理**：版本打标签、变更日志、灰度发布管理

## 1.2 项目目标

本项目旨在构建一个**面向 AI 工程的 CI/CD 自动化流水线平台**，具备以下核心能力：

1. **灵活流水线**：YAML 定义、DAG 调度、条件执行的流水线引擎
2. **GPU Runner**：支持 GPU 环境的分布式任务执行器
3. **质量门禁**：基于多维度指标的自动化质量检查
4. **模型管线**：从数据到训练到部署的端到端自动化
5. **可观测性**：流水线可视化、日志聚合、性能分析

## 1.3 核心价值

| 价值维度 | 描述 |
|---------|------|
| **用户价值** | 将手动发布流程自动化，减少人为错误，提升交付速度 |
| **商业价值** | AI DevOps 基础设施，可面向 AI 团队提供 CI/CD SaaS 服务 |
| **技术价值** | 掌握 CI/CD 引擎、容器编排、分布式任务、质量工程等核心技术 |

---

## 2. 用户故事和功能需求

### 2.1 用户角色

| 角色 | 描述 | 权限 |
|-----|------|-----|
| **开发者** | 提交代码触发流水线 | 查看流水线状态、日志 |
| **算法工程师** | 触发模型训练和评估流水线 | 配置训练任务、查看指标 |
| **DevOps 工程师** | 管理流水线模板和 Runner | 配置 Runner、管理模板 |
| **项目经理** | 查看交付状态和质量报告 | 查看报告、审批发布 |

### 2.2 功能需求详述

#### F1: 流水线引擎

**用户故事**：作为开发者，我可以通过 YAML 文件定义流水线，代码提交后自动触发执行。

**功能点**：
- **YAML 定义**：使用 YAML 文件声明式定义流水线
- **DAG 调度**：支持有向无环图的任务依赖关系
- **条件执行**：基于条件决定是否执行某个阶段
- **并行执行**：无依赖的任务并行执行
- **串行执行**：有依赖的任务串行执行
- **手动触发**：支持手动触发和参数化运行
- **定时触发**：Cron 定时触发
- **事件触发**：Git Push / PR / Tag 事件触发

**流水线 YAML 示例**：

```yaml
# .aicd/pipeline.yaml
name: ai-model-ci-cd
version: "1.0"

trigger:
  events:
    - push:
        branches: [main, develop]
    - pull_request:
        branches: [main]
  paths:
    - "src/**"
    - "models/**"
    - "data/**"

variables:
  MODEL_NAME: "sentiment-classifier"
  PYTHON_VERSION: "3.11"
  CUDA_VERSION: "12.1"

stages:
  - name: lint
    display_name: "代码检查"
    image: python:3.11-slim
    script:
      - pip install ruff mypy
      - ruff check src/
      - mypy src/
    timeout: 5m

  - name: unit_test
    display_name: "单元测试"
    image: python:3.11
    needs: [lint]
    script:
      - pip install -r requirements.txt
      - pip install pytest pytest-cov
      - pytest tests/unit/ --cov=src --cov-report=xml
    artifacts:
      - name: coverage-report
        path: coverage.xml
    coverage:
      type: cobertura
      path: coverage.xml
      threshold: 80
    timeout: 10m

  - name: data_validation
    display_name: "数据验证"
    image: python:3.11
    needs: [lint]
    script:
      - python scripts/validate_data.py --data-dir data/
    timeout: 15m

  - name: model_train
    display_name: "模型训练"
    image: nvidia/cuda:12.1-runtime-ubuntu22.04
    gpu: true
    gpu_count: 1
    gpu_type: "A100"
    needs: [unit_test, data_validation]
    script:
      - pip install torch torchvision transformers
      - python scripts/train.py --config configs/production.yaml
    artifacts:
      - name: model-checkpoint
        path: checkpoints/
        expire_in: 7d
      - name: training-metrics
        path: metrics/
    timeout: 120m
    when:
      - branch: main
        paths: ["models/**", "src/**"]

  - name: model_evaluate
    display_name: "模型评估"
    image: nvidia/cuda:12.1-runtime-ubuntu22.04
    gpu: true
    needs: [model_train]
    script:
      - python scripts/evaluate.py --checkpoint checkpoints/latest/ --output results/
    artifacts:
      - name: evaluation-results
        path: results/
    quality_gate:
      metrics:
        - name: accuracy
          threshold: 0.90
          comparison: greater_than
          baseline: "last_successful"
        - name: f1_score
          threshold: 0.88
          comparison: greater_than
        - name: inference_latency_ms
          threshold: 100
          comparison: less_than
    timeout: 30m

  - name: model_package
    display_name: "模型打包"
    image: python:3.11
    needs: [model_evaluate]
    script:
      - python scripts/package_model.py --checkpoint checkpoints/latest/ --format onnx --output dist/
    artifacts:
      - name: packaged-model
        path: dist/
        expire_in: 30d
    timeout: 10m

  - name: deploy_staging
    display_name: "部署到 Staging"
    image: python:3.11
    needs: [model_package]
    environment: staging
    script:
      - python scripts/deploy.py --model dist/model.onnx --env staging --endpoint /v1/predict
    timeout: 10m
    when:
      - branch: main

  - name: smoke_test
    display_name: "冒烟测试"
    image: python:3.11
    needs: [deploy_staging]
    script:
      - python scripts/smoke_test.py --endpoint https://staging-api.example.com/v1/predict
    timeout: 5m

  - name: deploy_production
    display_name: "部署到 Production"
    image: python:3.11
    needs: [smoke_test]
    environment: production
    approval: true
    script:
      - python scripts/deploy.py --model dist/model.onnx --env production --endpoint /v1/predict
    timeout: 10m
    when:
      - branch: main
        event: push
```

#### F2: GPU Runner 管理

**用户故事**：作为 DevOps 工程师，我可以管理 GPU Runner 池，支持 CI 任务使用 GPU 资源。

**功能点**：
- **Runner 注册**：GPU 节点自注册到平台
- **资源池管理**：CPU Pool、GPU Pool 分开管理
- **动态分配**：根据任务需求动态分配 GPU 类型（A100/H100/V100）
- **GPU 隔离**：任务间 GPU 显存和计算隔离
- **环境管理**：预配置 CUDA、cuDNN、Python 等环境
- **缓存管理**：模型文件、数据集、Docker 镜像多级缓存
- **任务超时**：自动清理超时任务释放资源

#### F3: 质量门禁 (Quality Gate)

**用户故事**：作为项目经理，系统在关键节点自动检查质量指标，未达标自动阻断。

**功能点**：
- **代码质量**：覆盖率、静态分析、代码规范检查
- **模型精度**：Accuracy、F1、AUC 等指标门禁
- **性能指标**：推理延迟、吞吐量、资源消耗
- **安全扫描**：依赖漏洞扫描、敏感信息检测
- **基线对比**：与上一版本对比，指标不允许下降
- **审批流程**：关键阶段需要人工审批
- **阻断策略**：失败时可选阻断 / 警告 / 忽略

**质量门禁配置**：

```yaml
quality_gates:
  - name: code_coverage
    type: coverage
    threshold: 80
    comparison: greater_than_or_equal

  - name: model_accuracy
    type: metric
    source: "metrics/evaluation.json"
    path: "$.accuracy"
    threshold: 0.90
    comparison: greater_than
    baseline: "last_main"
    regression_limit: 0.02

  - name: inference_latency_p99
    type: metric
    source: "metrics/benchmark.json"
    path: "$.latency.p99"
    threshold: 100
    comparison: less_than
    unit: "ms"

  - name: security_scan
    type: security
    scanner: trivy
    severity: HIGH,CRITICAL
    action: block

  - name: model_size
    type: artifact
    path: "dist/model.onnx"
    threshold: "500MB"
    comparison: less_than
```

#### F4: 模型训练管线

**用户故事**：作为算法工程师，我配置训练参数后，系统自动完成从数据准备到模型注册的全流程。

**功能点**：
- **数据准备**：自动拉取和验证训练数据
- **超参数管理**：超参数配置和版本化
- **分布式训练**：支持多 GPU / 多节点分布式训练
- **实验追踪**：自动记录训练指标、超参数、环境信息
- **模型注册**：训练完成后自动注册到模型仓库
- **自动回滚**：指标不达标时自动回滚到上一版本

#### F5: 构建和部署

**用户故事**：作为 DevOps 工程师，我配置部署流程后，代码合并到主分支自动部署到生产环境。

**功能点**：
- **Docker 构建**：自动构建 Docker 镜像并推送到镜像仓库
- **模型容器化**：将模型和推理代码打包为容器镜像
- **多环境部署**：支持 dev、staging、production 多环境
- **蓝绿部署**：蓝绿切换部署策略
- **金丝雀发布**：逐步增加新版本流量比例
- **回滚机制**：一键回滚到上一版本
- **部署确认**：关键环境部署需审批

#### F6: 通知与集成

**用户故事**：作为开发者，我需要在流水线失败或成功时收到通知。

**功能点**：
- **邮件通知**：流水线状态变更邮件通知
- **即时消息**：钉钉、飞书、Slack、企业微信通知
- **Git 状态**：在 Git Commit 和 PR 上显示流水线状态
- **Webhook**：自定义 Webhook 回调
- **审批通知**：需要审批时推送通知

#### F7: 可视化与报表

**用户故事**：作为项目经理，我可以查看流水线的整体运行状况和质量趋势。

**功能点**：
- **流水线拓扑图**：可视化任务依赖关系和执行状态
- **实时日志**：实时查看任务执行日志
- **构建时间分析**：各阶段耗时统计和优化建议
- **质量趋势图**：覆盖率、精度等指标的趋势变化
- **部署历史**：查看所有部署记录和回滚历史
- **资源使用报表**：GPU/CPU 资源使用统计

---

## 3. 非功能需求

### 3.1 性能指标

| 指标 | 要求 | 说明 |
|-----|------|------|
| **流水线调度延迟** | < 3s | 从触发到第一个任务启动 |
| **日志推送延迟** | < 1s | 实时日志流 |
| **最大并行任务数** | >= 100 | 集群级别 |
| **GPU 调度延迟** | < 30s | 从排队到任务启动 |
| **Artifact 传输** | >= 100 MB/s | 大文件传输速度 |
| **系统可用性** | >= 99.9% | CI/CD 平台 |

### 3.2 可靠性要求

| 指标 | 目标 | 说明 |
|-----|------|------|
| **任务重试** | 自动重试 3 次 | 失败任务自动重试 |
| **Runner 高可用** | 故障自动剔除 | 不可用 Runner 自动移除 |
| **日志持久化** | >= 90 天 | 构建日志保留时间 |
| **Artifact 保留** | 可配置 7-90 天 | 构建产物保留策略 |

### 3.3 安全需求

| 指标 | 要求 |
|-----|------|
| **密钥管理** | 集成 Vault / 环境变量加密存储 |
| **Runner 隔离** | 容器级别隔离，非特权运行 |
| **代码安全** | 支持 Trivy / Snyk 安全扫描 |
| **访问控制** | RBAC 权限模型 |
| **审计日志** | 所有操作记录审计 |

---

## 4. 技术架构建议

### 4.1 系统架构图

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    用户层                                            │
│    ┌─────────────┐      ┌─────────────┐      ┌─────────────┐                      │
│    │   Web UI    │      │    CLI      │      │   Git Hook  │                      │
│    │ (流水线管理)  │      │  (命令行)   │      │  (事件触发)  │                      │
│    └──────┬──────┘      └──────┬──────┘      └──────┬──────┘                      │
└───────────┼───────────────────┼───────────────────┼──────────────────────────────┘
            │                   │                   │
            └───────────────────┼───────────────────┘
                                │
            ┌───────────────────▼───────────────────┐
            │            API Server                  │
            │    (认证、流水线 CRUD、触发器)           │
            └───────────────────┬───────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                  控制平面                       │
        │  ┌─────────────────────────────────────────┐  │
        │  │        Pipeline Engine                  │  │
        │  │        (流水线引擎)                       │  │
        │  │  - YAML 解析                             │  │
        │  │  - DAG 构建                              │  │
        │  │  - 任务调度                              │  │
        │  │  - 条件判断                              │  │
        │  │  - 质量门禁                              │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │        Task Scheduler                    │  │
        │  │        (任务调度器)                       │  │
        │  │  - CPU 任务调度                           │  │
        │  │  - GPU 任务调度                           │  │
        │  │  - 优先级队列                             │  │
        │  │  - 公平调度                               │  │
        │  └─────────────────────────────────────────┘  │
        │  ┌─────────────────────────────────────────┐  │
        │  │        Artifact Manager                  │  │
        │  │        (制品管理)                         │  │
        │  │  - 制品上传/下载                          │  │
        │  │  - 版本管理                               │  │
        │  │  - 缓存管理                               │  │
        │  └─────────────────────────────────────────┘  │
        └───────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                  执行平面                       │
        │  ┌──────────────┐  ┌──────────────────────┐  │
        │  │  CPU Runner  │  │    GPU Runner         │  │
        │  │  ┌──────────┐│  │  ┌────────────────┐  │  │
        │  │  │ Container ││  │  │  GPU Container │  │  │
        │  │  │ Executor  ││  │  │  + CUDA        │  │  │
        │  │  └──────────┘│  │  └────────────────┘  │  │
        │  │  Pool: 50    │  │  Pool: 10 (A100)     │  │
        │  └──────────────┘  └──────────────────────┘  │
        └───────────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                    数据层                       │
        │  ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
        │  │PostgreSQL│ │  Redis   │ │  S3/MinIO    │  │
        │  │(流水线元 │ │ (任务队列│ │ (制品存储/   │  │
        │  │ 数据)    │ │  /缓存) │ │  日志存储)    │  │
        │  └──────────┘ └──────────┘ └──────────────┘  │
        │  ┌──────────┐ ┌──────────┐                    │
        │  │  Kafka   │ │ ClickHouse│                   │
        │  │ (事件流) │ │ (指标存储)│                   │
        │  └──────────┘ └──────────┘                    │
        └──────────────────────────────────────────────┘
```

### 4.2 技术栈选型

| 组件 | 推荐技术 | 备选方案 |
|-----|---------|---------|
| **流水线引擎** | 自研 (Python) | Dagger, Temporal |
| **任务队列** | Celery + Redis | RQ, Bull |
| **消息队列** | Kafka | RabbitMQ, Redis Streams |
| **容器执行** | Docker SDK / Kubernetes Jobs | Podman |
| **GPU 调度** | Kubernetes GPU Operator | 自研 GPU 调度 |
| **制品存储** | S3 / MinIO | Nexus, JFrog Artifactory |
| **日志存储** | Loki / S3 | Elasticsearch |
| **指标存储** | ClickHouse | Prometheus + VictoriaMetrics |
| **后端框架** | Python FastAPI + Go | 纯 Go |
| **前端框架** | React + Ant Design Pro | Vue |
| **Git 集成** | GitHub API / GitLab API | Gitea API |

### 4.3 核心模块设计

#### 4.3.1 流水线引擎

```python
class PipelineEngine:
    """流水线引擎：解析 DAG、调度任务、管理生命周期"""

    def __init__(
        self,
        task_scheduler: TaskScheduler,
        quality_gate: QualityGateEngine,
        artifact_manager: ArtifactManager,
        notification_service: NotificationService,
        pipeline_store: PipelineStore,
        log_collector: LogCollector
    ):
        self.scheduler = task_scheduler
        self.quality_gate = quality_gate
        self.artifacts = artifact_manager
        self.notifications = notification_service
        self.store = pipeline_store
        self.logs = log_collector

    async def execute_pipeline(
        self,
        pipeline_config: PipelineConfig,
        trigger: TriggerInfo
    ) -> PipelineRun:
        """执行流水线"""

        # 1. 解析流水线 YAML，构建 DAG
        dag = self._build_dag(pipeline_config)

        # 2. 创建 Pipeline Run 记录
        run = await self.store.create_run(
            pipeline_name=pipeline_config.name,
            trigger=trigger,
            stages=dag.all_stages(),
            variables=pipeline_config.variables
        )

        # 3. 通知流水线开始
        await self.notifications.notify(
            event="pipeline.started",
            pipeline=run
        )

        # 4. 启动调度循环
        asyncio.create_task(self._run_loop(run, dag))

        return run

    async def _run_loop(
        self,
        run: PipelineRun,
        dag: PipelineDAG
    ):
        """流水线调度循环"""

        while not dag.is_complete():
            # 获取所有可执行的任务（依赖已完成）
            ready_tasks = dag.get_ready_tasks()

            for task_name in ready_tasks:
                task_config = dag.get_task(task_name)
                run_task = run.get_task(task_name)

                # 检查条件是否满足
                if not self._check_conditions(task_config, run):
                    run_task.skip("Condition not met")
                    dag.mark_completed(task_name, status="skipped")
                    continue

                # 检查质量门禁（来自前置阶段）
                if not await self._check_quality_gates(task_config, run):
                    run_task.fail("Quality gate failed")
                    dag.mark_completed(task_name, status="failed")
                    await self._handle_failure(run, dag, task_name)
                    break

                # 检查是否需要审批
                if task_config.approval:
                    run_task.wait_approval()
                    dag.mark_completed(task_name, status="pending_approval")
                    # 不阻塞其他并行任务
                    continue

                # 提交任务到调度器
                run_task.start()
                asyncio.create_task(
                    self._execute_task(run, task_name, task_config)
                )

            # 等待任一任务完成
            await asyncio.sleep(1)

        # 流水线完成
        final_status = self._determine_final_status(run, dag)
        run.complete(final_status)
        await self.notifications.notify(
            event=f"pipeline.{final_status}",
            pipeline=run
        )

    async def _execute_task(
        self,
        run: PipelineRun,
        task_name: str,
        task_config: TaskConfig
    ):
        """执行单个任务"""

        run_task = run.get_task(task_name)
        start_time = time.monotonic()

        try:
            # 1. 拉取依赖制品
            if task_config.artifacts_input:
                await self.artifacts.download(
                    run_id=run.id,
                    artifacts=task_config.artifacts_input,
                    dest="/workspace/artifacts/input/"
                )

            # 2. 提交到调度器执行
            result = await self.scheduler.submit(
                task_id=run_task.id,
                config=task_config,
                callback_url=f"/internal/tasks/{run_task.id}/callback"
            )

            # 3. 等待任务完成（通过 callback 或轮询）
            task_result = await self._wait_for_result(run_task.id, task_config.timeout)

            # 4. 上传制品
            if task_config.artifacts_output:
                await self.artifacts.upload(
                    run_id=run.id,
                    task_name=task_name,
                    artifacts=task_config.artifacts_output,
                    source="/workspace/artifacts/output/"
                )

            # 5. 提取质量指标
            if task_config.quality_gate:
                metrics = self.quality_gate.extract_metrics(
                    task_config.quality_gate,
                    result
                )
                run_task.set_metrics(metrics)

            # 6. 标记完成
            latency_ms = (time.monotonic() - start_time) * 1000
            run_task.complete(
                status="success",
                latency_ms=latency_ms
            )

        except TimeoutError:
            run_task.fail("Task timed out")
            await self.scheduler.cancel(run_task.id)
        except Exception as e:
            run_task.fail(str(e))
            await self.scheduler.cancel(run_task.id)

    def _build_dag(self, config: PipelineConfig) -> PipelineDAG:
        """从配置构建 DAG"""
        dag = PipelineDAG()

        for stage in config.stages:
            dag.add_node(
                name=stage.name,
                task=stage,
                dependencies=stage.needs or []
            )

        # 验证 DAG（无环检测）
        if dag.has_cycle():
            raise ValueError("Pipeline DAG contains a cycle")

        return dag
```

#### 4.3.2 质量门禁引擎

```python
class QualityGateEngine:
    """质量门禁引擎"""

    async def evaluate(
        self,
        gate: QualityGateConfig,
        run: PipelineRun,
        completed_tasks: List[str]
    ) -> GateResult:
        """评估质量门禁"""

        results = []
        all_passed = True

        for check in gate.checks:
            result = await self._evaluate_check(check, run, completed_tasks)
            results.append(result)

            if not result.passed:
                all_passed = False
                if check.action == "block":
                    break

        return GateResult(
            passed=all_passed,
            checks=results
        )

    async def _evaluate_check(
        self,
        check: QualityCheck,
        run: PipelineRun,
        completed_tasks: List[str]
    ) -> CheckResult:
        """评估单个检查项"""

        if check.type == "coverage":
            # 代码覆盖率检查
            actual = run.get_task_metric(
                check.source_task, "coverage"
            )
            passed = self._compare(
                actual, check.threshold, check.comparison
            )
            return CheckResult(
                name=check.name,
                type="coverage",
                actual=actual,
                threshold=check.threshold,
                passed=passed
            )

        elif check.type == "metric":
            # 模型指标检查
            metrics = run.get_task_artifact_json(
                check.source_task, check.source_file
            )
            actual = self._extract_json_path(metrics, check.path)

            passed = self._compare(actual, check.threshold, check.comparison)

            # 基线对比
            if check.baseline and passed:
                baseline_value = await self._get_baseline_value(
                    check.baseline, check.name
                )
                if baseline_value is not None:
                    regression = actual - baseline_value
                    if abs(regression) > check.regression_limit:
                        passed = False

            return CheckResult(
                name=check.name,
                type="metric",
                actual=actual,
                threshold=check.threshold,
                passed=passed,
                baseline=baseline_value if check.baseline else None
            )

        elif check.type == "security":
            # 安全扫描检查
            scan_result = run.get_task_artifact_json(
                check.source_task, "security_scan.json"
            )
            critical_count = sum(
                1 for v in scan_result.get("vulnerabilities", [])
                if v.get("severity") in check.severity
            )
            passed = critical_count == 0
            return CheckResult(
                name=check.name,
                type="security",
                actual=f"{critical_count} vulnerabilities",
                threshold="0",
                passed=passed
            )

    def _compare(self, actual, threshold, comparison):
        """比较实际值和阈值"""
        comparisons = {
            "greater_than": lambda a, t: a > t,
            "greater_than_or_equal": lambda a, t: a >= t,
            "less_than": lambda a, t: a < t,
            "less_than_or_equal": lambda a, t: a <= t,
            "equal": lambda a, t: a == t,
        }
        return comparisons[comparison](actual, threshold)
```

---

## 5. 核心数据模型设计

### 5.1 数据库 ER 图

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Pipeline      │     │   PipelineRun   │     │     Task        │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id (PK)         │────<│ id (PK)         │────<│ id (PK)         │
│ name            │     │ pipeline_id (FK)│     │ run_id (FK)     │
│ project_id      │     │ run_number      │     │ name            │
│ config_yaml     │     │ trigger_type    │     │ stage_name      │
│ config_hash     │     │ trigger_info    │     │ status          │
│ is_active       │     │ status          │     │ image           │
│ created_at      │     │ variables       │     │ script          │
└─────────────────┘     │ started_at      │     │ gpu_required    │
                        │ finished_at     │     │ gpu_type        │
                        │ duration_ms     │     │ started_at      │
                        │ created_at      │     │ finished_at     │
                        └────────┬────────┘     │ duration_ms     │
                                 │              │ artifacts       │
                                 │              │ metrics         │
                                 │              └─────────────────┘
    ┌─────────────────┐     ┌────▼──────┐     ┌─────────────────┐
    │    Runner       │     │  Artifact │     │  QualityGate   │
    ├─────────────────┤     ├───────────┤     ├─────────────────┤
    │ id (PK)         │     │ id (PK)   │     │ id (PK)         │
    │ name            │     │ run_id    │     │ run_id (FK)     │
    │ runner_type     │     │ task_name │     │ stage_name      │
    │ gpu_type        │     │ name      │     │ status          │
    │ gpu_count       │     │ path      │     │ checks          │
    │ status          │     │ size      │     │ result          │
    │ labels          │     │ storage   │     │ evaluated_at    │
    │ last_heartbeat  │     │ checksum  │     └─────────────────┘
    │ current_task_id │     │ created_at│
    │ created_at      │     └───────────┘
    └─────────────────┘
```

### 5.2 核心表结构

#### 5.2.1 流水线表 (Pipeline)

```sql
CREATE TABLE pipelines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    project_id UUID NOT NULL,

    config_yaml TEXT NOT NULL,
    config_hash VARCHAR(64) NOT NULL,

    is_active BOOLEAN DEFAULT TRUE,
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (project_id) REFERENCES projects(id)
);

CREATE INDEX idx_pipelines_project ON pipelines(project_id);
CREATE INDEX idx_pipelines_active ON pipelines(is_active);
```

#### 5.2.2 流水线运行表 (PipelineRun)

```sql
CREATE TABLE pipeline_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pipeline_id UUID NOT NULL,
    run_number INTEGER NOT NULL,

    trigger_type VARCHAR(30) NOT NULL,
    -- push, pull_request, manual, schedule, webhook

    trigger_info JSONB DEFAULT '{}',
    -- {branch, commit_sha, pr_number, actor, schedule, params}

    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    -- pending, running, success, failed, canceled, waiting_approval

    variables JSONB DEFAULT '{}',

    started_at TIMESTAMP,
    finished_at TIMESTAMP,
    duration_ms INTEGER,

    commit_sha VARCHAR(40),
    commit_message TEXT,
    branch VARCHAR(200),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (pipeline_id) REFERENCES pipelines(id),
    UNIQUE(pipeline_id, run_number)
);

CREATE INDEX idx_runs_pipeline ON pipeline_runs(pipeline_id);
CREATE INDEX idx_runs_status ON pipeline_runs(status);
CREATE INDEX idx_runs_branch ON pipeline_runs(branch);
CREATE INDEX idx_runs_created ON pipeline_runs(created_at DESC);
```

#### 5.2.3 任务表 (Task)

```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    run_id UUID NOT NULL,
    stage_name VARCHAR(200) NOT NULL,
    display_name VARCHAR(200),

    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    -- pending, queued, running, success, failed, skipped, canceled, waiting_approval

    image VARCHAR(500),
    script TEXT[],

    -- 资源需求
    gpu_required BOOLEAN DEFAULT FALSE,
    gpu_type VARCHAR(50),
    gpu_count INTEGER DEFAULT 0,
    cpu_limit INTEGER,
    memory_limit VARCHAR(50),

    -- Runner 分配
    runner_id UUID,
    runner_type VARCHAR(20),
    -- cpu, gpu

    -- 质量门禁
    quality_gate JSONB,

    -- 超时
    timeout_seconds INTEGER,

    -- 执行结果
    exit_code INTEGER,
    started_at TIMESTAMP,
    finished_at TIMESTAMP,
    duration_ms INTEGER,

    -- 重试
    retry_count INTEGER DEFAULT 0,
    max_retries INTEGER DEFAULT 2,

    -- 日志
    log_file_path TEXT,

    -- 指标
    metrics JSONB DEFAULT '{}',
    -- {coverage: 85, accuracy: 0.92, ...}

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (run_id) REFERENCES pipeline_runs(id) ON DELETE CASCADE,
    FOREIGN KEY (runner_id) REFERENCES runners(id)
);

CREATE INDEX idx_tasks_run ON tasks(run_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_runner ON tasks(runner_id);
```

#### 5.2.4 制品表 (Artifact)

```sql
CREATE TABLE artifacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    run_id UUID NOT NULL,
    task_id UUID,

    name VARCHAR(200) NOT NULL,
    path VARCHAR(500) NOT NULL,
    size_bytes BIGINT,
    checksum VARCHAR(64),

    storage_type VARCHAR(20) DEFAULT 's3',
    storage_path TEXT NOT NULL,

    expire_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (run_id) REFERENCES pipeline_runs(id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES tasks(id)
);

CREATE INDEX idx_artifacts_run ON artifacts(run_id);
CREATE INDEX idx_artifacts_task ON artifacts(task_id);
CREATE INDEX idx_artifacts_expire ON artifacts(expire_at) WHERE expire_at IS NOT NULL;
```

#### 5.2.5 Runner 表 (Runner)

```sql
CREATE TABLE runners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL UNIQUE,

    runner_type VARCHAR(20) NOT NULL,
    -- cpu, gpu

    gpu_type VARCHAR(50),
    -- A100, H100, V100, RTX4090

    gpu_count INTEGER DEFAULT 0,
    total_gpu_memory_gb INTEGER,

    status VARCHAR(20) NOT NULL DEFAULT 'idle',
    -- idle, busy, offline, draining

    labels TEXT[],

    current_task_id UUID,
    total_tasks_completed INTEGER DEFAULT 0,
    total_tasks_failed INTEGER DEFAULT 0,

    last_heartbeat TIMESTAMP,

    ip_address VARCHAR(45),
    os_info VARCHAR(100),
    cuda_version VARCHAR(20),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_runners_status ON runners(status);
CREATE INDEX idx_runners_type ON runners(runner_type);
```

---

## 6. API 接口设计

### 6.1 API 规范

- **协议**: RESTful HTTPS + WebSocket (实时日志)
- **认证**: JWT / API Token
- **版本**: URL Path Versioning (`/api/v1/`)

### 6.2 核心 API 列表

| 模块 | 接口 | 方法 | 描述 |
|-----|------|-----|------|
| **流水线** | `/api/v1/pipelines` | GET/POST | 流水线管理 |
| | `/api/v1/pipelines/{id}` | GET/PUT/DELETE | 流水线详情 |
| | `/api/v1/pipelines/{id}/trigger` | POST | 手动触发 |
| **运行** | `/api/v1/pipelines/{id}/runs` | GET | 运行历史 |
| | `/api/v1/runs/{id}` | GET | 运行详情 |
| | `/api/v1/runs/{id}/cancel` | POST | 取消运行 |
| | `/api/v1/runs/{id}/retry` | POST | 重试运行 |
| | `/api/v1/runs/{id}/approve` | POST | 审批通过 |
| **任务** | `/api/v1/runs/{id}/tasks` | GET | 任务列表 |
| | `/api/v1/runs/{id}/tasks/{name}/logs` | GET | 任务日志 (WebSocket) |
| | `/api/v1/runs/{id}/tasks/{name}/artifacts` | GET | 任务制品 |
| **Runner** | `/api/v1/runners` | GET | Runner 列表 |
| | `/api/v1/runners/{id}` | GET/DELETE | Runner 管理 |
| **制品** | `/api/v1/artifacts/{id}/download` | GET | 下载制品 |
| **质量门禁** | `/api/v1/runs/{id}/quality-gates` | GET | 门禁结果 |
| **Webhook** | `/webhook/github` | POST | GitHub Webhook |
| | `/webhook/gitlab` | POST | GitLab Webhook |

### 6.3 API 详细设计

#### 6.3.1 触发流水线接口

```
POST /api/v1/pipelines/{pipeline_id}/trigger
```

**Request Body:**
```json
{
  "branch": "main",
  "commit_sha": "abc123def456",
  "variables": {
    "MODEL_VERSION": "v2.0",
    "DEPLOY_ENV": "staging",
    "TRAIN_EPOCHS": "10"
  }
}
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "run_id": "run-001",
    "pipeline_name": "ai-model-ci-cd",
    "run_number": 42,
    "trigger_type": "manual",
    "branch": "main",
    "status": "pending",
    "stages": [
      {"name": "lint", "status": "pending", "needs": []},
      {"name": "unit_test", "status": "pending", "needs": ["lint"]},
      {"name": "data_validation", "status": "pending", "needs": ["lint"]},
      {"name": "model_train", "status": "pending", "needs": ["unit_test", "data_validation"]},
      {"name": "model_evaluate", "status": "pending", "needs": ["model_train"]},
      {"name": "deploy_staging", "status": "pending", "needs": ["model_evaluate"]},
      {"name": "deploy_production", "status": "pending", "needs": ["smoke_test"]}
    ],
    "url": "https://cicd.example.com/pipelines/pipeline-001/runs/42",
    "created_at": "2024-01-15T10:00:00Z"
  }
}
```

#### 6.3.2 流水线运行详情接口

```
GET /api/v1/runs/{run_id}
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "run_id": "run-001",
    "pipeline_name": "ai-model-ci-cd",
    "run_number": 42,
    "status": "running",
    "trigger": {
      "type": "push",
      "branch": "main",
      "commit_sha": "abc123",
      "commit_message": "feat: upgrade model architecture to v2",
      "actor": "developer-01"
    },
    "started_at": "2024-01-15T10:00:05Z",
    "duration_ms": 185000,
    "tasks": [
      {
        "name": "lint",
        "display_name": "代码检查",
        "status": "success",
        "runner_type": "cpu",
        "started_at": "2024-01-15T10:00:05Z",
        "finished_at": "2024-01-15T10:00:45Z",
        "duration_ms": 40000
      },
      {
        "name": "unit_test",
        "display_name": "单元测试",
        "status": "success",
        "runner_type": "cpu",
        "started_at": "2024-01-15T10:00:50Z",
        "finished_at": "2024-01-15T10:02:30Z",
        "duration_ms": 100000,
        "metrics": {
          "coverage": 87.5,
          "tests_passed": 142,
          "tests_failed": 0
        }
      },
      {
        "name": "model_train",
        "display_name": "模型训练",
        "status": "running",
        "runner_type": "gpu",
        "gpu_type": "A100",
        "started_at": "2024-01-15T10:03:00Z",
        "duration_ms": 95000
      },
      {
        "name": "model_evaluate",
        "display_name": "模型评估",
        "status": "pending"
      }
    ],
    "quality_gates": []
  }
}
```

#### 6.3.3 GitHub Webhook 接口

```
POST /webhook/github
X-GitHub-Event: push
X-Hub-Signature-256: sha256=xxx
```

**请求体** (GitHub push event):
```json
{
  "ref": "refs/heads/main",
  "before": "old_sha",
  "after": "new_sha",
  "repository": {
    "id": 12345,
    "name": "ai-model",
    "full_name": "org/ai-model",
    "clone_url": "https://github.com/org/ai-model.git"
  },
  "head_commit": {
    "id": "abc123",
    "message": "feat: upgrade model to v2",
    "author": {"name": "Developer"},
    "timestamp": "2024-01-15T10:00:00Z"
  },
  "pusher": {"name": "developer-01"}
}
```

---

## 7. 验收标准

### 7.1 功能验收

| 功能模块 | 验收项 | 验收标准 |
|---------|-------|---------|
| **流水线引擎** | YAML 解析 | 正确解析多阶段流水线 |
| | DAG 调度 | 按依赖关系正确调度 |
| | 并行执行 | 无依赖任务并行 |
| | 条件执行 | 条件满足/不满足正确跳过 |
| | 多种触发 | Push/PR/手动/定时触发 |
| **GPU Runner** | GPU 任务 | 正确分配和释放 GPU |
| | 环境隔离 | 任务间环境完全隔离 |
| | 缓存 | Docker 镜像和数据集缓存生效 |
| **质量门禁** | 覆盖率检查 | 低于阈值自动阻断 |
| | 模型精度 | 精度下降自动告警 |
| | 安全扫描 | 高危漏洞自动阻断 |
| | 审批流程 | 需审批阶段正确等待 |
| **构建部署** | Docker 构建 | 正确构建并推送镜像 |
| | 多环境部署 | dev/staging/prod 部署正确 |
| | 回滚 | 一键回滚到上一版本 |
| **制品管理** | 上传/下载 | 制品正确上传和下载 |
| | 过期清理 | 过期制品自动清理 |
| **通知** | 状态通知 | 成功/失败正确发送通知 |
| | Git 状态 | PR 上显示流水线状态 |

### 7.2 性能验收

| 指标 | 目标 |
|-----|------|
| **调度延迟** | < 3s |
| **日志推送延迟** | < 1s |
| **最大并行任务** | >= 100 |
| **GPU 调度延迟** | < 30s |
| **制品传输速度** | >= 100 MB/s |

### 7.3 安全验收

| 检查项 | 验收标准 |
|-------|---------|
| **密钥管理** | 敏感变量加密存储 |
| **Runner 隔离** | 容器非特权运行 |
| **安全扫描** | 集成漏洞扫描 |
| **Webhook 验证** | HMAC 签名验证 |
| **审计日志** | 所有操作可追溯 |

### 7.4 交付物清单

1. **Web 管理后台**：流水线管理和可视化
2. **流水线引擎**：核心调度引擎服务
3. **GPU Runner Agent**：Runner 注册和执行 Agent
4. **CLI 工具**：命令行流水线管理
5. **Webhook 服务**：Git 平台集成
6. **Helm Charts**：一键部署平台
7. **流水线模板库**：常用 AI 项目流水线模板
8. **文档**：
   - API 文档
   - 流水线 YAML 语法文档
   - Runner 安装文档
   - 质量门禁配置指南
