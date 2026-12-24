---
title: "The Log Rules"
summary: Combine, split, and change the base of logarithms using the product, quotient, power and change-of-base rules, and collapse long chains of logs.
minutes: 14
---

What is $\log_6 4 + \log_6 9$? Neither log is a nice number on its own. But add them, and the answer is exactly 2. The reason is that logs turn multiplication into addition, which is the reason logs were invented. Before calculators, people multiplied huge numbers by looking up their logs, adding, and converting back.

> **The big idea:** Because a log is an exponent, the exponent rules become log rules. The log of a product is the sum of the logs. The log of a quotient is the difference. The log of a power is the power times the log. And any log can be rewritten in any base: $\log_b x = \frac{\log x}{\log b}$.

## Why the rules work

Let $\log_b M = m$ and $\log_b N = n$, so $M = b^m$ and $N = b^n$. Then

$$MN = b^m \cdot b^n = b^{m + n}$$

so $\log_b(MN) = m + n = \log_b M + \log_b N$. The quotient rule comes from $\frac{b^m}{b^n} = b^{m - n}$, and the power rule from $(b^m)^k = b^{mk}$.

The change-of-base rule comes from the same idea. Let $y = \log_b M$, so $b^y = M$. Take the base-$c$ log of both sides and use the power rule: $y \log_c b = \log_c M$. Divide by $\log_c b$, and $y = \frac{\log_c M}{\log_c b}$. So any base can be traded for any other, and in practice you pick whichever base makes the numbers nicest.

Here are the four rules in one place:

| Rule | In symbols |
|---|---|
| Product | $\log_b(MN) = \log_b M + \log_b N$ |
| Quotient | $\log_b \frac{M}{N} = \log_b M - \log_b N$ |
| Power | $\log_b(M^k) = k \log_b M$ |
| Change of base | $\log_b M = \frac{\log_c M}{\log_c b}$ for any base $c$ |

## Example 1: Combine first, then evaluate

Find $\log_6 4 + \log_6 9$.

**Use the product rule:** $\log_6 4 + \log_6 9 = \log_6 36$.

**Evaluate:** $6^2 = 36$, so the answer is 2.

**The habit:** when separate logs look ugly, combine them. When one log looks ugly, try splitting it. Both moves are the same rule read in opposite directions, so practice seeing each one both ways: $\log_6 36$ can be split into $\log_6 4 + \log_6 9$, and that sum can be combined back into $\log_6 36$.

Find $\log_3 54 - \log_3 2$.

<details class="check"><summary>Show the answer</summary>

The quotient rule gives $\log_3 \frac{54}{2} = \log_3 27 = 3$.

</details>

![Two bars whose lengths are the logs of two numbers, placed end to end above one bar for the log of their product.](/diagrams/logarithms/slide-rule)

## Example 2: Bring the power down

Find $\log_2 \left(8^5\right)$.

**Power rule:** $\log_2 (8^5) = 5 \log_2 8 = 5 \times 3 = 15$.

**Check another way:** $8^5 = (2^3)^5 = 2^{15}$, and $\log_2 2^{15} = 15$.

The power rule also works with fractions and negatives. Since a square root is the $\frac{1}{2}$ power, $\log_2 \sqrt{8} = \frac{1}{2} \times 3 = \frac{3}{2}$. And since $\frac{1}{x}$ is $x^{-1}$, the log of a reciprocal is the opposite of the log: $\log_2 \frac{1}{8} = -3$.

## Example 3: Change of base

Find $\log_8 32$.

**Switch to base 2,** since both numbers are powers of 2:

$$\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}$$

**A useful special case:** swapping the base and the number flips the log upside down, because $\log_b a = \frac{\log a}{\log b}$ and $\log_a b = \frac{\log b}{\log a}$. So $\log_b a \times \log_a b = 1$.

## Example 4: A chain that collapses

Find $\log_2 3 \times \log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8$.

**Write each log as a fraction of base-10 logs:**

$$\frac{\log 3}{\log 2} \times \frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \frac{\log 6}{\log 5} \times \frac{\log 7}{\log 6} \times \frac{\log 8}{\log 7}$$

**Cancel.** Every top cancels with the next bottom, leaving $\frac{\log 8}{\log 2} = \log_2 8 = 3$.

A chain like this, where each log's number becomes the next log's base, always collapses to the first base and the last number. It doesn't matter how long the chain is. A chain from $\log_2 3$ all the way to $\log_{1023} 1024$ collapses to $\log_2 1024 = 10$, even though it has over a thousand factors.

## Example 5: A sum that telescopes

Find $\log_2 \frac{2}{1} + \log_2 \frac{3}{2} + \log_2 \frac{4}{3} + \dots + \log_2 \frac{64}{63}$.

**Combine with the product rule.** The sum is the log of the product $\frac{2}{1} \times \frac{3}{2} \times \cdots \times \frac{64}{63}$.

**Cancel.** Each top cancels the next bottom, leaving $\frac{64}{1} = 64$. So the answer is $\log_2 64 = 6$.

<section data-box="deeper">

## Going deeper

The rules let you express one log in terms of others, which is how contests test real understanding.

**A harder one:** If $\log 2 = a$ and $\log 3 = b$, write $\log_6 72$ in terms of $a$ and $b$.

**Factor the numbers.** $72 = 2^3 \times 3^2$ and $6 = 2 \times 3$.

**Change to base 10 and split:**

$$\log_6 72 = \frac{\log 72}{\log 6} = \frac{3\log 2 + 2\log 3}{\log 2 + \log 3} = \frac{3a + 2b}{a + b}$$

**Sanity check:** $72$ is a bit more than $6^2 = 36$, so the log should be a bit more than 2. With $a \approx 0.301$ and $b \approx 0.477$, the fraction is about $\frac{1.857}{0.778} \approx 2.39$.

Try it: with the same $a$ and $b$, write $\log 1.5$ in terms of $a$ and $b$.

<details class="check"><summary>Show the answer</summary>

$1.5 = \frac{3}{2}$, so $\log 1.5 = \log 3 - \log 2 = b - a$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Find $\left(\log_2 5 + \log_4 25\right) \cdot \log_5 2$.

<details class="check"><summary>Show a hint</summary>

Show that $\log_4 25 = \log_2 5$.

</details>

<details class="check"><summary>Show the solution</summary>

Change base: $\log_4 25 = \frac{\log 25}{\log 4} = \frac{2\log 5}{2\log 2} = \log_2 5$. So the first factor is $2\log_2 5$.

Then $2\log_2 5 \times \log_5 2 = 2 \times 1 = 2$, since swapping base and number flips a log.

**Answer:** 2

</details>

</section>

<section data-box="traps">

## Common traps

**The log of a sum.** $\log(M + N)$ is not $\log M + \log N$. The product rule is about $\log(MN)$. There's no rule that splits the log of a sum.

**Dividing logs.** $\frac{\log M}{\log N}$ is not $\log \frac{M}{N}$. The first is a change of base, $\log_N M$. The second is a difference.

**Powers outside the log.** $(\log x)^2$ is not $2 \log x$. For example, with $x = 100$, the first is $2^2 = 4$ and the second is $2 \times 2 = 4$ by luck, but with $x = 1000$ they are 9 and 6. The power rule only moves an exponent that is inside the log, as in $\log(x^2)$.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** several logs added, subtracted or multiplied together, or logs with different bases.

**Choose a direction:** combine many logs into one, or split one log into pieces you know. With mismatched bases, change everything to a shared base like 2, 3 or 10.

**Time:** one to two minutes. Long chains and sums almost always cancel, so look for the pattern before computing anything.

**Check with a rough value.** If your simplified answer is a nice number like 2, estimate the original expression with $\log 2 \approx 0.3$ and $\log 3 \approx 0.48$. A quick estimate catches most sign and flipping mistakes.

</section>

<section data-box="connections">

## Connections

This uses [what a logarithm asks](/pathway/logarithms/01-what-is-a-log/) and the [telescoping](/pathway/algebra-toolkit/04-add-one-and-telescoping/) idea from Level 3. Next, [solving log equations](/pathway/logarithms/03-log-equations/) puts these rules to work.

</section>

<section data-box="summary">

## Remember this

- $\log(MN) = \log M + \log N$ and $\log \frac{M}{N} = \log M - \log N$.
- $\log(M^k) = k \log M$.
- $\log_b M = \frac{\log M}{\log b}$, and $\log_b a \times \log_a b = 1$.
- Chains $\log_a b \times \log_b c \times \cdots$ collapse to the first base and the last number.
- There's no rule for $\log(M + N)$.

</section>
