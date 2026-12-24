---
title: "Building New Polynomials From Old Roots"
summary: Make a polynomial whose roots are doubled, shifted, or flipped, and use power sums to find expressions like the sum of the cubes of the roots.
minutes: 15
---

Suppose you know the roots of $x^2 - 5x + 3$ add to 5 and multiply to 3. You don't know the roots themselves, and you'd rather not find them, since they involve $\sqrt{13}$. Now someone asks for a quadratic whose roots are each **twice** as big, or **one more**, or the **reciprocals**. You could find the roots with the quadratic formula, change them, and multiply back out. Or you can change the polynomial directly, in one substitution.

> **The big idea:** To change the roots of $P(x)$, substitute into $P$. If the new root is $y = 2r$, then $r = \frac{y}{2}$, so $P\left(\frac{y}{2}\right) = 0$ has the new roots. Reverse the change on $x$, plug it in, and clean up. For sums of powers of roots, use a recurrence that each root obeys.

## Why substitution works

Say $r$ is a root of $P$, so $P(r) = 0$. We want a polynomial with root $2r$. The polynomial $P\left(\frac{x}{2}\right)$ works, because putting in $x = 2r$ gives $P(r) = 0$. In general, if the new root is $f(r)$, solve for $r$ in terms of the new root and substitute that into $P$.

## Example 1: Doubling the roots

Find a quadratic whose roots are twice the roots of $x^2 - 5x + 3$.

**Substitute $\frac{x}{2}$:**

$$\left(\frac{x}{2}\right)^2 - 5 \times \frac{x}{2} + 3 = \frac{x^2}{4} - \frac{5x}{2} + 3$$

Multiply by 4 to clear fractions: $x^2 - 10x + 12$.

**Check with Vieta:** the new roots should add to $2 \times 5 = 10$ and multiply to $4 \times 3 = 12$. They do.

**The shortcut:** multiplying the roots by $k$ multiplies the coefficients by $1, k, k^2, k^3, \dots$ from the leading term down.

![Two number lines showing the roots r and s, and where they move when they are multiplied.](/diagrams/polynomials/stretch-the-roots)

## Example 2: Flipping the roots

Find a polynomial whose roots are the reciprocals of the roots of $2x^3 - 3x^2 + 5x - 7$.

**Substitute $\frac{1}{x}$ and multiply by $x^3$:**

$$2 - 3x + 5x^2 - 7x^3$$

The coefficients come out in reverse order. So the answer is $-7x^3 + 5x^2 - 3x + 2$, or $7x^3 - 5x^2 + 3x - 2$ after multiplying by $-1$.

If a quadratic has roots $r$ and $s$ with $r + s = 4$ and $rs = 2$, what is $\frac{1}{r} + \frac{1}{s}$?

<details class="check"><summary>Show the answer</summary>

It's $\frac{r + s}{rs} = \frac{4}{2} = 2$. Reversing $x^2 - 4x + 2$ gives $2x^2 - 4x + 1$, whose roots add to $\frac{4}{2} = 2$, the same answer.

</details>

## Example 3: Shifting the roots

Let $r$ and $s$ be the roots of $x^2 - 5x + 3$. Find $(r - 2)(s - 2)$.

**Notice it's a value of the polynomial.** Since $x^2 - 5x + 3 = (x - r)(x - s)$, putting in $x = 2$ gives $(2 - r)(2 - s)$, which equals $(r - 2)(s - 2)$ because there are two sign flips:

$$2^2 - 5 \times 2 + 3 = 4 - 10 + 3 = -3$$

**If you want the whole polynomial**, the roots $r - 2$ and $s - 2$ come from substituting $x + 2$: $(x + 2)^2 - 5(x + 2) + 3 = x^2 - x - 3$. Its product of roots is $-3$, matching.

## Example 4: Sums of powers

Let $r$ and $s$ be the roots of $x^2 - 3x + 1$. Find $r^3 + s^3$.

**Each root obeys the equation.** Since $r^2 = 3r - 1$, multiplying by $r^{n-2}$ gives $r^n = 3r^{n-1} - r^{n-2}$, and the same holds for $s$. Add them. With $p_n = r^n + s^n$:

$$p_n = 3p_{n-1} - p_{n-2}$$

**Start the list.** $p_0 = 1 + 1 = 2$ and $p_1 = r + s = 3$. Then

$$p_2 = 3 \times 3 - 2 = 7 \qquad p_3 = 3 \times 7 - 3 = 18$$

So $r^3 + s^3 = 18$.

## Example 5: A root plus its reciprocal

Let $r$ and $s$ be the roots of $x^2 - 3x + 1$. Find $r + \frac{1}{r}$ and $r^2 + \frac{1}{r^2}$.

**Spot the special product.** The roots multiply to 1, so $s = \frac{1}{r}$. That means $r + \frac{1}{r}$ is the same as $r + s$, which is 3.

**Square it.** $\left(r + \frac{1}{r}\right)^2 = r^2 + 2 + \frac{1}{r^2}$, so

$$r^2 + \frac{1}{r^2} = 3^2 - 2 = 7$$

That matches $p_2 = 7$ from Example 4, as it should, since $r^2 + \frac{1}{r^2} = r^2 + s^2$.

**The lesson:** when the constant term equals the leading coefficient, the polynomial reads the same forward and backward, and its roots come in reciprocal pairs. Reversing the coefficients gives back the same polynomial, so the set of roots doesn't change when you flip them.

<section data-box="deeper">

## Going deeper

The power-sum recurrence keeps going as far as you like, which is why contests love asking for $r^5 + s^5$ or more.

**A harder one:** with the same $r$ and $s$, find $r^5 + s^5$.

$$p_4 = 3 \times 18 - 7 = 47 \qquad p_5 = 3 \times 47 - 18 = 123$$

**For cubics**, the same idea works with three earlier terms. If $r$, $s$, $t$ are roots of $x^3 - ax^2 + bx - c$, then $p_n = a\,p_{n-1} - b\,p_{n-2} + c\,p_{n-3}$, starting from $p_0 = 3$. You need $p_1$ and $p_2$ from Vieta first, using $p_2 = a^2 - 2b$.

Try it: the roots of $x^3 - x - 1$ are $r$, $s$, $t$. Find $r^3 + s^3 + t^3$.

<details class="check"><summary>Show the answer</summary>

Each root has $r^3 = r + 1$, so $r^3 + s^3 + t^3 = (r + s + t) + 3 = 0 + 3 = 3$, since the roots add to 0.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Let $r$ and $s$ be the roots of $x^2 - x - 1 = 0$. Find $r^8 + s^8$.

<details class="check"><summary>Show a hint</summary>

$p_n = p_{n-1} + p_{n-2}$, starting from $p_0 = 2$ and $p_1 = 1$.

</details>

<details class="check"><summary>Show the solution</summary>

Each root satisfies $x^2 = x + 1$, so the power sums follow $p_n = p_{n-1} + p_{n-2}$. Starting from 2 and 1, the list is 2, 1, 3, 4, 7, 11, 18, 29, 47. So $p_8 = 47$.

These are the Lucas numbers, close cousins of the Fibonacci numbers.

**Answer:** 47

</details>

</section>

<section data-box="traps">

## Common traps

**Substituting the wrong direction.** For new roots $r + 1$, substitute $x - 1$, not $x + 1$. Check with one root: if $r = 2$, the new polynomial should vanish at 3.

**Losing terms when reversing.** In $x^3 - 4x + 1$, the $x^2$ coefficient is 0. Write all four coefficients, $1, 0, -4, 1$, before reversing them. That gives $1, -4, 0, 1$, which is $x^3 - 4x^2 + 1$.

**Starting the power sums wrong.** $p_0$ counts each root once, so it equals the number of roots, not 0 or 1.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** "a polynomial whose roots are...", expressions like $(r - 2)(s - 2)$, or high powers of roots like $r^4 + s^4$.

**Choose the tool:** a product of shifted roots is a single value of $P$. A new polynomial needs substitution. High powers need the recurrence.

**Time:** Two to three minutes. Check one coefficient with Vieta before moving on.

**Check with an easy case.** If you're unsure about a substitution, test it on a polynomial whose roots you know, such as $(x - 1)(x - 2)$. If the new polynomial has the roots you expect, the method is right.

</section>

<section data-box="connections">

## Connections

This builds on [Vieta's formulas](/pathway/polynomials/02-vieta-any-degree/) and the [recursive lists](/pathway/sequences-series/04-recursive-and-special/) from Level 3. [Complex numbers](/pathway/complex-numbers/03-roots-of-unity/) use the same ideas for the roots of $x^n - 1$.

</section>

<section data-box="summary">

## Remember this

- New root $y = f(r)$: solve for $r$ and substitute into $P$.
- Roots times $k$: coefficients times $1, k, k^2, \dots$
- Reciprocal roots: reverse the coefficients.
- $(c - r)(c - s) \cdots$ is $\pm P(c)$.
- Power sums of roots of $x^2 - ax + b$: $p_n = a\,p_{n-1} - b\,p_{n-2}$, with $p_0 = 2$.

</section>
