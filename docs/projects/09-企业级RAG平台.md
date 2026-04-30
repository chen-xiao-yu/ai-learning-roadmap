# 项目九：企业级 RAG 平台

## 1. 项目概述

## 1.1 项目背景

Retrieval-Augmented Generation（RAG，检索增强生成）是当前大语言模型应用的主流架构。RAG 通过从外部知识库中检索相关信息，结合大语言模型生成更准确、更可信的答案，被广泛应用于：

- **企业知识管理**：整合企业内部文档，支持智能问答
- **客服系统**：结合产品文档和 FAQ，提供精准的自动回复
- **数据分析**：基于业务数据库的自然语言查询
- **内容创作**：基于参考资料的内容生成

然而，将 RAG 从概念验证（POC）到生产环境存在诸多挑战：

- **数据源多样**：需要对接多种数据源（文件存储、数据库、API）
- **数据处理复杂**：需要处理各种格式的文档（PDF、Word、网页等）
- **检索质量控制**：需要优化检索策略，提升答案质量
- **系统稳定性**：需要保证系统的高可用和高性能
- **运维管理**：需要完善的可观测性和运维工具

## 1.2 项目目标

本项目旨在构建一个**企业级 RAG 平台**，具备以下核心能力：

1. **多数据源接入**：支持文件存储、数据库、API 等多种数据源
2. **智能文档处理**：自动解析、切片、清洗各种格式的文档
3. **多策略检索**：支持向量检索、关键词检索、混合检索等多种策略
4. **可配置 LLM**：支持接入多种大语言模型，灵活配置
5. **质量监控**：完善的检索质量和回答质量监控
6. **运营管理**：提供完善的后台管理功能

## 1.3 核心价值

| 价值维度 | 描述 |
|---------|------|
| **用户价值** | 一站式构建企业级 AI 应用，快速上线智能问答 |
| **商业价值** | 可作为 PaaS 平台，为企业提供 RAG as a Service |
| **技术价值** | 掌握 RAG 全栈技术、分布式系统、微服务架构 |

---

## 2. 用户故事和功能需求

### 2.1 用户角色

| 角色 | 描述 | 权限 |
|-----|------|-----|
| **普通用户** | 使用 AI 应用进行问答 | 问答、查看历史 |
| **应用开发者** | 创建和管理 AI 应用 | 应用管理、数据源配置、Prompt 配置 |
| **数据管理员** | 管理数据源和文档 | 数据源管理、文档管理、索引管理 |
| **系统管理员** | 管理系统配置和用户 | 全功能访问 |

### 2.2 功能需求详述

#### F1: 应用管理

**用户故事**：作为应用开发者，我希望能够快速创建一个 AI 应用，配置数据源、Prompt 和模型参数，无需编写代码。

**功能点**：
- **应用创建**：一键创建 AI 应用，选择模板
- **应用配置**：配置应用名称、描述、Logo
- **数据源绑定**：关联数据源到应用
- **Prompt 配置**：可视化编辑 System Prompt
- **模型配置**：选择 LLM 模型，配置模型参数
- **检索策略配置**：配置检索策略、重排序策略
- **应用预览**：在线预览应用效果
- **应用发布**：将应用发布到生产环境

**子功能**：
| 功能 | 描述 |
|-----|------|
| 应用模板 | 提供多种预设模板（客服、文档助手、报告生成等） |
| 版本管理 | 支持应用配置的版本管理 |
| 克隆应用 | 复制已有应用配置 |
| 应用统计 | 查看应用的使用统计 |

#### F2: 数据源管理

**用户故事**：作为数据管理员，我希望能够方便地管理各种数据源，包括文件存储、数据库、API 等，并监控数据同步状态。

**功能点**：
- **文件数据源**：
  - 支持本地文件系统、S3/MinIO、WebDAV
  - 支持文件格式：PDF、Word、Excel、PPT、Markdown、TXT、HTML
  - 支持文件夹同步
  - 支持增量同步
- **数据库数据源**：
  - 支持 MySQL、PostgreSQL、MongoDB
  - 支持自定义 SQL 查询
  - 支持定时同步
- **API 数据源**：
  - 支持 REST API
  - 支持自定义认证（API Key、Bearer Token、OAuth）
  - 支持轮询和 Webhook 两种模式
- **同步管理**：
  - 手动触发同步
  - 定时同步配置
  - 同步状态监控
  - 同步历史记录

#### F3: 文档处理

**用户故事**：作为数据管理员，我希望系统能够自动处理各种格式的文档，包括解析内容、智能分块、去重清洗等。

**功能点**：
- **文档解析**：
  - PDF 解析（文本提取、表格提取、图像 OCR）
  - Word 解析（段落、表格、列表）
  - Excel 解析（表格、多 Sheet）
  - HTML 解析（结构化提取）
  - Markdown 解析
- **智能分块**：
  - 基于段落分块
  - 基于语义分块（使用 Embedding 模型）
  - 可配置块大小和重叠
  - 支持标题层级保持
- **数据清洗**：
  - HTML 标签移除
  - 特殊字符处理
  - 连续空白合并
  - 编码问题处理
- **去重检测**：
  - 内容 Hash 去重
  - 语义去重（使用 Embedding 相似度）

#### F4: 检索配置

**用户故事**：作为应用开发者，我希望能够灵活配置检索策略，包括检索模式、相似度阈值、重排序等，以优化检索质量。

**功能点**：
- **检索模式**：
  - 向量检索（基于 Embedding 相似度）
  - 关键词检索（BM25）
  - 混合检索（向量+关键词融合）
- **向量配置**：
  - Embedding 模型选择
  - 向量维度配置
  - 索引类型选择（HNSW/IVF）
- **检索参数**：
  - Top-K 数量
  - 相似度阈值
  - 召回数量（召回多于最终展示）
- **重排序**：
  - 支持 Cross-Encoder 重排序
  - 可配置重排序 Top-N
  - 自定义重排序模型
- **过滤条件**：
  - 基于元数据过滤
  - 基于时间范围过滤
  - 支持白名单/黑名单

#### F5: Prompt 工程

**用户故事**：作为应用开发者，我希望能够通过可视化界面配置 Prompt 模板，包括 System Prompt、User Prompt、Few-shot 示例等。

**功能点**：
- **System Prompt**：
  - 可视化编辑器
  - 变量插入（{context}, {question}, {history}）
  - 角色设定模板
  - 参考资料引用格式
- **User Prompt 模板**：
  - 自定义问题格式化
  - 历史对话上下文
  - 多轮对话模板
- **Few-shot 示例**：
  - 添加示例问答对
  - 示例管理（CRUD）
  - 示例条件触发
- **输出控制**：
  - 输出格式模板（JSON/Markdown）
  - 长度控制
  - 关键词约束

#### F6: 问答体验

**用户故事**：作为普通用户，我希望能够通过自然语言提问，快速获得准确的答案，并能看到答案的参考资料。

**功能点**：
- **智能问答**：
  - 自然语言理解
  - 多轮对话支持
  - 追问补全
  - 追问推荐
- **答案展示**：
  - 答案文本展示
  - 参考文档列表
  - 关键段落引用（高亮）
  - 相关性分数展示
- **反馈机制**：
  - 点赞/点踩
  - 详细反馈
  - 纠错功能

#### F7: 质量监控

**用户故事**：作为系统管理员，我希望能够监控系统的运行状态和回答质量，及时发现问题并优化。

**功能点**：
- **检索质量监控**：
  - 检索召回率统计
  - 检索相关性分布
  - 无检索结果分析
- **回答质量监控**：
  - 回答满意度统计
  - 负面反馈分析
  - 回答长度分布
- **系统监控**：
  - API 调用统计
  - 延迟分布
  - 错误率统计
  - LLM Token 消耗
- **日志分析**：
  - 问答日志查询
  - 检索日志查询
  - 异常日志告警

---

## 3. 非功能需求

### 3.1 性能指标

| 指标 | 要求 | 说明 |
|-----|------|-----|
| **问答响应时间 (P50)** | < 3s | 含检索+生成 |
| **问答响应时间 (P99)** | < 10s | 含复杂检索 |
| **文档索引吞吐量** | >= 500 docs/s | 文本页/秒 |
| **并发用户数** | >= 500 | 同时在线用户 |
| **API QPS** | >= 1000 | 系统总吞吐 |

### 3.2 可扩展性

| 维度 | 要求 |
|-----|------|
| **数据规模** | 支持 1 亿+ 文档块 |
| **应用数量** | 支持 1000+ 应用实例 |
| **数据源类型** | 支持扩展新数据源类型 |
| **LLM 接入** | 支持接入新的 LLM 提供商 |

### 3.3 可用性

| 指标 | 要求 |
|-----|------|
| **系统可用性** | >= 99.9% |
| **故障恢复时间** | < 15 分钟 |
| **数据备份** | 每日全量，实时增量 |

### 3.4 安全需求

| 类别 | 要求 |
|-----|------|
| **认证授权** | OAuth 2.0 / API Key |
| **数据加密** | TLS 传输，AES 存储加密 |
| **租户隔离** | 逻辑隔离，数据权限控制 |
| **审计日志** | 全量操作日志 |
| **敏感词过滤** | 输入输出敏感词检测 |

---

## 4. 技术架构建议

### 4.1 系统架构图

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                    客户端层                                          │
│    ┌─────────────┐      ┌─────────────┐      ┌─────────────┐                      │
│    │   Web UI    │      │  Admin UI   │      │  API SDK    │                      │
│    │  (用户界面)  │      │  (管理后台)  │      │ (Python/JS) │                      │
│    └──────┬──────┘      └──────┬──────┘      └──────┬──────┘                      │
└───────────┼───────────────────┼───────────────────┼──────────────────────────────┘
            │                   │                   │
            └───────────────────┼───────────────────┘
                                │ HTTPS
            ┌───────────────────▼───────────────────┐
            │             API Gateway                │
            │   (Kong/AWS API Gateway)               │
            │   - 认证鉴权                            │
            │   - 限流熔断                            │
            │   - 请求路由                            │
            └───────────────────┬───────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                 网关路由层                     │
        │  ┌─────────────────┐ ┌─────────────────┐     │
        │  │  User API       │ │  Admin API      │     │
        │  │  (用户问答)      │ │  (管理配置)      │     │
        │  └────────┬────────┘ └────────┬────────┘     │
        └───────────┼───────────────────┼─────────────┘
                    │                   │
    ┌───────────────┼───────────────────┼───────────────┐
    │               │     应用服务层                       │
    │  ┌────────────▼────────┐ ┌────────────▼────────┐   │
    │  │    RAG Service     │ │   Application Svc  │   │
    │  │   (RAG 核心服务)   │ │   (应用管理服务)     │   │
    │  │  - 查询理解         │ │  - 应用 CRUD        │   │
    │  │  - 检索执行         │ │  - 配置管理          │   │
    │  │  - 生成调用         │ │  - 版本管理          │   │
    │  │  - 结果处理         │ │  - 统计报表          │   │
    │  └────────────┬────────┘ └────────────┬────────┘   │
    │  ┌────────────▼────────┐ ┌────────────▼────────┐   │
    │  │   Retrieval Service │ │   Document Service  │   │
    │  │   (检索服务)         │ │   (文档服务)         │   │
    │  │  - 向量检索          │ │  - 文档上传下载      │   │
    │  │  - 关键词检索        │ │  - 格式转换          │   │
    │  │  - 混合检索          │ │  - 分块处理          │   │
    │  │  - 重排序            │ │  - 索引管理          │   │
    │  └─────────────────────┘ └─────────────────────┘   │
    │  ┌─────────────────────────────────────────────┐   │
    │  │            Embedding Service                 │   │
    │  │   - 模型推理                                  │   │
    │  │   - 批处理加速                                │   │
    │  │   - 结果缓存                                  │   │
    │  └─────────────────────────────────────────────┘   │
    │  ┌─────────────────────────────────────────────┐   │
    │  │            Data Source Connectors            │   │
    │  │   ┌────────┐ ┌────────┐ ┌────────┐          │   │
    │  │   │ File   │ │  DB    │ │  API   │          │   │
    │  │   │Connector│ │Connector│ │Connector│         │   │
    │  │   └────────┘ └────────┘ └────────┘          │   │
    │  └─────────────────────────────────────────────┘   │
    └───────────────────────────────────────────────────┘
                                │
    ┌───────────────────────────┼───────────────────────────┐
    │                      数据层                             │
    │  ┌─────────────────┐ ┌─────────────────┐              │
    │  │  Vector Store   │ │   Cache Layer   │              │
    │  │  (Milvus/Qdrant)│ │    (Redis)     │              │
    │  │  - 文档向量      │ │  - Embedding 缓存│             │
    │  │  - 索引管理      │ │  - 结果缓存       │            │
    │  │  - ANN 检索      │ │  - 会话缓存       │            │
    │  └─────────────────┘ └─────────────────┘              │
    │  ┌─────────────────┐ ┌─────────────────┐              │
    │  │   PostgreSQL    │ │  Object Storage │              │
    │  │   (元数据/业务)  │ │   (S3/MinIO)    │              │
    │  └─────────────────┘ └─────────────────┘              │
    │  ┌─────────────────────────────────────────────────┐  │
    │  │              Message Queue (Kafka)               │  │
    │  └─────────────────────────────────────────────────┘  │
    └───────────────────────────────────────────────────────┘
                                │
    ┌───────────────────────────┼───────────────────────────┐
    │                      LLM 层                            │
    │  ┌─────────────────────────────────────────────────┐  │
    │  │               LLM Gateway                        │  │
    │  │   - 多模型接入                                    │  │
    │  │   - 负载均衡                                      │  │
    │  │   - 熔断降级                                      │  │
    │  │   - 成本控制                                      │  │
    │  └─────────────────────────────────────────────────┘  │
    │         │              │              │                 │
    │    ┌────▼────┐    ┌────▼────┐    ┌────▼────┐            │
    │    │ GPT-4  │    │ Claude  │    │ ChatGLM │            │
    │    └────────┘    └────────┘    └────────┘              │
    └───────────────────────────────────────────────────────┘
```

### 4.2 技术栈选型

| 组件 | 推荐技术 | 备选方案 |
|-----|---------|---------|
| **后端框架** | Python FastAPI | Go (Gin), Java (Spring Boot) |
| **前端框架** | React + Ant Design | Vue + Element Plus |
| **向量数据库** | Milvus / Qdrant | Weaviate, Pinecone |
| **全文检索** | Elasticsearch | OpenSearch, Meilisearch |
| **关系数据库** | PostgreSQL | MySQL |
| **缓存** | Redis Cluster | Dragonfly |
| **消息队列** | Kafka | RabbitMQ, Redis Streams |
| **对象存储** | MinIO | S3, Azure Blob |
| **Embedding** | sentence-transformers / OpenAI | Cohere, Jina AI |
| **LLM** | OpenAI GPT-4 / Claude | Azure OpenAI, 国产模型 |
| **容器编排** | Kubernetes | Docker Swarm |
| **服务网格** | Istio | Linkerd |
| **监控** | Prometheus + Grafana | Datadog |

### 4.3 核心模块设计

#### 4.3.1 RAG 服务核心流程

```python
class RAGService:
    def __init__(
        self,
        retrieval_service: RetrievalService,
        llm_gateway: LLMGateway,
        prompt_builder: PromptBuilder,
        config_store: ConfigStore
    ):
        self.retrieval = retrieval_service
        self.llm = llm_gateway
        self.prompt_builder = prompt_builder
        self.config = config_store

    async def answer(
        self,
        app_id: str,
        question: str,
        conversation_id: str = None,
        session_history: List[Dict] = None
    ) -> AnswerResult:
        # 1. 获取应用配置
        app_config = await self.config.get_app_config(app_id)

        # 2. 查询理解与扩展
        expanded_queries = await self._expand_query(question, app_config)

        # 3. 并行检索多个查询
        retrieval_tasks = [
            self.retrieval.search(
                query=q,
                app_id=app_id,
                top_k=app_config.retrieval_top_k,
                filters=app_config.filters
            )
            for q in expanded_queries
        ]
        retrieval_results = await asyncio.gather(*retrieval_tasks)

        # 4. 结果融合
        fused_chunks = self._fuse_results(
            retrieval_results,
            strategy=app_config.fusion_strategy  # RRF, Concat, weighted
        )

        # 5. 可选：重排序
        if app_config.enable_rerank:
            fused_chunks = await self.retrieval.rerank(
                query=question,
                chunks=fused_chunks,
                top_k=app_config.rerank_top_k
            )

        # 6. 构建 Prompt
        prompt = self.prompt_builder.build(
            template=app_config.prompt_template,
            context=self._format_context(fused_chunks),
            question=question,
            history=session_history
        )

        # 7. 调用 LLM
        response = await self.llm.generate(
            model=app_config.llm_model,
            prompt=prompt,
            temperature=app_config.temperature,
            max_tokens=app_config.max_tokens
        )

        # 8. 后处理
        answer = self._post_process(response, app_config)

        return AnswerResult(
            answer=answer.text,
            sources=[chunk.to_source() for chunk in fused_chunks[:app_config.rerank_top_k]],
            tokens_used=response.usage.total_tokens,
            latency_ms=response.latency_ms,
            model_used=app_config.llm_model
        )

    async def _expand_query(self, question: str, config: AppConfig) -> List[str]:
        """Query 扩展：使用 LLM 生成多个相关查询"""
        if not config.enable_query_expansion:
            return [question]

        prompt = f"""基于用户问题，生成3个不同的搜索查询，用于从知识库中检索相关信息。
这些查询应该从不同角度表达用户的问题。

用户问题：{question}

请生成3个搜索查询，每行一个："""

        response = await self.llm.generate(
            model=config.llm_model,
            prompt=prompt,
            temperature=0.3,
            max_tokens=200
        )

        queries = [q.strip() for q in response.text.split('\n') if q.strip()]
        return queries if queries else [question]
```

#### 4.3.2 文档处理流水线

```python
class DocumentPipeline:
    def __init__(
        self,
        parser_registry: ParserRegistry,
        chunker: TextChunker,
        embedding_service: EmbeddingService,
        vector_store: VectorStore,
        metadata_store: MetadataStore
    ):
        self.parser_registry = parser_registry
        self.chunker = chunker
        self.embedding_service = embedding_service
        self.vector_store = vector_store
        self.metadata_store = metadata_store

    async def process_document(
        self,
        document: Document,
        app_ids: List[str],
        options: ProcessOptions
    ) -> ProcessResult:
        # 1. 解析文档
        parser = self.parser_registry.get(document.file_type)
        parsed_content = await parser.parse(document)

        # 2. 内容清洗
        cleaned_content = self._clean_content(parsed_content)

        # 3. 分块处理
        chunks = self.chunker.chunk(
            content=cleaned_content,
            chunk_size=options.chunk_size,
            chunk_overlap=options.chunk_overlap,
            keep_headers=options.keep_headers
        )

        # 4. 生成 Embedding
        embeddings = await self.embedding_service.batch_encode(
            texts=[chunk.text for chunk in chunks]
        )

        # 5. 去重检测
        unique_chunks = await self._deduplicate(chunks, embeddings)

        # 6. 存储向量
        await self.vector_store.insert(
            chunks=unique_chunks,
            embeddings=embeddings,
            app_ids=app_ids
        )

        # 7. 存储元数据
        await self.metadata_store.save_chunks(
            document_id=document.id,
            chunks=unique_chunks,
            app_ids=app_ids
        )

        # 8. 更新文档状态
        await self.metadata_store.update_document_status(
            document_id=document.id,
            status='indexed',
            chunk_count=len(unique_chunks)
        )

        return ProcessResult(
            document_id=document.id,
            total_chunks=len(chunks),
            indexed_chunks=len(unique_chunks),
            skipped_duplicates=len(chunks) - len(unique_chunks)
        )

    def _clean_content(self, content: str) -> str:
        """内容清洗"""
        import re
        # 移除 HTML 标签
        content = re.sub(r'<[^>]+>', '', content)
        # 移除特殊空白字符
        content = re.sub(r'[\x00-\x08\x0b-\x0c\x0e-\x1f\x7f]', '', content)
        # 合并连续空白
        content = re.sub(r'\s+', ' ', content)
        # 移除首尾空白
        return content.strip()
```

---

## 5. 核心数据模型设计

### 5.1 数据库 ER 图

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Application  │     │   DataSource    │     │    Document     │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id (PK)         │────<│ id (PK)         │────<│ id (PK)         │
│ name            │     │ app_id (FK)     │     │ datasource_id   │
│ description     │     │ name            │     │ title           │
│ app_type        │     │ source_type     │     │ file_type       │
│ status          │     │ config          │     │ file_path       │
│ config          │     │ status          │     │ status          │
│ prompt_template │     │ sync_config     │     │ chunk_count     │
│ llm_config      │     │ last_sync_at    │     │ error_message   │
│ retrieval_config│     │ created_at      │     │ created_at      │
│ created_by      │     └─────────────────┘     │ indexed_at      │
│ created_at      │                               └─────────────────┘
│ updated_at      │                                       │
└─────────────────┘                                       │
        │                                          ┌───────▼──────┐
        │                                          │  DocChunk   │
┌───────▼───────┐                                 ├─────────────┤
│  AppVersion   │                                 │ id (PK)     │
├───────────────┤                                 │ document_id │
│ id (PK)       │                                 │ content      │
│ app_id (FK)   │                                 │ chunk_index  │
│ version       │                                 │ metadata     │
│ config_snapshot│                                │ vector_id    │
│ created_at    │                                 │ created_at   │
│ is_current    │                                 └─────────────┘
└───────────────┘
                                                ┌─────────────┐
┌─────────────────┐                            │  ChatSession │
├─────────────────┤                            ├─────────────┤
│   ChatMessage   │                            │ id (PK)     │
├─────────────────┤                            │ app_id (FK) │
│ id (PK)         │                            │ user_id     │
│ session_id (FK) │                            │ status      │
│ role            │                            │ created_at  │
│ content         │                            │ updated_at  │
│ sources         │                            └─────────────┘
│ tokens_used    │                                    │
│ latency_ms     │                            ┌───────▼──────┐
│ model_used     │                            │   Feedback   │
│ feedback       │                            ├─────────────┤
│ created_at     │                            │ id (PK)     │
└─────────────────┘                            │ message_id  │
                                               │ rating      │
┌─────────────────┐                            │ type        │
│    User         │                            │ content     │
├─────────────────┤                            │ created_at  │
│ id (PK)         │                            └─────────────┘
│ username        │
│ email           │
│ password_hash   │
│ role            │
│ created_at      │
└─────────────────┘
```

### 5.2 核心表结构

#### 5.2.1 应用表 (Application)

```sql
CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    app_type VARCHAR(50) DEFAULT 'qa',  -- qa, chat, agent, report
    icon_url VARCHAR(500),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    config JSONB NOT NULL DEFAULT '{}',
    prompt_template JSONB NOT NULL DEFAULT '{}',
    llm_config JSONB NOT NULL DEFAULT '{}',
    retrieval_config JSONB NOT NULL DEFAULT '{}',
    created_by UUID NOT NULL,
    current_version INTEGER DEFAULT 1,
    stats JSONB DEFAULT '{"total_queries": 0, "total_tokens": 0}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by) REFERENCES users(id),
    UNIQUE(name, created_by)
);

CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_applications_type ON applications(app_type);
CREATE INDEX idx_applications_created_by ON applications(created_by);
```

#### 5.2.2 数据源表 (DataSource)

```sql
CREATE TABLE data_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID NOT NULL,
    name VARCHAR(200) NOT NULL,
    source_type VARCHAR(50) NOT NULL,  -- file, database, api
    source_config JSONB NOT NULL DEFAULT '{}',
    -- file: {type: 's3', bucket: 'xxx', prefix: 'xxx'}
    -- database: {type: 'mysql', host: 'xxx', database: 'xxx'}
    -- api: {url: 'xxx', auth_type: 'xxx'}

    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'syncing', 'error')),
    sync_config JSONB DEFAULT '{}',
    -- {mode: 'incremental', interval: 3600, last_sync: 'xxx'}

    last_sync_at TIMESTAMP,
    last_sync_status VARCHAR(20),
    last_error TEXT,
    chunk_config JSONB DEFAULT '{"chunk_size": 512, "chunk_overlap": 50}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (app_id) REFERENCES applications(id) ON DELETE CASCADE
);

CREATE INDEX idx_datasources_app ON data_sources(app_id);
CREATE INDEX idx_datasources_status ON data_sources(status);
CREATE INDEX idx_datasources_type ON data_sources(source_type);
```

#### 5.2.3 文档表 (Document)

```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    datasource_id UUID NOT NULL,
    title VARCHAR(500) NOT NULL,
    file_type VARCHAR(50),
    file_path VARCHAR(1000),
    file_size BIGINT,
    content_hash VARCHAR(64),  -- SHA-256
    content_text TEXT,
    metadata JSONB DEFAULT '{}',
    -- {author, created_date, modified_date, tags, custom_fields}

    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'indexed', 'failed', 'deleted')),
    chunk_count INTEGER DEFAULT 0,
    error_message TEXT,
    sync_source VARCHAR(100),  -- 同步来源标识
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP,
    indexed_at TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP,

    FOREIGN KEY (datasource_id) REFERENCES data_sources(id) ON DELETE CASCADE
);

CREATE INDEX idx_documents_datasource ON documents(datasource_id);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_hash ON documents(content_hash);
CREATE INDEX idx_documents_fts ON documents USING GIN(to_tsvector('chinese', title || ' ' || content_text));
```

#### 5.2.4 文档块表 (DocChunk)

```sql
CREATE TABLE doc_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID NOT NULL,
    content TEXT NOT NULL,
    content_length INTEGER,
    chunk_index INTEGER,
    chunk_type VARCHAR(20) DEFAULT 'text',  -- text, table, code
    metadata JSONB DEFAULT '{}',
    -- {headers, table_headers, page_number, language}

    vector_id VARCHAR(100),  -- 向量数据库中的 ID
    apps UUID[],  -- 关联的应用列表
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
);

CREATE INDEX idx_chunks_document ON doc_chunks(document_id);
CREATE INDEX idx_chunks_apps ON doc_chunks USING GIN(apps);
CREATE INDEX idx_chunks_fts ON doc_chunks USING GIN(to_tsvector('chinese', content));
```

#### 5.2.5 对话会话表 (ChatSession)

```sql
CREATE TABLE chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    app_id UUID NOT NULL,
    user_id UUID,
    session_type VARCHAR(20) DEFAULT 'chat',  -- chat, batch
    status VARCHAR(20) DEFAULT 'active',
    metadata JSONB DEFAULT '{}',
    message_count INTEGER DEFAULT 0,
    total_tokens INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_message_at TIMESTAMP,

    FOREIGN KEY (app_id) REFERENCES applications(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE INDEX idx_sessions_app ON chat_sessions(app_id);
CREATE INDEX idx_sessions_user ON chat_sessions(user_id);
CREATE INDEX idx_sessions_created ON chat_sessions(created_at DESC);
```

#### 5.2.6 对话消息表 (ChatMessage)

```sql
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    content_type VARCHAR(30) DEFAULT 'text',  -- text, image, file

    -- 检索信息
    retrieval_config JSONB,  -- 使用的检索配置快照
    retrieved_chunks JSONB,  -- 检索到的片段 [{chunk_id, content, score}]

    -- 生成信息
    llm_config JSONB,  -- 使用的 LLM 配置快照
    model_used VARCHAR(50),
    tokens_used INTEGER DEFAULT 0,
    latency_ms INTEGER,

    -- 引用信息
    sources JSONB,  -- [{chunk_id, document_id, title, excerpt, score}]

    -- 反馈信息
    feedback JSONB,
    -- {rating: 1-5, type: 'accurate|inaccurate|harmful', comment: 'xxx'}

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
);

CREATE INDEX idx_messages_session ON chat_messages(session_id);
CREATE INDEX idx_messages_role ON chat_messages(role);
CREATE INDEX idx_messages_created ON chat_messages(created_at);
```

### 5.3 向量数据库设计

```python
# Collection: document_chunks
chunk_collection_schema = {
    "collection_name": "document_chunks",
    "fields": [
        {"name": "chunk_id", "type": "string", "is_primary": True},
        {"name": "document_id", "type": "string"},
        {"name": "datasource_id", "type": "string"},
        {"name": "apps", "type": "string", "dim": 384},  # Array as string
        {"name": "content", "type": "string"},
        {"name": "content_length", "type": "int"},
        {"name": "chunk_type", "type": "string"},
        {"name": "metadata", "type": "string"},  # JSON as string
        {"name": "embedding", "type": "float", "dim": 384},
        {"name": "created_at", "type": "datetime"}
    ],
    "indexes": [
        {
            "field_name": "chunk_id",
            "index_type": "STL_SORT"
        },
        {
            "field_name": "apps",
            "index_type": "INVERTED"
        },
        {
            "field_name": "embedding",
            "index_type": "HNSW",
            "metric_type": "COSINE",
            "params": {"M": 16, "efConstruction": 256}
        }
    ]
}
```

---

## 6. API 接口设计

### 6.1 API 规范

- **协议**: RESTful HTTPS
- **认证**: OAuth 2.0 / API Key
- **版本**: URL Path Versioning (`/api/v1/`)
- **限流**: 令牌桶算法（按应用维度）
- **分页**: Cursor-based Pagination

### 6.2 核心 API 列表

| 模块 | 接口 | 方法 | 描述 |
|-----|------|-----|------|
| **应用** | `/api/v1/apps` | GET | 获取应用列表 |
| | `/api/v1/apps` | POST | 创建应用 |
| | `/api/v1/apps/{id}` | GET | 获取应用详情 |
| | `/api/v1/apps/{id}` | PUT | 更新应用 |
| | `/api/v1/apps/{id}` | DELETE | 删除应用 |
| | `/api/v1/apps/{id}/publish` | POST | 发布应用 |
| | `/api/v1/apps/{id}/stats` | GET | 获取应用统计 |
| **数据源** | `/api/v1/apps/{id}/datasources` | GET | 获取数据源列表 |
| | `/api/v1/apps/{id}/datasources` | POST | 创建数据源 |
| | `/api/v1/datasources/{id}` | PUT | 更新数据源 |
| | `/api/v1/datasources/{id}` | DELETE | 删除数据源 |
| | `/api/v1/datasources/{id}/sync` | POST | 触发同步 |
| **文档** | `/api/v1/datasources/{id}/documents` | GET | 获取文档列表 |
| | `/api/v1/documents` | POST | 上传文档 |
| | `/api/v1/documents/{id}` | GET | 获取文档详情 |
| | `/api/v1/documents/{id}` | DELETE | 删除文档 |
| | `/api/v1/documents/{id}/reprocess` | POST | 重新处理 |
| **问答** | `/api/v1/apps/{id}/chat` | POST | 发送消息 |
| | `/api/v1/apps/{id}/chat/stream` | POST | 流式对话 |
| | `/api/v1/sessions/{id}/messages` | GET | 获取历史消息 |
| **反馈** | `/api/v1/messages/{id}/feedback` | POST | 提交反馈 |

### 6.3 API 详细设计

#### 6.3.1 创建应用接口

```
POST /api/v1/apps
```

**Request Body:**
```json
{
    "name": "公司文档助手",
    "description": "基于公司内部文档的智能问答助手",
    "app_type": "qa",
    "icon_url": "https://example.com/icon.png",
    "llm_config": {
        "provider": "openai",
        "model": "gpt-4-turbo",
        "temperature": 0.7,
        "max_tokens": 2000
    },
    "retrieval_config": {
        "mode": "hybrid",
        "vector_weight": 0.7,
        "keyword_weight": 0.3,
        "top_k": 10,
        "rerank": true,
        "rerank_top_k": 5,
        "min_similarity": 0.5
    },
    "prompt_template": {
        "system_prompt": "你是一个专业的文档助手，基于提供的参考资料回答用户问题。\n\n## 参考资料\n{context}\n\n## 要求\n1. 只基于参考资料回答，不要编造信息\n2. 如果参考资料中没有相关信息，请明确说明\n3. 引用答案时，使用[编号]标注参考来源",
        "user_template": "问题：{question}\n\n历史对话：\n{history}\n\n请回答："
    }
}
```

**Response:**
```json
{
    "code": 0,
    "message": "success",
    "data": {
        "app_id": "app-001",
        "name": "公司文档助手",
        "status": "draft",
        "version": 1,
        "created_at": "2024-01-15T10:00:00Z"
    }
}
```

#### 6.3.2 问答接口

```
POST /api/v1/apps/{app_id}/chat
```

**Request Body:**
```json
{
    "question": "公司的年假政策是什么？",
    "session_id": "session-001",  // 可选，不传则创建新会话
    "stream": false,
    "options": {
        "retrieval_config": {},  // 可选，覆盖默认配置
        "llm_config": {},  // 可选，覆盖默认配置
        "enable_history": true  // 是否包含历史上下文
    }
}
```

**Response:**
```json
{
    "code": 0,
    "message": "success",
    "data": {
        "message_id": "msg-001",
        "session_id": "session-001",
        "answer": "根据公司文档，公司年假政策如下：\n\n## 年假天数\n- 工作满1年不满10年：5天\n- 工作满10年不满20年：10天\n- 工作满20年：15天\n\n## 相关规定\n1. 年假需提前3天申请\n2. 年假不可跨年累积\n3. 未休年假按日薪的300%补偿\n\n📚 参考来源：[1] 员工手册2024版",
        "sources": [
            {
                "chunk_id": "chunk-001",
                "document_id": "doc-001",
                "document_title": "员工手册2024版",
                "excerpt": "公司年假政策：工作满1年不满10年，年假5天...",
                "score": 0.92,
                "page": 15
            }
        ],
        "tokens_used": 1234,
        "latency_ms": 2500,
        "model_used": "gpt-4-turbo"
    }
}
```

#### 6.3.3 流式对话接口

```
POST /api/v1/apps/{app_id}/chat/stream
```

**SSE Response:**
```
data: {"type": "start", "message_id": "msg-001"}

data: {"type": "token", "content": "根据"}

data: {"type": "token", "content": "公司文档"}

data: {"type": "source", "source": {"chunk_id": "chunk-001", "score": 0.92}}

data: {"type": "token", "content": "，年假政策如下"}

data: {"type": "done", "tokens_used": 1234, "latency_ms": 2500}

data: {"type": "error", "message": "xxx"}
```

#### 6.3.4 创建数据源接口

```
POST /api/v1/apps/{app_id}/datasources
```

**Request Body (文件数据源):**
```json
{
    "name": "公司文档库",
    "source_type": "file",
    "source_config": {
        "type": "s3",
        "bucket": "company-docs",
        "prefix": "kb/",
        "region": "cn-north-1",
        "access_key_id": "xxx",
        "secret_access_key": "xxx"
    },
    "sync_config": {
        "mode": "incremental",
        "interval": 3600,  // 秒
        "enabled": true
    },
    "chunk_config": {
        "chunk_size": 512,
        "chunk_overlap": 50,
        "keep_headers": true,
        "parse_tables": true
    }
}
```

**Request Body (数据库数据源):**
```json
{
    "name": "产品数据库",
    "source_type": "database",
    "source_config": {
        "type": "postgresql",
        "host": "db.company.com",
        "port": 5432,
        "database": "products",
        "username": "readonly",
        "password": "xxx",
        "ssl_mode": "require"
    },
    "sync_config": {
        "mode": "incremental",
        "interval": 3600,
        "enabled": true,
        "tables": [
            {
                "table_name": "products",
                "query": "SELECT id, name, description, price, updated_at FROM products",
                "id_column": "id",
                "updated_at_column": "updated_at"
            }
        ]
    }
}
```

#### 6.3.5 上传文档接口

```
POST /api/v1/datasources/{datasource_id}/documents
Content-Type: multipart/form-data
```

**Form Fields:**
| 字段 | 类型 | 必填 | 说明 |
|-----|------|-----|------|
| file | File | 是 | 上传的文件 |
| title | string | 否 | 文档标题（默认使用文件名） |
| metadata | JSON | 否 | 自定义元数据 |
| auto_index | boolean | 否 | 是否自动索引（默认 true） |

---

## 7. 验收标准

### 7.1 功能验收

| 功能模块 | 验收项 | 验收标准 |
|---------|-------|---------|
| **应用管理** | 创建/配置/发布应用 | 完整流程可用 |
| | 应用模板 | 至少3种预设模板 |
| | 版本管理 | 支持版本回滚 |
| **数据源** | 文件数据源 | 支持 PDF/Word/Excel/HTML/Markdown |
| | 数据库数据源 | 支持 MySQL/PostgreSQL |
| | 定时同步 | 按配置定时执行 |
| **文档处理** | 文档解析 | 主流格式解析正确率 >= 95% |
| | 智能分块 | 语义连贯性 >= 90% |
| | 去重检测 | 重复内容识别率 >= 95% |
| **检索** | 向量检索 | 准确率符合预期 |
| | 混合检索 | RRF 融合效果优于单一检索 |
| | 重排序 | Cross-Encoder 提升 NDCG@10 |
| **问答** | 基础问答 | 准确率 >= 80% |
| | 多轮对话 | 上下文理解准确 |
| | 流式输出 | Token 间隔 <= 200ms |
| **质量监控** | 数据统计 | 关键指标全覆盖 |
| | 日志查询 | 支持多条件筛选 |

### 7.2 性能验收

| 指标 | 目标 | 说明 |
|-----|------|------|
| **问答延迟 P50** | < 3s | 含检索+生成 |
| **问答延迟 P99** | < 10s | 复杂场景 |
| **索引吞吐量** | >= 500 docs/s | 文本页/秒 |
| **并发用户** | >= 500 | 同时在线 |
| **API QPS** | >= 1000 | 系统总吞吐 |

### 7.3 质量验收

| 维度 | 指标 | 标准 |
|-----|------|------|
| **问答准确率** | 测试集评估 | >= 80% |
| **检索召回率** | Recall@10 | >= 85% |
| **答案相关性** | NDCG@10 | >= 0.80 |
| **用户满意度** | 好评率 | >= 85% |

### 7.4 安全验收

| 检查项 | 验收标准 |
|-------|---------|
| **认证机制** | OAuth 2.0 / API Key |
| **权限控制** | 租户级别隔离 |
| **数据加密** | TLS + AES-256 |
| **审计日志** | 全量记录 |
| **敏感词过滤** | 100% 检测 |

### 7.5 可用性验收

| 指标 | 标准 |
|-----|------|
| **系统可用性** | >= 99.9% |
| **故障恢复** | < 15 分钟 |
| **数据备份** | 每日全量 |

### 7.6 交付物清单

1. **前端应用**：用户界面 + 管理后台
2. **后端服务**：完整的 REST API + WebSocket
3. **文档处理服务**：独立的处理流水线
4. **SDK**：
   - Python SDK
   - JavaScript/TypeScript SDK
5. **部署配置**：
   - Docker Compose（开发）
   - Kubernetes YAML（生产）
6. **测试套件**：
   - 单元测试（覆盖率 >= 80%）
   - 集成测试
   - 性能测试
7. **文档**：
   - API 文档（OpenAPI 3.0）
   - 部署指南
   - 用户手册
   - 开发者文档
8. **样例数据**：
   - 测试用文档集
   - 配置示例
