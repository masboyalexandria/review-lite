import { centsToDisplay, sumCents } from "./money.js";

const cases = [
  [centsToDisplay(1234), "USD 12.34"],
  [centsToDisplay(-50), "-USD 0.50"],
  [sumCents([100, 250, 50]), 400],
];
for (const [got, want] of cases) {
  if (got !== want) throw new Error(`expected ${want}, got ${got}`);
}
console.log("money.test.js: all cases passed");
