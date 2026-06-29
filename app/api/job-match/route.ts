import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      message: "岗位匹配评分功能正在接入中，当前可先查看岗位详情和原始链接。",
      expected_response: {
        match_score: 0,
        recommend_level: "",
        fit_status: "",
        matched_points: [],
        risk_points: [],
        resume_optimization_points: [],
        next_actions: [],
      },
    },
    { status: 501 },
  );
}
