---
order: 11
difficulty: easy
lesson: 02-ceva-and-menelaus
choices: ["$\\frac{1}{6}$", "$\\frac{1}{5}$", "$\\frac{2}{3}$", "$\\frac{3}{2}$", "6"]
answer: A
mistakes:
  B: "Ceva's Theorem multiplies the ratios. It doesn't add them."
  C: "That divides 2 by 3. All three ratios have to multiply to 1."
  D: "That divides 3 by 2. All three ratios have to multiply to 1."
  E: "That's $\\frac{EA}{CE}$. Turn it over."
verify: "toFraction(range(1, 600).map((k) => k / 60).find((r) => Math.abs(2 * 3 * r - 1) < 1e-9))"
---

In triangle $ABC$, points $D$, $E$ and $F$ are on sides $BC$, $CA$ and $AB$. Segments $AD$, $BE$ and $CF$ all pass through one point. If $\frac{AF}{FB} = 2$ and $\frac{BD}{DC} = 3$, what is $\frac{CE}{EA}$, in lowest terms?

## Hint

Use Ceva's Theorem.

## Hint 2

$2 \times 3 \times \frac{CE}{EA} = 1$.

## Solution

By Ceva's Theorem, $\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1$. So $6 \cdot \frac{CE}{EA} = 1$, and the ratio is $\frac{1}{6}$.

**Answer: (A) $\frac{1}{6}$**
