import assert from 'node:assert/strict';
import test from 'node:test';
import { clusterMilestones } from '../src/data/cluster-milestones';
import { initialScenario, projectScenario } from '../src/data/scenario-model';

test('milestones preserve the power units and level counts used by the story', () => {
  assert.equal(clusterMilestones.length, 14);
  const power = (level: string) => clusterMilestones.find(m => m.hal_level === level)?.power_watts;
  assert.equal(power('HAL2.5')! * 24 * 30 / 1e6, 252); // MWh
  assert.equal(power('HAL5'), 900e6);
  assert.equal(power('HAL7'), 8.5e12);
  assert.equal(power('HAL8'), 2.3e15);
  assert.equal(power('HAL9'), 1.2e18);
});

test('power and chips grow in parallel, and the later one limits readiness', () => {
  const baseline = projectScenario(initialScenario).stages[1];
  assert.equal(baseline.readyYear.toFixed(1), '2062.1');
  assert.equal(baseline.readyYear, baseline.powerYear);
  const delayed = projectScenario({ ...initialScenario, needsFusion: true }).stages[1];
  assert.equal(delayed.powerYear, baseline.powerYear + 5);
  assert.equal(delayed.fabYear, baseline.fabYear);
  const slowFab = projectScenario({ ...initialScenario, fabMonths: 24 }).stages[1];
  assert.equal(slowFab.readyYear, slowFab.fabYear);
  assert.ok(slowFab.readyYear > baseline.readyYear);
});

test('solved doubling thresholds reproduce both scenario dates', () => {
  projectScenario(initialScenario).stages.forEach((row, index) => {
    const { readyYear } = projectScenario({
      ...initialScenario,
      powerMonths: row.maxPowerMonths,
      fabMonths: row.maxFabMonths,
    }).stages[index];
    assert.ok(Math.abs(readyYear - row.stage.year) < 1e-8);
  });
});

test('review time limits approvals independently of resource growth', () => {
  const baseline = projectScenario(initialScenario);
  const instant = projectScenario({ ...initialScenario, reviewMinutes: 0 });
  assert.equal(baseline.loopsPerDay, 240);
  assert.equal(baseline.approvedPerDay, 21);
  assert.equal(instant.approvedPerDay, baseline.loopsPerDay);
  assert.deepEqual(instant.stages, baseline.stages);
});
