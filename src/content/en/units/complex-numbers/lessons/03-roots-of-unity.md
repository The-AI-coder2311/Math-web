---
title: "Roots of Unity"
summary: Find all the solutions of z^n = 1 as equally spaced points on a circle, and use the facts that they add to zero and cycle to simplify sums, products and counting problems.
minutes: 15
---

How many numbers have a cube equal to 1? Among the real numbers, only 1. But with complex numbers, there are three, and they sit at the corners of an equilateral triangle on the unit circle. In general, $z^n = 1$ has exactly $n$ solutions, spread evenly around a circle like the spokes of a wheel. Those **roots of unity** make some intimidating problems short.

> **The big idea:** The solutions of $z^n = 1$ are the $n$ points on the unit circle at angles $0°, \frac{360°}{n}, 2 \cdot \frac{360°}{n}, \dots$. Writing $\omega$ for the first one after 1, the roots are $1, \omega, \omega^2, \dots, \omega^{n-1}$, and they add to 0 whenever $n \ge 2$. Powers of $\omega$ repeat every $n$ steps, and $z^n - 1 = (z - 1)(z - \omega)\cdots(z - \omega^{n-1})$.

## Why the roots are equally spaced

If $z^n = 1$, then $|z|^n = 1$, so $|z| = 1$ and $z$ lies on the unit circle. Its angle $\theta$ must satisfy $n\theta = 360° \times k$ for some whole number $k$, because $n$ times the angle has to land back on the positive real axis. So $\theta = \frac{360° k}{n}$, and the choices $k = 0, 1, \dots, n - 1$ give $n$ different points. After that, the angles repeat.

**Why they add to 0:** the roots are spread evenly, so they balance around the center, like weights evenly spaced on a wheel. In algebra: multiply the sum $S = 1 + \omega + \cdots + \omega^{n-1}$ by $\omega$. That rotates every root to the next one, so the set of roots doesn't change, and $\omega S = S$. Since $\omega \neq 1$, the sum must be $S = 0$.

## Example 1: The cube roots of 1

Find all solutions of $z^3 = 1$.

**Factor:** $z^3 - 1 = (z - 1)(z^2 + z + 1)$. The quadratic gives

$$z = \frac{-1 \pm \sqrt{-3}}{2} = -\frac{1}{2} \pm \frac{\sqrt{3}}{2}i$$

**Check with angles:** the roots should be at $0°$, $120°$ and $240°$. Since $\cos 120° = -\frac{1}{2}$ and $\sin 120° = \frac{\sqrt{3}}{2}$, the second root is at $120°$, as predicted.

**The key facts about $\omega = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$:** $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$. The second root is $\omega^2$, which is also the conjugate $\bar{\omega}$.

![Points equally spaced around the unit circle, joined into a regular polygon with one corner at 1.](/diagrams/complex-numbers/roots-on-the-circle)

## Example 2: Simplifying with ω

Let $\omega$ be a cube root of 1 other than 1. Find $\omega^{100} + \omega^{50} + 1$.

**Reduce the exponents mod 3.** $100 = 3 \times 33 + 1$, so $\omega^{100} = \omega$. And $50 = 3 \times 16 + 2$, so $\omega^{50} = \omega^2$.

**Use the sum:** $\omega + \omega^2 + 1 = 0$.

Find $(1 + \omega)^3$.

<details class="check"><summary>Show the answer</summary>

Since $1 + \omega + \omega^2 = 0$, we have $1 + \omega = -\omega^2$. So $(1 + \omega)^3 = -\omega^6 = -(\omega^3)^2 = -1$.

</details>

## Example 3: Sum and product of all the roots

What are the sum and the product of the 8 solutions of $z^8 = 1$?

**Sum:** 0, since the roots are equally spaced.

**Product, using Vieta.** The roots are the roots of $z^8 - 1$. For a degree-8 polynomial with leading coefficient 1, the product of the roots is $(-1)^8$ times the constant term: $1 \times (-1) = -1$.

**Check with a picture:** the roots come in pairs $z$ and $\bar{z}$ whose product is $|z|^2 = 1$, except the two real roots, 1 and $-1$, whose product is $-1$. So the total product is $-1$.

## Example 4: Roots of other numbers

Solve $z^6 = 64$.

**Scale the roots of 1.** If $w^6 = 1$, then $(2w)^6 = 64$. So the solutions are 2 times the sixth roots of unity: six points on a circle of radius 2, at angles $0°, 60°, 120°, \dots, 300°$.

**Name a few:** $2$, $1 + \sqrt{3}i$, $-1 + \sqrt{3}i$, $-2$, and their conjugates. Joined in order, they make a regular hexagon with side length 2.

**Its area** is six equilateral triangles with side 2: $6 \times \frac{\sqrt{3}}{4} \times 4 = 6\sqrt{3}$. Questions about the polygon formed by roots are common, and this is how to approach them.

<section data-box="deeper">

## Going deeper

Roots of unity can count things. This trick is called a **roots of unity filter**.

**A harder one:** Find $\binom{6}{0} + \binom{6}{3} + \binom{6}{6}$, the sum of every third binomial coefficient, using $\omega$.

**Plug three values into $(1 + x)^6$.** At $x = 1$ you get $2^6 = 64$, which adds all the coefficients. At $x = \omega$ and $x = \omega^2$, each coefficient $\binom{6}{k}$ gets multiplied by $\omega^k$ or $\omega^{2k}$.

**Add the three results.** For each $k$, the multipliers add to $1 + \omega^k + \omega^{2k}$. That's 3 when $k$ is a multiple of 3, and 0 otherwise. So

$$64 + (1 + \omega)^6 + (1 + \omega^2)^6 = 3\left[\binom{6}{0} + \binom{6}{3} + \binom{6}{6}\right]$$

**Evaluate.** $1 + \omega = -\omega^2$, so $(1 + \omega)^6 = \omega^{12} = 1$. Similarly $(1 + \omega^2)^6 = 1$. The left side is 66, so the sum is $\frac{66}{3} = 22$.

**Check:** $1 + 20 + 1 = 22$.

Try it: use the same idea with $x = 1$ and $x = -1$ (the square roots of 1) to find $\binom{6}{0} + \binom{6}{2} + \binom{6}{4} + \binom{6}{6}$.

<details class="check"><summary>Show the answer</summary>

$\frac{(1 + 1)^6 + (1 - 1)^6}{2} = \frac{64 + 0}{2} = 32$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Let $\omega$ be a solution of $z^3 = 1$ other than 1. Find $(2 - \omega)(2 - \omega^2)$.

<details class="check"><summary>Show a hint</summary>

Expand, and use $\omega + \omega^2 = -1$ and $\omega^3 = 1$.

</details>

<details class="check"><summary>Show the solution</summary>

Expanding: $4 - 2\omega - 2\omega^2 + \omega^3 = 4 - 2(\omega + \omega^2) + 1 = 4 + 2 + 1 = 7$.

Another view: $\omega$ and $\omega^2$ are the roots of $z^2 + z + 1$, so the product is that polynomial at $z = 2$: $4 + 2 + 1 = 7$.

**Answer:** 7

</details>

</section>

<section data-box="traps">

## Common traps

**Counting too few roots.** $z^4 = 1$ has four solutions: $1$, $i$, $-1$, $-i$. Stopping at $\pm 1$ misses half of them.

**Reducing exponents by the wrong cycle.** Powers of a cube root of unity repeat every 3 steps, not every 4. Match the cycle to $n$.

**Including 1 when it's excluded.** "$\omega$ is a cube root of unity other than 1" means $\omega^2 + \omega + 1 = 0$. If $\omega$ could be 1, that sum would be 3.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** $z^n = 1$ or $z^n = c$, the symbol $\omega$, a regular polygon on a coordinate plane, or $x^2 + x + 1$ appearing in a problem.

**Two facts do most of the work:** $\omega^n = 1$ (reduce exponents) and $1 + \omega + \cdots + \omega^{n-1} = 0$ (cancel sums).

**Time:** one to three minutes. Drawing the roots on a circle often reveals the answer before any algebra.

</section>

<section data-box="connections">

## Connections

This combines [the complex plane](/pathway/complex-numbers/02-complex-plane/), [Vieta's formulas](/pathway/polynomials/02-vieta-any-degree/), [remainder cycles](/pathway/modular-arithmetic/02-giant-powers/) and [Pascal's triangle](/pathway/advanced-counting/01-pascal-and-binomials/).

</section>

<section data-box="summary">

## Remember this

- $z^n = 1$ has $n$ roots, equally spaced on the unit circle.
- They add to 0, for $n \ge 2$.
- Cube roots: $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$.
- Reduce powers of $\omega$ using remainders mod $n$.
- $z^n = c$: scale the roots of unity by the $n$th root of $|c|$ and rotate.

</section>
