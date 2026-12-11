# Statistics Basics: Data and Descriptive Statistics

This is an introduction to reading the numbers you collect in artwork evaluations and questionnaires with evidence rather than intuition. This page covers **types of data**, the starting point of any analysis, and **descriptive statistics**, which summarize the features of your data.

::: info Intro to Statistics
1. **Basics: Data and Descriptive Statistics** (this page)
2. [Inference: p-values and Effect Sizes](/en/evaluate/stats-inference)
3. [Choosing and Using Tests](/en/evaluate/stats-tests)
4. [Seminar Exercise: Analysis with Excel and jamovi](/en/evaluate/stats-exercise)
:::

---

## Why statistics?

![Visitors react in different ways](/images/stats/why-statistics.webp)

If you feel that "the version with vibration is more powerful," you need to answer two questions before you can claim it as research:

- **How large** is the difference?
- Is the difference **hard to explain by chance**?

Suppose five people try a version without vibration and a version with vibration, rate the power of each on a 7-point scale, and give average ratings of 4.2 without and 4.8 with vibration. Even so, five other people might reverse the result. Statistics is a tool for estimating how far a difference observed in a limited group can be trusted.

Statistics has two main roles:

| Type | Purpose | Examples |
|------|---------|----------|
| **Descriptive statistics** | Summarize the data you have | Mean, median, standard deviation, graphs |
| **Inferential statistics** | Draw conclusions about a wider population from your data | t-test, ANOVA, confidence intervals |

Every analysis starts with **looking closely at your data** through descriptive statistics.

---

## Types of data (levels of measurement)

![Four levels of measurement: nominal, ordinal, interval, ratio](/images/stats/measurement-levels.webp)

What you can calculate depends on what kind of numbers you measured. This is called the **level of measurement**.

| Level | Property | Examples | Meaningful calculations |
|-------|----------|----------|------------------------|
| **Nominal** | Categories only | Gender, chosen artwork, department | Counts |
| **Ordinal** | Order matters | Rankings, "very / somewhat / not much" | Median, ranks |
| **Interval** | Equal spacing | Temperature (°C), most rating scales | Mean, standard deviation |
| **Ratio** | Zero means "none" | Experience time (s), reaction time, sound pressure | Ratios (e.g., twice as long) |

::: tip Where do SD-method and Likert ratings fit?
Ratings such as "1: strongly disagree to 7: strongly agree" are strictly **ordinal**, because the psychological distance between 3 and 4 may differ from that between 6 and 7.
In practice, however, researchers widely **treat them as interval data and compute means**. Scores averaged over several items come closer to interval data.
For single-item ratings or small samples, reporting the median as well, or using non-parametric tests (see [Choosing Tests](/en/evaluate/stats-tests)), is a safer choice.
:::

---

## Central tendency: the "middle" of the data

| Measure | How to compute | Excel function | Notes |
|---------|----------------|----------------|-------|
| **Mean** | Sum ÷ count | `AVERAGE` | Most common. Pulled by extreme values (outliers) |
| **Median** | Middle value when sorted | `MEDIAN` | Robust to outliers. Usable with ordinal data |
| **Mode** | Most frequent value | `MODE.SNGL` | Usable with nominal data |

![One visitor stays absorbed in an interactive work](/images/stats/mean-outlier.webp)

**Example: time spent at an interactive work**

Suppose five visitors spent 30, 35, 40, 45 and 300 seconds. Four left within a minute, but one played, absorbed, for five minutes.

- Mean: (30 + 35 + 40 + 45 + 300) ÷ 5 = **90 s**
- Median: the middle value when sorted = **40 s**

The mean of 90 s is close to nobody's actual time. With outliers like this, the median better represents a typical visitor. At the same time, "one person was completely absorbed" is itself an important finding for the work. Rather than discarding outliers right away, ask why they happened.

---

## Dispersion: the "spread" of the data

Two conditions with the same mean can mean very different things: everyone may have given similar ratings, or opinions may have been sharply divided.

![Same mean: a uniform audience and a divided audience](/images/stats/spread.webp)

**Example: two works with a mean of 4.0**

| Work | Five ratings (7-point) | Mean | SD |
|------|-----------------------|------|-----|
| Work A | 4, 4, 4, 4, 4 | 4.0 | 0.00 |
| Work B | 1, 1, 4, 7, 7 | 4.0 | 3.00 |

Both have a mean of 4.0, but Work A is "okay for everyone," while Work B splits people into passionate fans and those who dislike it. Looking only at the mean misses this difference.

- **Standard deviation (SD)**: how far, on average, values lie from the mean. In Excel, `STDEV.S`
- **Range**: maximum − minimum, from `MAX` and `MIN`
- **Interquartile range**: the width containing the middle 50% of the data; the "box" of a box plot

::: tip Getting a feel for SD
If the data are roughly bell-shaped (normal), **about 68% fall within mean ± 1 SD** and **about 95% within mean ± 2 SD**. On a 7-point scale, a mean of 5.0 with SD 1.0 means most people answered between 4 and 6.
:::

Try changing the **mean difference** and the **spread** in the demo below. With the same mean difference, a larger spread makes the two distributions overlap more, and it becomes harder to say the conditions differ.

<DistributionDemo />

The mean difference expressed in units of spread (SD) is the **effect size d**, covered on the [next page](/en/evaluate/stats-inference).

---

## Look at your data: choosing a graph

Do not rely on summary numbers alone. Always check the distribution with a graph.

| Graph | Best for | Notes |
|-------|----------|-------|
| **Histogram** | Shape of one variable's distribution | Appearance depends on bin width |
| **Box plot** | Comparing distributions (median, spread, outliers) | Unstable with very small samples |
| **Dot plot** | Showing each participant in small samples | Recommended for seminar-sized studies (10 to 30 people) |
| **Bar chart + error bars** | Comparing condition means | Always state whether bars show **SD**, **standard error (SE)** or **95% confidence intervals** |
| **Scatter plot** | Relationship between two variables | Always draw one before computing a correlation |
| **Line profile** | Means of many adjective pairs in the SD method | See [Artwork Evaluation](/en/evaluate/artwork) |

::: warning Common pitfalls
- **Truncated y-axis**: on a 7-point scale, an axis from 4 to 5 makes tiny differences look huge. Use the full 1 to 7 range for rating scales.
- **Showing only means**: a mean of 4.0 could come from "everyone answered 4" or "half answered 1, half answered 7." Show the spread or individual data too.
:::

---

## How to report

Descriptive statistics are usually reported as **mean (SD)**:

> Power ratings were M = 3.45 (SD = 1.00) without vibration and M = 5.45 (SD = 1.10) with strong vibration.

In a table, list n, mean and SD for each condition. Adding the median or range helps readers picture the distribution.

The next page introduces **inferential statistics**, which help decide whether such a difference is hard to explain by chance.

<div style="text-align: right; margin-top: 2em;">

[Next: Inference →](/en/evaluate/stats-inference)

</div>
