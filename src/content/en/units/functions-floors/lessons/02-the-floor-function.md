---
title: The Floor Function
summary: The floor rounds a number down to an integer. Learn to trap it between inequalities, group equal values, and count multiples with it.
minutes: 13
---

A number $x$ times its own floor equals 40. It isn't 8 times 5, because the floor of 8 is 8. It isn't $\sqrt{40}$ either. There's exactly one positive number that works, and you can find it with one short inequality. The floor looks like a strange symbol, but it always hides an ordinary integer that you can name and trap.

> **The big idea:** $\lfloor x \rfloor$ is the greatest integer that is not above $x$. The statement $\lfloor x \rfloor = n$ means exactly $n \le x < n + 1$. Turning a floor into that inequality solves most floor problems.

## Why the floor is useful

Contests often count things that come in whole pieces: full boxes, complete weeks, or multiples of a number. Division gives you a decimal, and the floor keeps the whole part.

Positive numbers are easy: $\lfloor 6.8 \rfloor = 6$ and $\lfloor 9 \rfloor = 9$. For negative numbers, picture the number line. The floor always steps to the **left**. So $\lfloor -2.3 \rfloor = -3$, because $-2$ is to the right of $-2.3$.

The leftover part, $x - \lfloor x \rfloor$, is called the **fractional part** and is sometimes written $\{x\}$. It's always at least 0 and less than 1, even for negative numbers.

What are $\lfloor -5.1 \rfloor$ and the fractional part of $-5.1$?

<details class="check"><summary>Show the answer</summary>

The floor is $-6$. The fractional part is $-5.1 - (-6) = 0.9$.

</details>

![The graph of the floor function, a staircase whose steps include their left ends only.](/diagrams/functions-floors/staircase)

## Example 1: Counting multiples

How many multiples of 8 are there from 1 to 150?

**Divide and take the floor.** $150 \div 8 = 18.75$, so $\left\lfloor \frac{150}{8} \right\rfloor = 18$. The multiples are $8 \times 1$ through $8 \times 18 = 144$, and the next one, 152, is too big.

**For a range that doesn't start at 1, subtract.** From 100 to 150, take the 18 multiples up to 150 and remove the multiples up to 99. There are $\left\lfloor \frac{99}{8} \right\rfloor = 12$ of those, which leaves $18 - 12 = 6$. Use 99 and not 100, so that a multiple sitting exactly at the start of the range would be kept.

## Example 2: Trapping an integer

For how many integers $n$ is $\left\lfloor \frac{n}{4} \right\rfloor = 7$?

**Rewrite the floor as an inequality:** $7 \le \frac{n}{4} < 8$.

**Multiply by 4:** $28 \le n < 32$. So $n$ is 28, 29, 30 or 31, which makes 4 integers.

There's a pattern here. Dividing by 4 puts the integers into blocks of 4 with the same floor. Dividing by 10 makes blocks of 10, which is why the floor of $\frac{n}{10}$ removes the last digit of a positive integer.

## Example 3: A number times its floor

Find the positive number $x$ with $x \lfloor x \rfloor = 40$.

**Name the floor.** Let $n = \lfloor x \rfloor$. Then $x = \frac{40}{n}$, and $n \le x < n + 1$.

**Multiply the inequality by $n$:** $n^2 \le 40 < n(n + 1)$.

**Test values:** for $n = 6$, that says $36 \le 40 < 42$, which is true. For $n = 5$, it says $40 < 30$, which is false. For $n = 7$, it says $49 \le 40$, which is false.

So $n = 6$ and $x = \frac{40}{6} = \frac{20}{3}$. **Check:** $\frac{20}{3}$ is about 6.67, so its floor is 6, and $6 \times \frac{20}{3} = 40$.

## Example 4: Adding many floors

Find $\lfloor \sqrt{1} \rfloor + \lfloor \sqrt{2} \rfloor + \cdots + \lfloor \sqrt{15} \rfloor$.

**Group the equal terms.** $\lfloor \sqrt{n} \rfloor = k$ means $k^2 \le n < (k + 1)^2$. So the value changes only at perfect squares.

| Value | Which $n$ | How many | Total |
|---|---|---|---|
| 1 | 1 to 3 | 3 | 3 |
| 2 | 4 to 8 | 5 | 10 |
| 3 | 9 to 15 | 7 | 21 |

The sum is $3 + 10 + 21 = 34$. The group sizes 3, 5, 7 are the gaps between perfect squares, so they go up by 2 each time.

<section data-box="deeper">

## Going deeper

When a floor contains a multiple of $x$, split $x$ into its integer part and its fractional part.

**A harder one:** what values can $\lfloor 2x \rfloor - 2\lfloor x \rfloor$ take?

Write $x = k + f$, where $k$ is an integer and $0 \le f < 1$. Then $\lfloor 2x \rfloor = \lfloor 2k + 2f \rfloor = 2k + \lfloor 2f \rfloor$, because an integer can move out of a floor. And $2\lfloor x \rfloor = 2k$. So the difference is $\lfloor 2f \rfloor$.

Since $2f$ is at least 0 and less than 2, its floor is 0 or 1. It's 0 when $f < \frac{1}{2}$, and 1 when $f \ge \frac{1}{2}$. So this strange expression is a test: it tells you whether $x$ is in the second half of its unit interval.

Try it: how many different values can $\lfloor 3x \rfloor - 3\lfloor x \rfloor$ take?

<details class="check"><summary>Show the answer</summary>

It equals $\lfloor 3f \rfloor$, and $3f$ is at least 0 and less than 3. So it can be 0, 1 or 2, which is 3 values.

</details>

</section>

<section data-box="challenge">

## Challenge problem

How many real numbers $x$ with $0 \le x < 10$ satisfy $\{x\} = \frac{x}{10}$? (Here $\{x\} = x - \lfloor x \rfloor$.)

<details class="check"><summary>Show a hint</summary>

Let $n = \lfloor x \rfloor$. Replace $\{x\}$ with $x - n$ and solve for $x$.

</details>

<details class="check"><summary>Show the solution</summary>

With $n = \lfloor x \rfloor$, the equation is $x - n = \frac{x}{10}$. So $\frac{9x}{10} = n$, and $x = \frac{10n}{9} = n + \frac{n}{9}$.

For the floor of $x$ to be $n$, the extra part $\frac{n}{9}$ must be at least 0 and less than 1. So $n$ can be 0, 1, 2, and so on up to 8. The value $n = 9$ fails, because it gives $x = 10$. Each of the 9 values of $n$ gives one $x$.

**Answer:** 9

</details>

</section>

<section data-box="traps">

## Common traps

**Rounding negatives toward 0.** $\lfloor -4.2 \rfloor$ is $-5$, not $-4$. Step left.

**Splitting a sum.** $\lfloor a + b \rfloor$ isn't always $\lfloor a \rfloor + \lfloor b \rfloor$. With $a = b = 0.5$, the first is 1, and the second is 0. You can move out only an integer.

**Forgetting the strict side.** In $n \le x < n + 1$, the left end is included, and the right end isn't. Check both ends when you count.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** the half-bracket symbol, "the greatest integer less than or equal to," or a count of multiples.

**Name the floor $n$,** write $n \le x < n + 1$, and test integers. There are usually only one or two to try.

**For a long sum of floors,** never add term by term. Find where the value changes, and multiply each value by its group size.

**Time:** one to three minutes. Check your answer in the original equation, since a bad floor shows up right away.

</section>

<section data-box="connections">

## Connections

You've used floors before without the symbol, to count multiples in [Primes & Remainders](/pathway/primes-remainders/02-counting-divisors/) and to count [the zeros at the end of a factorial](/pathway/primes-remainders/05-factorial-zeros/). The overlap trick for counting multiples of two numbers comes from [Smart Counting](/pathway/smart-counting/01-overlaps/). In Level 4, a floor also counts the digits of a huge number with [logarithms](/pathway/logarithms/02-log-rules/).

</section>

<section data-box="summary">

## Remember this

- $\lfloor x \rfloor = n$ means $n \le x < n + 1$.
- From 1 to $N$, there are $\left\lfloor \frac{N}{k} \right\rfloor$ multiples of $k$.
- An integer can move out of a floor: $\lfloor x + 5 \rfloor = \lfloor x \rfloor + 5$.
- Write $x = k + f$ with $0 \le f < 1$ when the floor holds a multiple of $x$.
- For a sum of floors, group the equal terms.

</section>
