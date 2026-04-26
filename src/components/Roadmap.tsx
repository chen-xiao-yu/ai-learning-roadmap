import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Globe, Brain, Database, Layers, Bot, Server, 
  BarChart3, Shield, Rocket, ChevronRight, Clock, BookOpen, 
  CheckCircle2, X, ExternalLink, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { learningRoadmap, learningPathOrder } from '../data/learningData';
import { useState } from 'react';

const iconMap: Record<string, React.ElementType> = {
  '💻': Code2,
  '🌐': Globe,
  '🧠': Brain,
  '📦': Database,
  '🔁': Layers,
  '🤖': Bot,
  '⚙️': Server,
  '📊': BarChart3,
  '🔐': Shield,
  '🚀': Rocket,
};

export default function Roadmap() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const getLevelColor = (level: string, dark = false) => {
    switch (level) {
      case 'foundation': return dark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700';
      case 'intermediate': return dark ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-100 text-yellow-700';
      case 'advanced': return dark ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-700';
      default: return dark ? 'bg-gray-500/20 text-gray-400' : 'bg-gray-100 text-gray-700';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'foundation': return '基础';
      case 'intermediate': return '进阶';
      case 'advanced': return '高级';
      default: return level;
    }
  };

  const currentModule = selectedModule 
    ? learningRoadmap.find(m => m.id === selectedModule) 
    : null;

  return (
    <section id="roadmap" className="py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            完整学习路线图
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            按照以下顺序学习，从编程基础到高级应用，逐步成为中级AI工程师
          </p>
        </motion.div>

        {/* Learning path order */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 p-5 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">推荐学习顺序</h3>
          <div className="flex flex-wrap gap-2">
            {learningPathOrder.map((path, index) => (
              <div key={path.id} className="flex items-center">
                <div className={`flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${
                  path.isRequired 
                    ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center mr-1.5">
                    {index + 1}
                  </span>
                  {path.name}
                  {path.isRequired && <span className="ml-1.5 text-xs opacity-70">(必学)</span>}
                </div>
                {index < learningPathOrder.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-400 mx-1" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Module cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {learningRoadmap.map((module, index) => {
            const IconComponent = iconMap[module.icon] || Brain;
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedModule(module.id)}
                className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-500 hover:-translate-y-1 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center text-xl`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getLevelColor(module.level)}`}>
                    {getLevelText(module.level)}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {module.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                  {module.description}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {module.estimatedHours}h
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1" />
                    {module.submodules.length} 子模块
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    {module.projects.length} 项目
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center group-hover:underline">
                    查看详情
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Module Detail Modal */}
      <AnimatePresence>
        {currentModule && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedModule(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start gap-4 p-6 border-b border-gray-200 dark:border-gray-700">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${currentModule.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {currentModule.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{currentModule.title}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(currentModule.level)}`}>
                      {getLevelText(currentModule.level)}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{currentModule.description}</p>
                </div>
                <button
                  onClick={() => setSelectedModule(null)}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                {/* Submodules */}
                <div className="mb-6">
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-blue-500" />
                    子模块详情
                  </h4>
                  <div className="space-y-4">
                    {currentModule.submodules.map((submodule) => (
                      <div key={submodule.id} className="bg-gray-50 dark:bg-gray-900/50 rounded-xl p-5">
                        <h5 className="font-semibold text-gray-900 dark:text-white mb-3">{submodule.title}</h5>
                        <div className="space-y-3">
                          {submodule.topics.map((topic) => (
                            <div key={topic.title} className="bg-white dark:bg-gray-800 rounded-lg p-4">
                              <h6 className="font-medium text-gray-900 dark:text-white mb-2">{topic.title}</h6>
                              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{topic.description}</p>
                              <div className="flex flex-wrap gap-2">
                                {topic.keyPoints.map((point) => (
                                  <span key={point} className="px-2 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded text-xs">
                                    {point}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Content - Now with links! */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link 
                    to={`/resources?module=${currentModule.id}`}
                    className="bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 rounded-xl p-5 transition-colors group"
                    onClick={() => setSelectedModule(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      <ExternalLink className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-1">学习资源</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {currentModule.resources.length} 个推荐资源 →
                    </p>
                  </Link>
                  
                  <Link 
                    to={`/projects?module=${currentModule.id}`}
                    className="bg-green-50 dark:bg-green-500/10 hover:bg-green-100 dark:hover:bg-green-500/20 rounded-xl p-5 transition-colors group"
                    onClick={() => setSelectedModule(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Code2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                      <ExternalLink className="w-4 h-4 text-green-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-1">实战项目</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {currentModule.projects.length} 个商业项目 →
                    </p>
                  </Link>
                  
                  <Link 
                    to={`/interview?category=${encodeURIComponent(currentModule.title)}`}
                    className="bg-purple-50 dark:bg-purple-500/10 hover:bg-purple-100 dark:hover:bg-purple-500/20 rounded-xl p-5 transition-colors group"
                    onClick={() => setSelectedModule(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      <ExternalLink className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h5 className="font-semibold text-gray-900 dark:text-white mb-1">面试题目</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {currentModule.interviewQuestions.length} 道高频面试题 →
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
