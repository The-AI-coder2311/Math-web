---
title: Functions as Machines
summary: Treat a function as a machine with an input and an output, and you can chain functions, run them backward, and solve for functions nobody gave you a formula for.
minutes: 13
---

A contest tells you that $f(3x + 1) = x^2 + 2$ and asks for $f(10)$. Many students plug in $x = 10$ and get 102. That's the wrong answer, and it's the most common mistake with functions. The formula says nothing about putting 10 into $x$. It says what happens when $3x + 1$ goes into the machine.

> **The big idea:** A function is a machine. Whatever sits inside the parentheses is the input, even if it's a whole expression. To use a rule, first make the input match what you want.

## Why the input matters

If $f(x) = 2x + 1$, the letter $x$ only marks a place. The rule says "double the input, then add 1." So $f(7) = 15$, $f(a) = 2a + 1$, and $f(x + 3) = 2(x + 3) + 1$. The whole input gets doubled, including the 3.

Now look at $f(3x + 1) = x^2 + 2$. The input is $3x + 1$. To learn about $f(10)$, you need the input to be 10, so solve $3x + 1 = 10$. That gives $x = 3$, and $f(10) = 3^2 + 2 = 11$.

If $g(x - 4) = 5x$ for every $x$, what is $g(2)$?

<details class="check"><summary>Show the answer</summary>

Make the input 2: $x - 4 = 2$, so $x = 6$. Then $g(2) = 5 \times 6 = 30$.

</details>

## Example 1: Two machines in a row

Let $f(x) = x^2 - 1$ and $g(x) = x + 4$. Find $f(g(2))$ and $g(f(2))$.

**The inside machine runs first.** For $f(g(2))$, $g(2) = 6$, and then $f(6) = 36 - 1 = 35$.

**For the other order,** $f(2) = 3$, and then $g(3) = 7$.

The two answers are very different. Order matters, in the same way that putting on socks and then shoes isn't the same as shoes and then socks.

![The same input sent through two function machines in both orders, with the result of each step shown.](/diagrams/functions-floors/two-machines)

## Example 2: Running a machine backward

If $f(x) = \frac{x + 5}{3}$ and $f(a) = 6$, what is $a$?

**Undo the steps in reverse order.** The machine adds 5 and then divides by 3. Going backward, multiply by 3 and then subtract 5: $6 \times 3 = 18$ and $18 - 5 = 13$. So $a = 13$.

**Check:** $\frac{13 + 5}{3} = 6$.

The machine that runs $f$ backward is called the **inverse function**, written $f^{-1}$. So $f^{-1}(6) = 13$. The small $-1$ doesn't mean "one over."

## Example 3: A made-up operation

For real numbers, define $a \diamond b = a^2 - b$. What is $(3 \diamond 2) \diamond 4$?

**A new symbol is a machine with two inputs.** Follow the rule, and start inside the parentheses: $3 \diamond 2 = 9 - 2 = 7$. Then $7 \diamond 4 = 49 - 4 = 45$.

Don't assume that familiar rules work. Here $3 \diamond 2 = 7$ but $2 \diamond 3 = 4 - 3 = 1$, so you can't swap the inputs.

## Example 4: The same machine many times

Let $f(x) = 1 - \frac{1}{x}$. Start with 3 and apply $f$ a total of 50 times. What do you get?

**Nobody does 50 steps.** Do a few and look for a cycle.

- Step 1: $f(3) = 1 - \frac{1}{3} = \frac{2}{3}$
- Step 2: $f\left(\frac{2}{3}\right) = 1 - \frac{3}{2} = -\frac{1}{2}$
- Step 3: $f\left(-\frac{1}{2}\right) = 1 + 2 = 3$

You're back at 3, so the values repeat every 3 steps. Since $50 = 3 \times 16 + 2$, step 50 matches step 2, and the answer is $-\frac{1}{2}$.

<section data-box="deeper">

## Going deeper

Sometimes you get no formula at all, only an equation the function obeys. This is a **functional equation**. The main tool is to choose clever inputs.

**A harder one:** a function satisfies $f(x) + 2f(6 - x) = x$ for every real number $x$. Find $f(1)$.

**Put in $x = 1$:** $f(1) + 2f(5) = 1$. Now $f(5)$ is in the way.

**Put in $x = 5$:** $f(5) + 2f(1) = 5$. The same two unknowns appear again, because $6 - 5 = 1$. That isn't luck. The step $x \to 6 - x$ goes back and forth between 1 and 5.

**Solve the pair.** Let $a = f(1)$ and $b = f(5)$. From the second equation, $b = 5 - 2a$. Put that into the first: $a + 2(5 - 2a) = 1$, so $10 - 3a = 1$ and $a = 3$. So $f(1) = 3$, and $b = -1$.

**Check:** $3 + 2 \times (-1) = 1$ and $-1 + 2 \times 3 = 5$.

Try it: a function satisfies $f(x) + f(1 - x) = 7$ for every real number $x$. What is $f\left(\frac{1}{2}\right)$?

<details class="check"><summary>Show the answer</summary>

Put in $x = \frac{1}{2}$. Then $1 - x$ is also $\frac{1}{2}$, so $2f\left(\frac{1}{2}\right) = 7$, and the answer is $\frac{7}{2}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

A function on the positive integers satisfies $f(xy) = f(x) + f(y)$ for all positive integers $x$ and $y$. If $f(10) = 14$ and $f(40) = 20$, what is $f(500)$?

<details class="check"><summary>Show a hint</summary>

Write everything in terms of $f(2)$ and $f(5)$.

</details>

<details class="check"><summary>Show the solution</summary>

Since $40 = 10 \times 4$, $f(4) = 20 - 14 = 6$. And $f(4) = f(2) + f(2)$, so $f(2) = 3$. Then $f(5) = f(10) - f(2) = 14 - 3 = 11$.

Since $500 = 2^2 \times 5^3$, $f(500) = 2 \times 3 + 3 \times 11 = 39$.

**Answer:** 39

</details>

</section>

<section data-box="traps">

## Common traps

**Plugging the target into $x$.** For $f(3x + 1) = x^2 + 2$, finding $f(10)$ means solving $3x + 1 = 10$. It doesn't mean using $x = 10$.

**Treating $f$ like a number.** $f(x + 3)$ usually isn't $f(x) + f(3)$. That works only if the problem says so.

**Reading $f(g(x))$ left to right.** The function closest to $x$ goes first.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** a function with a strange input, a made-up symbol, or "for all real numbers $x$."

**For a functional equation,** try easy inputs first: 0, 1, and any value that makes two inputs equal or swaps them.

**For many repeats,** compute until a value comes back. Then divide the number of steps by the cycle length, and use the remainder.

**Time:** under a minute for chains and made-up symbols, and two to three minutes for a functional equation. Checking the answer takes a few seconds, so do it.

</section>

<section data-box="connections">

## Connections

Undoing steps in reverse is [working backwards](/pathway/logic-patterns/03-working-backwards/) with new notation. The cycle trick is the one you used for [giant powers](/pathway/modular-arithmetic/02-giant-powers/). And the rule $f(xy) = f(x) + f(y)$ is the most important property of [logarithms](/pathway/logarithms/02-log-rules/), which you'll meet in Level 4.

</section>

<section data-box="summary">

## Remember this

- Whatever is inside the parentheses is the input.
- To use $f(3x + 1) = \ldots$, set $3x + 1$ equal to the input you want.
- In $f(g(x))$, $g$ goes first.
- To run a function backward, undo its steps in reverse order.
- For a functional equation, choose inputs that make the same unknowns appear twice.

</section>
