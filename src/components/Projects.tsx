import { motion } from 'framer-motion';
import { Code, Clock, Sparkles, ArrowRight, Briefcase, Zap, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { learningRoadmap } from '../data/learningData';

const difficultyColors = {
  beginner: { bg: 'bg-green-100 dark:bg-green-500/20', text: 'text-green-700 dark:text-green-400', label: '入门' },
  intermediate: { bg: 'bg-yellow-100 dark:bg-yellow-500/20', text: 'text-yellow-700 dark:text-yellow-400', label: '进阶' },
  advanced: { bg: 'bg-red-100 dark:bg-red-500/20', text: 'text-red-700 dark:text-red-400', label: '高级' },
};

export default function Projects() {
  // Collect all projects from all modules
  const allProjects: Array<{
    title: string;
    description: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    technologies: string[];
    estimatedTime: string;
    businessValue: string;
    moduleTitle: string;
    moduleColor: string;
  }> = [];
  
  learningRoadmap.forEach(module => {
    module.projects.forEach(project => {
      allProjects.push({ ...project, moduleTitle: module.title, moduleColor: module.color });
    });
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
          商业级项目实战
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {allProjects.length} 个真实业务场景项目，从开发到变现的全链路实践
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-10"
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 text-center shadow-sm">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{allProjects.length}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">商业项目</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 text-center shadow-sm">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
            {new Set(allProjects.map(p => p.technologies[0])).size}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">技术栈覆盖</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 text-center shadow-sm">
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">
            {allProjects.filter(p => p.businessValue.includes('变现') || p.businessValue.includes('销售') || p.businessValue.includes('SaaS')).length}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">可变现项目</div>
        </div>
      </motion.div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allProjects.map((project, index) => (
          <motion.div
            key={`${project.moduleTitle}-${project.title}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-500 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.moduleColor} flex items-center justify-center flex-shrink-0`}>
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${difficultyColors[project.difficulty].bg} ${difficultyColors[project.difficulty].text}`}>
                    {difficultyColors[project.difficulty].label}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {project.estimatedTime}
                  </div>
                  <span className={`px-2 py-0.5 rounded bg-gradient-to-r ${project.moduleColor} text-white`}>
                    {project.moduleTitle}
                  </span>
                </div>

                {/* Business Value */}
                <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-lg border-l-2 border-blue-500">
                  <div className="flex items-center gap-1.5 text-xs text-blue-700 dark:text-blue-300 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span className="font-medium">商业价值</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {project.businessValue}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-500/10 dark:to-purple-500/10 rounded-2xl p-8 text-center border border-blue-100 dark:border-blue-500/20"
      >
        <Sparkles className="w-8 h-8 text-blue-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          准备好开始了吗？
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          学习完基础知识后，从这些项目开始你的实战之旅
        </p>
        <Link
          to="/roadmap"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          查看学习路线
          <ArrowRight className="w-5 h-5" />
        </Link>
      </motion.div>
    </div>
  );
}
