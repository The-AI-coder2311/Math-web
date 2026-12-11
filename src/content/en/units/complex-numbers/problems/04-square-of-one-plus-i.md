---
order: 4
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$0$","$2$","$1 + 2i$","$2 + 2i$","$2i$"]
answer: E
mistakes:
  A: "Only the 1 and the i² cancel. The middle term, 2i, stays."
  B: "That treats $i^2$ as $+1$."
  C: "You forgot to replace $i^2$ with $-1$, which cancels the 1."
  D: "That doubles 1 + i. Squaring multiplies it by itself."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[1, 1], [1, 1]]))"
---

What is $(1 + i)^2$?

## Hint

$(a + b)^2 = a^2 + 2ab + b^2$.

## Hint 2

$1 + 2i + i^2$.

## Solution

**Step 1.** $(1 + i)^2 = 1 + 2i + i^2$.

**Step 2.** $1 + i^2 = 0$, so the result is $2i$.

**Answer: (E) $2i$**
