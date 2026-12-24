---
title: "States and Recursion"
summary: Turn a game that could go on forever into a few positions, write one equation for each, and solve for probabilities and expected waiting times.
minutes: 15
---

You flip a coin until you get two heads in a row. How many flips does that take on average? The game has no last flip. It could, in principle, go on forever. So you can't list every outcome. Instead, notice that at any moment, only one thing about the past matters: did your last flip land heads? That single fact is the game's **state**, and it turns an endless game into two equations.

> **The big idea:** Describe the game by its **states**, the few facts about the past that affect the future. For each state, write one equation using the first-step trick: the value of a state equals what one more step costs (or earns), plus the probability-weighted values of the states it can move to. Then solve the equations.

## Why states work

A state must hold everything you need to know to continue. In the two-heads game, if your last flip was tails, it doesn't matter how many flips came before. You're in the same position as at the start. That's why you can give each state a single number, its expected number of flips still to come, and reuse that number every time you return.

## Example 1: Two heads in a row

**Name the states.** Call $a$ the expected number of flips still needed when the last flip wasn't heads (including the start), and $b$ the expected number when the last flip was heads.

**From the start:** flip once. Heads moves you to the "last was heads" state. Tails keeps you here:

$$a = 1 + \frac{1}{2}b + \frac{1}{2}a$$

**From "last was heads":** flip once. Heads ends the game. Tails sends you back to the start:

$$b = 1 + \frac{1}{2} \times 0 + \frac{1}{2}a$$

**Solve.** The first equation becomes $\frac{1}{2}a = 1 + \frac{1}{2}b$, so $a = 2 + b$. Put $b = 1 + \frac{1}{2}a$ into it: $a = 3 + \frac{1}{2}a$, so $a = 6$.

Two heads in a row takes 6 flips on average, not 4.

![Three boxes, start, one head and two heads, joined by arrows for heads, with arrows for tails returning to the start.](/diagrams/expected-value/two-heads-states)

## Example 2: Taking turns

Ana and Ben take turns flipping a coin, Ana first. The first person to flip heads wins. What's the chance Ana wins?

**One state is enough.** Let $P$ be the chance that the person about to flip wins. Ana wins right away with chance $\frac{1}{2}$. Otherwise, both miss (chance $\frac{1}{4}$) and Ana is about to flip again, the same position as the start:

$$P = \frac{1}{2} + \frac{1}{4}P$$

So $\frac{3}{4}P = \frac{1}{2}$, and $P = \frac{2}{3}$. Going first is worth a lot.

What's Ana's chance if they roll a die instead, and rolling a 6 wins?

<details class="check"><summary>Show the answer</summary>

Now $P = \frac{1}{6} + \frac{25}{36}P$, so $\frac{11}{36}P = \frac{1}{6}$ and $P = \frac{6}{11}$.

</details>

## Example 3: A walk between two walls

A token sits on spot 1 of a path with spots 0, 1, 2, 3. Each turn a coin moves it one spot left or right. It stops at 0 or 3. What's the chance it reaches 3?

**One unknown per spot.** Let $p_1$ and $p_2$ be the chances of reaching 3 from spots 1 and 2. The ends are known: $p_0 = 0$ and $p_3 = 1$.

$$p_1 = \frac{1}{2}p_0 + \frac{1}{2}p_2 = \frac{1}{2}p_2 \qquad p_2 = \frac{1}{2}p_1 + \frac{1}{2}p_3 = \frac{1}{2}p_1 + \frac{1}{2}$$

Substitute: $p_2 = \frac{1}{4}p_2 + \frac{1}{2}$, so $p_2 = \frac{2}{3}$ and $p_1 = \frac{1}{3}$.

**The pattern:** with a fair coin, the chance of reaching the far wall grows evenly, so from spot $k$ of a path from 0 to $n$ it's $\frac{k}{n}$. The expected number of moves before stopping is $k(n - k)$, which you can check with the same kind of equations.

## Example 4: HT is faster than HH

How many flips does it take, on average, to see heads followed by tails?

**States:** start (no progress) with value $a$, and "last flip was heads" with value $b$.

From the start, heads moves forward and tails stays: $a = 1 + \frac{1}{2}b + \frac{1}{2}a$.

From "last was heads," tails wins, and heads **keeps** you in the same state, since that new heads is a fresh start for HT: $b = 1 + \frac{1}{2}b$, so $b = 2$.

Then $\frac{1}{2}a = 1 + 1$, so $a = 4$.

Why the difference? In HH, a miss throws away your progress. In HT, a miss (another heads) keeps it.

<section data-box="deeper">

## Going deeper

States also handle **unfair** games. The equations look the same, but the weights change.

**A harder one:** A coin lands heads with chance $\frac{2}{3}$. A token starts at spot 1 on a path from 0 to 3, moving right on heads and left on tails. What's the chance it reaches 3?

$$p_1 = \frac{2}{3}p_2 \qquad p_2 = \frac{2}{3} + \frac{1}{3}p_1$$

Substitute: $p_2 = \frac{2}{3} + \frac{2}{9}p_2$, so $\frac{7}{9}p_2 = \frac{2}{3}$ and $p_2 = \frac{6}{7}$. Then $p_1 = \frac{4}{7}$.

The push to the right turned a $\frac{1}{3}$ chance into $\frac{4}{7}$.

Try it: on a path from 0 to 2 starting at 1, with a right-move chance of $\frac{3}{4}$, what's the chance of reaching 2?

<details class="check"><summary>Show the answer</summary>

From spot 1, the very next move decides it: right with chance $\frac{3}{4}$. No equations needed.

</details>

</section>

<section data-box="challenge">

## Challenge problem

You start with \$4 and bet \$1 on fair coin flips, winning or losing \$1 each time. You stop when you have \$0 or \$10. What is the expected number of flips?

<details class="check"><summary>Show a hint</summary>

This is a fair walk between two walls.

</details>

<details class="check"><summary>Show the solution</summary>

This is a fair walk on a path from 0 to 10, starting at 4. The expected length is $k(n - k) = 4 \times 6 = 24$ flips.

You can confirm it with states: $e_i = 1 + \frac{e_{i-1} + e_{i+1}}{2}$, with $e_0 = e_{10} = 0$, which is solved by $e_i = i(10 - i)$.

**Answer:** 24

</details>

</section>

<section data-box="traps">

## Common traps

**Too few states.** In Example 1, using only "start" misses the fact that a heads changes your future. Ask: does this fact change what happens next? If so, it needs its own state.

**Forgetting the step you take.** Each expected-time equation starts with "1 +" for the flip you're making now. Probability equations don't have it.

**Sending a miss to the wrong state.** In HT, a heads while waiting for tails doesn't send you back to the start. Always ask where the new last flip leaves you.

</section>

<section data-box="strategy">

## Contest strategy

**How to spot it:** "Until," "first to," "the game continues," or a path with walls at both ends.

**Keep it small:** Most contest problems need two or three states. Name them in words before writing equations.

**Shortcut to remember:** With a fair coin on a path from 0 to $n$ starting at $k$, the chance of reaching $n$ first is $\frac{k}{n}$ and the expected time is $k(n - k)$.

**Time:** Two to four minutes. Check that probabilities are between 0 and 1 and that expected times are at least the fewest possible steps.

</section>

<section data-box="connections">

## Connections

This grows out of the waiting-time rule in [the expected value toolkit](/pathway/expected-value/01-expected-value-tools/) and the [recursive lists](/pathway/sequences-series/04-recursive-and-special/) from Level 3. Next, [geometric probability](/pathway/expected-value/03-geometric-probability/) handles chances that come from lengths and areas.

</section>

<section data-box="summary">

## Remember this

- A state holds everything about the past that affects the future.
- One equation per state: value = (cost of this step) + weighted values of next states.
- Two heads in a row: 6 flips. Heads then tails: 4 flips.
- Fair walk from $k$ on a path to $n$: reach $n$ with chance $\frac{k}{n}$, in $k(n - k)$ moves on average.
- Taking turns, the first player's chance solves $P = p + (1 - p)^2 P$.

</section>
