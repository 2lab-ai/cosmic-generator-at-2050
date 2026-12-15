import type { ClusterMilestone } from '@/types/data';
import { energyScaling } from './energy-scaling';

// Dates, tasks and intermediate sizes are author scenarios. Integer level
// counts and powers come from L4 Table 3.3 via the same dataset as the chart.
function stage(
  level: string, year: number, task: string,
  intermediate?: [number, number],
): ClusterMilestone {
  const row = energyScaling.find(p => p.level === level);
  if (!row && !intermediate) throw new Error('Missing scale for ' + level);
  return {
    hal_level: level,
    year,
    deliverable_ko: task,
    cluster_count: row ? row.hal0_count : intermediate![0],
    power_watts: row ? row.power_watts : intermediate![1],
    label: row ? 'source' : 'extrapolation',
    citation_key: row?.citation_key ?? 'L4.T3.3.' + level.replace('.', 'p'),
  };
}

export const clusterMilestones = [
  stage('HAL0', 2026, '이전 작업의 맥락을 보존하는 개인 AI'),
  stage('HAL1', 2027, '소규모 팀의 반복 업무를 나눠 처리하기'),
  stage('HAL2', 2027, '부서 간 업무를 조율하고 결과 검수하기'),
  stage('HAL2.5', 2028, '30일 동안 대형 게임 개발에 도전하기', [256, 350000]),
  stage('HAL3', 2029, '운영체제 커널 재설계와 대규모 소프트웨어 개발'),
  stage('HAL3.5', 2030, '범용 휴머노이드 설계와 모의시험', [4096, 6e6]),
  stage('HAL4', 2032, '로봇 양산 라인과 반도체 공장 설계'),
  stage('HAL4.5', 2034, '발사부터 달 자원 채취까지 2년의 임무', [65536, 1e8]),
  stage('HAL5', 2036, '도시의 교통·에너지·행정 조율'),
  stage('HAL5.5', 2038, '상용 핵융합과 배터리 에너지 밀도 두 배에 도전', [1048576, 1.7e9]),
  stage('HAL6', 2041, '국가 규모 연구개발과 실험 장비 배분'),
  stage('HAL7', 2045, '궤도 산업을 위한 생산·발사 계획'),
  stage('HAL8', 2050, '태양광 발전과 행성 간 생산 협력'),
  stage('HAL9', 2056, '에필로그 · 우주 생성기'),
];
