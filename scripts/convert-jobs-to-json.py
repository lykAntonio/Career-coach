from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_PATH = ROOT / "public" / "data" / "jobs.json"

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

DEFAULT_CANDIDATES = [
    ROOT / "outputs" / "jd_tags" / "AI产品经理JD收集汇总（第6期）_岗位标签.xlsx",
    ROOT / "AI产品经理JD收集汇总（第6期）_岗位标签.xlsx",
]

ORIGINAL_CANDIDATES = [
    ROOT / "AI产品经理JD收集汇总（第6期） .xlsx",
    ROOT / "AI产品经理JD收集汇总（第6期）.xlsx",
]

FIELD_ALIASES: dict[str, list[str]] = {
    "company_name": ["公司名称"],
    "job_title": ["岗位名称", "职位名称"],
    "salary_range": ["薪资范围", "薪资"],
    "city": ["所属城市", "城市"],
    "district": ["区域", "所属区域"],
    "education": ["学历要求", "学历"],
    "experience": ["年限要求", "工作年限", "经验要求"],
    "job_description": ["岗位职责", "岗位描述", "JD", "职责要求"],
    "job_url": ["岗位详情链接", "岗位链接", "链接"],
    "job_direction": ["岗位方向"],
    "ai_skill_tags": ["AI 技能标签", "AI技能标签"],
    "product_skill_tags": ["产品能力标签"],
    "business_scene_tags": ["业务场景标签"],
    "technical_barrier": ["技术门槛"],
    "coding_requirement": ["代码能力要求", "是否需要代码能力"],
    "industry_experience_requirement": ["行业经验要求", "是否需要行业经验"],
    "portfolio_suggestion": ["作品集建议", "是否需要作品集"],
    "job_difficulty": ["岗位难度"],
    "career_change_friendliness": ["转行友好度"],
    "base_application_priority": ["岗位基础投递优先级", "推荐投递等级"],
    "interview_focus": ["面试重点", "岗位基础面试重点"],
}

ARRAY_FIELDS = {
    "job_direction",
    "ai_skill_tags",
    "product_skill_tags",
    "business_scene_tags",
    "industry_experience_requirement",
    "interview_focus",
}

SPLIT_PATTERN = re.compile(r"[、，,/|；;\n\r]+")


def find_input_excel() -> Path:
    for candidate in DEFAULT_CANDIDATES:
        if candidate.exists():
            return candidate

    tagged_files = sorted(
        (ROOT / "outputs" / "jd_tags").glob("*岗位标签*.xlsx"),
        key=lambda item: item.stat().st_mtime,
        reverse=True,
    )
    if tagged_files:
        return tagged_files[0]

    raise FileNotFoundError("未找到岗位标签 Excel，请确认 outputs/jd_tags 下存在 *_岗位标签.xlsx 文件。")


def find_original_excel() -> Path | None:
    for candidate in ORIGINAL_CANDIDATES:
        if candidate.exists():
            return candidate
    return None


def clean_cell(value: Any) -> str:
    if value is None:
        return ""
    if pd.isna(value):
        return ""
    text = str(value).strip()
    if text.lower() in {"nan", "none", "null"}:
        return ""
    return text


def split_tags(value: Any) -> list[str]:
    text = clean_cell(value)
    if not text:
        return []
    parts = [part.strip() for part in SPLIT_PATTERN.split(text)]
    return [part for part in parts if part]


def resolve_columns(columns: list[str]) -> tuple[dict[str, str | None], list[str]]:
    normalized_columns = {col.strip(): col for col in columns}
    resolved: dict[str, str | None] = {}
    missing: list[str] = []

    for output_field, aliases in FIELD_ALIASES.items():
      matched = None
      for alias in aliases:
          if alias in normalized_columns:
              matched = normalized_columns[alias]
              break
      resolved[output_field] = matched
      if matched is None:
          missing.append(f"{output_field}: {' / '.join(aliases)}")

    return resolved, missing


def convert() -> None:
    input_path = find_input_excel()
    df = pd.read_excel(input_path)
    df = df.fillna("")
    original_path = find_original_excel()
    original_df = pd.read_excel(original_path).fillna("") if original_path else None

    resolved_columns, missing_fields = resolve_columns([str(col) for col in df.columns])
    original_resolved_columns, _ = resolve_columns([str(col) for col in original_df.columns]) if original_df is not None else ({}, [])
    jobs: list[dict[str, Any]] = []

    for index, row in df.iterrows():
        job: dict[str, Any] = {"id": f"job_{index + 1:04d}"}
        for output_field in FIELD_ALIASES:
            source_column = resolved_columns[output_field]
            raw_value = row[source_column] if source_column else ""
            if output_field == "job_url" and not clean_cell(raw_value) and original_df is not None and index < len(original_df):
                original_url_column = original_resolved_columns.get("job_url")
                if original_url_column:
                    raw_value = original_df.iloc[index][original_url_column]
            if output_field in ARRAY_FIELDS:
                job[output_field] = split_tags(raw_value)
            else:
                job[output_field] = clean_cell(raw_value)
        jobs.append(job)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(jobs, ensure_ascii=False, indent=2), encoding="utf-8")

    empty_url_count = sum(1 for job in jobs if not job["job_url"])
    print(f"导出路径: {OUTPUT_PATH}")
    print(f"导出岗位数量: {len(jobs)}")
    print(f"岗位链接为空的数量: {empty_url_count}")
    print("未匹配到的 Excel 字段:")
    if missing_fields:
        for item in missing_fields:
            print(f"- {item}")
    else:
        print("- 无")


if __name__ == "__main__":
    convert()
