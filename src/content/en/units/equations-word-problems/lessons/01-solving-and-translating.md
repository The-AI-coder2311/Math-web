---
title: "Solving and Translating"
summary: Use a letter for the number you don't know, solve equations by keeping them balanced, and turn English sentences into math.
minutes: 12
---

In Level 1, you solved problems with boxes and by working backwards. Those methods are great, but some stories get too tangled for them. Try this one: "Three consecutive whole numbers add up to 54. What are they?" You could guess and check. In this lesson, you'll learn a way that works every time, and it's the same way that handles problems far too tangled for guessing.

> **The big idea:** Give the unknown number a name, usually a letter. Write down what the story says about it. Then the story is an **equation**, and you can solve it by doing the same thing to both sides.

## Why doing the same thing to both sides works

A letter stands for a number we don't know yet. An equation says that two things are equal, like a balanced scale. If you add a 5-pound weight to one side only, the scale tips. If you add 5 pounds to both sides, it stays balanced. So anything you do to both sides keeps the equation true.

To solve $3x + 5 = 20$, we want $x$ alone on one side. So we undo what's been done to it, in reverse order, the same way as working backwards:

| Step | What you do | Result |
|---|---|---|
| Start | | $3x + 5 = 20$ |
| Undo adding 5 | Subtract 5 from both sides | $3x = 15$ |
| Undo multiplying by 3 | Divide both sides by 3 | $x = 5$ |

**Check it** by putting 5 back in: $3 \times 5 + 5 = 20$. It works. Always check, because it only takes a few seconds.

## Example 1: Letters on both sides

Solve $5x - 3 = 2x + 12$.

**What's the plan?** Get all of the letters on one side, and all of the numbers on the other.

- Subtract $2x$ from both sides: $3x - 3 = 12$.
- Add 3 to both sides: $3x = 15$.
- Divide both sides by 3: $x = 5$.

**Check:** The left side is $5 \times 5 - 3 = 22$, and the right side is $2 \times 5 + 12 = 22$.

Try one yourself. Solve $4x + 7 = 2x + 19$.

<details class="check"><summary>Show the answer</summary>

Subtract $2x$ from both sides to get $2x + 7 = 19$. Subtract 7 to get $2x = 12$, so $x = 6$. Check: both sides equal 31.

</details>

![A balance scale with one side of the equation on each end.](/diagrams/equations-word-problems/balance)

## Example 2: Multiplying out parentheses

Solve $3(x + 4) = 27$.

Parentheses mean that the 3 multiplies **everything** inside. Picture 3 bags, and each bag holds $x$ marbles and 4 more. In total, there are $3x$ marbles and 12 more:

$$3x + 12 = 27$$

So $3x = 15$, and $x = 5$. You could also divide both sides by 3 first, which gives $x + 4 = 9$ and the same answer. Either path works, so choose the one that looks easier.

## Example 3: Translating words

Contest problems are in words, so you need to turn the words into symbols.

| The words | The math |
|---|---|
| 5 more than a number | $n + 5$ |
| 5 less than a number | $n - 5$ |
| Twice a number | $2n$ |
| A number divided by 4 | $\frac{n}{4}$ |
| Three consecutive whole numbers | $n, \ n + 1, \ n + 2$ |
| Three consecutive even numbers | $n, \ n + 2, \ n + 4$ |

Now try the opening problem. Let $n$ be the smallest of the three numbers:

$$n + (n + 1) + (n + 2) = 54$$

That simplifies to $3n + 3 = 54$. Subtract 3 to get $3n = 51$, and divide by 3 to get $n = 17$. The numbers are 17, 18, and 19.

**Check:** $17 + 18 + 19 = 54$.

## Example 4: A contest-style question

When 12 is added to a certain number, the result is 3 times the number decreased by 2. What's the number?

**What do we know?** Let's call the number $n$. The story describes one amount in two ways.

**How do we translate it?** "12 is added to a number" is $n + 12$. "3 times the number decreased by 2" is $3n - 2$. These are equal:

$$n + 12 = 3n - 2$$

Subtract $n$ from both sides to get $12 = 2n - 2$. Add 2 to get $14 = 2n$. So $n = 7$.

**Check:** $7 + 12 = 19$, and $3 \times 7 - 2 = 19$.

<section data-box="deeper">

## Going deeper

Not every equation has one answer. Some have none, and some are true for every number. Contests like to ask about this.

**Compare these two:**

- $2x + 3 = 2x + 5$: Subtract $2x$ from both sides, and you're left saying that 3 equals 5. That's never true, so there's **no solution**.
- $2(x + 3) = 2x + 6$: Multiply out the left side, and both sides match. It's true for **every** $x$.

The clue is that the $x$ terms cancel. Then whatever is left decides what happens.

**A harder one:** What value of $a$ makes $3x + a = 3(x + 2)$ true for every $x$?

Multiply out the right side to get $3x + 6$. The $x$ terms already match, so the other parts have to match too. So $a = 6$. For any other value of $a$, the equation would have no solution.

Try this. What value of $k$ makes $4x + k = 2(2x + 5)$ true for every $x$?

<details class="check"><summary>Show the answer</summary>

The right side is $4x + 10$. The $x$ terms match, so $k$ must be 10.

</details>

</section>

<section data-box="challenge">

## Challenge problem

Three consecutive odd numbers add up to 87. What is the largest of the three?

<details class="check"><summary>Show a hint</summary>

Call the middle number $m$. The others are $m - 2$ and $m + 2$.

</details>

<details class="check"><summary>Show the solution</summary>

With the middle number $m$, the sum is $(m - 2) + m + (m + 2) = 3m = 87$, so $m = 29$. The numbers are 27, 29 and 31.

**Answer:** 31

</details>

</section>

<section data-box="traps">

## Common traps

**Reversing "less than."** "5 less than a number" is $n - 5$, not $5 - n$. The words come in the opposite order from the math. Test it with a real number: 5 less than 12 is 7, which is $12 - 5$.

**Only multiplying part of the parentheses.** Writing $3(x + 4)$ as $3x + 4$ is a common mistake. The 3 has to multiply both parts. Test it with $x = 1$: $3(1 + 4) = 15$, but $3 \times 1 + 4 = 7$. They aren't equal, so the second can't be right.

**Doing something to one side only.** Going from $3x + 5 = 20$ to $3x = 20$ removes the 5 from one side but doesn't change the other. Whatever you do, do it to both sides.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** Look for "a number," "consecutive," or a sentence comparing two amounts.

**Define your letter in words.** Write "$n$ = the smallest number" on your paper. It stops you from answering the wrong question.

**Test the choices:** On a multiple-choice contest, you can often plug in answer choices instead of solving. Start with the middle choice. This is especially useful when an equation looks messy.

**Time:** A minute or less. Always check your answer against the story, not only the equation.

</section>

<section data-box="connections">

## Connections

Solving is [working backwards](/pathway/logic-patterns/03-working-backwards/) in a new form. The next lesson uses equations for [ages and number stories](/pathway/equations-word-problems/02-age-and-number-stories/), and the [Algebra Toolkit](/pathway/algebra-toolkit/) takes it further.

</section>

<section data-box="summary">

## Remember this

- Whatever you do to one side, do to the other.
- Undo steps in reverse order.
- A number outside parentheses multiplies everything inside.
- "5 less than $n$" means $n - 5$.
- Check your answer in the original story.

</section>
