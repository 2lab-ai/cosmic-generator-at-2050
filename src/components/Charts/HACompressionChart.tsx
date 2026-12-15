'use client';

import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ReferenceLine,
} from 'recharts';
import { haTimeline } from '@/data/ha-timeline';
import { ChartFrame, ChartTip, axis, margin } from './ChartParts';

const data = haTimeline.flatMap((e, i) => {
  const previous = haTimeline[i - 1]?.years_since_prev;
  const current = e.years_since_prev;
  if (!previous || !current) return [];
  return [{ epoch: e.name_ko, previous, current, ratio: previous / current }];
});

export function HACompressionChart() {
  return (
    <ChartFrame y="이전 간격 ÷ 현재 간격 · 로그 눈금" x="사건 순서">
      <LineChart data={data} margin={margin}>
        <CartesianGrid vertical={false} stroke="var(--border-soft)" />
        <XAxis
          {...axis} dataKey="epoch" angle={-45} textAnchor="end" height={60}
          tickMargin={10} interval={0} padding={{ left: 12, right: 5 }}
        />
        <YAxis
          {...axis} scale="log" interval={0} domain={[0.4, 60]} width={45}
          ticks={[0.5, 1, 2, 5, 10, 20, 45]}
          tickFormatter={(v: number) => `${v}×`}
        />
        <ReferenceLine y={1} stroke="var(--warn)" strokeDasharray="4 4" />
        <Tooltip
          isAnimationActive={false}
          content={({ active, payload }) => {
            const d = payload?.[0]?.payload as (typeof data)[number] | undefined;
            if (!active || !d) return null;
            return (
              <ChartTip title={d.epoch}>
                <div>{d.previous.toLocaleString('ko-KR')}년 ÷ {d.current.toLocaleString('ko-KR')}년</div>
                <strong>{d.ratio.toFixed(2)}×</strong> · {d.ratio < 1 ? '간격 증가' : d.ratio > 1 ? '간격 감소' : '같은 간격'}
              </ChartTip>
            );
          }}
        />
        <Line
          type="linear" dataKey="ratio" name="간격 비율" stroke="var(--accent)"
          strokeWidth={2} dot={{ r: 4, fill: 'var(--bg)' }} isAnimationActive={false}
        />
      </LineChart>
    </ChartFrame>
  );
}
