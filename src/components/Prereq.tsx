
import { CiteBadge } from './CitationBadge';
import { ko as content } from '@/content/ko';

export function Prereq() {
  const prereq = content.prereq;

  return (
    <div className="appendix-body">
      <div className="prose-col">

        <p className="mt-4">{prereq.intro}</p>
      </div>

      <div className="wide-col mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {prereq.cards.map((card) => (
            <div
              key={card.id}
              id={`prereq-${card.id}`}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-elev)] p-4 flex flex-col"
            >
              <div className="flex items-start gap-3">
                <span className="text-mono text-sm font-semibold text-[var(--accent)] bg-[var(--bg-card)] border border-[var(--border-soft)] rounded px-2 py-1 shrink-0">
                  {card.number}
                </span>
                <div className="text-serif font-semibold leading-snug">
                  {card.title}
                </div>
              </div>
              <div className="mt-3 text-sm text-[var(--fg-muted)]">
                {card.body}
              </div>
              {card.citation_key && (
                <div className="mt-3">
                  <CiteBadge citationKey={card.citation_key} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
