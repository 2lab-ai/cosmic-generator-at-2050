import type { ReactNode } from 'react';
import { ResponsiveContainer } from 'recharts';

const units = ['W', 'kW', 'MW', 'GW', 'TW', 'PW', 'EW'];

export function formatPower(watts: number) {
  let i = 0;
  while (watts >= 1000 && i < units.length - 1) {
    watts /= 1000;
    i++;
  }
  return `${Number(watts.toPrecision(3))} ${units[i]}`;
}

export const axis = {
  tick: { fill: 'var(--fg-muted)', fontSize: 11, fontFamily: 'var(--mono)' },
  tickLine: false,
  stroke: 'var(--border)',
  minTickGap: 9,
};

export const powerScale = {
  scale: 'log' as const,
  domain: [5e2, 3e18],
  ticks: [1e3, 1e6, 1e9, 1e12, 1e15, 1e18],
  tickFormatter: formatPower,
};

export const years = {
  type: 'number' as const,
  interval: 'preserveStartEnd' as const,
  dataKey: 'year',
  domain: [2025, 2057],
  ticks: [2026, 2030, 2035, 2040, 2045, 2050, 2056],
};

export const margin = { top: 14, bottom: 0, left: 0, right: 18 };

export function ChartFrame({ y, x, children }: {
  y: string;
  x: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-5 min-w-0">
      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-[var(--fg-muted)]">
        <span>↑ {y}</span><span>{x} →</span>
      </div>
      <div className="mt-2 h-[270px] w-full min-w-0 md:h-[315px]">
        <ResponsiveContainer initialDimension={{ width: 300, height: 270 }}>
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ChartTip({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-[min(14rem,68vw)] whitespace-normal rounded-md border border-[var(--border)] bg-[var(--bg-elev)] px-3 py-2 text-xs leading-relaxed text-[var(--fg)] shadow-lg">
      <div className="mb-1 text-[var(--fg-muted)]">{title}</div>
      {children}
    </div>
  );
}
