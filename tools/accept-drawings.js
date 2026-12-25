// Accepts every drawing as it is now, after you looked at the change: npm run accept-drawings
import { spawnSync } from 'node:child_process';

const tests = ['packages/draw/test/drawings.test.js', 'packages/terzicon/test/catalog.test.js'];
const env = { ...process.env, ACCEPT: '1' };
process.exitCode = spawnSync(process.execPath, ['--test', ...tests], {
  stdio: 'inherit',
  env,
}).status;
