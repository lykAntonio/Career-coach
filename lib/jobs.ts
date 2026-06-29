import { type UserProfile } from "@/lib/mock-data";

export type Job = {
  id: string;
  company_name?: string;
  job_title?: string;
  salary_range?: string;
  city?: string;
  district?: string;
  education?: string;
  experience?: string;
  job_description?: string;
  job_url?: string;
  job_direction?: string[] | string;
  ai_skill_tags?: string[] | string;
  product_skill_tags?: string[] | string;
  business_scene_tags?: string[] | string;
  technical_barrier?: string;
  coding_requirement?: string;
  industry_experience_requirement?: string[] | string;
  portfolio_suggestion?: string;
  job_difficulty?: string;
  career_change_friendliness?: string;
  base_application_priority?: string;
  interview_focus?: string[] | string;
  [key: string]: unknown;
};

export type SalaryRange = {
  min: number;
  max: number;
};

export type JobFilters = {
  search: string;
  city: string;
  salary: string;
  experience: string;
  education: string;
  direction: string;
  technicalBarrier: string;
  friendliness: string;
  priority: string;
  sort: string;
};

export const defaultJobFilters: JobFilters = {
  search: "",
  city: "全部城市",
  salary: "全部薪资",
  experience: "全部经验",
  education: "全部学历",
  direction: "全部方向",
  technicalBarrier: "全部",
  friendliness: "全部",
  priority: "全部",
  sort: "综合推荐",
};

export const mockJobs: Job[] = [
  {
    id: "mock_0001",
    company_name: "星河智能",
    job_title: "AI Agent 产品经理",
    salary_range: "20-35K",
    city: "上海",
    district: "徐汇区",
    education: "本科",
    experience: "1-3年",
    job_description: "负责 AI Agent 应用场景规划、工作流设计、用户需求分析与跨团队落地。需要理解大模型能力边界，能推动产品从 0 到 1。",
    job_url: "",
    job_direction: ["AI Agent", "大模型应用"],
    ai_skill_tags: ["大模型/LLM", "Agent/智能体", "Prompt"],
    product_skill_tags: ["需求分析", "产品规划", "项目推进"],
    business_scene_tags: ["办公效率", "企业服务"],
    technical_barrier: "中",
    coding_requirement: "加分",
    industry_experience_requirement: ["无"],
    portfolio_suggestion: "建议",
    job_difficulty: "进阶",
    career_change_friendliness: "中",
    base_application_priority: "B",
    interview_focus: ["大模型应用落地", "Agent 工作流设计", "项目推进案例"],
  },
];

const splitPattern = /[、，,/|；;\n\r]+/;
const tierScore: Record<string, number> = { A: 4, B: 3, C: 2, D: 1 };
const friendlinessScore: Record<string, number> = { 高: 3, 中: 2, 低: 1 };
const techScore: Record<string, number> = { 低: 3, 中: 2, 高: 1 };
const difficultyScore: Record<string, number> = { 入门: 3, 进阶: 2, 高阶: 1 };

export async function fetchJobs(): Promise<Job[]> {
  const response = await fetch("/data/jobs.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("岗位库读取失败");
  }
  const data = (await response.json()) as Job[];
  return Array.isArray(data) ? data : [];
}

export function getReadableTagLabel(type: string, value?: string) {
  const text = value || "";
  const maps: Record<string, Record<string, string>> = {
    technical_barrier: {
      低: "技术要求低",
      中: "需懂AI基础",
      高: "技术要求高",
    },
    coding_requirement: {
      是: "需要写代码",
      否: "不强制代码",
      加分: "会代码加分",
    },
    portfolio_suggestion: {
      需要: "必备作品集",
      建议: "建议带作品",
      不明显: "作品非必需",
    },
    job_difficulty: {
      入门: "入门岗位",
      进阶: "有经验更好",
      高阶: "资深岗位",
    },
    base_application_priority: {
      A: "优先看",
      B: "可以投",
      C: "谨慎投",
      D: "不优先",
    },
    career_change_friendliness: {
      高: "转行友好",
      中: "转行中等",
      低: "转行较难",
    },
  };
  return maps[type]?.[text] || text || "未填写";
}

export function isValidDisplayValue(value: unknown) {
  if (value === null || value === undefined) return false;
  const text = String(value).trim();
  if (!text) return false;
  return !["未填写", "未知", "null", "undefined", "N/A", "n/a", "NaN", "nan"].includes(text);
}

export function formatLocation(city?: string, district?: string) {
  const cleanCity = isValidDisplayValue(city) ? String(city).trim() : "";
  const cleanDistrict = isValidDisplayValue(district) ? String(district).trim() : "";
  if (cleanCity && cleanDistrict) return `${cleanCity} / ${cleanDistrict}`;
  return cleanCity || cleanDistrict || "";
}

export function formatEducation(education?: string) {
  return isValidDisplayValue(education) ? String(education).trim() : "";
}

export function formatExperience(experience?: string) {
  return isValidDisplayValue(experience) ? String(experience).trim() : "";
}

export function normalizeTags(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value)
    .split(splitPattern)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseSalaryRange(value?: string): SalaryRange | null {
  if (!value) return null;
  const text = value.toUpperCase().replace(/\s+/g, "");
  const numbers = [...text.matchAll(/(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));
  if (!numbers.length) return null;

  const multiplier = text.includes("万") && !text.includes("K") ? 10 : 1;
  const min = numbers[0] * multiplier;
  const max = (numbers[1] ?? numbers[0]) * multiplier;
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  return { min: Math.min(min, max), max: Math.max(min, max) };
}

export function formatSalaryDisplay(value?: string) {
  const original = (value || "").trim();
  if (!original) return "薪资未填写";
  if (/元\s*\/?\s*时|元\/时|\/时/.test(original)) return original;
  if (/K/i.test(original)) return original.replace(/\s+/g, "");

  const monthlyMatch = original.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*元\s*\/?\s*月/);
  if (monthlyMatch) {
    const min = Number(monthlyMatch[1]) / 1000;
    const max = Number(monthlyMatch[2]) / 1000;
    const format = (num: number) => (Number.isInteger(num) ? String(num) : num.toFixed(1).replace(/\.0$/, ""));
    if (Number.isFinite(min) && Number.isFinite(max)) return `${format(min)}-${format(max)}K`;
  }

  return original;
}

function uniqueCleanTags(tags: string[]) {
  return [...new Set(tags.map((tag) => tag.trim()).filter((tag) => isValidDisplayValue(tag)))];
}

export function buildCoreTags(job: Job) {
  return uniqueCleanTags([
    job.city || "",
    formatEducation(job.education),
    formatExperience(job.experience),
    getReadableTagLabel("job_difficulty", job.job_difficulty),
    getReadableTagLabel("technical_barrier", job.technical_barrier),
  ]);
}

export function buildExtraTags(job: Job) {
  return uniqueCleanTags([
    ...normalizeTags(job.job_direction),
    ...normalizeTags(job.ai_skill_tags),
    ...normalizeTags(job.product_skill_tags),
    ...normalizeTags(job.business_scene_tags),
    getReadableTagLabel("coding_requirement", job.coding_requirement),
    getReadableTagLabel("portfolio_suggestion", job.portfolio_suggestion),
    ...normalizeTags(job.industry_experience_requirement),
  ]);
}

function rawValueFromReadable(type: string, readable: string) {
  const candidates = ["低", "中", "高", "A", "B", "C", "D", "是", "否", "加分", "需要", "建议", "不明显", "入门", "进阶", "高阶"];
  return candidates.find((candidate) => getReadableTagLabel(type, candidate) === readable) || readable;
}

function matchesSalary(job: Job, salary: string) {
  if (salary === "全部薪资") return true;
  const parsed = parseSalaryRange(job.salary_range);
  if (!parsed) return false;
  if (salary === "10K以下") return parsed.min < 10;
  if (salary === "10-15K") return parsed.max >= 10 && parsed.min <= 15;
  if (salary === "15-25K") return parsed.max >= 15 && parsed.min <= 25;
  if (salary === "25-40K") return parsed.max >= 25 && parsed.min <= 40;
  if (salary === "40K以上") return parsed.max >= 40;
  return true;
}

function matchesCity(job: Job, city: string) {
  if (city === "全部城市") return true;
  const value = job.city || "";
  const majorCities = ["北京", "上海", "深圳", "广州", "杭州", "成都", "武汉", "南京", "苏州"];
  if (city === "其他") return Boolean(value) && !majorCities.includes(value);
  return value === city;
}

function matchesExperience(job: Job, experience: string) {
  if (experience === "全部经验") return true;
  const value = job.experience || "";
  if (experience === "不限") return value.includes("不限") || value.includes("应届") || value.includes("实习");
  if (experience === "1年以内") return value.includes("1年以内") || value.includes("在校") || value.includes("应届") || value.includes("实习");
  return value.includes(experience);
}

function matchesEducation(job: Job, education: string) {
  if (education === "全部学历") return true;
  const value = job.education || "";
  if (education === "不限") return value.includes("不限");
  return value.includes(education);
}

function matchesDirection(job: Job, direction: string) {
  if (direction === "全部方向") return true;
  const haystack = [
    ...normalizeTags(job.job_direction),
    ...normalizeTags(job.ai_skill_tags),
    ...normalizeTags(job.business_scene_tags),
    job.job_title || "",
    job.job_description || "",
  ].join(" ");

  const directionKeywords: Record<string, string[]> = {
    "AI Agent": ["Agent", "智能体"],
    大模型应用: ["大模型", "LLM", "应用"],
    "AIGC 内容": ["AIGC", "内容", "生成", "短剧", "文案"],
    "教育 AI": ["教育", "教学", "课程", "学习"],
    "营销 AI": ["营销", "广告", "增长", "投放"],
    "B端 AI SaaS": ["B端", "ToB", "SaaS", "企业服务"],
    "AI 对话客服": ["客服", "对话", "外呼", "知识库", "问答"],
    "AI 平台模型评测": ["平台", "模型", "评测", "标注", "MLOps"],
    具身智能: ["具身", "机器人", "硬件"],
  };

  return (directionKeywords[direction] || [direction]).some((keyword) => haystack.includes(keyword));
}

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  const query = filters.search.trim().toLowerCase();
  return jobs.filter((job) => {
    const searchable = [
      job.job_title,
      job.company_name,
      job.city,
      job.district,
      job.job_description,
      ...normalizeTags(job.job_direction),
      ...normalizeTags(job.ai_skill_tags),
      ...normalizeTags(job.product_skill_tags),
      ...normalizeTags(job.business_scene_tags),
      ...normalizeTags(job.interview_focus),
    ]
      .join(" ")
      .toLowerCase();

    if (query && !searchable.includes(query)) return false;
    if (!matchesCity(job, filters.city)) return false;
    if (!matchesSalary(job, filters.salary)) return false;
    if (!matchesExperience(job, filters.experience)) return false;
    if (!matchesEducation(job, filters.education)) return false;
    if (!matchesDirection(job, filters.direction)) return false;
    if (filters.technicalBarrier !== "全部" && job.technical_barrier !== rawValueFromReadable("technical_barrier", filters.technicalBarrier)) return false;
    if (filters.friendliness !== "全部" && job.career_change_friendliness !== rawValueFromReadable("career_change_friendliness", filters.friendliness)) return false;
    if (filters.priority !== "全部" && job.base_application_priority !== rawValueFromReadable("base_application_priority", filters.priority)) return false;
    return true;
  });
}

export function sortJobs(jobs: Job[], sort: string, profile?: UserProfile): Job[] {
  const next = [...jobs];
  return next.sort((a, b) => {
    if (sort === "薪资从高到低") {
      return (parseSalaryRange(b.salary_range)?.max || 0) - (parseSalaryRange(a.salary_range)?.max || 0);
    }
    if (sort === "转行友好优先") {
      return (friendlinessScore[b.career_change_friendliness || ""] || 0) - (friendlinessScore[a.career_change_friendliness || ""] || 0);
    }
    if (sort === "技术门槛从低到高") {
      return (techScore[b.technical_barrier || ""] || 0) - (techScore[a.technical_barrier || ""] || 0);
    }
    if (sort === "岗位难度从低到高") {
      return (difficultyScore[b.job_difficulty || ""] || 0) - (difficultyScore[a.job_difficulty || ""] || 0);
    }

    const scoreA =
      (tierScore[a.base_application_priority || ""] || 0) * 10 +
      (friendlinessScore[a.career_change_friendliness || ""] || 0) * 4 +
      (getJobMatchBadges(a, profile).length || 0) * 3 +
      (parseSalaryRange(a.salary_range)?.max || 0) / 20;
    const scoreB =
      (tierScore[b.base_application_priority || ""] || 0) * 10 +
      (friendlinessScore[b.career_change_friendliness || ""] || 0) * 4 +
      (getJobMatchBadges(b, profile).length || 0) * 3 +
      (parseSalaryRange(b.salary_range)?.max || 0) / 20;
    return scoreB - scoreA;
  });
}

function profileList(value: unknown) {
  return normalizeTags(value);
}

function includesAny(haystack: string, keywords: string[]) {
  return keywords.some((keyword) => keyword && haystack.includes(keyword));
}

export function getJobMatchBadges(job: Job, profile?: UserProfile): string[] {
  const badges: string[] = [];
  const jobText = [
    job.job_title,
    job.job_description,
    ...normalizeTags(job.job_direction),
    ...normalizeTags(job.ai_skill_tags),
    ...normalizeTags(job.product_skill_tags),
    ...normalizeTags(job.business_scene_tags),
  ].join(" ");

  const recommended = profileList(profile?.recommended_directions);
  const suitable = profileList(profile?.suitable_job_keywords);
  const weaknesses = profileList(profile?.weaknesses);

  if (profile && (includesAny(jobText, recommended) || includesAny(jobText, suitable))) {
    badges.push("与你画像相关");
  }

  const weakText = weaknesses.join(" ");
  if (
    job.technical_barrier === "高" &&
    ["技术表达不足", "缺少AI项目", "缺少 AI 项目", "缺少代码能力", "技术方案"].some((keyword) => weakText.includes(keyword))
  ) {
    badges.push("需补技术表达");
  }

  if (job.portfolio_suggestion === "建议" || job.portfolio_suggestion === "需要") {
    badges.push("建议准备作品集");
  }

  const preferredDirections = ["教育", "营销", "Agent", "智能体"];
  if (includesAny(jobText, preferredDirections) && includesAny(recommended.join(" "), preferredDirections)) {
    badges.push("建议优先看");
  }

  return [...new Set(badges)];
}

export function getPersonalizedJobHint(profile?: UserProfile) {
  const directions = profileList(profile?.recommended_directions);
  if (!directions.length) {
    return "生成用户画像后，岗位库会优先标记与你背景更相关的岗位。";
  }
  return `已基于你的画像优先推荐：${directions.slice(0, 3).join("、")} 等应用层岗位。`;
}
