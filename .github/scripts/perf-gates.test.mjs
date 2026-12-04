import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { averageFps, toBenchmark } from './flashlight-benchmark.mjs';
import {
  findRegressions,
  lowerBoundDurationDiffMs,
  lowerBoundRelativeDurationDiff,
} from './check-reassure-regression.mjs';
import { measureBundleBytes } from './check-bundle-size.mjs';

test('averageFps pools fps across iterations and measures', () => {
  const testCase = {
    status: 'SUCCESS',
    iterations: [{ measures: [{ fps: 60 }, { fps: 50 }] }, { measures: [{ fps: 40 }] }],
  };
  assert.equal(averageFps(testCase), 50);
});

test('averageFps ignores measures without an fps sample', () => {
  const testCase = { status: 'SUCCESS', iterations: [{ measures: [{ fps: 60 }, { cpu: {} }] }] };
  assert.equal(averageFps(testCase), 60);
});

test('averageFps returns null for a failed run', () => {
  assert.equal(averageFps({ status: 'FAILURE', iterations: [{ measures: [{ fps: 60 }] }] }), null);
});

test('averageFps returns null when no fps samples exist', () => {
  assert.equal(averageFps({ status: 'SUCCESS', iterations: [{ measures: [{ cpu: {} }] }] }), null);
});

const tightRegression = {
  name: 'tight',
  relativeDurationDiff: 0.2,
  baseline: { meanDuration: 100, stdevDuration: 2, runs: 10 },
  current: { meanDuration: 120, stdevDuration: 2, runs: 10 },
};

const noisyBlip = {
  name: 'noisy',
  relativeDurationDiff: 0.171,
  baseline: { meanDuration: 61.9, stdevDuration: 11, runs: 10 },
  current: { meanDuration: 72.5, stdevDuration: 11, runs: 10 },
};

test('findRegressions flags duration over threshold via point-estimate fallback', () => {
  const { durationRegressions } = findRegressions([{ name: 'a', relativeDurationDiff: 0.2 }], 15);
  assert.equal(durationRegressions.length, 1);
});

test('findRegressions ignores duration under threshold via point-estimate fallback', () => {
  const { durationRegressions } = findRegressions([{ name: 'a', relativeDurationDiff: 0.1 }], 15);
  assert.equal(durationRegressions.length, 0);
});

test('findRegressions fails a tightly-measured regression above the CI lower bound', () => {
  const { durationRegressions } = findRegressions([tightRegression], 15);
  assert.equal(durationRegressions.length, 1);
});

test('findRegressions passes a noisy blip whose point estimate exceeds the threshold', () => {
  const { durationRegressions } = findRegressions([noisyBlip], 15);
  assert.equal(durationRegressions.length, 0);
});

test('findRegressions passes a tightly-measured regression smaller than one frame', () => {
  const subFrameRegression = {
    name: 'sub-frame',
    relativeDurationDiff: 0.5,
    baseline: { meanDuration: 4, stdevDuration: 0.1, runs: 10 },
    current: { meanDuration: 6, stdevDuration: 0.1, runs: 10 },
  };
  const { durationRegressions } = findRegressions([subFrameRegression], 15);
  assert.equal(durationRegressions.length, 0);
});

test('findRegressions passes a regression over one frame but under the relative threshold', () => {
  const slowButUnderThreshold = {
    name: 'slow-under-threshold',
    relativeDurationDiff: 0.08,
    baseline: { meanDuration: 500, stdevDuration: 2, runs: 10 },
    current: { meanDuration: 540, stdevDuration: 2, runs: 10 },
  };
  const { durationRegressions } = findRegressions([slowButUnderThreshold], 15);
  assert.equal(durationRegressions.length, 0);
});

test('findRegressions fails a regression just over one frame and over the relative threshold', () => {
  const justOverOneFrame = {
    name: 'just-over-frame',
    relativeDurationDiff: 0.18,
    baseline: { meanDuration: 100, stdevDuration: 0.1, runs: 10 },
    current: { meanDuration: 118, stdevDuration: 0.1, runs: 10 },
  };
  const { durationRegressions } = findRegressions([justOverOneFrame], 15);
  assert.equal(durationRegressions.length, 1);
});

test('findRegressions applies the frame floor to the raw mean diff when stdev is missing', () => {
  const subFrameWithoutStdev = {
    name: 'sub-frame-no-stdev',
    relativeDurationDiff: 0.25,
    baseline: { meanDuration: 4 },
    current: { meanDuration: 5 },
  };
  const { durationRegressions } = findRegressions([subFrameWithoutStdev], 15);
  assert.equal(durationRegressions.length, 0);
});

test('lowerBoundDurationDiffMs discounts measurement noise from the absolute diff', () => {
  const lowerBoundMs = lowerBoundDurationDiffMs(tightRegression);
  assert.ok(lowerBoundMs < 20);
  assert.ok(lowerBoundMs > 18);
});

test('lowerBoundDurationDiffMs returns null when per-run stats are missing', () => {
  assert.equal(lowerBoundDurationDiffMs({ name: 'a', relativeDurationDiff: 0.2 }), null);
});

test('findRegressions flags any positive render-count growth', () => {
  const { countRegressions } = findRegressions([{ name: 'a', relativeCountDiff: 0.01 }], 15);
  assert.equal(countRegressions.length, 1);
});

test('findRegressions flags a render-count growth when both sides are deterministic', () => {
  const { countRegressions } = findRegressions([
    {
      name: 'a',
      relativeCountDiff: 0.5,
      baseline: { meanCount: 2, stdevCount: 0 },
      current: { meanCount: 3, stdevCount: 0 },
    },
  ]);
  assert.equal(countRegressions.length, 1);
});

test('findRegressions ignores a render-count growth when the current side varies between runs', () => {
  const { countRegressions } = findRegressions([
    {
      name: 'a',
      relativeCountDiff: 0.13,
      baseline: { meanCount: 2, stdevCount: 0 },
      current: { meanCount: 2.26, stdevCount: 0.44 },
    },
  ]);
  assert.equal(countRegressions.length, 0);
});

test('findRegressions ignores a render-count growth when the baseline side varies between runs', () => {
  const { countRegressions } = findRegressions([
    {
      name: 'a',
      relativeCountDiff: 0.1,
      baseline: { meanCount: 2.5, stdevCount: 0.5 },
      current: { meanCount: 3, stdevCount: 0 },
    },
  ]);
  assert.equal(countRegressions.length, 0);
});

test('findRegressions passes a clean entry', () => {
  const { durationRegressions, countRegressions } = findRegressions(
    [{ name: 'a', relativeDurationDiff: 0.05, relativeCountDiff: 0 }],
    15
  );
  assert.equal(durationRegressions.length + countRegressions.length, 0);
});

test('lowerBoundRelativeDurationDiff discounts noise below the point estimate', () => {
  const lower = lowerBoundRelativeDurationDiff(noisyBlip);
  assert.ok(lower < noisyBlip.relativeDurationDiff);
  assert.ok(lower * 100 < 15);
});

test('lowerBoundRelativeDurationDiff falls back to the point estimate without per-run stats', () => {
  assert.equal(lowerBoundRelativeDurationDiff({ relativeDurationDiff: 0.2 }), 0.2);
});

test('lowerBoundRelativeDurationDiff falls back when current lacks a mean duration', () => {
  const entry = {
    relativeDurationDiff: 0.2,
    baseline: { meanDuration: 100, stdevDuration: 2, runs: 10 },
    current: { stdevDuration: 2, runs: 10 },
  };
  assert.equal(lowerBoundRelativeDurationDiff(entry), 0.2);
});

test('lowerBoundRelativeDurationDiff equals the point estimate at zero variance', () => {
  const entry = {
    relativeDurationDiff: 0.2,
    baseline: { meanDuration: 100, stdevDuration: 0, runs: 10 },
    current: { meanDuration: 120, stdevDuration: 0, runs: 10 },
  };
  assert.equal(lowerBoundRelativeDurationDiff(entry), 0.2);
});

test('measureBundleBytes sums js and hbc files recursively', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bundle-'));
  mkdirSync(join(dir, 'nested'));
  writeFileSync(join(dir, 'a.js'), 'x'.repeat(100));
  writeFileSync(join(dir, 'nested', 'b.hbc'), 'y'.repeat(50));
  writeFileSync(join(dir, 'c.txt'), 'z'.repeat(1000));
  assert.equal(measureBundleBytes(dir), 150);
});

test('toBenchmark emits one entry per screen with a numeric value', () => {
  const entries = toBenchmark(
    new Map([
      ['01_app_start', 12000],
      ['00_seed', 72000],
    ]),
    'ms'
  );
  assert.deepEqual(entries, [
    { name: '01_app_start', unit: 'ms', value: 12000 },
    { name: '00_seed', unit: 'ms', value: 72000 },
  ]);
});

test('toBenchmark omits screens whose metric is null', () => {
  const entries = toBenchmark(
    new Map([
      ['02_home', 44.5],
      ['00_seed', null],
    ]),
    'fps'
  );
  assert.deepEqual(entries, [{ name: '02_home', unit: 'fps', value: 44.5 }]);
});
