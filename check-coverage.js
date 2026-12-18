const { total } = require('./coverage/coverage-summary.json');
const limits = require('./jest.config').coverageThreshold.global;
for (const [key, minimum] of Object.entries(limits)) {
  const result = total[key].pct;
  console.log(key, result + '%');
  if (!Number.isFinite(result) || result < minimum) process.exitCode = 1;
}
