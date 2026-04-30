# 项目二十：自动化测试Agent

## 1. 项目概述

### 1.1 背景

在AI应用开发中，测试是保障质量的关键环节。传统的自动化测试需要大量的人工编写测试用例、维护测试脚本，且难以适应AI应用快速迭代的需求。AI Agent可以通过理解需求文档、代码变更，自动生成测试用例、执行测试、生成报告，大幅提升测试效率。

### 1.2 目标

构建一个能够自动理解测试需求、生成测试用例、执行UI/接口自动化测试、进行代码覆盖率分析的AI Agent系统，降低测试工程师的工作负担，提升测试覆盖率和效率。

### 1.3 核心价值

- **自动化生成测试用例**：根据需求文档、代码变更自动生成测试用例
- **智能测试执行**：支持UI自动化、API测试、单元测试的统一执行
- **缺陷自动定位**：结合代码分析定位缺陷根因
- **持续集成集成**：无缝对接CI/CD流水线

---

## 2. 用户故事和功能需求

### 2.1 用户角色

| 角色 | 描述 |
|------|------|
| 测试工程师 | 创建测试任务、审查AI生成的测试用例、执行测试 |
| 开发工程师 | 查看测试报告、修复缺陷、配置测试规则 |
| DevOps工程师 | 集成CI/CD、配置测试环境、管理测试资源 |
| 产品经理 | 查看测试覆盖率、质量报告 |

### 2.2 功能需求

#### F1: 需求理解与测试用例生成

**功能描述**：Agent能够理解产品需求文档（PRD）、用户故事（User Story），自动生成对应的测试用例。

**详细功能点**：

```
F1.1 需求文档解析
- 支持导入 Markdown、Confluence、飞书文档
- 提取功能点、验收标准、业务规则
- 识别边界条件、异常场景

F1.2 测试用例生成
- 基于需求文档生成正向用例
- 自动推导边界值、等价类
- 生成异常流程、负向用例
- 输出标准测试用例格式（Xmind、Excel、Jira格式）

F1.3 代码变更分析
- 接入Git仓库，分析代码Diff
- 根据变更范围确定影响面
- 针对变更代码生成增量测试用例
```

**用户故事**：
```
作为测试工程师，我希望Agent能自动理解产品需求文档并生成测试用例，
这样我就不用从零编写重复的基础用例，可以专注于复杂场景的测试设计。
```

#### F2: UI自动化测试

**功能描述**：通过自然语言描述，Agent能够自动生成Playwright/Puppeteer/Cypress测试脚本并执行。

**详细功能点**：

```
F2.1 页面元素识别
- 截图/URL输入，自动分析页面结构
- 生成元素定位器（CSS、XPath、Text）
- 智能处理动态ID、Shadow DOM

F2.2 测试脚本生成
- 自然语言描述 → Playwright/Puppeteer/Cypress脚本
- 支持数据驱动、Page Object模式
- 自动处理等待、弹窗、iframe

F2.3 跨浏览器测试
- 支持 Chrome、Firefox、Safari、Edge
- 并行执行多浏览器测试
- 生成兼容性报告
```

**代码示例**（自然语言 → Playwright脚本）：

```typescript
// 用户输入的自然语言
const userInput = "在搜索框输入'AI工程师'，点击搜索按钮，验证结果列表包含'学习路线'";

// Agent生成的Playwright脚本
class SearchPage {
  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[type="search"], input[placeholder*="搜索"]');
    this.searchButton = page.locator('button:has-text("搜索"), button[type="submit"]');
    this.resultsList = page.locator('.results li, .search-results .item');
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await this.resultsList.first().waitFor({ state: 'visible' });
  }

  async verifyResultsContains(text: string) {
    const count = await this.resultsList.filter({ hasText: text }).count();
    expect(count).toBeGreaterThan(0);
  }
}

// 执行测试
const page = await browser.newPage();
const searchPage = new SearchPage(page);
await searchPage.search('AI工程师');
await searchPage.verifyResultsContains('学习路线');
```

#### F3: API自动化测试

**功能描述**：自动生成并执行API测试用例，支持参数化、断言、关联。

**详细功能点**：

```
F3.1 接口解析
- 支持OpenAPI/Swagger、Postman Collection导入
- 自动解析请求参数、响应结构
- 生成参数组合矩阵

F3.2 测试用例生成
- 正向用例：必填参数、可选参数
- 异常用例：参数为空、类型错误、边界值
- 关联用例：Token传递、参数引用

F3.3 测试执行
- 支持HTTP/GraphQL/gRPC
- 并发执行、定时执行、事件触发
- 详细执行日志和断言结果
```

**API测试示例**：

```python
# Agent生成的API测试代码
import pytest
import requests
from typing import Dict, Any

class APITestGenerator:
    def __init__(self, base_url: str):
        self.base_url = base_url
        self.session = requests.Session()

    def generate_test_cases(self, openapi_spec: Dict[str, Any]):
        """根据OpenAPI规范生成测试用例"""
        test_cases = []
        for path, methods in openapi_spec.get("paths", {}).items():
            for method, details in methods.items():
                if method.upper() in ["GET", "POST", "PUT", "DELETE"]:
                    test_cases.append({
                        "name": f"{method.upper()} {path}",
                        "method": method.upper(),
                        "endpoint": path,
                        "params": details.get("parameters", []),
                        "requestBody": details.get("requestBody"),
                    })
        return test_cases

    def execute_test(self, test_case: Dict):
        """执行单个测试用例"""
        url = f"{self.base_url}{test_case['endpoint']}"
        response = self.session.request(
            method=test_case["method"],
            url=url,
            json=test_case.get("requestBody", {}).get("content", {}).get("application/json")
        )
        return response

# 生成的测试执行
@pytest.mark.parametrize("test_case", generated_cases)
def test_api_scenarios(test_case):
    response = api.execute_test(test_case)
    assert response.status_code in [200, 201, 204]
```

#### F4: 测试执行与报告

**功能描述**：统一的测试执行引擎，支持分布式执行、实时日志、智能报告。

**详细功能点**：

```
F4.1 分布式执行
- 支持Docker容器、K8s集群
- 测试用例智能分片
- 失败用例自动重试

F4.2 实时日志
- WebSocket推送执行日志
- 截图/视频录制（UI测试）
- 性能数据采集

F4.3 智能报告
- 自动分类：Passed/Failed/Skipped/Blocked
- 失败原因分析、根因定位
- 与缺陷管理系统集成（Jira、禅道）
```

---

## 3. 非功能需求

### 3.1 性能指标

| 指标 | 要求 |
|------|------|
| 测试用例生成速度 | 单个需求文档（1000字）生成用例 < 30秒 |
| UI测试执行速度 | 单个用例执行 < 5秒（不含页面加载） |
| API测试并发数 | 支持 100+ 并发请求 |
| 报告生成时间 | 1000个用例的报告 < 10秒 |

### 3.2 准确性要求

| 指标 | 要求 |
|------|------|
| 测试用例覆盖率 | 功能覆盖率 > 85% |
| 用例生成准确率 | 有效用例占比 > 90% |
| 缺陷检测率 | 已知缺陷检出率 > 80% |

### 3.3 可用性要求

- **SLA**: 99.5% 可用性
- **恢复时间**: 故障后 5 分钟内恢复
- **操作响应**: 页面操作 < 1秒响应

### 3.4 安全要求

- 测试脚本隔离执行，防止恶意代码
- API密钥、凭证加密存储
- 操作日志审计

---

## 4. 技术架构建议

### 4.1 系统架构

```
┌─────────────────────────────────────────────────────────────────┐
│                        用户交互层                                  │
│  Web控制台 │ CLI工具 │ IDE插件 │ CI/CD集成                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                        API网关层                                  │
│  REST API │ WebSocket │ gRPC                                    │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      核心服务层                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ 需求解析引擎 │  │ 用例生成引擎 │  │ 测试执行引擎 │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ 代码分析引擎 │  │ 报告生成引擎 │  │ 调度引擎     │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      工具集成层                                   │
│  Playwright │ Pytest │ Newman │ Git │ JIRA │ Confluence         │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      数据存储层                                   │
│  PostgreSQL │ Redis │ MinIO │ Elasticsearch                       │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 技术栈

| 层级 | 技术选型 |
|------|---------|
| 前端 | React 18 + TypeScript + TailwindCSS |
| 后端 | Python FastAPI + Node.js Express |
| 数据库 | PostgreSQL + Redis + Elasticsearch |
| 消息队列 | RabbitMQ / Redis Stream |
| 容器编排 | Docker + Kubernetes |
| UI自动化 | Playwright + Puppeteer + Cypress |
| API测试 | requests + pytest + Newman |
| AI模型 | GPT-4 / Claude API |

### 4.3 核心模块设计

```python
# 测试执行引擎 - Python
class TestExecutionEngine:
    """统一的测试执行引擎"""

    def __init__(self, config: TestConfig):
        self.config = config
        self.executors = {
            'ui': UIExecutor(),
            'api': APIExecutor(),
            'unit': UnitTestExecutor(),
        }
        self.report_generator = ReportGenerator()

    async def execute_test_suite(self, suite: TestSuite) -> TestReport:
        """执行测试套件"""
        results = []

        # 分布式执行
        tasks = []
        for batch in self._split_suite(suite):
            task = asyncio.create_task(self._execute_batch(batch))
            tasks.append(task)

        batch_results = await asyncio.gather(*tasks)
        results.extend(sum(batch_results, []))

        # 生成报告
        return self.report_generator.generate(results)

    async def _execute_batch(self, batch: TestBatch) -> List[TestResult]:
        """执行一批测试"""
        executor = self.executors[batch.type]
        return await executor.execute(batch)
```

```typescript
// AI用例生成服务 - TypeScript
interface TestCaseGenerator {
  generateFromRequirements(doc: RequirementDoc): Promise<TestCase[]>;
  generateFromCodeChanges(changes: CodeDiff): Promise<TestCase[]>;
  generateFromUI(url: string): Promise<UIAutoScript>;
}

class AIAnalyzerService {
  private llm: LLMClient;
  private codeParser: CodeParser;
  private uiDetector: UIDetector;

  async analyzeAndGenerate(input: TestInput): Promise<GenerationResult> {
    // 1. 理解需求/代码
    const analysis = await this.analyzeInput(input);

    // 2. 生成测试用例
    const testCases = await this.llm.generate([
      PromptTemplates.testCaseGeneration(analysis)
    ]);

    // 3. 验证和优化
    const validated = await this.validateTestCases(testCases, input.context);

    // 4. 去重和归类
    return this.organizeTestCases(validated);
  }
}
```

---

## 5. 核心数据模型设计

### 5.1 ER图

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Requirement  │     │  TestSuite   │     │  TestCase    │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │────<│ id (PK)      │────<│ id (PK)      │
│ title        │     │ name         │     │ title        │
│ content      │     │ type         │     │ type         │
│ source       │     │ requirement_id│    │ status       │
│ version      │     │ created_at   │     │ priority     │
│ created_at   │     │ config       │     │ script       │
└──────────────┘     └──────────────┘     └──────────────┘
       │                                         │
       │                                         │
       ▼                                         ▼
┌──────────────┐                         ┌──────────────┐
│ CodeChange   │                         │ TestResult   │
├──────────────┤                         ├──────────────┤
│ id (PK)      │                         │ id (PK)      │
│ repo_id      │                         │ case_id (FK) │
│ commit_hash  │                         │ status       │
│ diff_content │                         │ duration     │
│ analyzed_at  │                         │ logs         │
└──────────────┘                         │ screenshots  │
                                         │ created_at   │
                                         └──────────────┘
```

### 5.2 数据库表结构

```sql
-- 需求文档表
CREATE TABLE requirements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(500) NOT NULL,
    content TEXT NOT NULL,
    source VARCHAR(100),  -- 'markdown', 'confluence', 'feishu'
    source_url VARCHAR(1000),
    version VARCHAR(50),
    tags JSONB DEFAULT '[]',
    metadata JSONB DEFAULT '{}',
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 测试套件表
CREATE TABLE test_suites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL,  -- 'ui', 'api', 'unit', 'integration'
    requirement_id UUID REFERENCES requirements(id),
    config JSONB DEFAULT '{}',
    environment JSONB DEFAULT '{}',
    status VARCHAR(50) DEFAULT 'draft',
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 测试用例表
CREATE TABLE test_cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    suite_id UUID REFERENCES test_suites(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium',  -- 'critical', 'high', 'medium', 'low'
    status VARCHAR(50) DEFAULT 'draft',
    preconditions TEXT,
    test_steps JSONB DEFAULT '[]',
    test_data JSONB DEFAULT '{}',
    expected_results TEXT,
    automation_script TEXT,  -- Playwright/Pytest脚本
    tags JSONB DEFAULT '[]',
    created_by UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 测试执行结果表
CREATE TABLE test_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id UUID REFERENCES test_cases(id) ON DELETE CASCADE,
    execution_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL,  -- 'passed', 'failed', 'skipped', 'blocked'
    duration_ms INTEGER,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    logs TEXT,
    screenshots JSONB DEFAULT '[]',  -- [{url, timestamp}]
    videos JSONB DEFAULT '[]',
    stack_trace TEXT,
    metadata JSONB DEFAULT '{}'
);

-- 执行记录表
CREATE TABLE test_executions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    suite_id UUID REFERENCES test_suites(id),
    environment VARCHAR(100),
    triggered_by VARCHAR(100),  -- 'manual', 'schedule', 'ci_cd', 'webhook'
    trigger_config JSONB,
    total_cases INTEGER,
    passed INTEGER DEFAULT 0,
    failed INTEGER DEFAULT 0,
    skipped INTEGER DEFAULT 0,
    blocked INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);
```

---

## 6. API接口设计

### 6.1 核心API列表

| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /api/v1/requirements | 创建需求文档 |
| GET | /api/v1/requirements/{id} | 获取需求详情 |
| POST | /api/v1/requirements/{id}/generate-cases | 生成测试用例 |
| GET | /api/v1/suites | 获取测试套件列表 |
| POST | /api/v1/suites | 创建测试套件 |
| POST | /api/v1/suites/{id}/execute | 执行测试套件 |
| GET | /api/v1/executions/{id} | 获取执行结果 |
| POST | /api/v1/code-changes/analyze | 分析代码变更 |
| GET | /api/v1/reports/{execution_id} | 生成测试报告 |

### 6.2 详细API定义

#### 6.2.1 生成测试用例

```yaml
POST /api/v1/requirements/{requirement_id}/generate-cases
Content-Type: application/json

Request:
{
  "generation_type": "full",  # "full" | "incremental" | "regression"
  "test_types": ["ui", "api"],
  "options": {
    "include_boundary": true,
    "include_negative": true,
    "min_cases_per_requirement": 5,
    "max_cases_per_requirement": 50
  }
}

Response:
{
  "task_id": "uuid",
  "status": "processing",
  "progress": 0,
  "created_cases": 0,
  "websocket_url": "wss://api.example.com/ws/tasks/{task_id}"
}

# WebSocket消息推送
{
  "type": "progress",
  "task_id": "uuid",
  "progress": 50,
  "generated": 15,
  "status": "processing"
}

{
  "type": "completed",
  "task_id": "uuid",
  "result": {
    "total_generated": 32,
    "suite_id": "uuid",
    "cases": [
      {
        "id": "uuid",
        "title": "验证用户登录功能",
        "type": "ui",
        "priority": "high",
        "confidence": 0.95
      }
    ]
  }
}
```

#### 6.2.2 执行测试

```yaml
POST /api/v1/suites/{suite_id}/execute
Content-Type: application/json

Request:
{
  "environment": "staging",
  "parallel": true,
  "max_workers": 10,
  "retry_failed": true,
  "retry_count": 2,
  "capture_screenshots": "on_failure",  # "always" | "on_failure" | "never"
  "capture_video": false,
  "timeout": 3600
}

Response:
{
  "execution_id": "uuid",
  "status": "queued",
  "estimated_duration": 1800,
  "websocket_url": "wss://api.example.com/ws/executions/{execution_id}"
}

# WebSocket实时更新
{
  "type": "execution_started",
  "execution_id": "uuid",
  "total_cases": 100
}

{
  "type": "case_completed",
  "execution_id": "uuid",
  "case_id": "uuid",
  "status": "passed",
  "duration_ms": 2340
}

{
  "type": "execution_completed",
  "execution_id": "uuid",
  "summary": {
    "total": 100,
    "passed": 85,
    "failed": 12,
    "skipped": 3,
    "blocked": 0,
    "duration_seconds": 1450
  }
}
```

#### 6.2.3 分析代码变更

```yaml
POST /api/v1/code-changes/analyze
Content-Type: application/json

Request:
{
  "repo_url": "https://github.com/org/repo",
  "commit_range": "abc123..def456",
  "branch": "main",
  "auth_token": "ghp_xxx"  # 可选，使用仓库凭证
}

Response:
{
  "analysis_id": "uuid",
  "status": "processing",
  "changes_summary": {
    "files_changed": 25,
    "additions": 500,
    "deletions": 100,
    "files": [
      {
        "path": "src/services/user.ts",
        "change_type": "modified",
        "risk_level": "high",
        "affected_endpoints": ["/api/users", "/api/users/:id"],
        "impacted_modules": ["用户管理"]
      }
    ]
  },
  "suggested_test_cases": 15
}
```

---

## 7. 验收标准

### 7.1 功能验收

| ID | 功能点 | 验收条件 | 测试方法 |
|----|--------|---------|---------|
| AC-01 | 需求文档解析 | 能正确解析Markdown格式的需求文档 | 上传测试文档，验证解析结果 |
| AC-02 | 测试用例生成 | 生成的用例覆盖需求文档中描述的功能点 | 用覆盖率工具检测 |
| AC-03 | UI测试生成 | 自然语言描述能生成可执行的Playwright脚本 | 执行生成脚本，验证功能 |
| AC-04 | API测试生成 | 能根据OpenAPI规范生成有效测试用例 | 执行生成的用例，验证API |
| AC-05 | 分布式执行 | 支持在多台机器上并行执行测试 | 配置多节点，执行100+用例 |
| AC-06 | 测试报告 | 能生成包含截图、日志、统计的完整报告 | 查看报告完整性 |

### 7.2 性能验收

| ID | 指标 | 目标值 | 测试方法 |
|----|------|--------|---------|
| PC-01 | 用例生成速度 | 单个需求生成<30秒 | 计时测试100个需求 |
| PC-02 | API测试并发 | 100并发请求无失败 | 负载测试 |
| PC-03 | UI测试并行 | 10个用例并行执行<60秒 | 并发计时 |
| PC-04 | 报告生成 | 1000用例报告<10秒 | 计时测试 |

### 7.3 质量验收

| ID | 指标 | 目标值 | 测试方法 |
|----|------|--------|---------|
| QC-01 | 用例有效率 | >90% | 人工审查生成用例 |
| QC-02 | 缺陷检出率 | >80% | 植入缺陷，验证检出 |
| QC-03 | 误报率 | <5% | 统计假阳性数量 |

### 7.4 交付物清单

- [ ] 源代码仓库（Git）
- [ ] 部署文档（Docker/K8s）
- [ ] API接口文档（Swagger/OpenAPI）
- [ ] 用户使用手册
- [ ] 测试用例模板
- [ ] CI/CD集成示例（GitHub Actions、GitLab CI）
- [ ] 性能测试报告

---

## 附录：CLI工具设计

```bash
# 安装
npm install -g @ai-test-agent/cli

# 登录
test-agent login --api-key <your-api-key>

# 生成测试用例
test-agent generate --requirement ./docs/prd.md --output ./tests

# 执行测试
test-agent run --suite ./tests/suite.yaml --env staging

# 查看报告
test-agent report --execution-id <id>

# CI/CD集成
test-agent ci --provider github --trigger on-push
```
