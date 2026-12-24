---
title: "The Imaginary Unit"
summary: Work with i, the number whose square is -1, to add, multiply and divide complex numbers, simplify powers of i, and solve every quadratic equation.
minutes: 14
---

The equation $x^2 = -1$ has no solution among the numbers you know, since every square is zero or positive. For centuries, mathematicians treated that as the end of the story. Then they tried something bold: invent a number whose square is $-1$, give it a name, and see whether the usual rules of algebra still work. They do, and the new numbers turned out to describe rotations, waves and electricity, and to solve problems that never mention them.

> **The big idea:** Define $i$ by $i^2 = -1$. A **complex number** is $a + bi$, where $a$ and $b$ are real. Add, subtract and multiply complex numbers like ordinary algebra, replacing $i^2$ with $-1$ wherever it appears. To divide, multiply the top and bottom by the **conjugate** of the bottom, which flips the sign of $i$.

## Why the rules still work

Mathematicians were suspicious of $i$ at first, which is why it got the unflattering name "imaginary." But $i$ is no less real than negative numbers were to people who only counted objects: it's a number that makes a useful set of rules complete.

Treat $i$ like a variable $x$ in algebra, with one extra rule: whenever you see $i^2$, replace it with $-1$. Every familiar law of arithmetic, such as $a(b + c) = ab + ac$, still holds. The real numbers are the complex numbers with $b = 0$, so nothing you already know breaks. The number $a$ is called the **real part** and $b$ the **imaginary part**.

## Example 1: Powers of i

Find $i^3$, $i^4$, and $i^{2026}$.

**Build up one step at a time:**

- $i^1 = i$
- $i^2 = -1$
- $i^3 = i^2 \cdot i = -i$
- $i^4 = i^2 \cdot i^2 = (-1)(-1) = 1$

Then $i^5 = i^4 \cdot i = i$, and the pattern repeats every 4 steps: $i, -1, -i, 1$.

**Use remainders for big powers.** $2026 = 4 \times 506 + 2$, so $i^{2026} = (i^4)^{506} \cdot i^2 = 1 \times (-1) = -1$.

This is the same remainder trick as finding units digits of big powers: find the cycle, then divide the exponent by the cycle length.

What is $i^{103}$?

<details class="check"><summary>Show the answer</summary>

$103 = 4 \times 25 + 3$, so $i^{103} = i^3 = -i$.

</details>

![The numbers 1, i, negative 1 and negative i on a circle, with arrows showing that each multiplication by i moves one place.](/diagrams/complex-numbers/powers-of-i)

## Example 2: Multiplying

Find $(3 + 2i)(1 - 4i)$.

**Expand like any two-term product:**

$$(3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i^2$$

**Replace $i^2$ with $-1$:** $-8i^2 = 8$. Collect real and imaginary parts:

$$3 + 8 + (-12 + 2)i = 11 - 10i$$

## Example 3: The conjugate and division

The **conjugate** of $a + bi$ is $a - bi$. Multiplying a number by its conjugate always gives a positive real number:

$$(a + bi)(a - bi) = a^2 - b^2 i^2 = a^2 + b^2$$

That's the key to division. Find $\frac{5 + i}{1 + i}$.

**Multiply the top and bottom by $1 - i$**, the conjugate of the bottom:

$$\frac{(5 + i)(1 - i)}{(1 + i)(1 - i)} = \frac{5 - 5i + i - i^2}{1 + 1} = \frac{6 - 4i}{2} = 3 - 2i$$

**Check by multiplying back:** $(3 - 2i)(1 + i) = 3 + 3i - 2i - 2i^2 = 5 + i$. It works.

This is the same move as rationalizing a denominator with square roots, such as multiplying $\frac{1}{1 + \sqrt{2}}$ by $\frac{1 - \sqrt{2}}{1 - \sqrt{2}}$.

## Example 4: Every quadratic has solutions

Solve $x^2 - 4x + 13 = 0$.

**Use the quadratic formula.** The part under the square root is $16 - 52 = -36$. Since $\sqrt{-36} = \sqrt{36} \cdot \sqrt{-1} = 6i$:

$$x = \frac{4 \pm 6i}{2} = 2 \pm 3i$$

**Check with Vieta.** The roots should add to 4 and multiply to 13. Their sum is $(2 + 3i) + (2 - 3i) = 4$. Their product is $(2 + 3i)(2 - 3i) = 4 + 9 = 13$. Both match.

**Why bother with roots that aren't real?** Because contest problems often ask about the sum, product or powers of the roots of a polynomial, and those questions make sense, and usually have real answers, even when the roots themselves are complex. Vieta's formulas work exactly the same way.

**Notice the pair.** When a quadratic with real coefficients has complex roots, they always come as a conjugate pair, $a + bi$ and $a - bi$. That's because the $\pm$ in the formula only touches the imaginary part.

<section data-box="deeper">

## Going deeper

Because the powers of $i$ cycle through four values that add to zero, long sums of powers collapse.

**A harder one:** Find $i + i^2 + i^3 + \cdots + i^{2027}$.

**Group in fours.** Each block $i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0$. The first 2024 terms form 506 complete blocks, which add to 0.

**Add the leftovers.** The remaining terms are $i^{2025} + i^{2026} + i^{2027}$. Their exponents have remainders 1, 2 and 3, so they are $i + (-1) + (-i) = -1$.

So the whole sum is $-1$.

**Another view:** this is a geometric series with ratio $i$, so it equals $\frac{i(1 - i^{2027})}{1 - i}$. Since $i^{2027} = -i$, the top is $i(1 + i) = i - 1$, and $\frac{i - 1}{1 - i} = -1$. Both methods agree.

Try it: what is $i^{10} + i^{20} + i^{30} + i^{40}$?

<details class="check"><summary>Show the answer</summary>

The remainders of 10, 20, 30, 40 divided by 4 are 2, 0, 2, 0. So the sum is $-1 + 1 - 1 + 1 = 0$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Let $S = i + 2i^2 + 3i^3 + 4i^4 + 5i^5 + 6i^6 + 7i^7 + 8i^8$. Find $|S|$.

<details class="check"><summary>Show a hint</summary>

Replace each power of $i$ with $i$, $-1$, $-i$ or $1$, then collect the real and imaginary parts.

</details>

<details class="check"><summary>Show the solution</summary>

The terms are $i, -2, -3i, 4, 5i, -6, -7i, 8$. The real parts add to $-2 + 4 - 6 + 8 = 4$, and the imaginary parts to $1 - 3 + 5 - 7 = -4$. So $S = 4 - 4i$.

Its modulus is $\sqrt{16 + 16} = 4\sqrt{2}$.

**Answer:** $4\sqrt{2}$

</details>

</section>

<section data-box="traps">

## Common traps

**Forgetting to replace $i^2$.** An answer like $3 - 10i - 8i^2$ isn't finished. Replace $i^2$ with $-1$ and combine.

**Splitting square roots of negatives carelessly.** $\sqrt{-4} \cdot \sqrt{-9}$ is $2i \cdot 3i = -6$, not $\sqrt{36} = 6$. Rewrite each square root of a negative number with $i$ first, then multiply.

**Conjugating the wrong part.** The conjugate of $3 - 2i$ is $3 + 2i$. Only the sign of the imaginary part changes.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** any $i$, a quadratic with a negative discriminant, or a question about a sum or product of roots that aren't real.

**Habits that save time:** reduce powers of $i$ by remainders mod 4, divide by multiplying by the conjugate, and use Vieta for quadratics with complex roots, since the sum and product are still real.

**Time:** under a minute for arithmetic. Always write the final answer in the form $a + bi$ so it matches the answer choices.

</section>

<section data-box="connections">

## Connections

This uses [remainder cycles](/pathway/modular-arithmetic/02-giant-powers/), [difference of squares](/pathway/algebra-toolkit/01-difference-of-squares/), and [Vieta's formulas](/pathway/algebra-toolkit/03-quadratics-and-vieta/). Next, [the complex plane](/pathway/complex-numbers/02-complex-plane/) turns complex numbers into points and multiplication into rotation.

</section>

<section data-box="summary">

## Remember this

- $i^2 = -1$, and powers of $i$ cycle: $i, -1, -i, 1$.
- Multiply like algebra, then replace $i^2$ with $-1$.
- $(a + bi)(a - bi) = a^2 + b^2$.
- Divide by multiplying top and bottom by the conjugate.
- Complex roots of real quadratics come in conjugate pairs.

</section>
