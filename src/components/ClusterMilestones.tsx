'use client';

import { useState } from 'react';
import { ko } from '@/content/ko';
import { clusterMilestones as rows } from '@/data/cluster-milestones';
import { CiteBadge } from './CitationBadge';
import { MilestonesChart } from './Charts/MilestonesChart';
import { formatPower } from './Charts/ChartParts';

const headers = ko.milestones.table_headers;

export function ClusterMilestones() {
  const [idx, setIdx] = useState(0);
  const active = rows[idx];
  const chapter = ko.timeline_blocks.find(b => b.year >= active.year)!;
  return (
    <section id="milestones" aria-labelledby="milestones-title">
      <div className="wide-col">
        <div className="kicker">03　/　HAL0 — HAL9</div>
        <h2 id="milestones-title">{ko.milestones.title}</h2>
        <p className="mt-4 max-w-[720px]">{ko.milestones.intro}</p>
        <div className="scale-panel">
          <div className="flex items-center justify-between gap-2">
            <strong>{active.hal_level}</strong>
            <span className="label-extrapolation">{active.year}년 가정</span>
          </div>
          <input type="range" min={0} max={rows.length-1} step={1} value={idx}
            onChange={e => setIdx(+e.target.value)}
            aria-label={ko.milestones.slider_label} aria-valuetext={active.hal_level + ' · ' + active.year + '년'}
            className="w-full accent-[var(--accent)]" />
          <div className="scale-values" aria-live="polite">
            <div><small>{headers.cluster}</small>{active.cluster_count.toLocaleString('ko-KR')}개</div>
            <div><small>{headers.power}</small>{formatPower(active.power_watts)}</div>
            <div><small>{active.label === 'source' ? 'L4 추정치' : '저자 가정'}</small><CiteBadge citationKey={active.citation_key}/></div>
          </div>
          <div className="scale-task">
            <span>{active.deliverable_ko}</span>
            <a href={`#t-${chapter.year}`}>{active.year === chapter.year ? '' : '관련 장 · '}{chapter.year}년 읽기 ↑</a>
          </div>
        </div>
        <MilestonesChart activeIdx={idx} />
        <div className="chart-caption">{ko.milestones.chart_caption}</div>
        <details className="tech-box">
          <summary>14단계 전체 비교표</summary>
          <div className="overflow-x-auto">
            <table className="data-table min-w-[700px]">
              <thead><tr><th>{headers.hal}</th><th>{headers.year}</th><th>{headers.cluster}</th><th>{headers.power}</th><th>규모 근거</th><th>{headers.deliverable}</th></tr></thead>
              <tbody>
                {rows.map((m, i) => (
                  <tr key={m.hal_level} aria-current={idx === i ? 'true' : undefined}>
                    <td><button className="text-[var(--accent)]" onClick={() => {
                      setIdx(i);
                      document.getElementById('milestones-title')?.scrollIntoView();
                    }}>{m.hal_level}</button></td>
                    <td>{m.year}</td>
                    <td>{m.cluster_count.toLocaleString('ko-KR')}</td>
                    <td className="whitespace-nowrap">{formatPower(m.power_watts)}</td>
                    <td>{m.label === 'source' ? 'L4 추정' : '저자 가정'}</td>
                    <td>{m.deliverable_ko}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
