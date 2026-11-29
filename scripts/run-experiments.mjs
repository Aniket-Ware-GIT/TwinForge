import { writeFile } from 'node:fs/promises';
import { runExperiment } from '../src/simulation/engine.ts';

const scenarios = ['normal', 'fault-no-control', 'fault-control', 'preventive'];
const seeds = [17, 42, 81];
const rows = scenarios.flatMap(scenario => seeds.map(seed => runExperiment(seed, scenario, 300)));
const keys = Object.keys(rows[0]);
const csv = [keys.join(','), ...rows.map(row => keys.map(key => row[key]).join(','))].join('\n') + '\n';
await writeFile(new URL('../results/experiment-results.csv', import.meta.url), csv);
for (const scenario of scenarios) {
  const runs = rows.filter(row => row.scenario === scenario);
  const mean = key => (runs.reduce((sum, row) => sum + row[key], 0) / runs.length).toFixed(2);
  console.log(`${scenario}: completed=${mean('completed')}, rejects=${mean('rejected')}, downtime_s=${mean('downtime_s')}, max_temp_C=${mean('max_temperature_C')}, energy_kWh=${mean('energy_kWh')}, maintenance=${mean('maintenance_events')}`);
}
