'use client';

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { scalingLawParams } from '@/data/scaling-law';
import { energyScaling } from '@/data/energy-scaling';
import { ChartFrame, ChartTip, axis, formatPower, margin, powerScale } from './ChartParts';

// A power law is a straight line on log-log axes. Both line and dots are model outputs.
const data = energyScaling.map((point) => ({
  level: point.level,
  watts: point.power_watts,
  output: scalingLawParams.alpha * point.power_watts ** scalingLawParams.beta,
}));

export function ScalingLawChart() {
  return (
    <>
      <ChartFrame y="표준 과제 수/초 · 로그 눈금" x="전력 · 로그 눈금">
        <LineChart data={data} margin={{ ...margin, right: 26 }}>
          <CartesianGrid stroke="var(--border-soft)" />
          <XAxis {...axis} {...powerScale} dataKey="watts" type="number" />
          <YAxis
            {...axis} type="number" scale="log" width={53}
            domain={[0.1, 1e11]} ticks={[0.1, 10, 1e3, 1e5, 1e7, 1e9, 1e11]}
            tickFormatter={(v: number) => v < 1e3 ? String(v) : `10^${Math.log10(v)}`}
          />
          <Tooltip
            isAnimationActive={false}
            content={({ active, payload }) => {
              const d = payload?.[0]?.payload as (typeof data)[number] | undefined;
              if (!active || !d) return null;
              return (
                <ChartTip title={`${d.level} · ${formatPower(d.watts)}`}>
                  <div>모형 계산값</div>
                  <strong>{d.output.toLocaleString('ko-KR', { maximumSignificantDigits: 3 })} 과제/초</strong>
                </ChartTip>
              );
            }}
          />
          <Line
            dataKey="output" name="모형 계산값" type="linear" stroke="var(--accent)"
            strokeWidth={2} isAnimationActive={false}
            dot={{ fill: 'var(--warn)', r: 4, stroke: 'var(--bg)', strokeWidth: 1 }}
          />
        </LineChart>
      </ChartFrame>
      <div className="text-sm text-[var(--fg-muted)]">
        <span className="text-[var(--warn)]">점</span>은 HAL 단계별 전력을
        <span className="text-[var(--accent)]"> 같은 식</span>에 넣은 값이다. 독립적인 실측치는 포함하지 않았다.
      </div>
    </>
  );
}
