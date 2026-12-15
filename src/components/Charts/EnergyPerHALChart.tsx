'use client';

import {
  LineChart, Line, ErrorBar, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { energyScaling } from '@/data/energy-scaling';
import { ChartFrame, ChartTip, axis, powerScale, formatPower, margin } from './ChartParts';

export function EnergyPerHALChart() {
  return (
    <ChartFrame y="전력 추정치와 68% 구간 · 로그 눈금" x="HAL 단계">
      <LineChart data={energyScaling} margin={margin}>
        <CartesianGrid vertical={false} stroke="var(--border-soft)" />
        <XAxis
          {...axis} dataKey="level" tickFormatter={(level: string) => level.slice(3)}
          padding={{ left: 12, right: 6 }} interval={0}
        />
        <YAxis {...axis} {...powerScale} width={52} />
        <Tooltip
          isAnimationActive={false}
          content={({ active, payload }) => {
            const d = payload?.[0]?.payload as (typeof energyScaling)[number] | undefined;
            if (!active || !d) return null;
            return (
              <ChartTip title={`${d.level} · L4 표 3.3`}>
                <strong>{formatPower(d.power_watts)} ± {formatPower(d.ci68_watts)}</strong>
                <div>68% 구간</div>
                <div>{formatPower(d.power_watts - d.ci68_watts)} ~ {formatPower(d.power_watts + d.ci68_watts)}</div>
              </ChartTip>
            );
          }}
        />
        <Line
          type="linear" dataKey="power_watts" name="전력 추정치" stroke="var(--accent)"
          strokeWidth={1.5} dot={{ r: 3, fill: 'var(--bg)' }} isAnimationActive={false}
        >
          <ErrorBar dataKey="ci68_watts" width={5} stroke="var(--warn)" strokeWidth={1.5} />
        </Line>
      </LineChart>
    </ChartFrame>
  );
}
