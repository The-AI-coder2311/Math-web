---
title: "Remainders and Factors Without Dividing"
summary: Use the Remainder and Factor Theorems to find remainders, missing coefficients, and sums of coefficients by plugging in a single number.
minutes: 14
---

What's the remainder when $x^{100} + 3x + 2$ is divided by $x - 1$? Long division would take a hundred steps. But there's a one-line answer: plug in $x = 1$ and get $1 + 3 + 2 = 6$. That shortcut, and a few of its relatives, solve a surprising number of contest polynomial problems.

> **The big idea:** When a polynomial $P(x)$ is divided by $x - a$, the remainder is $P(a)$. So $x - a$ is a factor exactly when $P(a) = 0$. Plugging in clever values, like 1, $-1$ or a root, answers questions about remainders, factors and coefficients without dividing.

## Why plugging in works

Dividing $P(x)$ by $x - a$ gives a quotient $Q(x)$ and a remainder $R$, which is a number, since the remainder must have a lower degree than $x - a$:

$$P(x) = (x - a)\,Q(x) + R$$

This is an identity: it's true for every value of $x$, not only for some. That's the key, because an identity lets you choose whichever $x$ is most useful. Put in $x = a$: the first part becomes $0 \times Q(a) = 0$, leaving $P(a) = R$. That's the **Remainder Theorem**. If the remainder is 0, then $x - a$ divides evenly, which is the **Factor Theorem**: $x - a$ is a factor exactly when $P(a) = 0$.

## Example 1: A remainder in one line

Find the remainder when $P(x) = x^5 - 3x + 4$ is divided by $x - 2$.

**Plug in 2:**

$$P(2) = 32 - 6 + 4 = 30$$

The remainder is 30. Notice that dividing by $x + 2$ means $a = -2$, since $x + 2 = x - (-2)$. Watch the sign.

Find the remainder when $x^3 + x + 1$ is divided by $x + 1$.

<details class="check"><summary>Show the answer</summary>

Plug in $x = -1$: $-1 - 1 + 1 = -1$. The remainder is $-1$.

</details>

![The graph of x squared minus 3x plus 4, with its height marked at the chosen value of x.](/diagrams/polynomials/remainder-on-the-graph)

## Example 2: A missing coefficient

For what value of $k$ is $x - 3$ a factor of $x^3 - kx + 6$?

**Use the Factor Theorem.** We need $P(3) = 0$:

$$27 - 3k + 6 = 0$$

So $3k = 33$ and $k = 11$. Check: $x^3 - 11x + 6$ at $x = 3$ gives $27 - 33 + 6 = 0$.

## Example 3: Adding up the coefficients

What's the sum of the coefficients of $(2x - 1)^5$ when it's multiplied out?

**The trick:** plug in $x = 1$. Every power of $x$ becomes 1, so $P(1)$ is the sum of the coefficients. Here $P(1) = (2 - 1)^5 = 1$.

**A relative:** $P(-1)$ adds the even-power coefficients and subtracts the odd-power ones. So

$$\text{sum of even-power coefficients} = \frac{P(1) + P(-1)}{2}$$

For $(2x - 1)^5$, $P(-1) = (-3)^5 = -243$, so the even-power coefficients add to $\frac{1 - 243}{2} = -121$.

## Example 4: Dividing by a quadratic

A polynomial $P(x)$ leaves remainder 3 when divided by $x - 1$, and remainder 5 when divided by $x - 2$. What's the remainder when it's divided by $(x - 1)(x - 2)$?

**The remainder is now linear.** Dividing by a quadratic leaves a remainder of degree at most 1, so write

$$P(x) = (x - 1)(x - 2)\,Q(x) + ax + b$$

**Plug in the roots of the divisor.** At $x = 1$: $P(1) = a + b = 3$. At $x = 2$: $P(2) = 2a + b = 5$. Subtracting gives $a = 2$, and then $b = 1$. The remainder is $2x + 1$.

## Example 5: A factor of a giant polynomial

Is $x + 1$ a factor of $x^{25} + 1$? What about $x^{24} + 1$?

**Test with the Factor Theorem.** Since $x + 1 = x - (-1)$, check the value at $-1$.

For $x^{25} + 1$: an odd power of $-1$ is $-1$, so the value is $-1 + 1 = 0$. Yes, $x + 1$ is a factor.

For $x^{24} + 1$: an even power of $-1$ is $1$, so the value is $1 + 1 = 2$. No, it leaves a remainder of 2.

**Why this matters:** it explains a pattern you may have seen with numbers. Put in $x = 10$: since $x + 1$ divides $x^{25} + 1$, the number 11 divides $10^{25} + 1$. One polynomial fact gives infinitely many number facts.

<section data-box="deeper">

## Going deeper

Sometimes the key is to build a new polynomial whose roots you know.

**A harder one:** $P(x)$ is a cubic with leading coefficient 1, and $P(1) = 1$, $P(2) = 2$ and $P(3) = 3$. Find $P(4)$.

**The tempting route:** write $P(x) = x^3 + bx^2 + cx + d$ and solve three equations. That works, but it's slow.

**The faster route:** look at $P(x) - x$. It's also a cubic with leading coefficient 1, and it equals 0 at $x = 1, 2, 3$. By the Factor Theorem,

$$P(x) - x = (x - 1)(x - 2)(x - 3)$$

So $P(4) = 4 + 3 \times 2 \times 1 = 10$.

**When to use it:** whenever a polynomial "acts like" a simpler expression at several points, subtract that expression and factor.

Try it: $P(x)$ is a quadratic with leading coefficient 2, and $P(1) = 5$ and $P(3) = 5$. Find $P(0)$.

<details class="check"><summary>Show the answer</summary>

$P(x) - 5$ is 0 at 1 and 3, so $P(x) - 5 = 2(x - 1)(x - 3)$. Then $P(0) = 5 + 2 \times 3 = 11$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

$P(x)$ is a polynomial of degree 4 with leading coefficient 1, and $P(1) = P(2) = P(3) = P(4) = 5$. Find $P(5)$.

<details class="check"><summary>Show a hint</summary>

Look at $P(x) - 5$.

</details>

<details class="check"><summary>Show the solution</summary>

$P(x) - 5$ has roots 1, 2, 3 and 4 and leading coefficient 1, so $P(x) - 5 = (x - 1)(x - 2)(x - 3)(x - 4)$.

Then $P(5) = 4 \times 3 \times 2 \times 1 + 5 = 29$.

**Answer:** 29

</details>

</section>

<section data-box="traps">

## Common traps

**Sign errors with $x + a$.** The remainder on division by $x + 4$ is $P(-4)$, not $P(4)$.

**A number remainder for a quadratic divisor.** Dividing by a degree-2 polynomial can leave a degree-1 remainder like $ax + b$. Assuming it's a single number loses information.

**Forgetting the constant term.** $P(1)$ adds every coefficient, including the constant. "Sum of the coefficients of the $x$ terms" would leave it out, so read carefully.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** "remainder when divided by," "is a factor of," "sum of the coefficients," or a polynomial given only by a few of its values.

**Plug in first.** Before expanding or dividing anything, ask which value of $x$ makes most of the expression vanish.

**Time:** Under a minute for one-step remainders. A remainder on division by a quadratic takes two plug-ins and a small system, about two minutes.

</section>

<section data-box="connections">

## Connections

This builds on [factoring](/pathway/algebra-toolkit/01-difference-of-squares/) and [quadratics](/pathway/algebra-toolkit/03-quadratics-and-vieta/) from Level 3. Next, [Vieta's formulas for any degree](/pathway/polynomials/02-vieta-any-degree/) connects a polynomial's roots to its coefficients.

</section>

<section data-box="summary">

## Remember this

- Remainder on division by $x - a$ is $P(a)$.
- $x - a$ is a factor exactly when $P(a) = 0$.
- Sum of coefficients: $P(1)$. Even-power coefficients: $\frac{P(1) + P(-1)}{2}$.
- Dividing by a quadratic leaves $ax + b$: plug in both of its roots.
- If $P$ matches a simpler expression at several points, subtract it and factor.

</section>
