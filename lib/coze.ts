export type UserProfileWorkflowInput = {
  resume_text: string;
  user_background: string;
  target_city: string;
  target_salary: string;
  target_direction: string;
};

export type CozeWorkflowResult = {
  success: boolean;
  user_profile_json?: string;
  summary_text?: string;
  raw?: unknown;
  message?: string;
  configMissing?: boolean;
};

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseJsonLike(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (!trimmed) return value;
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) return value;
  try {
    return JSON.parse(trimmed);
  } catch {
    return value;
  }
}

function toOutputString(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value;
  if (isRecord(value) || Array.isArray(value)) return JSON.stringify(value);
  return undefined;
}

function findValue(record: unknown, keys: string[]): unknown {
  if (!isRecord(record)) return undefined;
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key];
  }
  return undefined;
}

function normalizeCozeResponse(raw: unknown): CozeWorkflowResult {
  const root = isRecord(raw) ? raw : {};
  const parsedData = parseJsonLike(root.data);
  const data = isRecord(parsedData) ? parsedData : undefined;
  const outputs = isRecord(data?.outputs) ? data.outputs : undefined;
  const outputRecord = isRecord(data?.output) ? data.output : undefined;
  const rootOutput = parseJsonLike(root.output);
  const parsedOutput = parseJsonLike(data?.output);

  const profile =
    toOutputString(findValue(data, ["user_profile_json"])) ??
    toOutputString(findValue(outputs, ["user_profile_json"])) ??
    toOutputString(findValue(outputRecord, ["user_profile_json"])) ??
    toOutputString(findValue(root, ["user_profile_json"])) ??
    toOutputString(findValue(rootOutput, ["user_profile_json"])) ??
    toOutputString(findValue(parsedOutput, ["user_profile_json"]));

  const summary =
    toOutputString(findValue(data, ["summary_text", "summary"])) ??
    toOutputString(findValue(outputs, ["summary_text", "summary"])) ??
    toOutputString(findValue(outputRecord, ["summary_text", "summary"])) ??
    toOutputString(findValue(root, ["summary_text", "summary"])) ??
    toOutputString(findValue(rootOutput, ["summary_text", "summary"])) ??
    toOutputString(findValue(parsedOutput, ["summary_text", "summary"]));

  const fallbackOutput =
    toOutputString(findValue(data, ["output"])) ??
    toOutputString(findValue(root, ["output"])) ??
    toOutputString(parsedData);

  if (profile || summary || fallbackOutput) {
    return {
      success: true,
      user_profile_json: profile ?? fallbackOutput,
      summary_text: summary,
      raw,
    };
  }

  return {
    success: true,
    raw,
    message: "Coze 已返回结果，但未识别到 user_profile_json 字段，已保留 raw 供前端展示。",
  };
}

export async function runUserProfileWorkflow(
  input: UserProfileWorkflowInput,
): Promise<CozeWorkflowResult> {
  const token = process.env.COZE_API_TOKEN;
  const base = process.env.COZE_API_BASE || "https://api.coze.cn";
  const workflowId = process.env.COZE_USER_PROFILE_WORKFLOW_ID;
  const botId = process.env.COZE_BOT_ID;

  if (!token || !workflowId) {
    return {
      success: false,
      configMissing: true,
      message: "Coze API 未配置",
    };
  }

  const endpoint = `${base.replace(/\/$/, "")}/v1/workflow/run`;
  const payload: UnknownRecord = {
    workflow_id: workflowId,
    parameters: input,
  };

  if (botId) {
    payload.bot_id = botId;
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const text = await response.text();
    let raw: unknown = text;
    try {
      raw = text ? JSON.parse(text) : {};
    } catch {
      raw = { text };
    }

    if (!response.ok) {
      return {
        success: false,
        raw,
        message: `Coze Workflow 调用失败，HTTP ${response.status}`,
      };
    }

    return normalizeCozeResponse(raw);
  } catch {
    return {
      success: false,
      message: "Coze Workflow 请求失败，请检查网络、API Base 或工作流配置。",
    };
  }
}
