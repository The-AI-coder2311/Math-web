---
order: 7
difficulty: hard
lesson: 01-expected-value-tools
choices: ["1","2","$\\frac{5}{2}$","3","4"]
answer: B
mistakes:
  A: "That is the expected number of reds drawn before the first blue. Count the blue draw too."
  C: "That is the answer if each marble is put back. Here the marbles stay out, so blue gets more likely each draw."
  D: "That is the number of red marbles. Most of the time a blue comes before all three reds."
  E: "That is the most draws you could ever need."
verify: "sum(perms([0, 0, 0, 1, 1]).map((p) => p.indexOf(1) + 1)) / 120"
---

A bag holds 3 red marbles and 2 blue marbles. You draw marbles one at a time without putting them back, until you draw a blue one. What is the expected number of draws?

## Hint

Count the red marbles drawn before the first blue, and then add 1 for the blue.

## Hint 2

Each red marble is drawn before both blue ones with chance $\frac{1}{3}$, since it is equally likely to be first, second or third among itself and the two blues.

## Solution

**Step 1.** Use linearity with one piece per red marble: did this red come out before both blues? Among one red and the two blues, each is equally likely to come first, so the chance is $\frac{1}{3}$.

**Step 2.** The expected number of reds before the first blue is $3 \times \frac{1}{3} = 1$.

**Step 3.** Add the blue draw itself: $1 + 1 = 2$.

**Answer: (B) 2**

## Another way

List the chances. The first blue comes on draw 1 with chance $\frac{2}{5}$, on draw 2 with chance $\frac{3}{10}$, on draw 3 with chance $\frac{1}{5}$ and on draw 4 with chance $\frac{1}{10}$. Then $\frac{2}{5} + \frac{6}{10} + \frac{3}{5} + \frac{4}{10} = 2$.
