import type { SourceEntry } from '@/types/data';

const PERMALINK_BASE = 'https://github.com/labforadvancedstudy/paper/blob/ee2173f1ce815a59964ec2205c9e5fd665b533e4/HAL/';

export const sources: SourceEntry[] = [
  {
    key: 'L1',
    title: 'Hierarchical Abstraction is All You Need: Continual AI Consciousness through Sleep-Wake Cycles',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'L1_Hierarchical_Abstraction_All_You_Need_v2.md',
    permalink: PERMALINK_BASE + 'L1_Hierarchical_Abstraction_All_You_Need_v2.md',
  },
  {
    key: 'L3A',
    title: 'A Backpropagation Approach to Multi-Level AI Orchestration: Agent-Neural Isomorphism',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'L3_A_Backpropagation_Multi_Level_AI_v2.md',
    permalink: PERMALINK_BASE + 'L3_A_Backpropagation_Multi_Level_AI_v2.md',
  },
  {
    key: 'L3B',
    title: 'Cognitive Load Distribution Through Hierarchical Abstraction: 7±2 Rule',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'L3_B_Cognitive_Load_Distribution_v2.md',
    permalink: PERMALINK_BASE + 'L3_B_Cognitive_Load_Distribution_v2.md',
  },
  {
    key: 'L4',
    title: 'Road to HAL9: Energy-Intelligence Scaling Laws with Uncertainty Quantification',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'L4_Road_to_HAL9_v2.md',
    permalink: PERMALINK_BASE + 'L4_Road_to_HAL9_v2.md',
  },
  {
    key: 'L5',
    title: 'Hierarchical Abstraction is Emergence: A Field-Theoretic Framework',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'L5_Hierarchical_Abstraction_Is_Emergence_v2.md',
    permalink: PERMALINK_BASE + 'L5_Hierarchical_Abstraction_Is_Emergence_v2.md',
  },
  {
    key: 'ROADMAP',
    title: 'HAL Implementation Roadmap 2025-2028',
    authors: 'Jihyuk Im, Claude Opus 4',
    file: 'HAL_Implementation_Roadmap_2025_2028.md',
    permalink: PERMALINK_BASE + 'HAL_Implementation_Roadmap_2025_2028.md',
  },
];

export const references = [
  {key: 'IAU', title: '국제천문연맹 · 태양 광도와 일사량, 2015 결의 B3', permalink:'https://www.iau.org/static/resolutions/IAU2015_English.pdf#page=7'},
  {key: 'Moon', title: 'NASA · 빛이 달에서 지구까지 오는 시간', permalink:'https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/'},
  {key: 'Mars', title: 'NASA · 화성 임무의 통신 지연과 단절', permalink:'https://ntrs.nasa.gov/citations/20220013418'},
  {key: '2hal9', title: '2hal9 · 자기 조직화 측정표', permalink:'https://github.com/2lab-ai/2hal9#readme'},
  {key: 'Sleep', title: '수면·각성 실험 · 구현 및 측정 현황', permalink:'https://github.com/labforadvancedstudy/hal-sleep-wake#readme'},
  {key: 'Energy', title: '전력 모형 재현 코드 · 공개 현황', permalink:'https://github.com/labforadvancedstudy/hal9-energy-scaling#readme'},
  {key: 'Inputs', title: '도표 입력값 · 연도별 시나리오', permalink:'https://github.com/2lab-ai/cosmic-generator-at-2050/blob/main/src/data/bottlenecks.ts'},
  {key: 'History', title: '역사적 사건을 고른 기준 연대', permalink:'https://github.com/2lab-ai/cosmic-generator-at-2050/blob/main/src/data/ha-timeline.ts'},
  {key: 'Sizes', title: '중간 단계의 전력과 장비 수', permalink:'https://github.com/2lab-ai/cosmic-generator-at-2050/blob/main/src/data/cluster-milestones.ts'},
];
