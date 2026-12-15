import { citations, sourceUrl } from '@/data/citations';
import type { SourceLabel } from '@/types/data';

export function LabelBadge({ label }: { label: SourceLabel }) {
  return <span className={'label-' + label}>{label === 'source' ? '원문' : '저자 가정'}</span>;
}

export function CiteBadge({ citationKey }: { citationKey: string }) {
  const entry = citations.find(c => c.key === citationKey);
  if (!entry) throw new Error('Missing citation ' + citationKey);
  const title = entry.section_or_table + ' · ' + entry.anchor;
  const text = entry.key.startsWith('bottleneck.') ? entry.section_or_table + ' 가정'
    : entry.key.includes('epoch') ? '연대 가정'
    : entry.paper_key === 'Sizes' ? entry.section_or_table
    : entry.key;
  return <a className="cite" href={sourceUrl(entry)} title={title} aria-label={text + ' · ' + title} target="_blank" rel="noopener noreferrer">{text} ↗</a>;
}
