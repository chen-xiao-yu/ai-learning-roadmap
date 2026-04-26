import { Link } from 'react-router-dom';
import { Brain, Link2, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900 dark:text-white font-bold text-lg">
              AI 工程师路线图
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/roadmap" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              学习路线
            </Link>
            <Link to="/resources" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              学习资源
            </Link>
            <Link to="/projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              项目实战
            </Link>
            <Link to="/interview" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              面试题库
            </Link>
            <Link to="/jobs" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              就业指导
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              <Link2 className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2026 AI 工程师学习路线图. 助力每一位学习者成为合格的AI工程师。
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> using React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
