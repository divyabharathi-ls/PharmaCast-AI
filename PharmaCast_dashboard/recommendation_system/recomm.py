#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Generate category-wise business insights using Hugging Face Inference API.
- Reads daily/weekly/monthly forecast CSVs
- Computes metrics (avg, % change vs previous, trend slope, volatility, CoV, peaks)
- Calls an LLM on Hugging Face to produce 5–6 line insights per category & period
- Saves HTML + JSON report in ./output
"""

import os, time, json, math
import numpy as np
import pandas as pd
import requests
from datetime import datetime
from pathlib import Path

# -----------------------------
# CONFIG
# -----------------------------
CATEGORIES = ['M01AB','M01AE','N02BA','N02BE','N05B','N05C','R03','R06']

# You can swap this for another open model if you like:
# Good “instruction-following” choices: "mistralai/Mistral-7B-Instruct", "HuggingFaceH4/zephyr-7b-beta"
# (If a model is gated, pick an ungated one, e.g., "tiiuae/falcon-7b-instruct" or fallback to "gpt2" for testing.)
MODEL_ID = os.getenv("HF_MODEL_ID", "gpt2")
HF_TOKEN = os.getenv("HF_TOKEN")  # must be set in your shell
API_URL = f"https://api-inference.huggingface.co/models/{MODEL_ID}"

# Input / Output
BASE = Path(__file__).resolve().parent
INPUT_DIR = Path("/Users/divyabharathi/Documents/sales_forecasting/output")
OUTPUT_DIR = Path("/Users/divyabharathi/Documents/sales_forecasting/output")


DAILY_CSV = INPUT_DIR / "forecast_daily.csv"
WEEKLY_CSV = INPUT_DIR / "forecast_weekly.csv"
MONTHLY_CSV = INPUT_DIR / "forecast_monthly.csv"

# Generation parameters (tweak to taste)
GEN_PARAMS = {
    "max_new_tokens": 260,
    "temperature": 0.8,
    "top_p": 0.9,
    "repetition_penalty": 1.05,
    "return_full_text": False  # for some models this is honored; we still trim output just in case
}

# -----------------------------
# HELPERS
# -----------------------------
def load_df(path: Path, period_name: str) -> pd.DataFrame:
    if not path.exists():
        raise FileNotFoundError(f"Missing file: {path}")
    # parse_dates for 'datum'
    df = pd.read_csv(path)
    if "datum" not in df.columns:
        raise ValueError(f"'datum' column missing in {path.name}")
    df["datum"] = pd.to_datetime(df["datum"], errors="coerce")
    if df["datum"].isna().any():
        raise ValueError(f"Some dates in {path.name} couldn't be parsed.")
    # Ensure category columns exist
    for c in CATEGORIES:
        if c not in df.columns:
            raise ValueError(f"Column {c} not found in {path.name}")
        df[c] = pd.to_numeric(df[c], errors="coerce")
    # Sort by date just in case
    df = df.sort_values("datum").reset_index(drop=True)
    return df

def trend_direction_and_slope(y: np.ndarray) -> tuple[str, float]:
    x = np.arange(len(y))
    if len(y) < 2 or np.allclose(y, y[0]):
        return "stable", 0.0
    slope = float(np.polyfit(x, y, 1)[0])
    if slope > 1e-9:
        return "increasing", slope
    elif slope < -1e-9:
        return "decreasing", slope
    return "stable", 0.0

def percent_change(curr_avg: float, prev_avg: float | None) -> float | None:
    if prev_avg is None or prev_avg == 0:
        return None
    return ((curr_avg - prev_avg) / prev_avg) * 100.0

def peak_time(series: pd.Series, df: pd.DataFrame) -> tuple[pd.Timestamp, float, str | None]:
    # Returns peak timestamp, value, weekday name (if daily)
    pos = int(np.argmax(series.values))
    ts = df.iloc[pos]["datum"]
    val = float(series.iloc[pos])
    # If a "Weekday Name" column exists, use it; else derive from date
    weekday = None
    if "Weekday Name" in df.columns:
        weekday = str(df.iloc[pos]["Weekday Name"])
    elif isinstance(ts, pd.Timestamp):
        weekday = ts.strftime("%A")
    return ts, val, weekday

def build_prompt(period: str, category: str, m: dict) -> str:
    """
    Compose a compact, instruction-following prompt that asks for 5–6 lines,
    includes the numbers we computed, and requests inventory/marketing actions + peak timing.
    """
    # Keep DATA block tight and clear so the model anchors on numbers you computed.
    change_str = "N/A" if m["pct_change_vs_prev"] is None else f"{m['pct_change_vs_prev']:.1f}%"
    weekday_note = f"{m['peak_weekday']}, " if m['peak_weekday'] else ""
    cov_pct = m["cov"] * 100 if not math.isnan(m["cov"]) else float('nan')

    return f"""
You are a retail analytics assistant. Write a concise, professional **5–6 sentence** business insight for a pharmacy.

Use ALL numbers exactly as given. Focus on: trend & magnitude, % change vs previous period, volatility (σ and CoV), inventory & marketing actions, and peak timing.

PERIOD: {period}
CATEGORY: {category}

DATA
- Average: {m['avg']:.2f}
- Change vs previous: {change_str}
- Trend: {m['trend']} (slope={m['slope']:.4f})
- Volatility: σ={m['sigma']:.2f}  |  CoV={cov_pct:.1f}%
- Peak: {weekday_note}{m['peak_time'].date()}  |  peak value={m['peak_value']:.2f}

Write as a single paragraph (no bullet points). Be specific and actionable (mention %s, dates, and quantities).
Only output the insight text.
""".strip()

def call_hf_inference(prompt: str) -> str:
    if not HF_TOKEN:
        raise RuntimeError("HF_TOKEN environment variable is not set.")
    headers = {"Authorization": f"Bearer {HF_TOKEN}"}

    payload = {
        "inputs": prompt,
        "parameters": GEN_PARAMS
    }

    # Retry on warmup (503) or rate limits (429)
    for attempt in range(6):
        resp = requests.post(API_URL, headers=headers, json=payload, timeout=120)
        if resp.status_code == 200:
            try:
                data = resp.json()
            except Exception:
                return resp.text
            # Different pipelines/models return different shapes
            if isinstance(data, list) and data and "generated_text" in data[0]:
                return data[0]["generated_text"].strip()
            if isinstance(data, dict) and "generated_text" in data:
                return data["generated_text"].strip()
            # Some models echo the prompt; trim if found
            txt = str(data)
            if prompt in txt:
                return txt.split(prompt, 1)[-1].strip()
            return txt.strip()

        # Handle common transient statuses
        if resp.status_code in (429, 503):  # rate limit or model loading
            time.sleep(1.5 * (attempt + 1))
            continue

        # Other errors: surface them
        try:
            err = resp.json()
        except Exception:
            err = resp.text
        raise RuntimeError(f"HF API error {resp.status_code}: {err}")

    raise RuntimeError("HF API: retries exhausted (model busy or rate limited).")

def compute_metrics(df: pd.DataFrame, prev_df: pd.DataFrame | None, period: str) -> dict[str, dict]:
    results = {}
    for cat in CATEGORIES:
        s = df[cat].astype(float)
        avg = float(s.mean())
        sigma = float(s.std(ddof=0))
        cov = sigma / avg if avg != 0 else float("nan")
        trend, slope = trend_direction_and_slope(s.values)
        prev_avg = float(prev_df[cat].mean()) if prev_df is not None else None
        pct = percent_change(avg, prev_avg)
        p_time, p_val, p_weekday = peak_time(s, df)
        results[cat] = {
            "avg": avg,
            "sigma": sigma,
            "cov": cov,
            "trend": trend,
            "slope": slope,
            "pct_change_vs_prev": pct,
            "peak_time": p_time,
            "peak_value": p_val,
            "peak_weekday": p_weekday
        }
    return results

def generate_insights_for_period(df: pd.DataFrame, period: str, prev_df: pd.DataFrame | None) -> dict:
    metrics = compute_metrics(df, prev_df, period)
    insights = {}
    for cat, m in metrics.items():
        prompt = build_prompt(period, cat, m)
        text = call_hf_inference(prompt)
        # Optional: guardrail – force 5–6 sentences by trimming if too long
        sentences = [s.strip() for s in text.split('.') if s.strip()]
        if len(sentences) > 6:
            text = '. '.join(sentences[:6]) + '.'
        insights[cat] = {
            "insight": text,
            "metrics": m
        }
    return insights

def render_html(report: dict) -> str:
    css = """
    <style>
      body { font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; margin: 24px; }
      h1 { font-size: 24px; margin-bottom: 6px; }
      h2 { font-size: 18px; margin-top: 24px; margin-bottom: 8px; }
      .period { margin-bottom: 28px; }
      .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px 16px; margin: 12px 0; }
      .cat { font-weight: 600; }
      .metrics { font-size: 12px; color: #6b7280; margin-top: 6px; }
      .insight { margin-top: 8px; line-height: 1.5; }
      code { background: #f3f4f6; padding: 1px 4px; border-radius: 4px; }
    </style>
    """
    html = [f"<!doctype html><html><head><meta charset='utf-8'><title>Sales Insights</title>{css}</head><body>"]
    html.append("<h1>Pharmacy Sales Insights (Hugging Face)</h1>")
    generated_at = datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC")
    html.append(f"<div class='metrics'>Generated at {generated_at} • Model: <code>{MODEL_ID}</code></div>")

    for period in ["Daily", "Weekly", "Monthly"]:
        if period not in report: 
            continue
        html.append(f"<div class='period'><h2>{period}</h2>")
        for cat, payload in report[period].items():
            m = payload["metrics"]
            cov_pct = m['cov'] * 100 if not math.isnan(m['cov']) else float('nan')
            weekday = (m["peak_weekday"] + ", ") if m["peak_weekday"] else ""
            html.append("<div class='card'>")
            html.append(f"<div class='cat'>{cat}</div>")
            html.append(f"<div class='insight'>{payload['insight']}</div>")
            # small metrics line
            chg = "N/A" if m["pct_change_vs_prev"] is None else f"{m['pct_change_vs_prev']:.1f}%"
            html.append(
                f"<div class='metrics'>avg={m['avg']:.2f} • σ={m['sigma']:.2f} • CoV={cov_pct:.1f}% • "
                f"trend={m['trend']} (slope={m['slope']:.4f}) • Δprev={chg} • "
                f"peak={weekday}{m['peak_time'].date()} ({m['peak_value']:.2f})</div>"
            )
            html.append("</div>")
        html.append("</div>")

    html.append("</body></html>")
    return "\n".join(html)

def main():
    print(f"Using HF model: {MODEL_ID}")
    daily = load_df(DAILY_CSV, "Daily")
    weekly = load_df(WEEKLY_CSV, "Weekly")
    monthly = load_df(MONTHLY_CSV, "Monthly")

    # Generate insights; compare each period with previous granularity
    daily_insights   = generate_insights_for_period(daily,   "Daily",   prev_df=None)
    weekly_insights  = generate_insights_for_period(weekly,  "Weekly",  prev_df=daily)
    monthly_insights = generate_insights_for_period(monthly, "Monthly", prev_df=weekly)

    report = {
        "Daily": daily_insights,
        "Weekly": weekly_insights,
        "Monthly": monthly_insights
    }

    # Save JSON + HTML
    json_path = OUTPUT_DIR / "insights_hf.json"
    html_path = OUTPUT_DIR / "insights_hf.html"
    with open(json_path, "w") as f:
        json.dump(report, f, default=str, indent=2)
    with open(html_path, "w") as f:
        f.write(render_html(report))

    print(f"✔ Saved JSON:  {json_path}")
    print(f"✔ Saved HTML:  {html_path}")

if __name__ == "__main__":
    main()
