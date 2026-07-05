import { cal } from "./cals.js";

test('cal sum', () => {
  expect(cal.sum(1, 2)).toBe(3);
});

test('cal sub', () => {
  expect(cal.sub(2, 1)).toBe(1);
});

test('cal mu1', () => {
  expect(cal.mul(1, 2)).toBe(2);
});

test('cal div', () => {
  expect(cal.div(1, 2)).toBeCloseTo(0.5);
});