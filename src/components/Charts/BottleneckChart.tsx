'use client';

import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { bottlenecks } from '@/data/bottlenecks';
import { ChartFrame, ChartTip, axis, years, powerScale, margin } from './ChartParts';

const data = bottlenecks.map((row) => ({
  year: row.year,
  watts: row.energy_tw * 1e12,
  fab: row.chip_fab_self_replicating,
  hours: row.self_improvement_loop_hours,
}));

function formatDuration(hours: number) {
  if (hours < 1 / 60) return `${Math.round(hours * 3600)}초`;
  if (hours < 1) return `${Math.round(hours * 60)}분`;
  if (hours >= 24 && hours % 24 === 0) return `${hours / 24}일`;
  return `${hours}시간`;
}

const metrics = [
  { key: 'watts' as const, name: '전력', color: 'var(--accent)', axis: powerScale },
  {
    key: 'fab' as const, name: '팹 자립도', color: 'var(--source)',
    axis: {
      scale: 'linear' as const, domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1],
      tickFormatter: (v: number) => v.toFixed(2),
    },
  },
  {
    key: 'hours' as const, name: '자기 개선 주기', color: 'var(--warn)',
    axis: {
      scale: 'log' as const, domain: [0.008, 3000], ticks: [0.01, 0.1, 1, 6, 24, 168, 720, 2160],
      tickFormatter: formatDuration,
    },
  },
];

export function BottleneckChart() {
  const [selected, setSelected] = useState(0);
  const metric = metrics[selected];
  const format = metric.axis.tickFormatter;
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="연도별 지표">
        {metrics.map((m, i) => (
          <button
            type="button" key={m.key} aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className="min-h-10 rounded border border-[var(--border)] px-3 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)]"
            style={i === selected ? { color: m.color, borderColor: m.color, background: 'var(--bg-elev)' } : undefined}
          >
            {m.name}
          </button>
        ))}
      </div>
      <div className="mt-3 text-sm text-[var(--fg-muted)]" aria-live="polite">
        2026년 {format(data[0][metric.key])} → 2056년 {format(data[data.length - 1][metric.key])}
      </div>
      <ChartFrame y={metric.name + (metric.key === 'fab' ? ' · 가정한 지수' : ' · 로그 눈금')} x="시나리오 연도">
        <LineChart data={data} margin={margin} key={metric.key}>
          <CartesianGrid vertical={false} stroke="var(--border-soft)" />
          <XAxis {...axis} {...years} />
          <YAxis {...axis} {...metric.axis} width={54} />
          <Tooltip
            isAnimationActive={false}
            content={({ active, payload }) => {
              const d = payload?.[0]?.payload as (typeof data)[number] | undefined;
              if (!active || !d) return null;
              return (
                <ChartTip title={`${d.year}년 가정`}>
                  {metrics.map((m) => (
                    <div key={m.key} className="flex justify-between gap-3"
                      style={{ color: m.key === metric.key ? metric.color : undefined }}>
                      <span>{m.name}</span>
                      <span>{m.axis.tickFormatter(d[m.key])}</span>
                    </div>
                  ))}
                </ChartTip>
              );
            }}
          />
          <Line
            type="linear" dataKey={metric.key} name={metric.name}
            stroke={metric.color} strokeWidth={2} dot={{ r: 3, fill: 'var(--bg)' }}
            isAnimationActive={false}
          />
        </LineChart>
      </ChartFrame>
    </div>
  );
}
