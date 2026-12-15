import { LangToggle } from './LangToggle';

const items = [
  ['intro', '들어가며'], ['timeline', '연대기'], ['milestones', '14단계'],
  ['simulator', '시뮬레이터'], ['charts', '차트'], ['tech-boxes', '검산'], ['sources', '출처'],
];

export function Nav() {
  return (
    <nav className="site-nav" aria-label="본문 탐색">
      <div className="shell">
        <a className="wordmark" href="#hero" aria-label="Cosmic Generator at 2050 처음으로">
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="16" cy="16" r="10"/><ellipse cx="16" cy="16" rx="16" ry="5" transform="rotate(-36 16 16)" />
            <circle cx="25" cy="8" r="2" fill="currentColor"/>
          </svg>
          <span>2lab.ai <i>/</i> HAL</span>
        </a>
        <div className="nav-links">
          {items.map(([anchor, name]) => <a key={anchor} href={`#${anchor}`}>{name}</a>)}
        </div>
        <LangToggle />
      </div>
    </nav>
  );
}
