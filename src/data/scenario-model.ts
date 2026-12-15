import { clusterMilestones } from './cluster-milestones';

export const initialScenario = {
  powerMonths: 12,
  fabMonths: 8,
  needsFusion: false,
  fusionYear: 2050,
  beta: 0.73,
  loopMinutes: 6,
  reviewMinutes: 60,
};

export type Scenario = typeof initialScenario;

function milestone(level: string) {
  const stage = clusterMilestones.find((row) => row.hal_level === level);
  if (!stage) throw new Error(`Missing milestone ${level}`);
  return stage;
}

export const base = milestone('HAL7');
const targets = [milestone('HAL8'), milestone('HAL9')];

// Model installed stocks, not annual chip or energy production. The two stocks
// expand in parallel. Optional fusion delays only growth in available power.
export function projectScenario(s: Scenario) {
  const powerStart = s.needsFusion ? Math.max(base.year, s.fusionYear) : base.year;
  const stages = targets.map((stage) => {
    const powerSteps = Math.log2(stage.power_watts / base.power_watts);
    const fabSteps = Math.log2(stage.cluster_count / base.cluster_count);
    const powerYear = powerStart + (powerSteps * s.powerMonths) / 12;
    const fabYear = base.year + (fabSteps * s.fabMonths) / 12;
    return {
      stage,
      powerYear,
      fabYear,
      readyYear: Math.max(powerYear, fabYear),
      maxPowerMonths: Math.max(0, 12 * (stage.year - powerStart) / powerSteps),
      maxFabMonths: 12 * (stage.year - base.year) / fabSteps,
      relativeIndex: (stage.power_watts / base.power_watts) ** s.beta,
    };
  });
  return {
    stages,
    loopsPerDay: Math.floor(1440 / s.loopMinutes),
    approvedPerDay: Math.floor(1440 / (s.loopMinutes + s.reviewMinutes)),
  };
}
