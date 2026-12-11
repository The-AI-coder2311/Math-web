---
order: 2
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$-5$","$5$","$4 + 9i$","$4 - 9i$","$13$"]
answer: E
mistakes:
  A: "That uses $i^2 = +1$. Since $i^2 = -1$, the term $-9i^2$ is $+9$."
  B: "Check the sign of the last term: −(3i)(3i) = −9i² = +9."
  C: "That squares each part separately. Expand the product: the middle terms cancel."
  D: "The middle terms, +6i and −6i, cancel. The answer is a real number."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[2, 3], [2, -3]]))"
---

What is $(2 + 3i)(2 - 3i)$?

## Hint

This is a difference of squares.

## Hint 2

$(2 + 3i)(2 - 3i) = 4 - 9i^2$.

## Solution

**Step 1.** $(2 + 3i)(2 - 3i) = 4 - (3i)^2 = 4 - 9i^2$.

**Step 2.** Since $i^2 = -1$, that is $4 + 9 = 13$.

**Answer: (E) $13$**
