import type { EnergyPoint } from '@/types/data';

// Source: L4 §3.3 Table "Detailed Level Analysis"
export const energyScaling: EnergyPoint[] = [
  {
    level: 'HAL0',
    hal0_count: 1,
    power_watts: 1400,
    ci68_watts: 200,
    citation_key: 'L4.T3.3.HAL0',
  },
  {
    level: 'HAL1',
    hal0_count: 32,
    power_watts: 40000,
    ci68_watts: 8000,
    citation_key: 'L4.T3.3.HAL1',
  },
  {
    level: 'HAL2',
    hal0_count: 128,
    power_watts: 170000,
    ci68_watts: 40000,
    citation_key: 'L4.T3.3.HAL2',
  },
  {
    level: 'HAL3',
    hal0_count: 1024,
    power_watts: 1500000,
    ci68_watts: 400000,
    citation_key: 'L4.T3.3.HAL3',
  },
  {
    level: 'HAL4',
    hal0_count: 16000,
    power_watts: 26000000,
    ci68_watts: 8000000,
    citation_key: 'L4.T3.3.HAL4',
  },
  {
    level: 'HAL5',
    hal0_count: 524000,
    power_watts: 900000000,
    ci68_watts: 300000000,
    citation_key: 'L4.T3.3.HAL5',
  },
  {
    level: 'HAL6',
    hal0_count: 34000000,
    power_watts: 63000000000,
    ci68_watts: 25000000000,
    citation_key: 'L4.T3.3.HAL6',
  },
  {
    level: 'HAL7',
    hal0_count: 4300000000,
    power_watts: 8500000000000,
    ci68_watts: 4000000000000,
    citation_key: 'L4.T3.3.HAL7',
  },
  {
    level: 'HAL8',
    hal0_count: 1100000000000,
    power_watts: 2300000000000000,
    ci68_watts: 1200000000000000,
    citation_key: 'L4.T3.3.HAL8',
  },
  {
    level: 'HAL9',
    hal0_count: 563000000000000,
    power_watts: 1200000000000000000,
    ci68_watts: 700000000000000000,
    citation_key: 'L4.T3.3.HAL9',
  },
];
