import type { BottleneckPoint } from '@/types/data';
import { clusterMilestones } from './cluster-milestones';

// Scenario inputs only. Power is shared with the selected milestone.
function assumption(year: number, autonomy: number, hours: number): BottleneckPoint {
  const stage = clusterMilestones.find(row => row.year === year);
  if (!stage) throw new Error('Missing milestone ' + year);
  return {
    year,
    energy_tw: stage.power_watts / 1e12,
    chip_fab_self_replicating: autonomy,
    self_improvement_loop_hours: hours,
    citation_key: 'bottleneck.' + year,
    label: 'extrapolation',
  };
}

export const bottlenecks = [
  assumption(2026, 0.0, 2160),
  assumption(2028, 0.01, 720),
  assumption(2030, 0.05, 168),
  assumption(2032, 0.12, 72),
  assumption(2034, 0.2, 48),
  assumption(2036, 0.3, 24),
  assumption(2038, 0.45, 12),
  assumption(2041, 0.65, 6),
  assumption(2045, 0.9, 1),
  assumption(2050, 0.97, 0.1),
  assumption(2056, 1.0, 0.01),
];
