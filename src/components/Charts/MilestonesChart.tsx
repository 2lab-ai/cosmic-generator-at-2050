'use client';

import {
  ScatterChart, Scatter, XAxis, YAxis,
  CartesianGrid, Tooltip, ZAxis, Cell,
} from 'recharts';
import { clusterMilestones } from '@/data/cluster-milestones';
import { ChartFrame, ChartTip, axis, years, powerScale, formatPower, margin } from './ChartParts';

export function MilestonesChart({ activeIdx }: { activeIdx: number }) {
  return (
    <ChartFrame y="전력 · 로그 눈금" x="시나리오 연도">
      <ScatterChart margin={margin}>
        <CartesianGrid vertical={false} stroke="var(--border-soft)" />
        <XAxis {...axis} {...years} />
        <YAxis {...axis} {...powerScale} dataKey="power_watts" type="number" width={52} />
        <ZAxis range={[46, 46]} />
        <Tooltip
          isAnimationActive={false}
          cursor={{ strokeDasharray: '2 4', stroke: 'var(--fg-muted)' }}
          content={({ active, payload }) => {
            const d = payload?.[0]?.payload as (typeof clusterMilestones)[number] | undefined;
            if (!active || !d) return null;
            return (
              <ChartTip title={`${d.hal_level} · ${d.year}년 가정`}>
                <strong>{formatPower(d.power_watts)}</strong>
                <div>{d.label === 'source' ? 'L4 표 3.3의 전력 추정' : '중간 단계 전력 가정'}</div>
              </ChartTip>
            );
          }}
        />
        <Scatter name="단계별 전력" data={clusterMilestones} fill="var(--accent)" isAnimationActive={false}>
          {clusterMilestones.map((d, i) => (
            <Cell
              key={d.hal_level}
              fill={i === activeIdx ? 'var(--warn)' : 'var(--accent)'}
              stroke={i === activeIdx ? 'var(--warn)' : 'var(--bg)'}
              strokeWidth={i === activeIdx ? 4 : 1}
            />
          ))}
        </Scatter>
      </ScatterChart>
    </ChartFrame>
  );
}
