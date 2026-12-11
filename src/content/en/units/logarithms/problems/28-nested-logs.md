---
order: 28
difficulty: hard
lesson: 03-log-equations
choices: ["4","12","16","48","64"]
answer: E
mistakes:
  A: "Peel the logs from the outside in. The innermost one must equal 3, not 1."
  B: "Each log turns into a power. Multiplying 4 × 3 skips that step."
  C: "That makes log₄ x = 2. Work outward: the middle log must be 1, so log₄ x = 3."
  D: "That is 16 × 3. The last step is x = 4³."
verify: "range(2, 300).find((x) => Math.abs(Math.log2(Math.log(Math.log(x) / Math.log(4)) / Math.log(3))) < 1e-9)"
---

Solve $\log_2\big(\log_3(\log_4 x)\big) = 0$.

## Hint

Peel off one log at a time, starting from the outside.

## Hint 2

$\log_2(\text{something}) = 0$ means the something is 1. So $\log_3(\log_4 x) = 1$.

## Solution

**Step 1.** $\log_2(\dots) = 0$ means $\log_3(\log_4 x) = 2^0 = 1$.

**Step 2.** That means $\log_4 x = 3^1 = 3$.

**Step 3.** So $x = 4^3 = 64$.

**Answer: (E) 64**
