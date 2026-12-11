---
order: 9
difficulty: hard
lesson: 01-what-is-a-log
choices: ["45","48","49","50","51"]
answer: D
mistakes:
  A: "Check with log 2 ≈ 0.301: 15 ÷ 0.301 is about 49.8."
  B: "Check the division: 15 ÷ 0.301 is about 49.8."
  C: "$2^{49}$ is about $5.6 \\times 10^{14}$, still short of $10^{15}$."
  E: "$2^{50}$ already passes $10^{15}$, so 51 isn't the smallest."
verify: "range(1, 100).find((n) => 2n ** BigInt(n) > 10n ** 15n)"
---

What is the smallest positive integer $n$ such that $2^n > 10^{15}$? Use $\log 2 \approx 0.301$.

## Hint

Take the log of both sides: $n \log 2 > 15$.

## Hint 2

$n > \frac{15}{0.301}$, which is a little less than 50.

## Solution

**Step 1.** Taking logs, $n \log 2 > 15$, so $n > \frac{15}{0.301} \approx 49.8$.

**Step 2.** The smallest whole number that works is 50.

**Check without logs:** $2^{10} = 1024$, so $2^{50} = 1024^5$, which is a bit more than $1000^5 = 10^{15}$. And $2^{49}$ is half of that, which is less.

**Answer: (D) 50**
