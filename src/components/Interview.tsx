import { motion } from 'framer-motion';
import { Brain, Search, Filter, ChevronDown, Check, MessageSquare } from 'lucide-react';
import { learningRoadmap, InterviewQuestion } from '../data/learningData';
import { useState } from 'react';

const difficultyColors = {
  easy: { bg: 'bg-green-100 dark:bg-green-500/20', text: 'text-green-700 dark:text-green-400', label: '简单' },
  medium: { bg: 'bg-yellow-100 dark:bg-yellow-500/20', text: 'text-yellow-700 dark:text-yellow-400', label: '中等' },
  hard: { bg: 'bg-red-100 dark:bg-red-500/20', text: 'text-red-700 dark:text-red-400', label: '困难' },
};

const categoryIcons: Record<string, string> = {
  'LLM基础': '🤖',
  'Prompt工程': '💬',
  'RAG系统': '📚',
  '向量数据库': '🗄️',
  'AI Agent': '🔄',
  '框架': '🛠️',
  '微调': '🎛️',
  '安全': '🔒',
  '评估': '📊',
};

export default function Interview() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  // Collect all interview questions from all modules
  const allQuestions: Array<InterviewQuestion & { moduleTitle: string; moduleColor: string }> = [];
  learningRoadmap.forEach(module => {
    module.interviewQuestions.forEach(question => {
      allQuestions.push({ ...question, moduleTitle: module.title, moduleColor: module.color });
    });
  });

  // Get unique categories
  const categories = Array.from(new Set(allQuestions.map(q => q.category)));

  // Filter questions
  const filteredQuestions = allQuestions.filter(question => {
    if (searchQuery && !question.question.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedCategory !== 'all' && question.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'all' && question.difficulty !== selectedDifficulty) return false;
    return true;
  });

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          面试题库
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          涵盖 {categories.length} 个分类，共 {allQuestions.length} 道高频面试题
        </p>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-5 mb-8 border border-gray-200 dark:border-gray-700"
      >
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索面试题..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">全部分类</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{categoryIcons[cat] || '📌'} {cat}</option>
            ))}
          </select>

          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">全部难度</option>
            <option value="easy">简单</option>
            <option value="medium">中等</option>
            <option value="hard">困难</option>
          </select>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            共 {filteredQuestions.length} 题
          </div>
        </div>
      </motion.div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((question, index) => (
          <motion.div
            key={`${question.category}-${question.question}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <button
              onClick={() => setExpandedQuestion(expandedQuestion === question.question ? null : question.question)}
              className="w-full p-5 text-left flex items-start gap-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
                <span className="text-lg">{categoryIcons[question.category] || '📌'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {question.question}
                  </h4>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${difficultyColors[question.difficulty].bg} ${difficultyColors[question.difficulty].text}`}>
                      {difficultyColors[question.difficulty].label}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedQuestion === question.question ? 'rotate-180' : ''}`} />
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className={`text-xs px-2 py-0.5 rounded bg-gradient-to-r ${question.moduleColor} text-white`}>
                    {question.moduleTitle}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{question.category}</span>
                </div>
              </div>
            </button>

            {expandedQuestion === question.question && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-5 pb-5"
              >
                <div className="ml-12 p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl border-l-4 border-blue-500">
                  <div className="flex items-start gap-2 mb-2">
                    <Check className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-blue-900 dark:text-blue-300">参考答案</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
                    {question.answer}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">没有找到匹配的面试题</p>
        </div>
      )}
    </div>
  );
}