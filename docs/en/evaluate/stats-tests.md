# Choosing and Using Tests

There are many statistical tests, but once you know **what you want to compare** and **how the data were collected**, the right method is almost decided. This page introduces tests commonly used in artwork evaluation, how to choose among them, and how to report the results.

::: info Intro to Statistics
1. [Basics: Data and Descriptive Statistics](/en/evaluate/stats-basics)
2. [Inference: p-values and Effect Sizes](/en/evaluate/stats-inference)
3. **Choosing and Using Tests** (this page)
4. [Seminar Exercise: Analysis with Excel and jamovi](/en/evaluate/stats-exercise)
:::

---

## Three things to check first

### 1. What do you want to know?

- **Differences**: do ratings change across conditions? (e.g., does vibration change perceived power?)
- **Relationships**: do people with higher values on one measure also score higher on another? (e.g., were people who felt more power also more immersed?)
- **Proportions**: are choices unevenly distributed? (e.g., which of three works was chosen most often?)

### 2. Paired or independent (within- or between-subjects)?

| Design | Description | Data shape |
|--------|-------------|-----------|
| **Paired (within-subjects)** | The same people experience every condition | Each person has one value per condition |
| **Independent (between-subjects)** | Different people experience each condition | Each person has one value |

Using an independent test on paired data, or the reverse, is the most common beginner mistake.

### 3. How many conditions?

Methods differ for two conditions and for three or more.

---

## Choosing a test

### Testing differences

| Conditions | Paired? | Parametric test | Non-parametric test |
|-----------|---------|-----------------|---------------------|
| 2 | Yes | Paired t-test | Wilcoxon signed-rank test |
| 2 | No | Welch's t-test | Mann-Whitney U test |
| 3+ | Yes | Repeated-measures ANOVA | Friedman test |
| 3+ | No | One-way ANOVA | Kruskal-Wallis test |

### Testing relationships and proportions

| Question | Data | Method |
|----------|------|--------|
| Relationship between two quantities | Interval / ratio | Pearson correlation |
| Relationship between two quantities | Ordinal, many outliers | Spearman rank correlation |
| Uneven proportions of choices | Nominal (counts) | Chi-square test |

::: tip Parametric vs. non-parametric
**Parametric tests** compare means, assuming the data are roughly normal (bell-shaped). They are powerful and the most widely used.
**Non-parametric tests** replace values with ranks, so the shape of the distribution does not matter. Use them when samples are small (roughly 10 or fewer per condition), distributions are strongly skewed, or you are analyzing a single rating item.
When in doubt, run both and check that the conclusion stays the same.
:::

---

## Comparing two conditions: t-tests

### Paired t-test

Use this when the same people experienced both conditions. For each person, compute the **difference** "rating in B − rating in A," then test whether the mean difference is far from zero.

<p style="text-align: center; font-size: 1.15em;"><b>t = mean difference ÷ (SD of differences ÷ √n)</b></p>

The formula shows that t grows, and p shrinks, when **the difference is larger**, **the differences vary less**, and **there are more participants**. You can follow the calculation in the Excel worksheet of the [seminar exercise](/en/evaluate/stats-exercise).

### Independent t-test

Use this when different people experienced each condition. **Student's t-test** assumes the two groups have equal variances; **Welch's t-test** does not. Current practice recommends **Welch's t-test as the default**.

---

## Comparing three or more conditions: ANOVA

When comparing three or more conditions, such as "no / weak / strong vibration," avoid running many t-tests.


![Throw at enough targets and one will be hit by chance](/images/stats/multiple-comparisons.webp)

::: warning Repeated tests inflate false positives
Running three tests at the 5% level raises the chance that at least one is "significant" by luck to about 14% (1 − 0.95³). Test all 20 adjective pairs of an SD-method questionnaire and you will usually find one "significant" pair even with no real differences.
:::

Instead, first run an **analysis of variance (ANOVA)** to check whether there is any difference among the conditions, and if so, use **multiple comparisons (post hoc tests)** to find which pairs differ.

| Step | Purpose | Example result |
|------|---------|----------------|
| 1. ANOVA | Is there any difference among condition means? | F(2, 38) = 9.39, p < .001 |
| 2. Multiple comparisons | Which pairs differ? p-values are corrected to limit false positives | none < weak, none < strong, weak ≈ strong |

Correction methods include **Holm** (powerful and general), **Bonferroni** (conservative) and **Tukey** (for all pairwise comparisons in independent designs). When in doubt, use Holm.

::: tip Sphericity in repeated-measures ANOVA
Repeated-measures ANOVA assumes **sphericity**. Software such as jamovi reports Mauchly's test; if it is significant, report the results with the **Greenhouse-Geisser correction**.
:::

::: details Handling two or more factors
When you combine two factors, such as "vibration (off/on) × visuals (off/on)," use a **two-way ANOVA**. Besides the effect of each factor (main effects), you can test whether their combination matters, for example "vibration has a larger effect only when visuals are present" (an **interaction**).
:::

---

## Relationships between two quantities: correlation

The **correlation coefficient r** expresses the strength of a linear relationship between −1 and +1.

| r | Rough interpretation |
|---|---------------------|
| ±0.7 or more | Strong |
| ±0.4 to 0.7 | Moderate |
| ±0.2 to 0.4 | Weak |
| below ±0.2 | Little or none |

Use the demo below to see how sample size and outliers change r.

<CorrelationDemo />


![Ice cream sales and heatstroke both rise with summer heat](/images/stats/correlation-causation.webp)

**Example: ice cream and heatstroke**

Collect daily data for a year in a town, and "ice cream sales" and "people hospitalized for heatstroke" show a strong positive correlation. Eating ice cream does not cause heatstroke, of course. Both rise because of a third factor, **high temperature**. Such a hidden factor is called a **confounder**.

In artwork evaluation too, if "people who stayed longer gave higher ratings," correlation alone cannot tell whether staying longer raised the ratings or whether people already interested in the work both stayed longer and rated it higher.

::: warning Reading correlations
- **Correlation is not causation**: even if people who felt more power were more immersed, power is not necessarily the cause of immersion.
- **Always draw a scatter plot**: a single outlier or a curved (e.g., U-shaped) relationship can change r dramatically.
- **r from small samples is unstable**: with around 10 people, even r = 0.5 is often within the range of chance.
:::

---

## Reporting results

Report the **test statistic, degrees of freedom, p-value and effect size** together. Theses and papers commonly use the following format (APA style):

| Test | Example |
|------|---------|
| Paired t-test | t(19) = 6.16, p < .001, d = 1.38 |
| ANOVA | F(2, 38) = 23.93, p < .001, η²p = .56 |
| Correlation | r(18) = .57, p = .009 |
| Wilcoxon signed-rank test | W = 15.5, p = .023 |
| Chi-square test | χ²(2, N = 30) = 7.80, p = .020 |

::: tip Formatting rules
- Statistical symbols (t, F, p, r, d, M, SD) are *italicized*
- Give p to three decimals; below .001 write "p < .001"
- Omit the leading zero for values that cannot exceed 1, such as p and r (.05)
- Never write "p = .000"
:::

In the text, describe **what differed and how**, not just the numbers:

> A paired t-test on power ratings showed that the strong-vibration condition (M = 5.45, SD = 1.10) was rated significantly higher than the no-vibration condition (M = 3.45, SD = 1.00), with a large effect (t(19) = 6.16, p < .001, d = 1.38).

---

## Good analysis habits

- **Plan the analysis before the experiment**: decide what you will compare and with which test. Searching for a "significant" combination after seeing the data is called **p-hacking** and undermines the credibility of research.
- **Report non-significant results too**: they are valuable information about the work and the research.
- **Connect numbers with experience**: combining statistical results with interviews or free-text responses ([RTA](/en/evaluate/rta)) lets you explore *why* a difference arose.

<div style="display: flex; justify-content: space-between; margin-top: 2em;">

[← Previous: Inference](/en/evaluate/stats-inference)

[Next: Seminar Exercise →](/en/evaluate/stats-exercise)

</div>
