import { Fragment } from 'react';
import { article } from './metadata';
import { ko as content } from '@/content/ko';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { HAPrimer } from '@/components/HAPrimer';
import { Prereq } from '@/components/Prereq';
import { Pattern } from '@/components/Pattern';
import { PriorArt } from '@/components/PriorArt';
import { ClusterMilestones } from '@/components/ClusterMilestones';
import { ScenarioLab } from '@/components/ScenarioLab';
import { TimelineBlock } from '@/components/TimelineBlock';
import { Bridge } from '@/components/Bridge';
import { Sources } from '@/components/Sources';
import { Footer } from '@/components/Footer';
import { CiteBadge } from '@/components/CitationBadge';
import { EnergyPerHALChart } from '@/components/Charts/EnergyPerHALChart';
import { ScalingLawChart } from '@/components/Charts/ScalingLawChart';
import { BottleneckChart } from '@/components/Charts/BottleneckChart';

export { metadata } from './metadata';

const charts = [
  [content.charts_section.energy_per_hal, EnergyPerHALChart, 'L4.T3.3.HAL0'],
  [content.charts_section.scaling_law, ScalingLawChart, 'L4.S1.1'],
  [content.charts_section.bottleneck, BottleneckChart, 'bottleneck.2050'],
] as const;

export default function Home() {
  return (
    <>
      <main id="essay" aria-labelledby="book-title">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }}
        />
        <Hero />
        <Intro />
        <section id="timeline" aria-labelledby="timeline-title">
          <div className="prose-col">
            <div className="kicker">02　/　2026 — 2056</div>
            <h2 id="timeline-title">{content.timeline_section.title}</h2>
            <p className="mt-4">{content.timeline_section.intro}</p>
            <div className="years">
              {content.timeline_blocks.map(b => <a key={b.year} href={`#t-${b.year}`}>{b.year}</a>)}
            </div>
          </div>
          {content.timeline_blocks.map((block, index) => {
            const bridge = content.bridges.find(b => b.anchor_year_from === block.year);
            return <Fragment key={block.year}>
              <TimelineBlock block={block} index={index} />
              {block.year === 2026 && <PriorArt />}
              {bridge && <Bridge id={bridge.id} />}
            </Fragment>;
          })}
        </section>
        <ClusterMilestones />
        <ScenarioLab />
        <section id="charts" aria-labelledby="charts-title">
          <div className="wide-col">
            <div className="kicker">DATA　/　가정과 계산</div>
            <h2 id="charts-title">{content.charts_section.title}</h2>
            <p className="mt-4">{content.charts_section.intro}</p>
            {charts.map(([desc, Chart, source]) =>
              <figure key={source} className="mt-14">
                <h3>{desc.title}</h3><Chart />
                <figcaption className="chart-caption"><CiteBadge citationKey={source}/>{desc.caption}</figcaption>
              </figure>
            )}
          </div>
          <Pattern />
        </section>
        <section id="tech-boxes" aria-labelledby="tech-boxes-title">
          <div className="prose-col">
            <div className="kicker">NOTES　/　2026.12</div>
            <h2 id="tech-boxes-title">{content.technical_boxes.title}</h2>
            <p className="mt-4">{content.technical_boxes.intro}</p>
            {content.technical_boxes.boxes.map(b => (
              <details key={b.id} className="tech-box" id={`note-${b.id}`}>
                <summary>{b.title}</summary>
                <div className="tech-body">{b.body}<div className="mt-3"><CiteBadge citationKey={b.citation_key} /></div></div>
              </details>
            ))}
          </div>
        </section>
        <div className="wide-col appendices">
          <details id="ha-primer"><summary>{content.ha_primer.title}</summary><HAPrimer /></details>
          <details id="prereq"><summary>{content.prereq.title}</summary><Prereq /></details>
        </div>
        <Sources />
      </main>
      <Footer />
    </>
  );
}
