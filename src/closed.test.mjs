import { test, expect } from 'vitest';
import { count } from './count.mjs';
test('all closed', () => expect(count([{done:true}])).toBe(0));
