---
order: 28
difficulty: hard
lesson: 03-law-of-sines-cosines
choices: ["$7$","$\\sqrt{89}$","$\\sqrt{109}$","$\\sqrt{129}$","$13$"]
answer: D
mistakes:
  A: "That is the shorter diagonal, across from the 60° angle."
  B: "That ignores the angle. The longer diagonal is across from the 120° angle."
  C: "Check the middle term: 2 × 5 × 8 × 1/2 = 40, which adds."
  E: "That is 5 + 8. A diagonal is shorter than the two sides together."
verify: "((t) => { const hits = [[\"7\", 7], [\"\\\\sqrt{89}\", Math.sqrt(89)], [\"\\\\sqrt{109}\", Math.sqrt(109)], [\"\\\\sqrt{129}\", Math.sqrt(129)], [\"13\", 13]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(8 + 5 * Math.cos(60 * Math.PI / 180), 5 * Math.sin(60 * Math.PI / 180)))"
---

A parallelogram has sides 5 and 8 and an angle of $60°$. How long is its longer diagonal?

## Hint

Neighboring angles of a parallelogram add to $180°$, so the other angle is $120°$.

## Hint 2

The longer diagonal is across from the $120°$ angle in a triangle with sides 5 and 8.

## Solution

**Step 1.** The longer diagonal faces the $120°$ angle: $d^2 = 25 + 64 - 2 \times 5 \times 8 \times \left(-\frac{1}{2}\right) = 89 + 40 = 129$.

**Step 2.** So $d = \sqrt{129}$. (The shorter one is $\sqrt{89 - 40} = 7$.)

**Answer: (D) $\sqrt{129}$**
