import { NextResponse } from "next/server";
import { runUserProfileWorkflow, type UserProfileWorkflowInput } from "@/lib/coze";

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<UserProfileWorkflowInput>;
    const input: UserProfileWorkflowInput = {
      resume_text: clean(body.resume_text),
      user_background: clean(body.user_background),
      target_city: clean(body.target_city) || "上海",
      target_salary: clean(body.target_salary) || "20k",
      target_direction: clean(body.target_direction) || "AI 产品经理",
    };

    if (!input.resume_text && !input.user_background) {
      return NextResponse.json(
        {
          success: false,
          message: "请至少填写简历文本或用户背景。",
        },
        { status: 400 },
      );
    }

    const result = await runUserProfileWorkflow(input);
    const status = result.success ? 200 : result.configMissing ? 503 : 502;

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message || "用户画像工作流调用失败。",
          raw: result.raw,
        },
        { status },
      );
    }

    return NextResponse.json(
      {
        success: true,
        user_profile_json: result.user_profile_json,
        summary_text: result.summary_text,
        raw: result.raw,
        message: result.message,
      },
      { status },
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "请求格式有误，请检查输入内容。",
      },
      { status: 400 },
    );
  }
}
