import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast } from '../src/measure/color.js';
import { visibleOn } from '../src/measure/nearest-tone.js';

test('an accent that can be seen stays exactly as it is', () => {
  assert.equal(visibleOn('#0A6F95', '#FFFFFF'), '#0A6F95');
  assert.equal(visibleOn('#FF5A3C', '#070506'), '#FF5A3C');
});

test('a pale accent gets its closest tone that can be seen', () => {
  for (const [accent, paper] of [
    ['#FFFC00', '#FFFFFF'],
    ['#9BE8D0', '#FFFFFF'],
    ['#FF5A3C', '#F3ECE4'],
    ['#3A1010', '#121212'],
  ]) {
    assert.ok(contrast(visibleOn(accent, paper), paper) >= 3, accent);
  }
});
