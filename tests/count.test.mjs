import { test } from 'node:test';
import assert from 'node:assert/strict';
import { count } from '../src/count.mjs';
test('only open tasks', () => {
  assert.equal(count([{done: false}, {done: true}]), 1);
});
test('empty board', () => assert.equal(count([]), 0));
