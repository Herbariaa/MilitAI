#!/usr/bin/env python3
"""解析 Chrome Performance 录制导出的 trace，输出滚动性能摘要。

用法:
    python3 scripts/analyze-trace.py <trace.json> [--json]

默认统计窗口：trace 中 scroll_state != SCROLL_NONE 的帧覆盖的时间段（即滚动期间）；
若没有滚动帧则统计整个 trace。
"""
from __future__ import annotations

import argparse
import json
import statistics
import sys
from collections import Counter, defaultdict

TASK_NAMES = [
    'Commit',
    'PrePaint',
    'UpdateLayoutTree',
    'UpdateLayer',
    'Layerize',
    'PageAnimator::serviceScriptedAnimations',
    'GPUTask',
    'RasterTask',
]


def pct(values: list[float], q: float) -> float:
    if not values:
        return 0.0
    s = sorted(values)
    idx = min(len(s) - 1, max(0, int(round((len(s) - 1) * q))))
    return s[idx]


def main() -> int:
    ap = argparse.ArgumentParser(description='Analyze a Chrome trace for scroll performance.')
    ap.add_argument('trace', help='path to Trace-*.json exported from Chrome DevTools')
    ap.add_argument('--json', action='store_true', help='print machine-readable JSON only')
    args = ap.parse_args()

    with open(args.trace, 'r', encoding='utf-8') as f:
        data = json.load(f)
    events = data.get('traceEvents', data if isinstance(data, list) else [])

    # 主线程：Commit 事件最多的 (pid, tid)
    commit_counter = Counter()
    for e in events:
        if e.get('name') == 'Commit' and e.get('ph') == 'X':
            commit_counter[(e.get('pid'), e.get('tid'))] += 1
    if not commit_counter:
        print('no Commit events found in trace', file=sys.stderr)
        return 1
    main_pid, main_tid = commit_counter.most_common(1)[0][0]

    # 帧上报（PipelineReporter.frame_reporter）
    reporters = []
    for e in events:
        if e.get('name') != 'PipelineReporter':
            continue
        fr = (e.get('args') or {}).get('frame_reporter')
        if isinstance(fr, dict):
            reporters.append((e.get('ts', 0), fr))
    reporters.sort(key=lambda x: x[0])

    scroll_frames = [ts for ts, fr in reporters if fr.get('scroll_state') not in (None, 'SCROLL_NONE')]
    if scroll_frames:
        win_lo, win_hi = min(scroll_frames), max(scroll_frames)
        window_label = '滚动窗口'
    else:
        all_ts = [e.get('ts', 0) for e in events if isinstance(e.get('ts'), (int, float))]
        win_lo, win_hi = min(all_ts), max(all_ts)
        window_label = '整个 trace'

    def in_window(ts: float) -> bool:
        return win_lo <= ts <= win_hi

    # 主线程 Commit 时间点
    commits = sorted(
        e['ts'] for e in events
        if e.get('name') == 'Commit' and e.get('ph') == 'X'
        and (e.get('pid'), e.get('tid')) == (main_pid, main_tid) and in_window(e.get('ts', 0))
    )

    # 主线程 RunTask（不含嵌套任务耗时，按最外层任务计）
    run_tasks = sorted(
        (e['ts'], e['dur']) for e in events
        if e.get('name') == 'RunTask' and e.get('ph') == 'X'
        and (e.get('pid'), e.get('tid')) == (main_pid, main_tid) and in_window(e.get('ts', 0))
    )
    run_ts = [t for t, _ in run_tasks]
    import bisect

    def busy_between(lo: float, hi: float) -> float:
        i = bisect.bisect_left(run_ts, lo)
        total = 0.0
        while i < len(run_tasks) and run_ts[i] < hi:
            total += run_tasks[i][1]
            i += 1
        return total / 1000.0  # ms

    frame_busy = []
    frame_gaps = []
    for i in range(len(commits) - 1):
        frame_gaps.append((commits[i + 1] - commits[i]) / 1000.0)
        frame_busy.append(busy_between(commits[i], commits[i + 1]))

    # 各命名任务累计耗时/次数
    totals = defaultdict(lambda: {'ms': 0.0, 'n': 0})
    for e in events:
        if e.get('ph') != 'X' or not in_window(e.get('ts', 0)):
            continue
        nm = e.get('name')
        if nm in TASK_NAMES:
            totals[nm]['ms'] += e.get('dur', 0) / 1000.0
            totals[nm]['n'] += 1

    # UpdateLayer 合成层
    layer_ids = set()
    for e in events:
        if e.get('name') == 'UpdateLayer' and in_window(e.get('ts', 0)):
            lid = (e.get('args') or {}).get('layerId')
            if lid is not None:
                layer_ids.add(lid)

    # 掉帧与滚动方式
    dropped = [ts for ts, fr in reporters if fr.get('affects_smoothness') and in_window(ts)]
    dropped_all = sum(1 for _, fr in reporters if fr.get('affects_smoothness'))
    scroll_compositor = sum(
        1 for ts, fr in reporters
        if fr.get('scroll_state') == 'SCROLL_COMPOSITOR_THREAD' and in_window(ts)
    )
    comp_anim = sum(1 for ts, fr in reporters if fr.get('has_compositor_animation') and in_window(ts))

    # 长任务（主线程 > 50ms 的 RunTask）
    long_tasks = [(t, d / 1000.0) for t, d in run_tasks if d >= 50000]

    out = {
        'trace': args.trace,
        'window_s': [round(win_lo / 1e6, 3), round(win_hi / 1e6, 3)],
        'window_label': window_label,
        'frames': len(commits),
        'frame_interval_ms': {
            'p50': round(pct(frame_gaps, 0.5), 2),
            'p90': round(pct(frame_gaps, 0.9), 2),
            'p95': round(pct(frame_gaps, 0.95), 2),
        },
        'main_frame_ms': {
            'p50': round(pct(frame_busy, 0.5), 2),
            'p90': round(pct(frame_busy, 0.9), 2),
            'p95': round(pct(frame_busy, 0.95), 2),
            'p99': round(pct(frame_busy, 0.99), 2),
            'max': round(max(frame_busy), 2) if frame_busy else 0.0,
        },
        'dropped_frames': len(dropped),
        'dropped_frames_all': dropped_all,
        'dropped_times_s': [round(t / 1e6, 3) for t in dropped],
        'scroll_frames': len(scroll_frames),
        'scroll_compositor_frames': scroll_compositor,
        'compositor_animation_frames': comp_anim,
        'layers': len(layer_ids),
        'update_layer_per_frame': round(totals['UpdateLayer']['n'] / max(len(commits) - 1, 1), 1),
        'tasks': {k: {'ms': round(v['ms'], 1), 'n': v['n']} for k, v in totals.items()},
        'long_tasks_ms': [round(d, 1) for _, d in long_tasks],
    }

    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return 0

    print(f"trace: {args.trace}")
    print(f"{window_label}: {out['window_s'][0]}s – {out['window_s'][1]}s（{(win_hi - win_lo) / 1e6:.2f}s）")
    print(f"帧数: {out['frames']}    滚动帧: {out['scroll_frames']}    合成线程滚动: {out['scroll_compositor_frames']}")
    print()
    print('每帧主线程耗时(ms): ' + '  '.join(f'{k}={v}' for k, v in out['main_frame_ms'].items()))
    print('帧间隔(ms): ' + '  '.join(f'{k}={v}' for k, v in out['frame_interval_ms'].items()))
    print(f"掉帧: {out['dropped_frames']} 帧（整个 trace {out['dropped_frames_all']} 帧）  {out['dropped_times_s'][:20]}")
    print(f"合成层: {out['layers']} 个   UpdateLayer: {out['update_layer_per_frame']} 次/帧")
    print()
    print('任务累计(ms / 次数):')
    for nm in TASK_NAMES:
        t = out['tasks'].get(nm)
        if t:
            print(f'  {nm:<45} {t["ms"]:8.1f} ms  {t["n"]:>6} 次')
    if out['long_tasks_ms']:
        print(f"主线程长任务(>50ms): {out['long_tasks_ms']}")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
