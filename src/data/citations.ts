import type { CitationEntry, SourceLabel } from '@/types/data';
import { clusterMilestones } from './cluster-milestones';
import { bottlenecks } from './bottlenecks';
import { haTimeline } from './ha-timeline';
import { sources, references } from './sources';

function entry(key: string, paper_key: string, section: string, anchor: string, label: SourceLabel = 'source'): CitationEntry {
  return { key, paper_key, section_or_table: section, anchor, label };
}
export const citations: CitationEntry[] = [
  ...clusterMilestones.map(m => entry(m.citation_key, m.label === 'source' ? 'L4' : 'Sizes',
    (m.label === 'source' ? '표 3.3 · ' : '중간 단계 · ') + m.hal_level,
    m.cluster_count.toLocaleString('ko-KR') + '개 · ' + m.power_watts.toLocaleString('ko-KR') + ' W', m.label)),
  entry('L4.S1.1', 'L4', '§1.1', '수행 지표 I = 0.0023 × P^0.73'),
  entry('L4.S2.1', 'L4', '§2.1', '인간 뇌의 비교 기준 20 W'),
  entry('L4.S2.3', 'L4', '§2.3', '시설 부하를 포함한 HAL0 추정'),
  entry('L4.S5.1', 'L4', '표 5.1', '전력 공급 시점 · 2025년 기준 HAL9까지 100년 이상'),
  entry('L4.S9', 'L4', '4월 정정문 · §9', '핵심 설비 563 PW와 전체 1.2 EW를 구분. 태양 광도 비율은 이 글에서 정정'),
  entry('L1.S2.3', 'L1', '§2.3', '기억의 네 층'),
  entry('L1.S2.4', 'L1', '§2.4', '수면과 각성 절차'),
  entry('L3A.Thm1', 'L3A', '§1.2', '에이전트와 신경망의 대응 조건'),
  entry('L3A.S2.1', 'L3A', '§2.1', '과제 위임과 순전파'),
  entry('L3B.Thm2', 'L3B', '§1.2 · 4월 정정문', '분기 수의 목적함수. 이 글의 검산 결과는 정정문의 최적값과 다름'),
  entry('L3B.S1.2', 'L3B', '§1.2', '분기 수로 전체 규모를 정할 수 없다는 점에 유의'),
  entry('L5.S12', 'L5', '§12', '우주 생성기라는 설정에 영감을 준 장 방정식', 'extrapolation'),
  entry('ROADMAP.P1', 'ROADMAP', 'Phase I', '초기 구현 및 검증 계획'),
  entry('IAU.B3', 'IAU', '결의 B3', '태양 광도 3.828 × 10²⁶ W · 일사량 1,361 W/m²'),
  entry('NASA.Moon', 'Moon', '달빛', '빛의 편도 이동 시간 약 1.3초'),
  entry('NASA.Mars', 'Mars', '임무 분석', '거리에 따른 지연 변동. 왕복 20분은 이 글의 예시'),
  ...bottlenecks.map(b => entry(b.citation_key, 'Inputs', b.year + '년',
    '공장 자립도 ' + b.chip_fab_self_replicating + ' · 개선 주기 ' + b.self_improvement_loop_hours + '시간', 'extrapolation')),
  ...haTimeline.map(e => entry(e.citation_key, 'History', e.name_ko, '2026년 기준 약 ' + e.years_ago.toLocaleString('ko-KR') + '년 전', 'extrapolation')),
];

const addresses = new Map([...sources, ...references].map(s => [s.key, s.permalink]));
export function sourceUrl(c: CitationEntry) {
  const link = addresses.get(c.paper_key);
  if (!link) throw new Error('Missing reference ' + c.paper_key);
  return link;
}
