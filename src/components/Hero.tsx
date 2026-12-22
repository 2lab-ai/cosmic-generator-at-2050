'use client';

import { useState } from 'react';
import { DisclaimerBanner } from './DisclaimerBanner';
import { ko } from '@/content/ko';

// The diagram shows the path of a round trip, not relative planet sizes or distances.
function RadioPath({ minutes }: { minutes: number }) {
  return (
    <svg className="radio-path" viewBox="0 0 550 243" aria-hidden="true">
      <defs>
        <radialGradient id="blue-globe" cx="85%" cy="12%" r="85%">
          <stop stopColor="#c3fcff" /><stop offset=".25" stopColor="#4ab6ca" /><stop offset=".52" stopColor="#1e637b" />
          <stop offset=".74" stopColor="#102933" /><stop offset="1" stopColor="#080f15" />
        </radialGradient>
        <radialGradient id="red-globe" cx="16%" cy="65%" r="82%">
          <stop stopColor="#ffc894" /><stop offset=".32" stopColor="#dd8053" /><stop offset=".68" stopColor="#613329" /><stop offset="1" stopColor="#251c1c" />
        </radialGradient>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
          <path d="M0 0H4" stroke="#0c161d" strokeOpacity=".52" strokeWidth="1.4" />
        </pattern>
        <clipPath id="earth-clip"><circle cx="89" cy="146" r="57" /></clipPath>
        <clipPath id="mars-clip"><circle cx="455" cy="77" r="34" /></clipPath>
      </defs>
      {Array.from({ length: 80 }, (_, i) => (
        <circle key={i} cx={(i * 5771 + 41) % 550} cy={(i * i * 13 + 79) % 229} r={i % 7 ? 0.7 : 1.2} fill="#d0edff" opacity={0.12 + (i % 5) * 0.09} />
      ))}
      <g fill="none" stroke="#7794a5" strokeOpacity=".3" strokeDasharray="2 5">
        <circle cx="89" cy="146" r="76" /><circle cx="455" cy="77" r="50" />
        <path d="M22 243Q63 91 207 3 M359 240Q503 102 515 3" />
      </g>
      <circle cx="89" cy="146" r="57" fill="url(#blue-globe)" stroke="#76ddef" strokeOpacity=".6" />
      <g clipPath="url(#earth-clip)" fill="none" stroke="#d7f8fa" strokeWidth=".8" opacity=".42" transform="rotate(21 89 146)">
        {[21,42].map(r=><ellipse key={r} cx="89" cy="146" rx={r} ry="57" />)}
        <path d="M89 80V210M22 146H155 M30 111 Q89 136 148 111 M30 181 Q89 156 148 181 M30 90 Q89 120 148 90 M30 202 Q89 172 148 202" />
      </g>
      <circle cx="89" cy="146" r="57" fill="url(#hatch)" />
      <circle cx="455" cy="77" r="34" fill="url(#red-globe)" stroke="#ab6543" />
      <g clipPath="url(#mars-clip)" fill="#793a2a" opacity=".48">
        <path d="M418 68Q434 74 454 61T491 54L494 70Q483 66 463 78T431 72Z M431 95Q436 84 456 92T496 81V98L465 110Z" />
        <circle cx="461" cy="82" r="6"/><circle cx="438" cy="56" r="4"/>
      </g>
      <circle cx="455" cy="77" r="34" fill="url(#hatch)" />
      <path d="M142 111Q250 -2 415 65" className="outbound" />
      <path d="M424 104Q337 215 150 160" className="inbound" />
      <path d="M406 56L416 65L403 66" stroke="var(--accent)" fill="none" strokeWidth="2"/>
      <path d="M158 168L149 160L161 158" stroke="var(--warn)" fill="none" strokeWidth="2"/>
      <g fontFamily="var(--mono)" fontSize="14" textAnchor="middle" letterSpacing="1">
        <text x="89" y="235" fill="#a7dfeb">EARTH</text>
        <text x="472" y="147" fill="#f9b388">MARS</text>
        <text x="273" y="76" fill="var(--accent)">요청 · {minutes / 2}분</text>
        <text x="278" y="151" fill="var(--warn)">회신 · {minutes / 2}분</text>
      </g>
      <text x="275" y="123" fontSize="32" textAnchor="middle" fontFamily="var(--mono)" fill="#f9fcff">{minutes} min</text>
    </svg>
  );
}

export function Hero() {
  const [rtt, setRtt] = useState(20);
  const [period, setPeriod] = useState(6);
  // A revision occurring exactly at receipt is not earlier than the reply.
  const revisions = Math.ceil(rtt / period) - 1;
  return (
    <section id="hero" aria-labelledby="book-title">
      <div className="shell hero-grid">
        <div>
          <DisclaimerBanner />
          <h1 id="book-title" lang="en">Cosmic Generator<br /><em>at 2050</em></h1>
          <p className="opening">지구의 AI가 화성 공장에 17번 반도체 설계도를 보냈다. 화성이 즉시 승인했지만, 답장이 오는 20분 동안 지구의 AI는 벌써 세 번 바뀌었다.</p>
          <p className="question">화성의 승인은 어느 설계도까지 유효할까?</p>
          <div className="hero-links">
            <a className="read" href="#intro">이야기 읽기 ↓</a>
            <a href="#simulator">가정 바꾸기</a>
            <a href="#sources">근거 확인</a>
          </div>
          <p className="byline">
            <span lang="en">{ko.meta.author_line}</span><br />
            <time dateTime={ko.meta.publish_date}>{ko.meta.publish_date.replaceAll('-', '. ')}.</time> 발행　/{'　'}
            <time dateTime={ko.meta.last_updated}>{ko.meta.last_updated.replaceAll('-', '. ')}.</time> 개정
          </p>
        </div>
        <figure className="mars-lab" aria-label="지구와 화성의 왕복 통신 사고실험">
          <div className="lab-top"><span>2050　/　지구와 화성</span><button onClick={() => {setRtt(20); setPeriod(6);}}>초기화</button></div>
          <RadioPath minutes={rtt} />
          <div className="mars-knobs">
            <label>왕복 시간 <output htmlFor="rtt">{rtt}분</output>
              <input id="rtt" type="range" min="6" max="44" value={rtt} aria-label="화성 통신 왕복 시간" aria-valuetext={rtt+'분'} onChange={e=>setRtt(+e.target.value)} />
            </label>
            <label>AI 갱신 주기 <output htmlFor="period">{period}분</output>
              <input id="period" type="range" min="2" max="30" value={period} aria-label="지구 AI 갱신 주기" aria-valuetext={period+'분'} onChange={e=>setPeriod(+e.target.value)} />
            </label>
          </div>
          <div className="transit" aria-hidden="true">
            {Array.from({length: revisions}, (_,i) => <i key={i} style={{left: (i+1)*period/rtt*100+'%'}}>{period/rtt > .14 ? (i+1)*period+'분' : ''}</i>)}
          </div>
          <figcaption aria-live="polite">답장이 오기 전 <strong>{revisions}회</strong> 갱신　<span>17번 → {17 + revisions}번</span></figcaption>
          <p className="mars-note">갱신할 때마다 새 도면을 한 장씩 제안한다. 회신과 동시에 일어나는 갱신은 제외한다. <a href="#t-2050">승인 결과 읽기 ↗</a></p>
        </figure>
      </div>
    </section>
  );
}
