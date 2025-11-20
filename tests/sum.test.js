const sum = (a, b) => a + b;

test("додаємо 2 + 3 = 5", () => {
  expect(sum(2, 3)).toBe(5);
});
