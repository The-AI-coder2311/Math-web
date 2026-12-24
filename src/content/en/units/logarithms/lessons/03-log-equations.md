---
title: "Solving Exponential and Log Equations"
summary: Solve equations with unknown exponents or logs by matching bases, rewriting in exponent form, and substituting, then check for solutions that don't work.
minutes: 15
---

Solve $\log_2 x + \log_2(x - 2) = 3$. The product rule combines the left side into $\log_2(x(x - 2))$, so $x(x - 2) = 8$. That quadratic has two solutions, 4 and $-2$. But only one of them is real. Plug in $-2$ and you'd need $\log_2(-2)$, which doesn't exist. Solving log equations means using the rules and then checking every answer.

> **The big idea:** To solve an equation with unknowns in exponents or inside logs, rewrite it so both sides use the same base, or convert between log form and exponent form. When a log or a power shows up more than once, substitute a single letter for it. Then check every solution in the original equation, since numbers inside logs must be positive.

## Why matching bases works

If $2^a = 2^b$, then $a = b$, because each power of 2 is a different number. The same is true for logs: if $\log_b M = \log_b N$, then $M = N$. So once both sides are written with one base, you can drop the base and compare what's left.

When the two sides can't share a base, logs do the matching for you. Taking the log of both sides is always allowed, as long as both sides are positive, and the power rule then pulls the unknown down out of the exponent. That turns an exponential equation into an ordinary linear or quadratic one.

## Example 1: Match the bases

Solve $4^x = 8^{x - 1}$.

**Write both sides as powers of 2:** $4^x = 2^{2x}$ and $8^{x - 1} = 2^{3(x - 1)}$.

**Compare exponents:** $2x = 3x - 3$, so $x = 3$.

**Check:** $4^3 = 64$ and $8^2 = 64$.

Solve $9^x = 27$.

<details class="check"><summary>Show the answer</summary>

Write both as powers of 3: $3^{2x} = 3^3$, so $2x = 3$ and $x = \frac{3}{2}$.

</details>

## Example 2: When bases don't match

Solve $3^x = 20$.

**Take a log of both sides.** No power of 3 is exactly 20, so the answer is a log:

$$x = \log_3 20$$

That's a fine final answer. To estimate it, note $3^2 = 9$ and $3^3 = 27$, so $x$ is between 2 and 3, closer to 3.

![An exponential curve crossing the horizontal line y = 20, with the crossing point marked.](/diagrams/logarithms/when-does-it-reach)

## Example 3: Rewrite in exponent form

Solve $\log_5(2x + 1) = 2$.

**Convert:** $\log_5(2x + 1) = 2$ means $5^2 = 2x + 1$.

**Solve:** $2x + 1 = 25$, so $x = 12$.

**Check:** $\log_5 25 = 2$. The inside, 25, is positive, so the answer works.

## Example 4: Combine, then check

Solve $\log_2 x + \log_2(x - 2) = 3$.

**Combine:** $\log_2\big(x(x - 2)\big) = 3$, so $x(x - 2) = 2^3 = 8$.

**Solve the quadratic:** $x^2 - 2x - 8 = 0$ factors as $(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$.

**Check both.** With $x = 4$: $\log_2 4 + \log_2 2 = 2 + 1 = 3$. It works. With $x = -2$, the original equation needs $\log_2(-2)$, which doesn't exist. So the only solution is $x = 4$.

The product rule only holds when both logs exist. Combining them can quietly add a fake solution, which is why the check matters.

## Example 5: Substitute for a repeated log

Solve $(\log_3 x)^2 - 3\log_3 x + 2 = 0$.

**Let $u = \log_3 x$.** The equation becomes $u^2 - 3u + 2 = 0$, which factors as $(u - 1)(u - 2) = 0$.

**Undo the substitution.** $\log_3 x = 1$ gives $x = 3$, and $\log_3 x = 2$ gives $x = 9$. Both are positive, so both work.

The same trick works for exponents: in $4^x - 5 \cdot 2^x + 4 = 0$, let $u = 2^x$, since $4^x = u^2$.

<section data-box="deeper">

## Going deeper

Sometimes the unknown is in both the base and the exponent. Taking a log of both sides brings it down.

**A harder one:** Solve $x^{\log_2 x} = 16$ for positive $x$, and find the product of the solutions.

**Take $\log_2$ of both sides.** The power rule gives

$$\log_2 x \cdot \log_2 x = \log_2 16 = 4$$

So $(\log_2 x)^2 = 4$, which means $\log_2 x = 2$ or $\log_2 x = -2$.

**Undo the log:** $x = 4$ or $x = \frac{1}{4}$. Both are positive. Their product is 1.

**Why the product is 1:** the two values of $\log_2 x$ are opposites, and opposite logs belong to reciprocal numbers. Contests often ask for a product or sum of solutions precisely because a clean answer like this hides behind messy work.

Try it: solve $x^{\log_3 x} = 81$ and find the product of the solutions.

<details class="check"><summary>Show the answer</summary>

$(\log_3 x)^2 = 4$, so $\log_3 x = \pm 2$ and $x = 9$ or $\frac{1}{9}$. The product is 1.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Solve $2^x + 2^{x + 1} + 2^{x + 2} = 112$.

<details class="check"><summary>Show a hint</summary>

Factor out $2^x$.

</details>

<details class="check"><summary>Show the solution</summary>

Factor: $2^x(1 + 2 + 4) = 7 \times 2^x = 112$, so $2^x = 16$ and $x = 4$.

**Answer:** 4

</details>

</section>

<section data-box="traps">

## Common traps

**Skipping the check.** Combining logs or squaring can create solutions that make a log's inside zero or negative. Always plug each answer back into the original equation.

**Dropping the log too early.** $\log_2 x + \log_2 3 = 5$ does not mean $x + 3 = 5$. Combine first to get $\log_2(3x) = 5$, so $3x = 32$.

**Dividing by a log that could be zero.** In $(\log x)^2 = 2\log x$, dividing by $\log x$ loses the solution $\log x = 0$, which is $x = 1$. Factor instead.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** an unknown in an exponent, inside a log, or in a log's base.

**Pick the move:** same base on both sides means compare exponents. A single log equal to a number means rewrite as a power. A log or power that repeats means substitute.

**Answer the real question.** Contests often ask for the sum or product of all solutions. Find them all, cross out the fakes, and then combine.

**Time:** two to three minutes, including the check.

**Use the choices.** If the answer choices are numbers, plugging one or two of them into the original equation is a fast way to confirm your solution, and it automatically catches fake solutions.

</section>

<section data-box="connections">

## Connections

This uses [the log rules](/pathway/logarithms/02-log-rules/) and [solving quadratics](/pathway/algebra-toolkit/03-quadratics-and-vieta/). Vieta's formulas give the sum or product of the values of $u$ without finding them, which can speed up Example 5 style problems.

</section>

<section data-box="summary">

## Remember this

- Same base on both sides: compare the exponents.
- $\log_b(\text{stuff}) = k$ means $\text{stuff} = b^k$.
- Repeated logs or powers: substitute $u$.
- Unknown in base and exponent: take a log of both sides.
- Check every solution: insides of logs must be positive.

</section>
