import { motion } from 'framer-motion';
import { BookOpen, Video, Link2, FileText, ExternalLink, Filter, Search } from 'lucide-react';
import { learningRoadmap } from '../data/learningData';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const resourceTypeIcons = {
  article: FileText,
  video: Video,
  course: BookOpen,
  github: Link2,
  book: BookOpen,
};

const resourceTypeLabels: Record<string, string> = {
  article: '文章',
  video: '视频',
  course: '课程',
  github: 'GitHub',
  book: '书籍',
};

export default function Resources() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedModule, setSelectedModule] = useState<string>(searchParams.get('module') || 'all');
  const [selectedType, setSelectedType] = useState<string>(searchParams.get('type') || 'all');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedModule !== 'all') params.set('module', selectedModule);
    if (selectedType !== 'all') params.set('type', selectedType);
    setSearchParams(params);
  }, [selectedModule, selectedType, setSearchParams]);

  // Collect all resources from all modules
  type ResourceItem = {
    title: string;
    url: string;
    type: 'article' | 'video' | 'course' | 'github' | 'book';
    isFree: boolean;
    description?: string;
    module: string;
    moduleTitle: string;
  };

  const allResources: ResourceItem[] = [];
  learningRoadmap.forEach(module => {
    module.resources.forEach(resource => {
      allResources.push({ ...resource, module: module.id, moduleTitle: module.title });
    });
  });

  // Filter resources
  const filteredResources = allResources.filter(resource => {
    if (selectedModule !== 'all' && resource.module !== selectedModule) return false;
    if (selectedType !== 'all' && resource.type !== selectedType) return false;
    if (showFreeOnly && !resource.isFree) return false;
    if (searchQuery && !resource.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !resource.description?.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getModuleColor = (moduleId: string) => {
    const module = learningRoadmap.find(m => m.id === moduleId);
    return module?.color || 'from-gray-500 to-gray-600';
  };

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          学习资源库
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          精选 {allResources.length} 个优质学习资源，涵盖文章、视频、课程、书籍等
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-5 mb-8 border border-gray-200 dark:border-gray-700 shadow-sm"
      >
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索资源..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Module Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value)}
              className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">全部模块</option>
              {learningRoadmap.map(module => (
                <option key={module.id} value={module.id}>{module.title}</option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">全部类型</option>
            {Object.entries(resourceTypeLabels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>

          {/* Free Toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showFreeOnly}
              onChange={(e) => setShowFreeOnly(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">只看免费</span>
          </label>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            共 {filteredResources.length} 个资源
          </div>
        </div>
      </motion.div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredResources.map((resource, index) => {
          const IconComponent = resourceTypeIcons[resource.type];
          const moduleColor = getModuleColor(resource.module);
          
          return (
            <motion.a
              key={`${resource.module}-${resource.title}`}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
              className="group bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-500 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${moduleColor} flex items-center justify-center flex-shrink-0`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {resource.title}
                    </h4>
                    {resource.isFree && (
                      <span className="px-1.5 py-0.5 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 text-xs rounded flex-shrink-0">
                        免费
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                    {resource.description || '暂无描述'}
                  </p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className={`px-2 py-0.5 bg-gradient-to-r ${moduleColor} text-white rounded`}>
                      {resource.moduleTitle}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {resourceTypeLabels[resource.type]}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0" />
              </div>
            </motion.a>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">没有找到匹配的资源</p>
        </div>
      )}
    </div>
  );
}
