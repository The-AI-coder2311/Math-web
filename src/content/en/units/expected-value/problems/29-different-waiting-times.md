---
order: 29
difficulty: hard
lesson: 03-geometric-probability
choices: ["$\\frac{13}{32}$","$\\frac{7}{16}$","$\\frac{1}{2}$","$\\frac{19}{32}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "That is the chance that they miss each other."
  B: "That is the answer if both wait 15 minutes. Leo waits longer."
  C: "Draw the square. The two miss triangles have different sizes, so the answer isn’t a round one half."
  E: "That is the answer if both wait 30 minutes. Maya waits only 15."
verify: "toFraction(sum(range(0, 3999).map((i) => { const x = (i + 0.5) / 4000; return Math.min(1, x + 0.25) - Math.max(0, x - 0.5); })) / 4000)"
---

Maya and Leo each arrive at a café at a random time between noon and 1:00. Maya waits 15 minutes for Leo, and Leo waits 30 minutes for Maya. What is the probability that they meet?

## Hint

Let $x$ be Maya’s arrival and $y$ be Leo’s, in hours after noon. If Maya arrives first, Leo must come within $\frac{1}{4}$ hour. If Leo arrives first, Maya must come within $\frac{1}{2}$ hour.

## Hint 2

They miss when $y - x > \frac{1}{4}$ or $x - y > \frac{1}{2}$. Those are two corner triangles with legs $\frac{3}{4}$ and $\frac{1}{2}$.

## Solution

**Step 1.** The triangle where $y - x > \frac{1}{4}$ has legs $\frac{3}{4}$, so its area is $\frac{1}{2} \times \frac{3}{4} \times \frac{3}{4} = \frac{9}{32}$.

**Step 2.** The triangle where $x - y > \frac{1}{2}$ has legs $\frac{1}{2}$, so its area is $\frac{1}{8} = \frac{4}{32}$.

**Step 3.** The chance of meeting is $1 - \frac{9}{32} - \frac{4}{32} = \frac{19}{32}$.

**Answer: (D) $\frac{19}{32}$**
