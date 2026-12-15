'use client';

import { useState } from 'react';
import { base, initialScenario, projectScenario, type Scenario } from '@/data/scenario-model';
import { sources } from '@/data/sources';
import styles from './ScenarioLab.module.css';

type Stages = ReturnType<typeof projectScenario>['stages'];
type NumericKey = Exclude<keyof Scenario, 'needsFusion'>;

const l4 = sources.find((source) => source.key === 'L4')?.permalink;

// The vertical positions denote discrete stages. Connecting lines serve as
// guides only, not a calendar of interpolated capacity between the milestones.
function StageChart({ stages }: { stages: Stages }) {
  const last = stages[1];
  const step = Math.ceil((Math.max(last.stage.year, last.readyYear) - base.year) / 3);
  const x = (year: number) => (100 * (year - base.year) / (3 * step)).toFixed(4);
  const rows = [
    { stage: base, readyYear: base.year },
    ...stages,
  ];
  const guides = (adjusted: boolean) => rows.map(({ stage, readyYear }, i) =>
    `${x(adjusted ? readyYear : stage.year)},${100 - i * 50}`
  ).join(' ');

  return (
    <div aria-hidden="true">
      <div className={styles.legend}>
        <span>연대기</span>
        <span>내 가정</span>
      </div>
      <div className={styles.plot}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0H100 M0 50H100 M0 100H100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
          <polyline points={guides(true)} stroke="var(--accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <polyline points={guides(false)} stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        </svg>
        {rows.map(({ stage, readyYear }, i) => (
          <div className={styles.level} key={stage.hal_level} style={{ bottom: `${i * 50}%` }}>
            <span>{stage.hal_level}</span>
            <i style={{ left: `${x(readyYear)}%` }} />
            <b style={{ left: `${x(stage.year)}%` }} />
          </div>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <span className={styles.tick} key={i} style={{ left: `${100 * i / 3}%` }}>
            {base.year + step * i}
          </span>
        ))}
      </div>
    </div>
  );
}

function dateGap(year: number, goal: number) {
  const gap = year - goal;
  if (Math.abs(gap) < 0.05) return '연대기와 거의 같은 시점';
  return `연대기보다 ${Math.abs(gap).toFixed(1)}년 ${gap > 0 ? '늦음' : '빠름'}`;
}

export function ScenarioLab() {
  const [settings, setSettings] = useState(initialScenario);
  const { stages, loopsPerDay, approvedPerDay } = projectScenario(settings);
  const last = stages[1];
  const bottleneck = last.powerYear > last.fabYear ? '전력이 늦게 확보됨' : '반도체가 늦게 확보됨';
  const slider = (name: NumericKey, label: string, min: number, max: number, step: number, unit: string) => {
    const value = settings[name];
    return (
      <label className={styles.slider}>
        <span>{label}</span>
        <strong>{value}{unit}</strong>
        <input
          type="range" min={min} max={max} step={step} value={value}
          aria-label={label} aria-valuetext={`${value}${unit}`}
          onChange={(event) => setSettings({ ...settings, [name]: Number(event.target.value) })}
        />
      </label>
    );
  };

  return (
    <section id="simulator" className={styles.lab} aria-labelledby="simulator-title">
      <div className="wide-col">
        <div className={styles.overline}>SCENARIO LAB</div>
        <h2 id="simulator-title">2056년까지 전력과 반도체를 확보할 수 있을까?</h2>
        <p className={styles.lead}>
          2045년에 이미 8.5 TW를 쓰는 HAL7을 만들었다고 가정하자.
          두 자원이 늘어나는 속도를 바꿔 어느 쪽이 다음 단계의 발목을 잡는지 살펴보자.
        </p>

        <div className={styles.panel}>
          <div className={styles.layout}>
            <div className={styles.inputs}>
              <div className={styles.top}>
                <h3>두 배가 되는 시간</h3>
                <button type="button" onClick={() => setSettings(initialScenario)}>초기화</button>
              </div>
              {slider('powerMonths', '가용 전력', 4, 24, 0.1, '개월')}
              {slider('fabMonths', '반도체 누적 설치량', 4, 24, 0.1, '개월')}
              <label className={styles.check}>
                <input
                  type="checkbox" checked={settings.needsFusion}
                  onChange={(event) => setSettings({ ...settings, needsFusion: event.target.checked })}
                />
                핵융합 상용화 후에만 전력 증설
              </label>
              {settings.needsFusion && slider('fusionYear', '핵융합 상용화', 2045, 2065, 1, '년')}
              <p className={styles.small}>
                {last.maxPowerMonths > 0
                  ? `2056년 목표를 맞추려면 전력은 약 ${last.maxPowerMonths.toFixed(2)}개월, 반도체는 약 ${last.maxFabMonths.toFixed(2)}개월 이내에 각각 두 배가 돼야 한다.`
                  : '2056년까지 전력을 늘리지 못하면 그해 목표를 달성할 수 없다.'}
              </p>
            </div>
            <div className={styles.readout}>
              <span>HAL9 자원 확보 시점</span>
              <div className={styles.output} aria-live="polite" aria-atomic="true">
                <strong>{last.readyYear.toFixed(1)}<small>년</small></strong>
                <span>{dateGap(last.readyYear, last.stage.year)}<br />
                  {Math.abs(last.powerYear - last.fabYear) < 0.05
                    ? '거의 동시에 확보' : bottleneck}
                </span>
              </div>
              <StageChart stages={stages} />
            </div>
          </div>

          <table className={styles.comparison}>
            <caption className="sr-only">각 단계의 자원 확보 시점 비교, 단위는 연도</caption>
            <thead><tr><th scope="col">비교 기준</th><th scope="col">HAL8 · 2.3 PW</th><th scope="col">HAL9 · 1.2 EW</th></tr></thead>
            <tbody>
              <tr><th scope="row">전력 확보</th>{stages.map(r => <td key={r.stage.hal_level}>{r.powerYear.toFixed(1)}</td>)}</tr>
              <tr><th scope="row">반도체 확보</th>{stages.map(r => <td key={r.stage.hal_level}>{r.fabYear.toFixed(1)}</td>)}</tr>
              <tr className={styles.mine}><th scope="row">둘 다 확보</th>{stages.map(r => <td key={r.stage.hal_level}>{r.readyYear.toFixed(1)}</td>)}</tr>
              <tr className={styles.story}><th scope="row">연대기 설정</th>{stages.map(r => <td key={r.stage.hal_level}>{r.stage.year}</td>)}</tr>
              <tr><th scope="row"><a href={l4}>L4 표 5.1</a></th><td>2065~2075</td><td>2125 이후</td></tr>
            </tbody>
          </table>
          <p className={styles.small}>
            L4의 전력 공급 시점은 2025년을 기준으로 추정했다. 여기서는 L4보다 5~10년 먼저 HAL7에 도달한다고 가정했다.
          </p>

          <details className={styles.fold}>
            <summary>지능 지수와 사람의 승인 시간을 바꾸면?</summary>
            <div className={styles.secondary}>
              <div>
                {slider('beta', '전력 지수 β', 0.5, 1, 0.01, '')}
                <p>HAL7을 1로 놓으면 HAL9의 지능 지표는 <strong>{Math.round(last.relativeIndex).toLocaleString('en-US')}배</strong>다.</p>
                <p className={styles.small}>L4의 계수가 같다고 가정하고 두 단계의 전력비를 β제곱했다. 실제 업무 처리 능력은 따로 측정해야 한다.</p>
              </div>
              <div>
                {slider('loopMinutes', '자기 개선 한 주기', 1, 120, 1, '분')}
                {slider('reviewMinutes', '사람의 검토 시간', 0, 240, 5, '분')}
                <p>하루에 검토 없이 <strong>{loopsPerDay}회</strong>, 매번 승인을 거치면 <strong>{approvedPerDay}회</strong>의 실험을 마칠 수 있다.</p>
                <p className={styles.small}>하루 1,440분 동안 실험과 검토를 순서대로 진행하며 매번 승인한다고 가정했다.</p>
              </div>
            </div>
            <p className={styles.small}>두 계산은 자원을 확보한 뒤의 활용을 보여준다. 실험 속도가 발전소나 공장의 건설 기간을 얼마나 줄이는지는 따로 가정하지 않았다.</p>
          </details>
          <details className={styles.fold}>
            <summary>계산 방식과 한계</summary>
            <p>자원별 도달 연도는 시작 연도에 ‘두 배가 되는 개월 수 × log₂(목표량 ÷ 시작량) ÷ 12’를 더한 값이다. 두 조건을 모두 충족하는 시점을 표시한다.</p>
            <p>반도체는 <a href="#milestones">마일스톤 표</a>의 클러스터 수로 환산한 누적 설치량이다. 기본 설정에서는 두 자원이 동시에 늘어난다. 핵융합을 조건으로 선택하면 상용화 때까지 전력만 8.5 TW에 머문다.</p>
            <p>장비 교체와 건설 지연, 효율 변화는 반영하지 않았다. 선은 세 단계의 순서를 보여준다. 두 조건을 채워도 해당 단계의 기술이 구현된다고 보장할 수 없다.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
