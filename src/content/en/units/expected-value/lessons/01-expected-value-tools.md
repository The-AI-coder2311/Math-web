---
title: "The Expected Value Toolkit"
summary: Use weighted averages, linearity, and the waiting-time rule to find what happens on average, and decide when a game is worth playing.
minutes: 14
---

A carnival game costs \$3. You roll one die. Roll a 6 and you win \$12. Roll a 4 or 5 and you win \$3 back. Anything else, you win nothing. Should you play? You can't know what will happen on one roll, but you can know exactly what happens **on average**, and that's what decides whether a game is fair.

> **The big idea:** The expected value is a weighted average: multiply each outcome by its probability and add. Three tools do most of the work on contests: the weighted average itself, linearity (the average of a sum is the sum of the averages), and the waiting-time rule (if each try succeeds with chance $p$, you wait $\frac{1}{p}$ tries on average).

## Why a weighted average?

Imagine playing the carnival game 600 times. About 100 rolls are 6s, about 200 are 4s or 5s, and about 300 are 1s, 2s or 3s. Your total winnings are about

$$100 \times 12 + 200 \times 3 + 300 \times 0 = 1800$$

dollars, which is \$3 per game. Dividing by 600 is the same as weighting each prize by its probability:

$$\frac{1}{6} \times 12 + \frac{2}{6} \times 3 + \frac{3}{6} \times 0 = 3$$

The game pays back \$3 on average and costs \$3, so it's exactly fair. A game is **fair** when its expected gain is 0.

## Example 1: A spinner with uneven slices

A spinner lands on 10 with probability $\frac{1}{2}$, on 20 with probability $\frac{1}{3}$, and on 60 with probability $\frac{1}{6}$. What's the expected result?

**Weight each outcome:**

$$\frac{1}{2} \times 10 + \frac{1}{3} \times 20 + \frac{1}{6} \times 60 = 5 + \frac{20}{3} + 10 = \frac{65}{3}$$

That's about 21.7, a number the spinner never lands on. That's fine. An expected value is an average, not a promise.

What's the expected value of one roll of a fair 8-sided die numbered 1 to 8?

<details class="check"><summary>Show the answer</summary>

Each face has chance $\frac{1}{8}$, so the expected value is $\frac{1 + 2 + \dots + 8}{8} = \frac{36}{8} = \frac{9}{2}$.

</details>

## Example 2: Waiting for a 6

You roll a die until a 6 appears. How many rolls do you expect to make?

**The first-step trick:** Call the answer $E$. You always make one roll. With chance $\frac{1}{6}$ you're done. With chance $\frac{5}{6}$ you're back where you started, so you still expect $E$ more rolls:

$$E = 1 + \frac{5}{6}E$$

Subtract $\frac{5}{6}E$ from both sides to get $\frac{1}{6}E = 1$, so $E = 6$.

**The rule:** The same steps with a success chance of $p$ give $E = 1 + (1 - p)E$, so $E = \frac{1}{p}$. Waiting for heads takes 2 flips on average, and waiting for a sum of 7 on two dice takes 6 rolls, since that chance is $\frac{6}{36} = \frac{1}{6}$.

![Bars that shrink from left to right, showing the chance that the first success comes on each roll.](/diagrams/expected-value/waiting-time)

## Example 3: Collecting all the prizes

A cereal box holds one of 3 toys, each equally likely. How many boxes do you expect to buy to get all 3?

**Split the wait into stages.** The first box always gives a new toy: 1 box. After that, a new toy comes with chance $\frac{2}{3}$, so you wait $\frac{3}{2}$ boxes on average. For the last toy, the chance is $\frac{1}{3}$, so you wait 3 boxes.

**Linearity adds the stages:**

$$1 + \frac{3}{2} + 3 = \frac{11}{2}$$

The stages have different lengths, but each one is a waiting-time problem, and the average of the total is the total of the averages.

## Example 4: Should you roll again?

You roll a die and may reroll it **once**. If you reroll, you must keep the second roll. You win the number you keep. What's the best plan, and what's its expected value?

**Compare each first roll with a reroll.** A reroll is worth $3.5$ on average. So keep any first roll bigger than 3.5, which means keeping 4, 5 or 6, and reroll a 1, 2 or 3.

**Find the expected value of that plan:**

$$\frac{1}{6}(4 + 5 + 6) + \frac{3}{6} \times 3.5 = \frac{15}{6} + \frac{7}{4} = \frac{17}{4}$$

The option to reroll raises the average from 3.5 to 4.25.

<section data-box="deeper">

## Going deeper

Plans with several decisions are solved **from the end backward**. Each decision compares what you have now with the expected value of continuing.

**A harder one:** Now you may reroll up to **twice**. What's the expected value of the best plan?

**Start at the last decision.** With one reroll left, Example 4 says continuing is worth $\frac{17}{4}$.

**Now the first roll.** Keep it only if it beats $\frac{17}{4}$, which means a 5 or 6. Otherwise, continue and get $\frac{17}{4}$ on average:

$$\frac{1}{6}(5 + 6) + \frac{4}{6} \times \frac{17}{4} = \frac{11}{6} + \frac{17}{6} = \frac{28}{6} = \frac{14}{3}$$

Notice that the keeping rule gets stricter when you have more chances left.

Try it: you flip a coin up to 3 times, stopping at your first heads. What's the expected number of flips?

<details class="check"><summary>Show the answer</summary>

You make 1 flip for sure, a second flip with chance $\frac{1}{2}$ (the first was tails), and a third with chance $\frac{1}{4}$. Linearity gives $1 + \frac{1}{2} + \frac{1}{4} = \frac{7}{4}$.

</details>

</section>

<section data-box="challenge">

## Challenge problem

You roll a fair die until you roll a 6, and you add up every roll, including the 6. What is the expected total?

<details class="check"><summary>Show a hint</summary>

How many rolls do you expect before the 6, and what does each of those average?

</details>

<details class="check"><summary>Show the solution</summary>

You expect 6 rolls in all, so 5 rolls before the 6. Each roll before the 6 is a 1, 2, 3, 4 or 5, equally likely, so it averages 3. By linearity, the expected total is

$$5 \times 3 + 6 = 21$$

**Answer:** 21

</details>

</section>

<section data-box="traps">

## Common traps

**Forgetting the cost.** In the opening game, the expected **prize** is \$3, but the expected **gain** is $3 - 3 = 0$. Read which one the question asks for.

**Averaging the outcomes instead of weighting them.** In Example 1, averaging 10, 20 and 60 gives 30. That's only right when every outcome is equally likely.

**Counting the waiting time as $\frac{1}{p} - 1$.** The rule $\frac{1}{p}$ counts the successful try too. "How many failures before the first success?" is $\frac{1}{p} - 1$.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** "Expected," "on average," "average number of," or "fair game."

**Pick the tool:** A short list of outcomes means a weighted average. A count that splits into pieces or stages means linearity. "Until" means the waiting-time rule or the first-step equation.

**Time:** One to two minutes once the tool is chosen. If you're writing a table with more than 20 rows, look for linearity instead.

**Check your answer:** The expected value must sit between the smallest and largest possible outcomes.

</section>

<section data-box="connections">

## Connections

This builds on [expected value](/pathway/data-chance/04-expected-value/) from Level 2 and [linearity of expectation](/pathway/advanced-counting/05-linearity-of-expectation/) from Level 3. Next, [states and recursion](/pathway/expected-value/02-states-and-recursion/) turns the first-step trick into a tool for games with many positions.

</section>

<section data-box="summary">

## Remember this

- Expected value = sum of (outcome × probability).
- A fair game has an expected gain of 0.
- Waiting for a success with chance $p$ takes $\frac{1}{p}$ tries on average.
- Split long waits into stages and add their averages.
- With decisions, work backward: keep what beats the value of continuing.

</section>
