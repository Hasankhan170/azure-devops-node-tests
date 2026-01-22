const { multiply } = require('./math');

test('multiply 2 * 3 = 6', () => {
  expect(multiply(2, 3)).toBe(6);
});
