---
order: 5
difficulty: medium
lesson: 01-expected-value-tools
choices: ["4","6","7","8","$\\frac{25}{3}$"]
answer: E
mistakes:
  A: "That is the fewest packs you could need, if every pack were new. The question asks for the average."
  B: "Check the stages. Each stage waits $\\frac{4}{k}$ packs when $k$ stickers are still missing."
  C: "Add the four stages carefully: 1, then 4/3, then 2, then 4."
  D: "Close, but the second stage waits $\\frac{4}{3}$ packs, not 1."
verify: "toFraction(sum(range(1, 4).map((k) => 4 / k)))"
---

Each pack of cards holds one of 4 stickers, each equally likely. How many packs do you expect to open to collect all 4 stickers?

## Hint

Split the wait into stages: the wait for a new sticker when you have 0, 1, 2 and 3 of them.

## Hint 2

When $k$ stickers are still missing, a new one comes with chance $\frac{k}{4}$, so that stage takes $\frac{4}{k}$ packs on average.

## Solution

**Step 1.** Add the four stages:

$$\frac{4}{4} + \frac{4}{3} + \frac{4}{2} + \frac{4}{1} = 1 + \frac{4}{3} + 2 + 4 = \frac{25}{3}$$

**Step 2.** Linearity lets us add the stage averages even though the stages have different lengths. The answer is about 8.3 packs.

**Answer: (E) $\frac{25}{3}$**
