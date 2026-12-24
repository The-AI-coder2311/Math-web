---
title: "What a Logarithm Asks"
summary: Read a logarithm as a question about exponents, evaluate logs by rewriting numbers as powers, and use logs to estimate how many digits a huge number has.
minutes: 13
---

How many times do you have to double 1 to pass a million? You could double over and over: 2, 4, 8, 16, and so on. Or you could notice that $2^{10} = 1024$, which is about a thousand, so $2^{20}$ is about a million. The question "what power of 2 gives a million?" has a name. Its answer is written $\log_2 1{,}000{,}000$, and it's a little less than 20.

> **The big idea:** A logarithm asks a question about exponents. $\log_b x$ is the power you raise $b$ to in order to get $x$. In symbols, $\log_b x = y$ means exactly the same thing as $b^y = x$. Every log problem can be turned into an exponent problem, and that's usually the first step.

## Why logs are the reverse of powers

Raising to a power and taking a log undo each other, the way multiplying and dividing do. Start with 3, raise 2 to that power, and get 8. Now ask "what power of 2 gives 8?" and you're back to 3. So $\log_2 8 = 3$ because $2^3 = 8$.

The number $b$ is called the **base**. It must be positive and not equal to 1. The number $x$ inside the log must be positive, since a positive base raised to any power is positive. That's why $\log_2 0$ and $\log_2(-4)$ don't exist.

Two values come up constantly. Since $b^1 = b$, we have $\log_b b = 1$. Since $b^0 = 1$, we have $\log_b 1 = 0$.

When the base isn't written, as in $\log 1000$, it's 10. So $\log 1000 = 3$.

## Example 1: Rewrite as a power

Find $\log_2 32$, $\log_5 \frac{1}{25}$, and $\log_{10} 0.001$.

**Ask the question each log asks.**

- What power of 2 gives 32? Since $2^5 = 32$, the answer is 5.
- What power of 5 gives $\frac{1}{25}$? Since $5^{-2} = \frac{1}{25}$, the answer is $-2$.
- What power of 10 gives $0.001$? Since $10^{-3} = 0.001$, the answer is $-3$.

Notice that logs can be negative. A negative log means the number is between 0 and 1.

What is $\log_3 81$?

<details class="check"><summary>Show the answer</summary>

Since $3^4 = 81$, the answer is 4.

</details>

## Example 2: When the answer is a fraction

Find $\log_9 27$.

**Write both numbers as powers of the same base.** Both 9 and 27 are powers of 3: $9 = 3^2$ and $27 = 3^3$. We want $9^y = 27$:

$$(3^2)^y = 3^3$$

So $3^{2y} = 3^3$, which means $2y = 3$ and $y = \frac{3}{2}$.

**Check:** $9^{3/2}$ means the square root of 9, cubed. That's $3^3 = 27$.

## Example 3: Estimating a log

Between which two whole numbers is $\log_2 100$?

**Find the nearest powers.** $2^6 = 64$ and $2^7 = 128$. Since 100 is between them, $\log_2 100$ is between 6 and 7.

This kind of estimate is often all a contest needs, especially when the answer choices are far apart. Since 100 is closer to 128 than to 64, you can even guess the log is closer to 7, and it is: about 6.64.

![A ruler marked 1, 2, 4, 8 and so on up to 128, equally spaced, with the exponents 0 to 7 underneath.](/diagrams/logarithms/doubling-ruler)

## Example 4: How many digits?

The number $2^{100}$ is huge. How many digits does it have? Use $\log 2 \approx 0.30103$.

**Connect digits to logs.** A number with $d$ digits is at least $10^{d-1}$ and less than $10^d$. So its log (base 10) is at least $d - 1$ and less than $d$. The number of digits is the whole-number part of the log, plus 1.

**Find the log.** $2^{100} = 10^{y}$ where $y = 100 \log 2 \approx 30.103$, using the rule that the log of a power is the power times the log, which the next lesson explains.

**Count.** The whole-number part is 30, so $2^{100}$ has 31 digits.

<section data-box="deeper">

## Going deeper

Logs turn comparisons of giant powers into comparisons of small numbers. Often you don't even need a calculator: rewrite the powers to share an exponent.

**A harder one:** Which is bigger, $2^{300}$ or $3^{200}$?

**Look for a shared exponent.** Both exponents are multiples of 100:

$$2^{300} = (2^3)^{100} = 8^{100} \qquad 3^{200} = (3^2)^{100} = 9^{100}$$

Since $9 > 8$, the number $3^{200}$ is bigger.

**Why logs agree:** $\log 2^{300} = 300 \log 2 \approx 90.3$ and $\log 3^{200} = 200 \log 3 \approx 95.4$. The bigger log goes with the bigger number, because $10^y$ grows as $y$ grows.

Try it: which is bigger, $5^{30}$ or $2^{70}$?

<details class="check"><summary>Show the answer</summary>

Use the shared exponent 10: $5^{30} = 125^{10}$ and $2^{70} = 128^{10}$. Since $128 > 125$, the number $2^{70}$ is bigger, but only barely.

</details>

</section>

<section data-box="challenge">

## Challenge problem

How many digits does $5^{100}$ have? Use $\log 2 \approx 0.30103$.

<details class="check"><summary>Show a hint</summary>

$\log 5 = \log 10 - \log 2$.

</details>

<details class="check"><summary>Show the solution</summary>

$\log 5 = 1 - 0.30103 = 0.69897$, so $\log 5^{100} = 69.897$. The whole-number part is 69, so $5^{100}$ has 70 digits.

A nice check: $2^{100}$ has 31 digits and $2^{100} \times 5^{100} = 10^{100}$ has 101. Digits of a product are about the sum of the digits, minus at most one, and $31 + 70 = 101$.

**Answer:** 70

</details>

</section>

<section data-box="traps">

## Common traps

**Mixing up base and answer.** $\log_2 8$ is 3, not 4 or $\frac{1}{4}$. Say it out loud: "2 to what power is 8?"

**Logs of zero or negative numbers.** No power of a positive base gives 0 or a negative number, so those logs don't exist. Contest equations sometimes produce such values, and they must be thrown out.

**Off-by-one digit counts.** $\log 1000 = 3$, but 1000 has 4 digits. The digit count is the whole-number part of the log plus 1.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** any $\log$, or a question like "what power," "how many digits," or "how many times must you multiply."

**First move:** rewrite the log as an exponent equation, and write every number as a power of one shared base, usually 2, 3, 5 or 10.

**Time:** under a minute for a direct evaluation. Memorize $\log 2 \approx 0.301$ and $\log 3 \approx 0.477$ for digit-counting questions.

</section>

<section data-box="connections">

## Connections

This builds on [exponents and giant powers](/pathway/modular-arithmetic/02-giant-powers/) and [geometric sequences](/pathway/sequences-series/03-geometric-sequences/), where each term is a power. Next, [the log rules](/pathway/logarithms/02-log-rules/) let you combine and simplify logs.

</section>

<section data-box="summary">

## Remember this

- $\log_b x = y$ means $b^y = x$.
- $\log_b 1 = 0$ and $\log_b b = 1$.
- The number inside a log must be positive.
- To evaluate, write both numbers as powers of one base.
- Digits of $N$: the whole-number part of $\log N$, plus 1.

</section>
