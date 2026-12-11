# Inference: p-values and Effect Sizes

The 20 people who took part in your seminar experiment are a tiny part of "everyone who might experience the work." **Inferential statistics** asks what can be said about the whole from that part. This page explains how tests work and how to read **p-values** and **effect sizes** correctly.

::: info Intro to Statistics
1. [Basics: Data and Descriptive Statistics](/en/evaluate/stats-basics)
2. **Inference: p-values and Effect Sizes** (this page)
3. [Choosing and Using Tests](/en/evaluate/stats-tests)
4. [Seminar Exercise: Analysis with Excel and jamovi](/en/evaluate/stats-exercise)
:::

---

## Population and sample

![A sample drawn from the population joins the experiment](/images/stats/population-sample.webp)

| Term | Meaning | Example |
|------|---------|---------|
| **Population** | The whole group you want to know about | Everyone who might experience the work |
| **Sample** | The part you actually measured | 20 participants recruited in the seminar |

A sample mean changes slightly depending on who took part. This chance variation is called **sampling error**. A statistical test judges whether an observed difference can be explained by sampling error alone.

::: tip Watch out for biased samples
If you recruit only seminar members or classmates, your sample will be "people in their twenties familiar with media art." Even with a significant result, be careful about whom the finding applies to.
:::

---

## How a test works

A test follows a procedure similar to proof by contradiction:

1. State the **null hypothesis**: "Vibration makes no difference to power ratings (the population mean difference is zero)."
2. Assuming the null hypothesis is true, compute the probability of getting data as extreme as yours, or more so. This is the **p-value**.
3. If p is small enough (conventionally **below 0.05**), reject the null hypothesis and conclude there is a **statistically significant difference**.

The threshold 0.05 is called the **significance level (α)**.

![A coin that keeps landing on the same side](/images/stats/coin-flip.webp)

**Example: flipping a coin**

A friend says "this is an ordinary coin" and flips it ten times. It lands heads all ten times.

1. Null hypothesis: "This is an ordinary coin that lands heads and tails equally often."
2. The probability of ten heads in a row with an ordinary coin is (1/2)¹⁰ = 1/1024 ≈ **0.001** (one-sided).
3. Rather than believing something this rare happened by chance, it is more natural to conclude "this is not an ordinary coin."

Three heads in a row (probability 1/8 = 0.125) can easily happen by chance, so you could not claim the coin is unusual. A test is a procedure for judging, with numbers, whether a result is "too rare to be chance."

### Reading p-values correctly

p-values are easy to misread. Keep these in mind:

| Common misreading | Correct reading |
|-------------------|-----------------|
| p = .03 means a 3% chance there is no difference | If there were no difference, a difference this large would arise by chance 3% of the time |
| Smaller p means a larger difference | p also depends on sample size; with many participants, even small differences give small p |
| p ≥ .05 proves there is no difference | We could not show a difference; the sample may have been too small to detect it |
| Significant means important | Statistical significance and practical or artistic importance are separate questions |

### Two kinds of error

![A smoke alarm that rings for toast, and one that stays silent with real smoke](/images/stats/two-errors.webp)

A smoke alarm makes this easy to picture. An alarm that rings over slightly burnt toast is a **false positive (Type I error)**; one that stays silent when there is real smoke is a **miss (Type II error)**. Raising sensitivity reduces misses but increases false alarms, and lowering it does the reverse. In testing, we keep the false-alarm rate at 5% and collect enough participants to reduce misses.

| | No real difference | Real difference |
|---|---|---|
| **Judged significant** | Type I error (false positive): probability α = 5% | Correct detection: probability = **power** |
| **Judged not significant** | Correct | Type II error (miss) |

---

## Feel it with a simulation

The demo below repeats the same experiment many times on the computer and runs a t-test each time.

<PValueSimulator />

Try these three things:

1. **Set the true effect size to 0 and run 100 experiments.** Although there is no difference, about 5% of experiments come out "significant." That is what a 5% significance level means.
2. **Effect size 0.5 with 10 participants, 100 experiments.** Although a real difference exists, only about 20% come out significant, and p varies widely from run to run.
3. **Keep effect size 0.5 and increase n to 60 or more.** The proportion of significant results (power) rises sharply.

::: warning Don't over-trust one p-value
The same experiment can produce very different p-values. Rather than splitting results into "p = .04, effect" and "p = .06, no effect," interpret them together with effect sizes and confidence intervals.
:::

---

## Effect sizes: how large is the difference?

A p-value helps decide *whether* there is a difference, but says nothing about *how large* it is. That is why we also report an **effect size**. Effect sizes depend little on sample size, so they can be compared across studies.

| Effect size | Used for | Small | Medium | Large |
|-------------|----------|-------|--------|-------|
| **d** (Cohen's d) | Difference between two means | 0.2 | 0.5 | 0.8 |
| **r** (correlation) | Relationship between two variables | 0.1 | 0.3 | 0.5 |
| **η²p** (partial eta squared) | ANOVA | .01 | .06 | .14 |

These small/medium/large labels are rough guidelines from Cohen (1988). Interpretation varies by field and measure, so comparing with values from previous studies is ideal.

::: tip An intuition for d
d = 0.5 means "the mean difference is half the spread (SD)." On a 7-point scale with SD 1.2, that is a difference of about 0.6 points. Use the [demo on the previous page](/en/evaluate/stats-basics) to see how much overlap different values of d correspond to.
:::

---

## How many participants do I need?

The required sample size depends on the **expected effect size** and the **design**. With α = .05 and power = .80 (an 80% chance of detecting a real difference):

| Expected effect size | Within-subjects (same people in all conditions) | Between-subjects (different people per condition) |
|---------------------|---------------------------------------------|-----------------------------------------------|
| Large (d = 0.8) | about 15 | about 26 per condition |
| Medium (d = 0.5) | about 34 | about 64 per condition |
| Small (d = 0.2) | about 200 | about 400 per condition |

![Within-subjects (same person, all conditions) and between-subjects (different people per condition)](/images/stats/within-between.webp)

A **within-subjects design**, where the same people experience every condition, detects differences with far fewer participants. For example, comparing three vibration strengths with 20 people's data per condition needs **20 participants** in a within-subjects design but **60** in a between-subjects design. For seminar and graduation projects, start from a within-subjects design. To avoid order effects such as practice or fatigue, **vary the order of conditions across participants (counterbalancing)**.

::: tip A tool for sample size
The free software [G*Power](https://www.psychologie.hhu.de/arbeitsgruppen/allgemeine-psychologie-und-arbeitspsychologie/gpower) computes the required sample size from effect size, significance level and power.
:::

<div style="display: flex; justify-content: space-between; margin-top: 2em;">

[← Previous: Basics](/en/evaluate/stats-basics)

[Next: Choosing Tests →](/en/evaluate/stats-tests)

</div>
