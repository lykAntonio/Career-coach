# Career Coach

AI 求职助手，面向 AI 产品经理转型与投递决策场景。项目基于真实岗位 JD 和候选人背景，提供岗位筛选、求职画像、匹配分析、简历优化与面试准备的一站式辅助体验。

## 功能亮点

- **岗位库筛选**：支持按城市、薪资、经验、学历、岗位方向、技术门槛、转行友好度和推荐等级筛选岗位。
- **岗位详情分析**：展示 JD 原文、标签、风险点、投递优先级和外部岗位链接。
- **求职画像生成**：根据简历文本、用户背景、目标城市、期望薪资和目标方向生成候选人画像。
- **简历优化建议**：输出可迁移优势、短板、简历优化重点、作品集建议和下一步行动。
- **面试准备**：围绕转行叙事、AI 产品理解、业务迁移和项目深挖准备面试问题。
- **功能展示页**：对外展示产品能力，便于作品集或项目演示。

## 技术栈

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## 本地运行

```bash
npm install
npm run dev
```

打开浏览器访问：

```text
http://localhost:3000
```

## 常用命令

```bash
npm run dev          # 启动本地开发服务
npm run build        # 构建生产版本
npm run start        # 启动生产服务
npm run lint         # 代码检查
npm run type-check   # TypeScript 类型检查
```

## 数据说明

岗位数据位于：

```text
public/data/jobs.json
```

前端会直接读取该 JSON 文件渲染岗位库。原始 Excel 和中间分析产物不提交到仓库，只保留可部署所需的数据文件。

## AI 工作流配置

用户画像接口预留了 Coze Workflow 接入能力。部署时可按需配置以下环境变量：

```text
COZE_API_TOKEN=你的 Coze API Token
COZE_USER_PROFILE_WORKFLOW_ID=你的用户画像 Workflow ID
COZE_API_BASE=https://api.coze.cn
COZE_BOT_ID=可选 Bot ID
```

如果未配置 Coze 相关变量，页面仍可展示示例数据与岗位库，但在线生成画像能力不可用。

## 部署

项目适合直接部署到 Vercel：

```bash
npm run build
```

在 Vercel 中导入 GitHub 仓库后，保持默认 Next.js 配置即可完成部署。如需启用在线画像生成，请在 Vercel Project Settings 中补充上面的 Coze 环境变量。
