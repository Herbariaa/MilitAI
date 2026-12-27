"""Generate frontend demo data from the sibling open-source repositories.

Run from the repository root:  python scripts/generate_data.py
Requires numpy (for portfolio presets). Paths assume the layout used during development:
  <workspace>/open-source/{docrag,invest-opt-engine} and this repository directory.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
WEB = HERE.parent
OUT = WEB / "src" / "data"
OUT.mkdir(parents=True, exist_ok=True)
WORKSPACE = WEB.parent / "Training Course Project"

# ------------------------------------------------------------------ docrag
docrag_dir = WORKSPACE / "open-source" / "docrag"
if docrag_dir.is_dir():
    corpus = []
    for path in sorted((docrag_dir / "data" / "corpus").glob("*.md")):
        text = path.read_text(encoding="utf-8")
        title = next((line[2:].strip() for line in text.splitlines() if line.startswith("# ")), path.stem)
        corpus.append({"doc_id": path.stem, "title": title, "text": text})
    (OUT / "corpus.json").write_text(json.dumps(corpus, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for name in ("results_standard.json", "results_hard.json"):
        src = docrag_dir / "eval" / name
        if src.exists():
            (OUT / name.replace("results_", "eval_")).write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
    for suffix in ("standard", "hard"):
        src = docrag_dir / "data" / f"eval_set_{suffix}.jsonl" if suffix == "hard" else docrag_dir / "data" / "eval_set.jsonl"
        if src.exists():
            rows = [json.loads(line) for line in src.read_text(encoding="utf-8").splitlines() if line.strip()]
            (OUT / f"queries_{suffix}.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"docrag: {len(corpus)} documents")

# ---------------------------------------------------------- invest-opt-engine
engine_dir = WORKSPACE / "open-source" / "invest-opt-engine"
if engine_dir.is_dir():
    sys.path.insert(0, str(engine_dir))
    from optengine import shrink_covariance  # type: ignore

    def make_returns(seed: int, periods: int, assets: int, factor_vol: float, idio_vol: float) -> np.ndarray:
        rng = np.random.default_rng(seed)
        factor = rng.normal(0.00035, factor_vol, periods)
        loadings = rng.uniform(0.5, 1.5, assets)
        return 0.00015 + np.outer(factor, loadings) + rng.normal(0.0, idio_vol, (periods, assets))

    def preset(name: str, description: str, assets: list[str], returns: np.ndarray, risk_aversion: float, upper: float) -> dict:
        mu = returns.mean(axis=0) * 252.0
        cov, delta = shrink_covariance(returns)
        cov = cov * 252.0
        return {
            "name": name,
            "description": description,
            "assets": assets,
            "mu": [round(float(x), 10) for x in mu],
            "cov": [[round(float(x), 12) for x in row] for row in cov],
            "shrinkage_delta": round(float(delta), 6),
            "default_risk_aversion": risk_aversion,
            "default_upper": upper,
            "synthetic": True,
        }

    demo = make_returns(2026, 1000, 8, 0.009, 0.007)
    low_vol = make_returns(2025, 1000, 5, 0.006, 0.004)
    presets = {
        "demo8": preset(
            "8 资产 · 一因子示例",
            "与 invest-opt-engine 的 examples/demo.py 相同：seed=2026，1000 期合成收益，收缩协方差年化。",
            [f"资产 {chr(65 + i)}" for i in range(8)],
            demo,
            2.0,
            0.35,
        ),
        "lowvol5": preset(
            "5 资产 · 低波动示例",
            "seed=2025，因子波动更低、资产数更少的合成收益，用于对比不同风险偏好下的配置。",
            ["资产 A", "资产 B", "资产 C", "资产 D", "资产 E"],
            low_vol,
            2.0,
            0.45,
        ),
    }
    (OUT / "portfolio_presets.json").write_text(json.dumps(presets, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("portfolio presets:", list(presets))
