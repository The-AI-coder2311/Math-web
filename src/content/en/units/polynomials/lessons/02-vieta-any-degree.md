---
title: "Vieta's Formulas for Any Degree"
summary: Read the sum, the pairwise products, and the product of a polynomial's roots straight from its coefficients, then combine them to answer questions about the roots without finding them.
minutes: 15
---

The roots of $x^3 - 7x^2 + 3x + 5$ are messy. Finding them takes work, and one of them is an ugly square root. But a contest question about them might only ask for the sum of their squares, and that takes ten seconds. The coefficients already know a lot about the roots.

> **The big idea:** If $r$, $s$ and $t$ are the roots of $x^3 + bx^2 + cx + d$, then $r + s + t = -b$, $rs + st + tr = c$, and $rst = -d$. The signs alternate: minus, plus, minus. Most root questions can be rewritten using only these three quantities.

## Why the coefficients know the roots

A cubic with leading coefficient 1 and roots $r$, $s$, $t$ factors as $(x - r)(x - s)(x - t)$. Multiply it out:

$$(x - r)(x - s)(x - t) = x^3 - (r + s + t)x^2 + (rs + st + tr)x - rst$$

Match this with $x^3 + bx^2 + cx + d$ term by term, and Vieta's formulas fall out. Each coefficient is built from the roots in a symmetric way: swapping any two roots doesn't change it. That's why expressions that treat all the roots the same, like the sum of their squares, can always be rebuilt from the coefficients. If the leading coefficient is $a$ instead of 1, divide everything by $a$ first: the sum is $-\frac{b}{a}$, the pairwise sum is $\frac{c}{a}$, and the product is $-\frac{d}{a}$.

**The pattern for any degree:** the sum of the roots taken one at a time, two at a time, three at a time, and so on, matches the coefficients in order, with signs alternating minus, plus, minus, plus. For a degree-4 polynomial, the product of all four roots has a plus sign.

## Example 1: Read them off

The cubic $x^3 - 6x^2 + 11x - 6$ has roots 1, 2 and 3. Check Vieta's formulas.

- Sum: $1 + 2 + 3 = 6$, and $-b = 6$.
- Pairwise products: $1 \times 2 + 2 \times 3 + 3 \times 1 = 11$, and $c = 11$.
- Product: $1 \times 2 \times 3 = 6$, and $-d = 6$.

All three match. Testing on a polynomial with roots you know is the best way to remember the signs.

For $2x^3 + 4x^2 - 6x + 10$, what's the product of the roots?

<details class="check"><summary>Show the answer</summary>

The product is $-\frac{d}{a} = -\frac{10}{2} = -5$.

</details>

## Example 2: The sum of the squares

Let $r$, $s$, $t$ be the roots of $x^3 - 6x^2 + 11x - 6$. Find $r^2 + s^2 + t^2$ without using the roots.

**Square the sum.** $(r + s + t)^2 = r^2 + s^2 + t^2 + 2(rs + st + tr)$. Solve for the squares:

$$r^2 + s^2 + t^2 = 6^2 - 2 \times 11 = 14$$

Check with the roots: $1 + 4 + 9 = 14$.

## Example 3: The sum of the reciprocals

With the same roots, find $\frac{1}{r} + \frac{1}{s} + \frac{1}{t}$.

**Use a common denominator:**

$$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{st + tr + rs}{rst} = \frac{11}{6}$$

Check: $1 + \frac{1}{2} + \frac{1}{3} = \frac{11}{6}$.

## Example 4: Roots in a pattern

The roots of $x^3 - 12x^2 + kx - 28$ form an arithmetic sequence. Find $k$.

**Name the roots to use the pattern.** Call them $m - d$, $m$, $m + d$. Their sum is $3m = 12$, so $m = 4$.

**Use the product.** $(4 - d) \times 4 \times (4 + d) = 28$, so $16 - d^2 = 7$ and $d = 3$. The roots are 1, 4 and 7.

**Find $k$**, the pairwise sum: $1 \times 4 + 4 \times 7 + 7 \times 1 = 4 + 28 + 7 = 39$.

## Example 5: Roots as a box

The length, width and height of a box are the three roots of $x^3 - 9x^2 + 26x - 24$. Find the volume, the surface area, and the length of the longest diagonal inside the box.

**Volume** is the product of the three edges, which is the product of the roots: $-(-24) = 24$.

**Surface area** is $2(\ell w + wh + h\ell)$, which is twice the pairwise sum: $2 \times 26 = 52$.

**The longest diagonal** runs from one corner to the opposite corner, with length $\sqrt{\ell^2 + w^2 + h^2}$. Use the sum-of-squares identity: $\ell^2 + w^2 + h^2 = 9^2 - 2 \times 26 = 29$, so the diagonal is $\sqrt{29}$.

None of these needed the edges themselves, which turn out to be 2, 3 and 4. A contest problem might hide the polynomial inside a word problem like this one, so watch for three unknowns that appear only through their sum, pairwise products and product.

![A rectangular box with edges of length 2, 3 and 4.](/diagrams/polynomials/root-box)

<section data-box="deeper">

## Going deeper

Some expressions in the roots are hidden values of the polynomial itself.

**A harder one:** Let $r$, $s$, $t$ be the roots of $P(x) = x^3 - 2x^2 + 5x - 3$. Find $(1 + r)(1 + s)(1 + t)$.

**The slow route:** expand to $1 + (r + s + t) + (rs + st + tr) + rst$ and use Vieta: $1 + 2 + 5 + 3 = 11$.

**The fast route:** $P(x) = (x - r)(x - s)(x - t)$. Put in $x = -1$:

$$P(-1) = (-1 - r)(-1 - s)(-1 - t) = -(1 + r)(1 + s)(1 + t)$$

So the answer is $-P(-1) = -(-1 - 2 - 5 - 3) = 11$. Both routes agree.

**The general fact:** for a monic polynomial, $(c - r)(c - s)(c - t) = P(c)$. Plugging in a number gives a product over all the roots at once.

Try it: with the same $P$, find $(2 - r)(2 - s)(2 - t)$.

<details class="check"><summary>Show the answer</summary>

It's $P(2) = 8 - 8 + 10 - 3 = 7$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Let $r$, $s$ and $t$ be the roots of $x^3 - 6x^2 + 11x - 6$. Find $(r + 1)(s + 1)(t + 1)$.

<details class="check"><summary>Show a hint</summary>

Expand, or plug $x = -1$ into the polynomial.

</details>

<details class="check"><summary>Show the solution</summary>

Expanding: $(r + 1)(s + 1)(t + 1) = rst + (rs + st + tr) + (r + s + t) + 1 = 6 + 11 + 6 + 1 = 24$.

Check with $P(-1) = -1 - 6 - 11 - 6 = -24$, and $(r + 1)(s + 1)(t + 1) = -P(-1) = 24$. (The roots are 1, 2, 3, and $2 \times 3 \times 4 = 24$.)

**Answer:** 24

</details>

</section>

<section data-box="traps">

## Common traps

**Wrong sign on the sum.** For $x^3 - 6x^2 + \dots$, the sum of the roots is $+6$, not $-6$. The sum is always minus the second coefficient.

**Forgetting the leading coefficient.** For $2x^3 + \dots$, divide every coefficient by 2 before reading off the sums.

**Missing terms.** In $x^3 - 7x + 6$, there is no $x^2$ term, so its coefficient is 0 and the roots add to 0.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** a question about the roots of a polynomial that you can't easily solve, especially a sum, product, or sum of squares.

**Rewrite first.** Turn the target into sums and products: $r^2 + s^2 + t^2$, reciprocals, $(1 + r)(1 + s)(1 + t)$. Then plug in Vieta.

**Time:** One to two minutes. Test your sign rules on a quick example like $(x - 1)(x - 2)$ if you're unsure.

**Don't solve unless you must.** If the roots look ugly, that's a strong hint the problem wants Vieta instead. If they look nice, like 1, 2 and 3, finding them first can be a fast way to check your answer.

</section>

<section data-box="connections">

## Connections

This extends [Vieta for quadratics](/pathway/algebra-toolkit/03-quadratics-and-vieta/) from Level 3 and uses [the Factor Theorem](/pathway/polynomials/01-remainder-and-factor/). Next, [building new polynomials](/pathway/polynomials/03-building-new-polynomials/) changes the roots on purpose.

</section>

<section data-box="summary">

## Remember this

- Cubic $x^3 + bx^2 + cx + d$: sum $-b$, pairwise $c$, product $-d$.
- With leading coefficient $a$, divide by $a$ first.
- $r^2 + s^2 + t^2 = (\text{sum})^2 - 2(\text{pairwise})$.
- $\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{\text{pairwise}}{\text{product}}$.
- $(c - r)(c - s)(c - t) = P(c)$ for a monic polynomial.

</section>
