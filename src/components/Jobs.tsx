import { motion } from 'framer-motion';
import { Briefcase, Target, TrendingUp, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const levels = [
  {
    id: 'junior',
    title: '初级工程师',
    salary: '15-30K',
    color: 'from-green-400 to-emerald-500',
    icon: '🌱',
    description: '具备基础AI知识，能够完成简单的AI功能开发',
    skills: [
      'Python/JavaScript 基础',
      'LLM API 调用',
      '基础 Prompt 工程',
      '简单 RAG 系统搭建',
      'RESTful API 开发',
      'Git 版本控制',
    ],
    projects: ['个人助手', '文档问答机器人', '简单聊天应用'],
    requirements: [
      '计算机相关专业本科',
      '1-2年相关经验',
      '了解机器学习基础概念',
    ],
  },
  {
    id: 'mid',
    title: '中级工程师',
    salary: '30-50K',
    color: 'from-blue-500 to-indigo-500',
    icon: '⚡',
    description: '能够独立完成复杂的AI系统设计与实现',
    skills: [
      '高级 Prompt 工程',
      '复杂 RAG 系统设计',
      'AI Agent 开发',
      '向量数据库深入应用',
      '系统架构设计',
      '性能优化与成本控制',
      '测试与监控体系',
    ],
    projects: ['企业知识库系统', 'AI 客服系统', '智能文档处理平台'],
    requirements: [
      '计算机相关专业本科+',
      '3-5年相关经验',
      '有大型 AI 项目经验',
      '具备系统设计能力',
    ],
  },
  {
    id: 'senior',
    title: '高级工程师',
    salary: '50-80K+',
    color: 'from-purple-500 to-pink-500',
    icon: '🚀',
    description: '主导AI技术方向，指导团队技术决策',
    skills: [
      'LLM 微调与定制',
      'AI 系统架构设计',
      '多模态 AI 应用',
      'AI 安全与合规',
      '团队技术管理',
      '前沿技术探索',
      '业务价值转化',
    ],
    projects: ['AI 平台建设', '智能决策系统', 'AI 产品孵化'],
    requirements: [
      '硕士及以上优先',
      '5年+ AI 研发经验',
      '成功交付多个大型 AI 项目',
      '具备技术影响力',
    ],
  },
];

const growthPath = [
  { step: 1, title: '夯实基础', desc: '掌握编程 + LLM API + 基础 Prompt' },
  { step: 2, title: '深入应用', desc: 'RAG系统 + AI Agent + 项目实战' },
  { step: 3, title: '系统设计', desc: '架构思维 + 性能优化 + 团队协作' },
  { step: 4, title: '技术领导', desc: '技术选型 + 团队指导 + 业务影响' },
];

export default function Jobs() {
  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          AI 工程师就业指南
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          了解不同阶段的技能要求与成长路径，制定你的 AI 工程师职业规划
        </p>
      </motion.div>

      {/* Growth Path */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-500/10 dark:to-purple-500/10 rounded-2xl p-8 mb-12 border border-blue-100 dark:border-blue-500/20"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-blue-500" />
          成长路径
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {growthPath.map((item, index) => (
            <div key={item.step} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                {item.step}
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
              </div>
              {index < growthPath.length - 1 && (
                <ArrowRight className="w-4 h-4 text-gray-400 hidden lg:block absolute right-0 transform translate-x-6 mt-2" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Level Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        {levels.map((level, index) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all group"
          >
            {/* Header */}
            <div className={`p-6 bg-gradient-to-r ${level.color} text-white`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{level.icon}</span>
                <span className="text-2xl font-bold">{level.salary}</span>
              </div>
              <h3 className="text-xl font-bold">{level.title}</h3>
              <p className="text-white/80 text-sm mt-2">{level.description}</p>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Skills */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Target className="w-4 h-4 mr-2 text-blue-500" />
                  核心技能
                </h4>
                <div className="flex flex-wrap gap-2">
                  {level.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2 text-green-500" />
                  典型项目
                </h4>
                <div className="flex flex-wrap gap-2">
                  {level.projects.map((project) => (
                    <span key={project} className="px-2 py-1 bg-green-50 dark:bg-green-500/20 text-green-700 dark:text-green-400 rounded text-xs">
                      {project}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-purple-500" />
                  基本要求
                </h4>
                <ul className="space-y-2">
                  {level.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 text-center"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          准备好开启你的 AI 工程师之旅了吗？
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          从学习路线开始，一步一步成为合格的 AI 工程师
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            查看完整路线图
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/interview"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            准备面试题库
          </Link>
        </div>
      </motion.div>
    </div>
  );
}