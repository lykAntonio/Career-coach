export type UserProfile = {
  status?: string;
  user_type?: string;
  background_summary?: string;
  work_years?: string | number;
  current_industry?: string;
  current_role?: string;
  target_city?: string;
  target_salary?: string;
  target_direction?: string;
  product_skills?: string[] | string;
  ai_skills?: string[] | string;
  technical_skills?: string[] | string;
  business_skills?: string[] | string;
  project_experience?: string[] | string;
  transferable_strengths?: string[] | string;
  weaknesses?: string[] | string;
  recommended_directions?: string[] | string;
  not_recommended_directions?: string[] | string;
  suitable_job_keywords?: string[] | string;
  risky_job_keywords?: string[] | string;
  resume_optimization_focus?: string[] | string;
  portfolio_suggestions?: string[] | string;
  next_actions?: string[] | string;
  [key: string]: unknown;
};

export const mockProfile: UserProfile = {
  status: "mock",
  user_type: "业务转型型 AI 产品候选人",
  background_summary:
    "具备 5 年在线教育社群运营与增长经验，熟悉用户分层、活动转化和内容运营，适合从 AI 应用层产品切入。",
  work_years: "5 年",
  current_industry: "在线教育",
  current_role: "社群运营 / 增长运营",
  target_city: "上海",
  target_salary: "20k",
  target_direction: "AI 产品经理",
  product_skills: ["需求拆解", "用户旅程", "增长漏斗", "数据复盘"],
  ai_skills: ["Prompt 设计", "AI Agent 基础", "AIGC 应用", "知识库问答"],
  technical_skills: ["低代码工作流", "API 概念", "数据指标设计"],
  business_skills: ["教育业务", "用户运营", "转化策略", "内容增长"],
  project_experience: ["社群转化项目", "课程增长活动", "AI 求职决策 Agent 作品集"],
  transferable_strengths: ["理解教育场景", "擅长用户沟通", "能把业务问题拆成产品需求", "有运营指标意识"],
  weaknesses: ["缺少完整 AI 产品上线案例", "技术表达不足", "缺少代码能力"],
  recommended_directions: ["教育 AI 产品经理", "营销 AI 产品经理", "AI Agent 应用产品经理"],
  not_recommended_directions: ["算法平台产品", "模型训练平台", "资深 B 端架构型产品"],
  suitable_job_keywords: ["AI 应用落地", "教育场景", "AIGC 内容", "增长转化", "智能助手"],
  risky_job_keywords: ["算法背景", "Python 必须", "5 年以上 AI 产品经验", "模型平台"],
  resume_optimization_focus: ["补充 AI 项目闭环", "突出数据指标", "把运营经验翻译成产品能力"],
  portfolio_suggestions: ["制作 AI 教育助手 PRD", "补充 Agent 工作流图", "展示 JD 匹配评分逻辑"],
  next_actions: ["完善作品集首页", "准备 2 个 AI 产品案例复盘", "筛选 A/B 优先级岗位投递"],
};

export const mockMatchResult = {
  score: 78,
  level: "B｜优化简历后投递",
  reasons: ["岗位偏 AI 应用落地，与你的业务运营经验有迁移空间", "JD 强调需求分析和跨团队推进，匹配现有能力", "薪资和城市目标基本一致"],
  risks: ["JD 可能要求独立负责 AI 功能上线", "技术理解需要能讲清 RAG、Agent 或 AIGC 的基本链路", "简历需要补足产品文档和作品集证据"],
  resumeFocus: ["把运营项目改写为需求发现、方案设计、指标提升", "增加 AI 工具链、Prompt、工作流实践", "用作品集证明从 JD 到产品方案的能力"],
  nextActions: ["针对该 JD 写一版 1 页作品集摘要", "准备 3 个业务场景 AI 化改造方案", "投递前调整简历关键词"],
};
