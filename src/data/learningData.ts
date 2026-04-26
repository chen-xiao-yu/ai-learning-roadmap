export interface Resource {
  title: string;
  url: string;
  type: 'article' | 'video' | 'course' | 'github' | 'book';
  isFree: boolean;
  description?: string;
}

export interface Project {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  technologies: string[];
  estimatedTime: string;
  businessValue: string;
}

export interface InterviewQuestion {
  question: string;
  answer: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface LearningModule {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  submodules: Submodule[];
  estimatedHours: number;
  level: 'foundation' | 'intermediate' | 'advanced';
  resources: Resource[];
  projects: Project[];
  interviewQuestions: InterviewQuestion[];
}

export interface Submodule {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Topic {
  title: string;
  description: string;
  keyPoints: string[];
  resources: Resource[];
  interviewQuestions?: InterviewQuestion[];
}

export const learningRoadmap: LearningModule[] = [
  // ============ 第一阶段：编程基础 ============
  {
    id: 'programming-basics',
    title: '编程基础',
    icon: '💻',
    color: 'from-blue-500 to-cyan-500',
    description: '掌握AI工程开发的必备编程技能，包括Python、TypeScript、数据结构和算法基础',
    estimatedHours: 120,
    level: 'foundation',
    submodules: [
      {
        id: 'python',
        title: 'Python核心编程',
        topics: [
          {
            title: 'Python基础语法',
            description: '掌握Python的基本语法、数据类型、控制流程',
            keyPoints: [
              '变量、数据类型、运算符',
              '条件语句、循环语句',
              '函数定义、参数传递、返回值',
              '模块导入和使用'
            ],
            resources: [
              { title: 'Python官方教程', url: 'https://docs.python.org/3/tutorial/', type: 'course', isFree: true },
              { title: 'Codecademy Python', url: 'https://www.codecademy.com/learn/learn-python-3', type: 'course', isFree: false },
              { title: 'Python Crash Course', url: 'https://ehmatthes.github.io/pcc_3e/', type: 'book', isFree: false }
            ]
          },
          {
            title: 'Python高级特性',
            description: '深入理解Python的高级特性和最佳实践',
            keyPoints: [
              '装饰器、生成器、迭代器',
              '上下文管理器',
              '闭包和高阶函数',
              '类型注解和类型检查'
            ],
            resources: [
              { title: 'Fluent Python', url: 'https://www.oreilly.com/library/view/fluent-python/9781492051198/', type: 'book', isFree: false },
              { title: 'Python进阶教程', url: 'https://docs.python-guide.org/', type: 'article', isFree: true }
            ]
          },
          {
            title: 'Python面向对象编程',
            description: '类、对象、继承、多态、接口',
            keyPoints: [
              '类定义和实例化',
              '继承和方法重写',
              '抽象基类',
              '魔术方法和运算符重载'
            ],
            resources: [
              { title: 'Python面向对象编程', url: 'https://realpython.com/python3-object-oriented-programming/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'typescript',
        title: 'TypeScript',
        topics: [
          {
            title: 'TypeScript基础',
            description: '掌握TypeScript的类型系统和基本语法',
            keyPoints: [
              '基础类型、接口、类型别名',
              '泛型编程',
              '枚举和常量',
              '类型守卫和类型收窄'
            ],
            resources: [
              { title: 'TypeScript官方文档', url: 'https://www.typescriptlang.org/docs/', type: 'course', isFree: true },
              { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', type: 'course', isFree: true }
            ]
          },
          {
            title: 'TypeScript高级应用',
            description: '高级类型和设计模式',
            keyPoints: [
              '映射类型、条件类型',
              '装饰器模式',
              '模块系统和命名空间',
              '类型工具库实践'
            ],
            resources: [
              { title: 'TypeScript Deep Dive', url: 'https://basarat.gitbook.io/typescript/', type: 'book', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'data-structures',
        title: '数据结构与算法',
        topics: [
          {
            title: '基础数据结构',
            description: '常用数据结构的原理和实现',
            keyPoints: [
              '数组、链表、栈、队列',
              '哈希表和集合',
              '树和图的基础',
              '堆和优先队列'
            ],
            resources: [
              { title: '算法图解', url: 'https://book.douban.com/subject/26979890/', type: 'book', isFree: false },
              { title: 'LeetCode刷题', url: 'https://leetcode.com/', type: 'course', isFree: true }
            ]
          },
          {
            title: '算法思想',
            description: '核心算法思想和技巧',
            keyPoints: [
              '分治、递归、动态规划',
              '贪心算法',
              '回溯算法',
              '二分查找和双指针'
            ],
            resources: [
              { title: 'Algorithms, 4th Edition', url: 'https://algs4.cs.princeton.edu/home/', type: 'book', isFree: true },
              { title: '代码随想录', url: 'https://github.com/youngyangyang04', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'dev-tools',
        title: '开发工具',
        topics: [
          {
            title: 'Git版本控制',
            description: 'Git的日常使用和团队协作',
            keyPoints: [
              '基本命令：add, commit, push, pull',
              '分支管理：branch, checkout, merge, rebase',
              '协作流程：PR、Code Review',
              'Git工作流：GitFlow、Trunk-based'
            ],
            resources: [
              { title: 'Git官方文档', url: 'https://git-scm.com/doc', type: 'course', isFree: true },
              { title: 'Git Flight Rules', url: 'https://github.com/k88hudson/git-flight-rules', type: 'article', isFree: true }
            ]
          },
          {
            title: '测试框架',
            description: '单元测试、集成测试、端到端测试',
            keyPoints: [
              'Pytest使用',
              'pytest、unittest',
              'Mock和Fixture',
              '测试覆盖率'
            ],
            resources: [
              { title: 'Python测试指南', url: 'https://docs.pytest.org/en/stable/', type: 'course', isFree: true },
              { title: 'Testing Python', url: 'https://www.oreilly.com/library/view/testing-python/9780594810395/', type: 'book', isFree: false }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'Python官方文档', url: 'https://docs.python.org/', type: 'article', isFree: true },
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/', type: 'course', isFree: true },
      { title: 'LeetCode', url: 'https://leetcode.com/', type: 'course', isFree: true },
      { title: 'Git Flight Rules', url: 'https://github.com/k88hudson/git-flight-rules', type: 'github', isFree: true }
    ],
    projects: [
      {
        title: '命令行任务管理器',
        description: '使用Python开发一个支持添加、完成、删除任务的项目管理系统',
        difficulty: 'beginner',
        technologies: ['Python', 'SQLite', 'Click'],
        estimatedTime: '1周',
        businessValue: '可作为内部工具，提升团队效率'
      },
      {
        title: '个人博客系统',
        description: '使用TypeScript开发一个静态博客生成器，支持Markdown编写',
        difficulty: 'beginner',
        technologies: ['TypeScript', 'Node.js', 'Markdown'],
        estimatedTime: '2周',
        businessValue: '积累项目经验，可用于个人品牌建设'
      }
    ],
    interviewQuestions: [
      { question: 'Python中的深拷贝和浅拷贝有什么区别？', answer: '浅拷贝创建新对象，但复制引用；深拷贝递归复制所有嵌套对象。可使用copy模块的copy()和deepcopy()函数。', category: 'Python基础', difficulty: 'easy' },
      { question: '解释一下Python中的生成器和迭代器', answer: '迭代器是实现了__iter__和__next__方法的对象；生成器是使用yield关键字的函数，可自动实现迭代器协议，惰性计算。', category: 'Python基础', difficulty: 'medium' },
      { question: 'TypeScript中interface和type有什么区别？', answer: 'interface可声明合并、同名自动扩展，type更灵活可表示联合类型、交叉类型、映射类型等。多数情况下可互换。', category: 'TypeScript', difficulty: 'easy' },
      { question: '如何实现一个LRU缓存？', answer: '使用OrderedDict（Python）或Map结合双向链表（手动实现），维护访问顺序，容量满时淘汰最久未使用的项。', category: '数据结构', difficulty: 'medium' }
    ]
  },

  // ============ 第二阶段：大语言模型 API ============
  {
    id: 'llm-api',
    title: '大语言模型 API',
    icon: '🌐',
    color: 'from-purple-500 to-pink-500',
    description: '掌握主流LLM API的使用，包括提示词工程、API调用、多模态处理和成本优化',
    estimatedHours: 80,
    level: 'foundation',
    submodules: [
      {
        id: 'prompt-engineering',
        title: '提示词工程',
        topics: [
          {
            title: '提示词基础',
            description: '理解和编写有效的提示词',
            keyPoints: [
              '零样本提示、少样本提示',
              '角色设定和上下文',
              '格式控制',
              '温度和top-p参数'
            ],
            resources: [
              { title: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/zh', type: 'course', isFree: true },
              { title: 'OpenAI CookBook', url: 'https://github.com/openai/openai-cookbook', type: 'github', isFree: true }
            ]
          },
          {
            title: '高级提示技巧',
            description: 'Chain of Thought、Tree of Thoughts等高级技巧',
            keyPoints: [
              'Chain of Thought (CoT) 提示',
              'Tree of Thoughts (ToT)',
              'ReAct (Reasoning + Acting)',
              '提示链和模块化'
            ],
            resources: [
              { title: 'Advanced Prompt Engineering', url: 'https://www.promptingguide.ai/zh/techniques', type: 'article', isFree: true },
              { title: 'LangChain Prompt Templates', url: 'https://python.langchain.com/docs/modules/model_io/prompts/', type: 'course', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'api-usage',
        title: 'API调用与集成',
        topics: [
          {
            title: '主流API使用',
            description: 'OpenAI、Claude、Gemini等API调用方法',
            keyPoints: [
              'OpenAI GPT-4 API',
              'Claude API (Anthropic)',
              'Google Gemini API',
              '国内模型：文心、通义、智谱'
            ],
            resources: [
              { title: 'OpenAI API文档', url: 'https://platform.openai.com/docs', type: 'article', isFree: true },
              { title: 'Claude API文档', url: 'https://docs.anthropic.com/claude/reference', type: 'article', isFree: true }
            ]
          },
          {
            title: '结构化输出',
            description: '让LLM输出JSON、代码等结构化内容',
            keyPoints: [
              'JSON Mode / Response Format',
              '函数调用 (Function Calling)',
              'Pydantic模型验证',
              '输出格式化最佳实践'
            ],
            resources: [
              { title: 'OpenAI Function Calling', url: 'https://platform.openai.com/docs/guides/function-calling', type: 'article', isFree: true }
            ]
          },
          {
            title: '速率限制与错误处理',
            description: '处理API限制和异常情况',
            keyPoints: [
              '速率限制策略',
              '重试机制和指数退避',
              'Token计数和预算控制',
              '错误分类和处理'
            ],
            resources: [
              { title: 'API Rate Limiting Patterns', url: 'https://docs.python.langchain.com/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'multimodal',
        title: '多模态模型',
        topics: [
          {
            title: '视觉理解',
            description: '图像理解、视觉问答、图表解析',
            keyPoints: [
              'GPT-4V/Gemini Vision',
              '图像描述和OCR',
              '图表和截图理解',
              '多图像对比分析'
            ],
            resources: [
              { title: 'GPT-4V教程', url: 'https://platform.openai.com/docs/guides/vision', type: 'article', isFree: true }
            ]
          },
          {
            title: '语音处理',
            description: '语音识别、语音合成',
            keyPoints: [
              'Whisper语音识别',
              'TTS语音合成',
              '语音转文字工作流',
              '实时语音交互'
            ],
            resources: [
              { title: 'OpenAI Whisper', url: 'https://github.com/openai/whisper', type: 'github', isFree: true },
              { title: 'ElevenLabs', url: 'https://elevenlabs.io/', type: 'course', isFree: false }
            ]
          }
        ]
      },
      {
        id: 'optimization',
        title: '成本与性能优化',
        topics: [
          {
            title: 'Token优化',
            description: '减少Token使用降低成本',
            keyPoints: [
              '提示词压缩',
              '上下文窗口策略',
              '摘要和截断技术',
              'MiniMax等长上下文模型'
            ],
            resources: [
              { title: 'LLM压缩技术', url: 'https://arxiv.org/abs/2310.05714', type: 'article', isFree: true }
            ]
          },
          {
            title: '模型选择策略',
            description: '根据任务选择合适的模型',
            keyPoints: [
              'GPT-4o/Claude 3.5的选择',
              'GPT-3.5/Claude 3 Haiku的经济性',
              '本地模型 vs API',
              '路由和调度策略'
            ],
            resources: [
              { title: 'LLM Router', url: 'https://github.com/SinkPilot-ai/LLMRouter', type: 'github', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/zh', type: 'course', isFree: true },
      { title: 'OpenAI CookBook', url: 'https://github.com/openai/openai-cookbook', type: 'github', isFree: true },
      { title: 'Anthropic Cookbook', url: 'https://github.com/anthropics/anthropic-cookbook', type: 'github', isFree: true },
      { title: 'LangChain官方文档', url: 'https://python.langchain.com/', type: 'course', isFree: true }
    ],
    projects: [
      {
        title: 'AI客服助手',
        description: '基于GPT-4构建企业级客服系统，支持多轮对话、意图识别、情感分析',
        difficulty: 'intermediate',
        technologies: ['OpenAI API', 'FastAPI', 'Redis', 'Vue.js'],
        estimatedTime: '3周',
        businessValue: '可接入企业现有客服系统，降低人工成本50%以上'
      },
      {
        title: '智能文档助手',
        description: '上传PDF/Word文档，AI自动解析并回答相关问题',
        difficulty: 'intermediate',
        technologies: ['Claude/GPT-4V', 'LangChain', 'Pinecone', 'Streamlit'],
        estimatedTime: '2周',
        businessValue: '提升文档处理效率，适用于法务、财务、人力资源等部门'
      }
    ],
    interviewQuestions: [
      { question: '如何设计一个好的提示词？', answer: '明确任务目标、提供足够的上下文、使用少样本示例、指定输出格式、控制温度参数。参考CoT、ToT等技巧。', category: '提示词工程', difficulty: 'easy' },
      { question: '解释Function Calling的原理和应用场景', answer: 'Function Calling让LLM能够调用外部工具，扩展其能力。适用于需要实时数据、计算、执行操作等场景。', category: 'API使用', difficulty: 'medium' },
      { question: '如何处理API调用的速率限制？', answer: '实现指数退避重试、使用请求队列、考虑降级方案、监控使用量并在接近限制前预警。', category: 'API使用', difficulty: 'medium' },
      { question: '多模态模型有哪些实际应用场景？', answer: '图像理解、OCR识别、图表分析、视频理解、语音交互、视觉问答、代码生成(看图写代码)等。', category: '多模态', difficulty: 'easy' }
    ]
  },

  // ============ 第三阶段：LLM增强技术 ============
  {
    id: 'llm-enhancement',
    title: 'LLM 增强技术',
    icon: '🧠',
    color: 'from-green-500 to-emerald-500',
    description: '掌握RAG、微调、提示词工程等LLM增强核心技术',
    estimatedHours: 100,
    level: 'intermediate',
    submodules: [
      {
        id: 'tool-calling',
        title: '工具调用与微调',
        topics: [
          {
            title: 'Function Calling深入',
            description: '高级工具调用模式',
            keyPoints: [
              '多工具协同调用',
              '工具结果的二次处理',
              '工具选择策略',
              '错误处理和回退机制'
            ],
            resources: [
              { title: 'OpenAI Function Calling', url: 'https://platform.openai.com/docs/guides/function-calling', type: 'article', isFree: true },
              { title: 'LangChain Tools', url: 'https://python.langchain.com/docs/modules/tools/', type: 'course', isFree: true }
            ]
          },
          {
            title: '模型微调',
            description: '使用LoRA等技术微调模型',
            keyPoints: [
              '何时需要微调',
              'LoRA/QLoRA原理',
              '微调数据集准备',
              '微调训练和评估'
            ],
            resources: [
              { title: 'OpenAI Fine-tuning', url: 'https://platform.openai.com/docs/guides/fine-tuning', type: 'article', isFree: true },
              { title: 'LLaMA-Factory', url: 'https://github.com/hiyouga/LLaMA-Factory', type: 'github', isFree: true },
              { title: 'Unsloth微调工具', url: 'https://github.com/unslothai/unsloth', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'rag-basics',
        title: 'RAG基础',
        topics: [
          {
            title: 'RAG核心概念',
            description: '检索增强生成原理',
            keyPoints: [
              '为什么需要RAG',
              'RAG vs 微调 vs 从头训练',
              'RAG系统架构',
              '评估指标'
            ],
            resources: [
              { title: 'RAG Survey', url: 'https://arxiv.org/abs/2312.10997', type: 'article', isFree: true },
              { title: 'LangChain RAG', url: 'https://python.langchain.com/docs/tutorials/rag/', type: 'course', isFree: true }
            ]
          },
          {
            title: '提示词工程进阶',
            description: '高级提示词技巧',
            keyPoints: [
              '上下文工程',
              '提示压缩',
              '思维链提示',
              '自一致性'
            ],
            resources: [
              { title: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/', type: 'course', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'RAG Survey', url: 'https://arxiv.org/abs/2312.10997', type: 'article', isFree: true },
      { title: 'LangChain官方教程', url: 'https://python.langchain.com/', type: 'course', isFree: true },
      { title: 'LLaMA-Factory', url: 'https://github.com/hiyouga/LLaMA-Factory', type: 'github', isFree: true },
      { title: 'Axolotl微调工具', url: 'https://github.com/OpenAccess-AI-Collective/axolotl', type: 'github', isFree: true }
    ],
    projects: [
      {
        title: '企业知识库问答系统',
        description: '构建支持私有知识库检索的RAG系统，可处理PDF、Word、网页等多种格式',
        difficulty: 'intermediate',
        technologies: ['LangChain', 'ChromaDB', 'FastAPI', 'Next.js'],
        estimatedTime: '4周',
        businessValue: '企业知识管理、培训助手、合规查询等场景，市场需求大'
      },
      {
        title: '垂直领域AI助手',
        description: '针对医疗/法律/金融等领域微调的AI助手，结合RAG提供专业回答',
        difficulty: 'advanced',
        technologies: ['LLaMA/ChatGLM', 'LoRA', 'Milvus', 'Docker'],
        estimatedTime: '6周',
        businessValue: '垂直SaaS服务，按订阅收费，商业价值高'
      }
    ],
    interviewQuestions: [
      { question: 'RAG和微调各适合什么场景？', answer: 'RAG适合需要外部知识、频繁更新、数据敏感场景；微调适合需要特定格式、特定领域知识、角色扮演等场景。', category: 'RAG', difficulty: 'medium' },
      { question: 'LoRA的原理是什么？', answer: 'LoRA通过低秩矩阵分解，只训练少量参数来调整预训练模型，大幅降低微调成本和过拟合风险。', category: '微调', difficulty: 'hard' },
      { question: '如何评估RAG系统？', answer: '使用RAGAS等框架评估生成质量、检索相关性、上下文利用率等指标，也可人工评估答案准确性和完整性。', category: 'RAG', difficulty: 'medium' }
    ]
  },

  // ============ 第四阶段：检索技术 ============
  {
    id: 'retrieval',
    title: '检索技术',
    icon: '📦',
    color: 'from-orange-500 to-amber-500',
    description: '掌握向量数据库、混合检索、索引算法等检索核心技术',
    estimatedHours: 60,
    level: 'intermediate',
    submodules: [
      {
        id: 'vector-db',
        title: '向量数据库',
        topics: [
          {
            title: '向量数据库基础',
            description: '向量数据库原理和使用',
            keyPoints: [
              '向量表示和相似度计算',
              '余弦相似度、点积、L2距离',
              '主流向量数据库对比',
              '选型指南'
            ],
            resources: [
              { title: 'Pinecone文档', url: 'https://docs.pinecone.io/', type: 'article', isFree: true },
              { title: 'Milvus文档', url: 'https://milvus.io/docs', type: 'article', isFree: true },
              { title: 'Chroma文档', url: 'https://docs.trychroma.com/', type: 'article', isFree: true }
            ]
          },
          {
            title: '图数据库',
            description: '知识图谱和图检索',
            keyPoints: [
              'Neo4j基础操作',
              '图查询语言Cypher',
              '知识图谱构建',
              '图+向量混合检索'
            ],
            resources: [
              { title: 'Neo4j Graph Database', url: 'https://neo4j.com/', type: 'course', isFree: false },
              { title: 'Neo4j Python Driver', url: 'https://neo4j.com/docs/python-manual/current/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'hybrid-retrieval',
        title: '混合检索与排序',
        topics: [
          {
            title: '多路召回',
            description: '结合多种检索方法',
            keyPoints: [
              '向量检索+关键词检索',
              '稀疏检索+稠密检索',
              'BM25算法',
              'RRF融合排序'
            ],
            resources: [
              { title: '混合检索指南', url: 'https://docs.llamaindex.ai/en/latest/examples/retrievers/mixed_retrieval/', type: 'article', isFree: true }
            ]
          },
          {
            title: '重排序',
            description: '使用LLM或专门模型重排序',
            keyPoints: [
              'Cross-Encoder重排序',
              'BGE-Reranker',
              'Cohere Rerank',
              '多阶段排序策略'
            ],
            resources: [
              { title: 'BGE-Reranker', url: 'https://github.com/FlagOpen/FlagEmbedding', type: 'github', isFree: true },
              { title: 'Cohere Rerank', url: 'https://cohere.com/rerank', type: 'course', isFree: false }
            ]
          }
        ]
      },
      {
        id: 'index-algorithms',
        title: '索引算法',
        topics: [
          {
            title: '近似最近邻算法',
            description: 'HNSW、IVF等索引算法原理',
            keyPoints: [
              'HNSW分层可导航小世界图',
              'IVF倒排索引',
              'PQ量化压缩',
              '选择指南和调参'
            ],
            resources: [
              { title: 'Faiss文档', url: 'https://faiss.ai/', type: 'article', isFree: true },
              { title: 'Ann-Benchmarks', url: 'https://ann-benchmarks.com/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'text-processing',
        title: '文本分块与嵌入',
        topics: [
          {
            title: '文档分块策略',
            description: '如何将文档切分成合适的块',
            keyPoints: [
              '固定大小分块',
              '语义分块',
              '递归字符分块',
              '文档结构感知分块'
            ],
            resources: [
              { title: 'Chunking Strategies', url: 'https://docs.llamaindex.ai/en/stable/core_modules/data_modules/node_parsers/', type: 'article', isFree: true }
            ]
          },
          {
            title: '文本嵌入模型',
            description: '选择和使用嵌入模型',
            keyPoints: [
              'OpenAI Embeddings',
              'BGE、MXBai中文嵌入',
              'E5、M3E多语言嵌入',
              '重排序模型'
            ],
            resources: [
              { title: 'Embedding模型对比', url: 'https://huggingface.co/spaces/mteb/leaderboard', type: 'article', isFree: true },
              { title: 'FlagEmbedding', url: 'https://github.com/FlagOpen/FlagEmbedding', type: 'github', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'Pinecone向量数据库', url: 'https://www.pinecone.io/', type: 'course', isFree: false },
      { title: 'Milvus开源向量数据库', url: 'https://milvus.io/', type: 'course', isFree: true },
      { title: 'Faiss Facebook AI相似度搜索', url: 'https://github.com/facebookresearch/faiss', type: 'github', isFree: true },
      { title: 'Neo4j图数据库', url: 'https://neo4j.com/', type: 'course', isFree: false }
    ],
    projects: [
      {
        title: '语义搜索引擎',
        description: '构建支持自然语言查询的语义搜索引擎，支持图片和文本混合检索',
        difficulty: 'intermediate',
        technologies: ['Milvus/Pinecone', 'BGE嵌入', 'FastAPI', 'React'],
        estimatedTime: '3周',
        businessValue: '可用于企业内部搜索、电商搜索、文档检索等'
      },
      {
        title: '知识图谱问答系统',
        description: '结合知识图谱和向量检索的智能问答系统',
        difficulty: 'advanced',
        technologies: ['Neo4j', 'Milvus', 'GPT-4', 'LangChain'],
        estimatedTime: '5周',
        businessValue: '复杂关系查询、推理问答，适合金融风控、医疗诊断等场景'
      }
    ],
    interviewQuestions: [
      { question: 'HNSW算法的原理是什么？', answer: 'HNSW构建多层图结构，上层稀疏下层密集，搜索时从顶层快速定位局部最优点，再逐层精细化搜索。O(log N)复杂度。', category: '索引算法', difficulty: 'hard' },
      { question: '向量检索和关键词检索各有什么优缺点？', answer: '向量检索语义理解强、处理同义词，但可能忽略精确关键词；关键词检索精确匹配，但无法处理语义相似。混合检索结合两者优势。', category: '检索技术', difficulty: 'medium' },
      { question: '如何选择向量数据库？', answer: '考虑数据规模、是否云原生、成本、是否支持混合检索、团队技术栈等因素。Pinecone适合快速启动，Milvus适合大规模自部署，Chroma适合轻量级实验。', category: '向量数据库', difficulty: 'easy' }
    ]
  },

  // ============ 第五阶段：RAG系统 ============
  {
    id: 'rag-system',
    title: 'RAG系统',
    icon: '🔁',
    color: 'from-teal-500 to-cyan-500',
    description: '深入掌握RAG系统的各个组件和优化策略',
    estimatedHours: 80,
    level: 'intermediate',
    submodules: [
      {
        id: 'advanced-rag',
        title: '高级RAG策略',
        topics: [
          {
            title: '多步检索',
            description: '迭代和自适应检索策略',
            keyPoints: [
              'Query Decomposition',
              'Step-back Prompting',
              'Subquery生成',
              '迭代检索-生成'
            ],
            resources: [
              { title: 'Self-RAG论文', url: 'https://arxiv.org/abs/2310.11511', type: 'article', isFree: true },
              { title: 'LangChain RAG', url: 'https://python.langchain.com/docs/tutorials/rag/', type: 'course', isFree: true }
            ]
          },
          {
            title: '检索优化',
            description: '提升检索质量的策略',
            keyPoints: [
              '查询扩展和改写',
              'HyDE (Hypothetical Document Embeddings)',
              '后退提示',
              '元数据过滤'
            ],
            resources: [
              { title: 'HyDE Paper', url: 'https://arxiv.org/abs/2212.10496', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'data-processing',
        title: '数据生成与处理',
        topics: [
          {
            title: '数据管道',
            description: '构建可靠的数据处理流程',
            keyPoints: [
              '数据提取（PDF、Word、HTML）',
              '数据清洗和标准化',
              '元数据提取',
              '增量更新策略'
            ],
            resources: [
              { title: 'Unstructured文档处理', url: 'https://github.com/Unstructured-IO/unstructured', type: 'github', isFree: true },
              { title: 'PDFMiner', url: 'https://pdfminer.sixhang.com/', type: 'course', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'orchestration',
        title: '流程编排',
        topics: [
          {
            title: 'RAG编排框架',
            description: 'LangChain、LlamaIndex等框架使用',
            keyPoints: [
              'LangChain核心概念',
              'LlamaIndex高级用法',
              '自定义Chain设计',
              '调试和监控'
            ],
            resources: [
              { title: 'LangChain中文文档', url: 'https://python.langchain.com/', type: 'course', isFree: true },
              { title: 'LlamaIndex文档', url: 'https://docs.llamaindex.ai/', type: 'course', isFree: true }
            ]
          },
          {
            title: '工作流自动化',
            description: '复杂RAG流程的编排',
            keyPoints: [
              '条件分支',
              '并行/串行执行',
              '错误处理和重试',
              '状态管理'
            ],
            resources: [
              { title: 'Prefect工作流', url: 'https://www.prefect.io/', type: 'course', isFree: false },
              { title: 'Dagster', url: 'https://dagster.io/', type: 'course', isFree: false }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'LangChain官方文档', url: 'https://python.langchain.com/', type: 'course', isFree: true },
      { title: 'LlamaIndex文档', url: 'https://docs.llamaindex.ai/', type: 'course', isFree: true },
      { title: 'RAG最佳实践', url: 'https://github.com/run-llama/awesome-learnings', type: 'github', isFree: true }
    ],
    projects: [
      {
        title: '企业级RAG平台',
        description: '支持多数据源、可视化配置、监控告警的企业级RAG平台',
        difficulty: 'advanced',
        technologies: ['LangChain', 'Milvus', 'PostgreSQL', 'FastAPI', 'React'],
        estimatedTime: '8周',
        businessValue: '可作为SaaS产品销售，或用于企业内部知识管理'
      },
      {
        title: '代码智能问答助手',
        description: '针对代码库的RAG系统，支持代码搜索、解释、Bug分析',
        difficulty: 'intermediate',
        technologies: ['Tree-sitter', 'ChromaDB', 'GPT-4', 'VSCode扩展'],
        estimatedTime: '4周',
        businessValue: '开发者工具，提升代码审查和学习效率'
      }
    ],
    interviewQuestions: [
      { question: 'RAG系统中如何处理多跳推理问题？', answer: '使用Query Decomposition将复杂问题分解为多个简单问题，迭代检索和生成；或使用知识图谱显式建模实体关系。', category: 'RAG', difficulty: 'hard' },
      { question: '如何优化RAG的召回率和准确率？', answer: '召回率：改进分块策略、使用混合检索、Query扩展；准确率：重排序、Prompt优化、上下文压缩。', category: 'RAG', difficulty: 'medium' },
      { question: 'Self-RAG的原理是什么？', answer: 'Self-RAG让模型自己判断是否需要检索，通过特殊token标记检索需求和生成质量，实现自适应检索。', category: 'RAG', difficulty: 'hard' }
    ]
  },

  // ============ 第六阶段：AI智能体 ============
  {
    id: 'ai-agents',
    title: 'AI智能体',
    icon: '🤖',
    color: 'from-violet-500 to-purple-500',
    description: '掌握AI Agent的记忆机制、通信协议、框架和设计模式',
    estimatedHours: 100,
    level: 'advanced',
    submodules: [
      {
        id: 'agent-memory',
        title: '记忆机制',
        topics: [
          {
            title: '短期记忆',
            description: '上下文窗口和会话管理',
            keyPoints: [
              '上下文压缩',
              '会话摘要',
              '关键信息提取',
              '滑动窗口策略'
            ],
            resources: [
              { title: 'Mem0智能记忆', url: 'https://github.com/mem0ai/mem0', type: 'github', isFree: true }
            ]
          },
          {
            title: '长期记忆',
            description: '持久化记忆和知识管理',
            keyPoints: [
              '向量记忆存储',
              '知识图谱记忆',
              '经验学习和复用',
              '记忆检索和更新'
            ],
            resources: [
              { title: 'MemGPT', url: 'https://github.com/MemFree/OpenMemFree', type: 'github', isFree: true },
              { title: 'AutoGen记忆', url: 'https://microsoft.github.io/autogen/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'agent-communication',
        title: '通信协议',
        topics: [
          {
            title: 'A2A通信',
            description: 'Agent-to-Agent通信协议',
            keyPoints: [
              'A2A协议原理',
              '多Agent协作模式',
              '消息格式和路由',
              '安全认证'
            ],
            resources: [
              { title: 'A2A Protocol', url: 'https://github.com/A2A-Protocol/specification', type: 'github', isFree: true }
            ]
          },
          {
            title: 'ACO与优化',
            description: 'Agent计算优化',
            keyPoints: [
              'ACO算法原理',
              '任务分配优化',
              '资源调度',
              '负载均衡'
            ],
            resources: [
              { title: 'ACO优化论文', url: 'https://www.sciencedirect.com/science/article/abs/pii/S1568494619300769', type: 'article', isFree: false }
            ]
          }
        ]
      },
      {
        id: 'human-in-loop',
        title: '人机协同',
        topics: [
          {
            title: 'Human-in-the-loop模式',
            description: '人在回路的AI系统设计',
            keyPoints: [
              '审批和确认节点',
              '反馈收集和利用',
              '可解释性设计',
              '紧急干预机制'
            ],
            resources: [
              { title: 'Human-in-the-Loop指南', url: 'https://www.restack.io/p/human-in-the-loop-kat-a', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'agent-frameworks',
        title: '智能体框架',
        topics: [
          {
            title: '主流框架对比',
            description: 'AutoGen、LangGraph、CrewAI等',
            keyPoints: [
              'AutoGen多Agent协作',
              'LangGraph状态机',
              'CrewAI团队协作',
              'MetaGPT角色扮演'
            ],
            resources: [
              { title: 'AutoGen文档', url: 'https://microsoft.github.io/autogen/', type: 'course', isFree: true },
              { title: 'LangGraph', url: 'https://langchain-ai.github.io/langgraph/', type: 'course', isFree: true },
              { title: 'CrewAI', url: 'https://docs.crewai.com/', type: 'course', isFree: true }
            ]
          },
          {
            title: '设计模式',
            description: 'Agent架构设计模式',
            keyPoints: [
              '观察-思考-行动循环',
              '状态机模式',
              '职责链模式',
              '发布订阅模式'
            ],
            resources: [
              { title: 'Agent设计模式', url: 'https://arxiv.org/abs/2308.00352', type: 'article', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'AutoGen微软多Agent框架', url: 'https://microsoft.github.io/autogen/', type: 'course', isFree: true },
      { title: 'LangGraph状态机', url: 'https://langchain-ai.github.io/langgraph/', type: 'course', isFree: true },
      { title: 'CrewAI团队协作', url: 'https://www.crewai.com/', type: 'course', isFree: true },
      { title: 'Agent Protocol', url: 'https://github.com/agent-protocol/', type: 'github', isFree: true }
    ],
    projects: [
      {
        title: 'AI研究助手',
        description: '多Agent协作的研究助手，自动搜索论文、总结要点、生成报告',
        difficulty: 'advanced',
        technologies: ['AutoGen/LangGraph', 'SerpAPI', 'GPT-4', 'PostgreSQL'],
        estimatedTime: '6周',
        businessValue: '科研辅助工具，高校和研究机构需求'
      },
      {
        title: '智能客服机器人',
        description: '具备自主学习、情感识别、多轮对话的智能客服系统',
        difficulty: 'intermediate',
        technologies: ['LangChain', 'RAG', 'Redis', 'WebSocket'],
        estimatedTime: '5周',
        businessValue: '替代人工客服，适用于电商、金融、教育等多个行业'
      }
    ],
    interviewQuestions: [
      { question: 'AI Agent的核心组件有哪些？', answer: '规划(Planning)、记忆(Memory)、工具(Tools)、执行(Action)。规划负责任务分解，记忆管理上下文，工具扩展能力，执行完成具体操作。', category: 'Agent基础', difficulty: 'medium' },
      { question: 'ReAct模式的原理是什么？', answer: 'ReAct = Reasoning + Acting，让Agent在思考中行动，在行动中思考，交替进行推理和操作，灵活性高、可解释性强。', category: 'Agent', difficulty: 'medium' },
      { question: '如何设计多Agent协作系统？', answer: '定义清晰的Agent角色和职责，设计高效的通信协议，建立共享知识和记忆机制，处理冲突和协调问题。', category: 'Agent', difficulty: 'hard' }
    ]
  },

  // ============ 第七阶段：基础设施 ============
  {
    id: 'infrastructure',
    title: '基础设施',
    icon: '⚙️',
    color: 'from-slate-500 to-gray-600',
    description: '掌握CI/CD、Kubernetes、云平台和模型部署',
    estimatedHours: 80,
    level: 'advanced',
    submodules: [
      {
        id: 'cicd',
        title: 'CI/CD',
        topics: [
          {
            title: '持续集成',
            description: '代码质量保证和自动化测试',
            keyPoints: [
              'GitHub Actions',
              'GitLab CI',
              'Jenkins',
              '自动化测试集成'
            ],
            resources: [
              { title: 'GitHub Actions文档', url: 'https://docs.github.com/actions', type: 'course', isFree: true },
              { title: '测试最佳实践', url: 'https://docs.pytest.org/en/stable/', type: 'course', isFree: true }
            ]
          },
          {
            title: '持续部署',
            description: '自动化部署和发布流程',
            keyPoints: [
              '蓝绿部署',
              '金丝雀发布',
              '回滚策略',
              '渐进式交付'
            ],
            resources: [
              { title: ' Argo CD', url: 'https://argoproj.github.io/cd/', type: 'course', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'container',
        title: '容器化与编排',
        topics: [
          {
            title: 'Docker',
            description: '容器化基础和最佳实践',
            keyPoints: [
              'Dockerfile编写',
              '多阶段构建',
              '镜像优化',
              'Docker Compose'
            ],
            resources: [
              { title: 'Docker官方文档', url: 'https://docs.docker.com/', type: 'course', isFree: true },
              { title: 'Docker最佳实践', url: 'https://docs.docker.com/develop/develop-images/dockerfile_best-practices/', type: 'article', isFree: true }
            ]
          },
          {
            title: 'Kubernetes',
            description: 'K8s核心概念和AI应用部署',
            keyPoints: [
              'Pod、Service、Deployment',
              'HPA自动扩缩容',
              'ConfigMap和Secret',
              'GPU调度'
            ],
            resources: [
              { title: 'K8s官方文档', url: 'https://kubernetes.io/zh-cn/docs/', type: 'course', isFree: true },
              { title: 'KubeFlow', url: 'https://www.kubeflow.org/', type: 'course', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'cloud-platforms',
        title: '云平台',
        topics: [
          {
            title: '主流云平台',
            description: 'AWS、阿里云、腾讯云的AI服务',
            keyPoints: [
              'AWS Bedrock/SageMaker',
              '阿里云PAI/灵积',
              '腾讯云HAI',
              '成本优化策略'
            ],
            resources: [
              { title: 'AWS Bedrock', url: 'https://aws.amazon.com/bedrock/', type: 'course', isFree: false },
              { title: '阿里云PAI', url: 'https://www.aliyun.com/product/pai', type: 'course', isFree: false }
            ]
          }
        ]
      },
      {
        id: 'model-deployment',
        title: '模型部署',
        topics: [
          {
            title: '模型服务化',
            description: '模型部署和推理服务',
            keyPoints: [
              'vLLM高性能推理',
              'TensorRT-LLM',
              'ONNX Runtime',
              '模型量化压缩'
            ],
            resources: [
              { title: 'vLLM', url: 'https://github.com/vllm-project/vllm', type: 'github', isFree: true },
              { title: 'TensorRT-LLM', url: 'https://github.com/NVIDIA/TensorRT-LLM', type: 'github', isFree: true }
            ]
          },
          {
            title: '模型路由',
            description: '智能模型调度',
            keyPoints: [
              '负载均衡策略',
              '成本感知路由',
              '质量-延迟权衡',
              'A/B测试框架'
            ],
            resources: [
              { title: '模型路由策略', url: 'https://arxiv.org/abs/2312.06956', type: 'article', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'Docker官方文档', url: 'https://docs.docker.com/', type: 'course', isFree: true },
      { title: 'Kubernetes中文文档', url: 'https://kubernetes.io/zh-cn/', type: 'course', isFree: true },
      { title: 'vLLM高性能推理', url: 'https://github.com/vllm-project/vllm', type: 'github', isFree: true },
      { title: 'AWS Bedrock', url: 'https://aws.amazon.com/bedrock/', type: 'course', isFree: false }
    ],
    projects: [
      {
        title: 'AI模型部署平台',
        description: '支持多模型管理、自动扩缩容、监控告警的一站式部署平台',
        difficulty: 'advanced',
        technologies: ['Kubernetes', 'vLLM', 'FastAPI', 'Grafana'],
        estimatedTime: '8周',
        businessValue: 'MLaaS平台，可对外提供服务或内部使用'
      },
      {
        title: 'CI/CD自动化流水线',
        description: 'AI应用的自动化测试和部署流水线',
        difficulty: 'intermediate',
        technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm'],
        estimatedTime: '3周',
        businessValue: '提升开发效率，减少人工部署错误'
      }
    ],
    interviewQuestions: [
      { question: 'Docker和Kubernetes的区别是什么？', answer: 'Docker是容器化平台，单机容器管理；Kubernetes是容器编排系统，管理多台机器上的容器集群，提供自动扩缩容、自愈等能力。', category: 'DevOps', difficulty: 'easy' },
      { question: '如何优化Docker镜像大小？', answer: '使用多阶段构建、使用轻量级基础镜像、合并RUN指令、清理缓存、利用BuildKit并行构建。', category: 'DevOps', difficulty: 'medium' },
      { question: 'vLLM相比传统推理有什么优势？', answer: 'vLLM采用PagedAttention技术，显存管理效率高，吞吐量提升24倍，支持连续批处理和对话式推理。', category: '模型部署', difficulty: 'medium' }
    ]
  },

  // ============ 第八阶段：可观测性与评估 ============
  {
    id: 'observability',
    title: '可观测性与评估',
    icon: '📊',
    color: 'from-rose-500 to-pink-500',
    description: '掌握LLM评估方法和可观测性平台建设',
    estimatedHours: 60,
    level: 'advanced',
    submodules: [
      {
        id: 'llm-evaluation',
        title: 'LLM评估',
        topics: [
          {
            title: 'LLM-as-a-Judge',
            description: '使用LLM评估LLM输出',
            keyPoints: [
              'Judge Prompt设计',
              '评估维度（相关性、准确性、有害性）',
              '自我评估',
              '多维度评分'
            ],
            resources: [
              { title: 'LLM-as-a-Judge', url: 'https://arxiv.org/abs/2306.05685', type: 'article', isFree: true },
              { title: 'GPTScore', url: 'https://arxiv.org/abs/2303.16634', type: 'article', isFree: true }
            ]
          },
          {
            title: '评估数据集',
            description: '构建和维护评估数据集',
            keyPoints: [
              '公开基准数据集',
              '人工标注数据',
              '合成数据生成',
              '数据质量保证'
            ],
            resources: [
              { title: 'MT-Bench', url: 'https://github.com/lm-sys/FastChat', type: 'github', isFree: true },
              { title: 'AlignBench', url: 'https://github.com/FlagOpen/FlagEval', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'agent-evaluation',
        title: '智能体评估',
        topics: [
          {
            title: '多轮对话评估',
            description: '评估Agent的对话能力',
            keyPoints: [
              '对话连贯性',
              '任务完成率',
              '用户满意度',
              '轮次效率'
            ],
            resources: [
              { title: 'MultiTurn评估', url: 'https://arxiv.org/abs/2308.03688', type: 'article', isFree: true }
            ]
          },
          {
            title: '任务执行评估',
            description: '评估Agent的任务完成能力',
            keyPoints: [
              '成功率',
              '执行步骤数',
              '工具使用准确性',
              '错误恢复能力'
            ],
            resources: [
              { title: 'AgentBench', url: 'https://arxiv.org/abs/2308.03688', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'monitoring',
        title: '可观测性平台',
        topics: [
          {
            title: '日志和追踪',
            description: 'LLM应用的可观测性实践',
            keyPoints: [
              '结构化日志',
              '分布式追踪',
              'Prompt/Response记录',
              '成本追踪'
            ],
            resources: [
              { title: 'OpenTelemetry', url: 'https://opentelemetry.io/', type: 'course', isFree: true },
              { title: 'LangSmith', url: 'https://docs.smith.langchain.com/', type: 'course', isFree: false }
            ]
          },
          {
            title: '监控告警',
            description: '实时监控和异常告警',
            keyPoints: [
              '关键指标定义',
              'Dashboard设计',
              '告警规则',
              '值班机制'
            ],
            resources: [
              { title: 'Grafana', url: 'https://grafana.com/', type: 'course', isFree: true },
              { title: 'Prometheus', url: 'https://prometheus.io/', type: 'course', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'LLM-as-a-Judge', url: 'https://arxiv.org/abs/2306.05685', type: 'article', isFree: true },
      { title: 'AgentBench', url: 'https://arxiv.org/abs/2308.03688', type: 'article', isFree: true },
      { title: 'LangSmith', url: 'https://smith.langchain.com/', type: 'course', isFree: false },
      { title: 'OpenTelemetry', url: 'https://opentelemetry.io/', type: 'course', isFree: true }
    ],
    projects: [
      {
        title: 'LLM评估平台',
        description: '支持多种评估方法、可视化报告、自动回归测试的评估平台',
        difficulty: 'advanced',
        technologies: ['Streamlit', 'PostgreSQL', 'Grafana', 'LLM APIs'],
        estimatedTime: '6周',
        businessValue: '保障模型质量，自动化评估流程'
      },
      {
        title: 'AI应用监控系统',
        description: '实时监控AI应用的延迟、错误率、成本、质量的综合监控系统',
        difficulty: 'intermediate',
        technologies: ['Prometheus', 'Grafana', 'FastAPI', 'Redis'],
        estimatedTime: '4周',
        businessValue: '及时发现问题，优化系统性能'
      }
    ],
    interviewQuestions: [
      { question: '如何评估RAG系统的质量？', answer: '检索质量：召回率、相关性；生成质量：答案准确性、上下文利用率；端到端：任务完成率、人工评估。', category: '评估', difficulty: 'medium' },
      { question: 'LLM-as-a-Judge有什么局限？如何克服？', answer: '局限：位置偏见、长度偏见、自我偏好。克服：多Judge投票、对比评估、加入人类校准。', category: '评估', difficulty: 'hard' },
      { question: '可观测性三要素是什么？', answer: '日志(Logs)、指标(Metrics)、追踪(Traces)。日志记录事件，指标量化性能，追踪串联请求链路。', category: '可观测性', difficulty: 'easy' }
    ]
  },

  // ============ 第九阶段：安全 ============
  {
    id: 'security',
    title: 'AI安全',
    icon: '🔐',
    color: 'from-red-500 to-orange-500',
    description: '掌握AI安全防护、护栏机制和伦理准则',
    estimatedHours: 50,
    level: 'advanced',
    submodules: [
      {
        id: 'guardrails',
        title: '护栏机制',
        topics: [
          {
            title: '输入护栏',
            description: '过滤有害输入',
            keyPoints: [
              '内容安全检测',
              'PII识别',
              '注入攻击防御',
              '格式验证'
            ],
            resources: [
              { title: 'NVIDIA NeMo Guardrails', url: 'https://github.com/NVIDIA/NeMo-Guardrails', type: 'github', isFree: true },
              { title: 'Azure AI Content Safety', url: 'https://azure.microsoft.com/products/ai-services/content-safety/', type: 'course', isFree: false }
            ]
          },
          {
            title: '输出护栏',
            description: '控制有害输出',
            keyPoints: [
              '敏感信息过滤',
              '毒性检测',
              '格式合规检查',
              '延迟审核'
            ],
            resources: [
              { title: 'Output验证库', url: 'https://github.com/nrimsky/CAA', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'sandbox',
        title: '沙箱隔离',
        topics: [
          {
            title: '安全执行环境',
            description: '隔离LLM操作环境',
            keyPoints: [
              '进程隔离',
              '网络隔离',
              '文件系统限制',
              '资源限制'
            ],
            resources: [
              { title: 'Docker安全加固', url: 'https://docs.docker.com/engine/security/', type: 'article', isFree: true },
              { title: 'gVisor容器运行时', url: 'https://gvisor.dev/', type: 'course', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'prompt-injection',
        title: '提示词注入防御',
        topics: [
          {
            title: '注入攻击类型',
            description: '理解和识别注入攻击',
            keyPoints: [
              '直接注入',
              '间接注入',
              '越狱攻击',
              '数据外泄'
            ],
            resources: [
              { title: 'Prompt Injection研究', url: 'https://arxiv.org/abs/2308.06302', type: 'article', isFree: true }
            ]
          },
          {
            title: '防御策略',
            description: '多层防御机制',
            keyPoints: [
              '输入验证和清洗',
              '指令分离',
              '权限控制',
              '异常检测'
            ],
            resources: [
              { title: '防御最佳实践', url: 'https://github.com沛翰/awesome-llm-security', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'ethics',
        title: '伦理准则',
        topics: [
          {
            title: 'AI伦理框架',
            description: '负责任的AI开发',
            keyPoints: [
              '公平性和偏见',
              '透明度和可解释性',
              '隐私保护',
              '社会影响评估'
            ],
            resources: [
              { title: 'AI伦理指南', url: 'https://www.partnershiponai.org/', type: 'course', isFree: true },
              { title: 'OECD AI原则', url: 'https://oecd.ai/', type: 'course', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'NeMo Guardrails', url: 'https://github.com/NVIDIA/NeMo-Guardrails', type: 'github', isFree: true },
      { title: 'Prompt Injection研究', url: 'https://arxiv.org/abs/2308.06302', type: 'article', isFree: true },
      { title: 'AI安全最佳实践', url: 'https://github.com/lizhe2004/Awesome-LLM-Safety', type: 'github', isFree: true }
    ],
    projects: [
      {
        title: '企业级AI安全网关',
        description: '集成输入过滤、输出审核、日志审计的AI应用安全网关',
        difficulty: 'advanced',
        technologies: ['FastAPI', 'Redis', 'PostgreSQL', 'Vue.js'],
        estimatedTime: '5周',
        businessValue: '保障AI应用合规性，适用于金融、医疗等强监管行业'
      },
      {
        title: '提示词注入检测工具',
        description: '检测和防御提示词注入攻击的工具',
        difficulty: 'intermediate',
        technologies: ['Transformers', 'FastAPI', 'Streamlit'],
        estimatedTime: '3周',
        businessValue: '提升AI应用安全性，开源可贡献社区'
      }
    ],
    interviewQuestions: [
      { question: '提示词注入的原理是什么？如何防御？', answer: '通过精心构造的输入覆盖或忽略原始指令。防御：输入验证、指令分离、权限控制、异常检测多层防线。', category: '安全', difficulty: 'medium' },
      { question: 'AI应用中如何保护用户隐私？', answer: '数据脱敏、最小化收集、加密存储、访问控制、合规审计，敏感数据不传入LLM API。', category: '安全', difficulty: 'medium' },
      { question: '如何设计AI应用的容错机制？', answer: '降级策略：AI不可用时回退到规则引擎；熔断机制：防止级联失败；人工兜底：关键操作人工确认。', category: '安全', difficulty: 'medium' }
    ]
  },

  // ============ 第十阶段：进阶方向 ============
  {
    id: 'advanced',
    title: '进阶方向',
    icon: '🚀',
    color: 'from-indigo-500 to-blue-500',
    description: '探索CLI Agent、视觉Agent、自我优化等前沿方向',
    estimatedHours: 60,
    level: 'advanced',
    submodules: [
      {
        id: 'cli-agent',
        title: 'CLI / Slack Agent',
        topics: [
          {
            title: '命令行Agent',
            description: 'CLI工具的AI增强',
            keyPoints: [
              'Shell命令生成',
              '错误诊断和修复',
              '自动化脚本生成',
              'Git操作助手'
            ],
            resources: [
              { title: 'GitHub Copilot CLI', url: 'https://githubnext.com/projects/github-copilot-cli/', type: 'course', isFree: false },
              { title: 'Aider', url: 'https://aider.chat/', type: 'course', isFree: true }
            ]
          },
          {
            title: '协作平台Agent',
            description: 'Slack/飞书等平台的AI助手',
            keyPoints: [
              '多模态交互',
              '工作流自动化',
              '通知和提醒',
              '知识库集成'
            ],
            resources: [
              { title: 'Slack平台开发', url: 'https://api.slack.com/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'vision-robotics',
        title: '视觉与机器人Agent',
        topics: [
          {
            title: '视觉Agent',
            description: '基于视觉的智能体',
            keyPoints: [
              '视觉理解增强',
              '图像生成控制',
              '视频理解',
              'GUI自动化'
            ],
            resources: [
              { title: 'GPT-4V应用', url: 'https://platform.openai.com/docs/guides/vision', type: 'article', isFree: true },
              { title: 'Visual Agent论文', url: 'https://arxiv.org/abs/2308.00692', type: 'article', isFree: true }
            ]
          },
          {
            title: '机器人Agent',
            description: '具身智能',
            keyPoints: [
              '感知-决策-执行闭环',
              '视觉语言导航',
              '任务规划',
              'Sim2Real迁移'
            ],
            resources: [
              { title: 'RT-2论文', url: 'https://robotics-transformer.github.io/', type: 'article', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'self-optimization',
        title: '自我优化',
        topics: [
          {
            title: 'Agent自我进化',
            description: 'Agent的自我改进机制',
            keyPoints: [
              '经验积累',
              '策略优化',
              '工具学习',
              '反思和总结'
            ],
            resources: [
              { title: 'Reflexion论文', url: 'https://arxiv.org/abs/2303.11366', type: 'article', isFree: true },
              { title: 'Self-Refine', url: 'https://github.com/AnythingOS/self-refine', type: 'github', isFree: true }
            ]
          },
          {
            title: 'Agent集群',
            description: '多Agent协作系统',
            keyPoints: [
              'Agent社会',
              '分工协作',
              '涌现行为',
              '规模化挑战'
            ],
            resources: [
              { title: 'AgentVerse', url: 'https://agentverse.ai/', type: 'course', isFree: true },
              { title: 'ChatDev', url: 'https://github.com/OpenBMB/ChatDev', type: 'github', isFree: true }
            ]
          }
        ]
      },
      {
        id: 'auto-pe',
        title: '自动化提示词工程',
        topics: [
          {
            title: '提示词自动优化',
            description: '系统化提示词调优',
            keyPoints: [
              '提示词搜索',
              '强化学习优化',
              'A/B测试框架',
              '自动评估反馈'
            ],
            resources: [
              { title: 'Promptbreeder', url: 'https://arxiv.org/abs/2309.16797', type: 'article', isFree: true },
              { title: 'DSPy', url: 'https://github.com/stanfordnlp/dspy', type: 'github', isFree: true }
            ]
          }
        ]
      }
    ],
    resources: [
      { title: 'DSPy自动提示词优化', url: 'https://github.com/stanfordnlp/dspy', type: 'github', isFree: true },
      { title: 'Reflexion自我反思', url: 'https://arxiv.org/abs/2303.11366', type: 'article', isFree: true },
      { title: 'ChatDev虚拟软件公司', url: 'https://github.com/OpenBMB/ChatDev', type: 'github', isFree: true },
      { title: 'AgentVerse', url: 'https://agentverse.ai/', type: 'course', isFree: true }
    ],
    projects: [
      {
        title: 'AI开发助手',
        description: '集成到IDE的AI助手，支持代码补全、调试、代码审查',
        difficulty: 'advanced',
        technologies: ['GPT-4', 'Tree-sitter', 'VSCode API', 'LangChain'],
        estimatedTime: '8周',
        businessValue: '提升开发效率，可作为商业产品或开源贡献'
      },
      {
        title: '自动化测试Agent',
        description: '能够理解需求、自动生成测试用例、执行测试的智能Agent',
        difficulty: 'advanced',
        technologies: ['多Agent协作', '代码生成', '测试框架'],
        estimatedTime: '6周',
        businessValue: '提升测试效率，减少人工测试工作量'
      }
    ],
    interviewQuestions: [
      { question: 'DSPy相比传统Prompt Engineering有什么优势？', answer: 'DSPy将提示词视为可优化参数，通过编译和优化自动找到最佳提示词，支持模块化和可复用。', category: '进阶', difficulty: 'hard' },
      { question: 'Agent集群有哪些应用场景？', answer: '虚拟公司(ChatDev)、分布式问题解决、仿真研究、社会模拟、多专家协作等。', category: '进阶', difficulty: 'medium' },
      { question: 'Reflexion和Self-Refine的区别是什么？', answer: 'Reflexion通过语言反馈进行自我反思；Self-Refine通过迭代反馈和重写进行优化。都旨在让Agent从错误中学习。', category: '进阶', difficulty: 'hard' }
    ]
  }
];

// 面试准备数据
export const interviewQuestions: InterviewQuestion[] = learningRoadmap.flatMap(module => module.interviewQuestions);

// 就业指导数据
export const jobGuidance = {
  junior: {
    title: '初级工程师 (1-2年)',
    skills: ['Python基础', 'LLM API调用', '基础RAG', '基本测试'],
    salary: '15K-30K',
    companies: ['中小型AI创业公司', '传统企业AI部门', '外包公司']
  },
  mid: {
    title: '中级工程师 (3-5年)',
    skills: ['完整RAG系统', 'Agent开发', '系统设计', 'CI/CD'],
    salary: '30K-60K',
    companies: ['大型科技公司', 'AI独角兽', '头部互联网']
  },
  senior: {
    title: '高级工程师 (5年+)',
    skills: ['架构设计', '团队管理', '前沿技术', '业务洞察'],
    salary: '60K-100K+',
    companies: ['BAT/TMD等大厂', '明星AI创业公司', '国际科技公司']
  }
};

// 学习顺序建议
export const learningPathOrder = [
  { id: 'programming-basics', name: '编程基础', priority: 1, isRequired: true },
  { id: 'llm-api', name: 'LLM API', priority: 2, isRequired: true },
  { id: 'llm-enhancement', name: 'LLM增强', priority: 3, isRequired: true },
  { id: 'retrieval', name: '检索技术', priority: 4, isRequired: true },
  { id: 'rag-system', name: 'RAG系统', priority: 5, isRequired: true },
  { id: 'ai-agents', name: 'AI智能体', priority: 6, isRequired: true },
  { id: 'infrastructure', name: '基础设施', priority: 7, isRequired: false },
  { id: 'observability', name: '可观测性', priority: 8, isRequired: false },
  { id: 'security', name: 'AI安全', priority: 9, isRequired: false },
  { id: 'advanced', name: '进阶方向', priority: 10, isRequired: false }
];
