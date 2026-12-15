import { ko } from '@/content/ko';

export function Footer() {
  return <footer className="foot">
    <div className="shell">
      <div><b>{ko.meta.title}</b><br />{ko.footer.authors} · {ko.footer.org}</div>
      <div>{ko.meta.publish_date} 발행 · {ko.meta.last_updated} 개정<br />
        <a href="https://github.com/2lab-ai/cosmic-generator-at-2050">GitHub ↗</a>　{ko.footer.license}　<a href="#hero">맨 위로 ↑</a>
      </div>
    </div>
  </footer>;
}
