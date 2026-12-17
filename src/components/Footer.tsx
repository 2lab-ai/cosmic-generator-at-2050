import { ko, publisher } from '@/content/ko';

export function Footer() {
  return <footer className="foot">
    <div className="shell">
      <div>
        <b lang="en">{ko.meta.title}</b><br />
        <span lang="en">{ko.footer.authors}</span> · <a href={publisher.url}>{ko.footer.org}</a>
      </div>
      <div>
        <time dateTime={ko.meta.publish_date}>{ko.meta.publish_date}</time> 발행 ·{' '}
        <time dateTime={ko.meta.last_updated}>{ko.meta.last_updated}</time> 개정<br />
        <a href="https://github.com/2lab-ai/cosmic-generator-at-2050">GitHub ↗</a>　{ko.footer.license}　<a href="#hero">맨 위로 ↑</a>
      </div>
    </div>
  </footer>;
}
