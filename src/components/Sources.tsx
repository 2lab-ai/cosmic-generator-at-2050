import { ko } from '@/content/ko';
import { sources, references } from '@/data/sources';
import { citations, sourceUrl } from '@/data/citations';
import { LabelBadge } from './CitationBadge';

export function Sources() {
  return <section id="sources" aria-labelledby="sources-title">
    <div className="wide-col">
      <div className="kicker">REFERENCES</div>
      <h2 id="sources-title">{ko.sources.title}</h2>
      <p className="mt-4 max-w-[720px]">{ko.sources.intro}</p>
      <h3>HAL 연구 문서 · Jihyuk Im, Claude Opus 4</h3>
      <ul className="papers">
        {sources.map(s => <li key={s.key}><a href={s.permalink}><b>{s.key}</b><span lang="en">{s.title} ↗</span></a></li>)}
      </ul>
      <h3>비교 자료와 실험 코드</h3>
      <ul className="papers">
        {references.map(s => <li key={s.key}><a href={s.permalink}><b>{s.key}</b><span>{s.title} ↗</span></a></li>)}
      </ul>
      <details className="tech-box">
        <summary>{ko.sources.matrix_title}</summary>
        <p className="px-4 pt-4 text-sm">{ko.sources.matrix_intro}</p>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>원문·입력값</th><th>내용</th><th>구분</th></tr></thead>
            <tbody>{citations.map(c => <tr key={c.key}>
              <td><a href={sourceUrl(c)}>{c.paper_key} · {c.section_or_table} ↗</a></td>
              <td>{c.anchor}</td><td><LabelBadge label={c.label}/></td>
            </tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  </section>;
}
