# AI 工程师学习路线图

> 构建 AI 工程师核心能力 - 系统化的学习路线与资源集合

[在线访问](https://ai-learning-roadmap.vercel.app/) | [预览截图](#截图)

---

## 特性

### 🗺️ 十大核心模块
覆盖 AI 工程师必备技能体系，从编程基础到模型部署，每模块包含：
- 详细学习路径与子知识点
- 推荐学习资源
- 对应实战项目
- 高频面试题目

### 📚 100+ 学习资源
- 精选教程、视频、文档
- 按模块/类型/免费与否筛选
- 支持关键词搜索

### 💼 15+ 商业级项目
涵盖 ToB/ToC 各场景，每个项目包含：
- 需求分析与技术方案
- 核心技术栈
- 商业价值评估
- 预期收益模式

### 📝 100+ 面试题库
- 按模块分类
- 支持题目类型筛选
- 覆盖基础概念到高级应用

### 🎯 就业指导
- 工程师能力图谱
- 不同阶段学习路径
- 职业发展建议

### 🌗 明暗主题
- 支持浅色/深色模式切换
- 自动记住用户偏好

### 📱 响应式设计
- 适配桌面端与移动端

---

## 技术栈

- **框架**: React 18 + TypeScript
- **构建**: Vite
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **路由**: React Router v6

---

## 本地运行

```bash
# 克隆仓库
git clone https://github.com/你的用户名/ai-learning-roadmap.git
cd ai-learning-roadmap

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

---

## 项目结构

```
src/
├── components/          # UI 组件
│   ├── Navbar.tsx      # 导航栏
│   ├── Hero.tsx        # 首屏区域
│   ├── Roadmap.tsx     # 学习路线图
│   ├── Resources.tsx   # 学习资源
│   ├── Projects.tsx    # 实战项目
│   ├── Interview.tsx   # 面试题库
│   ├── Jobs.tsx        # 就业指导
│   └── Footer.tsx      # 页脚
├── pages/              # 页面组件
├── data/               # 数据层
└── App.tsx             # 应用入口
```

---

## 截图

### 首页
![首页](./screenshots/home.png)

### 学习路线
![学习路线](./screenshots/roadmap.png)

### 模块详情弹窗
![模块详情](./screenshots/module-detail.png)

### 学习资源
![学习资源](./screenshots/resources.png)

### 实战项目
![实战项目](./screenshots/projects.png)

### 面试题库
![面试题库](./screenshots/interview.png)

---

## License

MIT
