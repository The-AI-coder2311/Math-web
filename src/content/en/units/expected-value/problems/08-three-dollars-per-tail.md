---
order: 8
difficulty: medium
lesson: 01-expected-value-tools
choices: ["1","$\\frac{3}{2}$","2","3","6"]
answer: D
mistakes:
  A: "That is the expected number of tails. Each tail pays $3."
  B: "You may have used one half for the expected number of tails. It is 1."
  C: "That is the expected number of flips, including the heads. Only tails pay."
  E: "That pays $3 for every flip, including the final heads. Only tails pay."
verify: "Math.round(sum(range(0, 300).map((k) => 3 * k * 0.5 ** (k + 1))))"
---

You flip a fair coin until it lands heads. You win \$3 for each tails you flip before that. What is the fair price to play, in dollars?

## Hint

The fair price equals the expected prize. How many tails do you expect?

## Hint 2

You expect 2 flips in all, and the last one is heads.

## Solution

**Step 1.** The expected number of flips is $\frac{1}{p} = 2$, and exactly one of them is heads, so you expect $2 - 1 = 1$ tails.

**Step 2.** The expected prize is $3 \times 1 = 3$ dollars, so the fair price is \$3.

**Answer: (D) 3**
