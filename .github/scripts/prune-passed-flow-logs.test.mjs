import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'prune-passed-flow-logs.sh');

const writeFile = (path, contents) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
};

const testcase = (name, status) =>
  `<testcase id="${name}" name="${name}" status="${status}">${
    status === 'SUCCESS' ? '' : '<failure>boom</failure>'
  }</testcase>`;

const report = (...testcases) =>
  `<?xml version='1.0' encoding='UTF-8'?>\n<testsuites>\n<testsuite name="Test Suite">\n${testcases.join('\n')}\n</testsuite>\n</testsuites>\n`;

const prune = (layout, reportXml) => {
  const workDir = mkdtempSync(join(tmpdir(), 'prune-flow-logs-'));
  for (const [path, contents] of Object.entries(layout)) {
    writeFile(join(workDir, 'logs', path), contents);
  }
  if (reportXml !== undefined) {
    writeFile(join(workDir, 'report.xml'), reportXml);
  }
  const result = spawnSync('bash', [SCRIPT, 'logs', 'report.xml'], {
    cwd: workDir,
    encoding: 'utf8',
  });
  const kept = path => existsSync(join(workDir, 'logs', path));
  return { result, kept };
};

const suiteLayout = {
  '1 - Passing Flow/logs/device-logcat.txt': 'noise\n',
  '1 - Passing Flow/screenshots/a.png': 'png',
  '2 - Failing Flow/logs/device-logcat.txt': 'noise\n',
  'maestro.log': 'suite log\n',
  'recipedia-app-logs.txt': 'app log\n',
  'app-logs/launch-01-pid1.txt': 'launch\n',
};

test('deletes the logs of passed flows and keeps those of failed flows', () => {
  const { result, kept } = prune(
    suiteLayout,
    report(testcase('1 - Passing Flow', 'SUCCESS'), testcase('2 - Failing Flow', 'ERROR'))
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(!kept('1 - Passing Flow'));
  assert.ok(kept('2 - Failing Flow/logs/device-logcat.txt'));
  assert.ok(kept('maestro.log'));
  assert.ok(kept('recipedia-app-logs.txt'));
  assert.ok(kept('app-logs/launch-01-pid1.txt'));
});

test('keeps a passed flow that needed a retry', () => {
  const { result, kept } = prune(
    {
      '1 - Flaky Flow/logs/maestro.log':
        '15:38:09.915 [ INFO] maestro.cli.runner.CliConsoleListener.onCommandStart: Retry 2 times RUNNING\n' +
        '15:38:59.491 [ERROR] maestro.orchestra.Orchestra.retryCommand: Attempt 1 failed for retry command\n',
      '1 - Flaky Flow/logs/device-logcat.txt': 'noise\n',
      '2 - Clean Flow/logs/maestro.log':
        '15:38:09.915 [ INFO] maestro.cli.runner.CliConsoleListener.onCommandStart: Retry 2 times RUNNING\n',
    },
    report(testcase('1 - Flaky Flow', 'SUCCESS'), testcase('2 - Clean Flow', 'SUCCESS'))
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(kept('1 - Flaky Flow/logs/device-logcat.txt'));
  assert.ok(!kept('2 - Clean Flow'));
});

for (const [description, reportXml] of [
  ['is missing', undefined],
  ['lists no flow', report()],
]) {
  test(`keeps everything when the report ${description}`, () => {
    const { result, kept } = prune(suiteLayout, reportXml);

    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.ok(kept('1 - Passing Flow/screenshots/a.png'));
    assert.ok(kept('app-logs/launch-01-pid1.txt'));
  });
}

test('matches flow names containing XML-escaped characters', () => {
  const { result, kept } = prune(
    {
      '1 - Salt & Pepper "Quoted" Flow/maestro.log': 'log\n',
      '2 - Failing Flow/maestro.log': 'log\n',
    },
    report(
      testcase('1 - Salt &amp; Pepper &quot;Quoted&quot; Flow', 'SUCCESS'),
      testcase('2 - Failing Flow', 'ERROR')
    )
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(!kept('1 - Salt & Pepper "Quoted" Flow'));
  assert.ok(kept('2 - Failing Flow/maestro.log'));
});

test('ignores a passed flow name that would escape the log directory', () => {
  const { result, kept } = prune(
    { '1 - Failing Flow/maestro.log': 'log\n' },
    report(testcase('..', 'SUCCESS'), testcase('1 - Failing Flow', 'ERROR'))
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(kept('1 - Failing Flow/maestro.log'));
});

test('keeps the logs of a passed flow rerun outside the main report', () => {
  const { result, kept } = prune(
    {
      '1 - Flaky Flow/maestro.log': 'first attempt\n',
      'rerun-1_flaky/maestro.log': 'rerun\n',
    },
    report(testcase('1 - Flaky Flow', 'ERROR'))
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(kept('1 - Flaky Flow/maestro.log'));
  assert.ok(kept('rerun-1_flaky/maestro.log'));
});

test('matches a passed flow whose name contains a slash, written by Maestro as an underscore', () => {
  const { result, kept } = prune(
    {
      '1 - Search Bar Open_Close Flow/maestro.log': 'log\n',
      '2 - Failing Flow/maestro.log': 'log\n',
    },
    report(
      testcase('1 - Search Bar Open/Close Flow', 'SUCCESS'),
      testcase('2 - Failing Flow', 'ERROR')
    )
  );

  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.ok(!kept('1 - Search Bar Open_Close Flow'));
  assert.ok(kept('2 - Failing Flow/maestro.log'));
});
