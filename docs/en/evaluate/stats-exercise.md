# Seminar Exercise: Analysis with Excel and jamovi

Using fictional artwork-evaluation data, this exercise walks through the whole process from [Statistics Basics](/en/evaluate/stats-basics) to [Choosing Tests](/en/evaluate/stats-tests). We take a two-step approach: **check how the calculations work in Excel, then run the tests in jamovi**.

::: info What this exercise covers
- Descriptive statistics (mean, median, SD) in Excel
- Following the calculation of a paired t-test in Excel
- t-tests, repeated-measures ANOVA and correlation in jamovi
- Writing up results and discussing them in terms of improving the work
:::

---

## Scenario and data

![A participant experiencing a sound work with vibration](/images/stats/exercise-setup.webp)

Fictional data from a sound artwork with tactile vibration, experienced under three conditions:

| Condition | Description |
|-----------|-------------|
| None | Sound only (no vibration) |
| Weak | Sound + weak vibration |
| Strong | Sound + strong vibration |

Twenty participants **experienced all three conditions** (within-subjects design) and after each rated **pleasantness, power and immersion** on a 7-point scale (1 to 7).

### Downloads

- <a href="/affective-media-seminar/materials/stats/stats_worksheet.xlsx" download>stats_worksheet.xlsx (Excel worksheet)</a>
- <a href="/affective-media-seminar/materials/stats/stats_exercise_data.csv" download>stats_exercise_data.csv (data for jamovi)</a>

The worksheet and CSV use Japanese column names: 心地よさ = pleasantness, 迫力 = power, 没入感 = immersion; なし = none, 弱 = weak, 強 = strong. The sheets are:

- **データ (Data)**: ratings per participant and condition (one row per person)
- **記述統計 (Descriptives)**: compute mean, median, SD, etc. with functions (fill in the yellow cells)
- **t検定 (t-test)**: follow the calculation of a paired t-test
- **解答例 (Answers)**: answers for the descriptives sheet

### Setting up jamovi

[jamovi](https://www.jamovi.org/) is free statistical software. You work in a spreadsheet-like view and choose tests from menus.

1. Download the installer for your computer (Windows / macOS) from the [jamovi download page](https://www.jamovi.org/download.html) and install it
2. Alternatively, use [jamovi cloud](https://cloud.jamovi.org/) in a browser without installing (the free plan has time limits)

---

## Step 1: Descriptive statistics (Excel)

1. Open the 記述統計 (Descriptives) sheet
2. Check the formula in the first row (心地よさ_なし). Example: `=AVERAGE(データ!B2:B21)`
3. Fill the remaining yellow cells with `AVERAGE`, `MEDIAN`, `STDEV.S`, `MIN` and `MAX`
4. Compare with the 解答例 (Answers) sheet

::: tip Think about it
- How do the means change across conditions for each of the three items?
- Why do pleasantness and power respond differently to vibration strength?
- Is any condition's SD especially large? What does that mean?
:::

## Step 2: Check with graphs (Excel or jamovi)

For each item, plot the three condition means as a **bar chart with error bars (SD)**, using the full 1 to 7 range on the y-axis.

In jamovi, open the data, choose **Exploration → Descriptives**, put the variables in "Variables" and tick **Plots → Box plot** to compare distributions.

---

## Step 3: How a t-test works (Excel)

Open the t検定 (t-test) sheet.

1. In the upper **example: power (none vs. strong)**, follow the calculation:
   - Compute each person's **difference** "strong − none"
   - Compute **t** from the mean and SD of the differences: `t = mean difference ÷ (SD of differences ÷ √n)`
   - Obtain **p** from the t distribution with `T.DIST.2T` and confirm it matches `T.TEST`
   - Compute the **effect size dz** as mean difference ÷ SD of differences
2. In the lower **try it: pleasantness (none vs. strong)**, fill in the yellow cells following the example

::: tip Think about it
Power shows a large difference, but pleasantness hardly changes. Is "strong vibration" a good choice for the work?
:::

---

## Step 4: t-test (jamovi)

1. Launch jamovi and open `stats_exercise_data.csv` via **☰ menu → Open → Browse**
2. Choose **Analyses → T-Tests → Paired Samples T-Test**
3. Move 迫力_なし and 迫力_強 into "Paired Variables"
4. Tick:
   - Tests: **Student's** and **Wilcoxon rank**
   - Additional Statistics: **Mean difference**, **Effect size**, **Descriptives**
5. Check that t, p and effect size match your Excel results from Step 3
6. Repeat for 心地よさ_なし and 心地よさ_強

## Step 5: Repeated-measures ANOVA (jamovi)

Now compare all three conditions at once.

1. Choose **Analyses → ANOVA → Repeated Measures ANOVA**
2. In "Repeated Measures Factors," rename **RM Factor 1** to "vibration" and Levels 1 to 3 to "none," "weak," "strong"
3. In "Repeated Measures Cells," put 迫力_なし, 迫力_弱 and 迫力_強 into the matching levels
4. Under Effect Size, tick **partial η²**
5. Under **Assumption Checks**, tick Sphericity tests to check the sphericity assumption
6. Under **Post Hoc Tests**, move "vibration" to the right and choose **Holm** as the correction
7. Repeat for pleasantness (心地よさ) and immersion (没入感)

::: tip Try the non-parametric version
**ANOVA → Friedman** (under Non-Parametric) runs the same comparison as a Friedman test. Check whether the conclusion changes.
:::

## Step 6: Correlation (jamovi)

Were people who felt more power under strong vibration also more immersed?

1. Choose **Analyses → Regression → Correlation Matrix**
2. Move 迫力_強 and 没入感_強 to the right
3. Under Correlation Coefficients, tick **Pearson** and **Spearman**
4. Under Plot, tick **Correlation matrix** to see the scatter plot

---

## Step 7: Summarize and discuss

Prepare 2 to 3 slides covering:

1. **Descriptive statistics**: a table and graph of mean (SD) for 3 items × 3 conditions
2. **Test results**: sentences following [Reporting results](/en/evaluate/stats-tests#reporting-results)
3. **Discussion**: how should the vibration strength be set for this work? What can the numbers not tell you (e.g., what interview questions would you add)?

::: details Answers (open after you finish)

**Descriptive statistics (mean (SD))**

| Item | None | Weak | Strong |
|------|------|------|--------|
| Pleasantness | 4.40 (1.05) | 5.40 (0.94) | 4.35 (0.99) |
| Power | 3.45 (1.00) | 4.35 (0.75) | 5.45 (1.10) |
| Immersion | 3.65 (1.18) | 4.85 (1.50) | 5.10 (1.02) |

**Paired t-tests (strong − none)**

- Power: t(19) = 6.16, p < .001, d = 1.38
- Pleasantness: t(19) = −0.17, p = .867, d = −0.04

**Repeated-measures ANOVA**

- Pleasantness: F(2, 38) = 7.15, p = .002, η²p = .27. Post hoc: weak is higher than none and strong
- Power: F(2, 38) = 23.93, p < .001, η²p = .56. Post hoc: none < weak < strong
- Immersion: F(2, 38) = 9.39, p < .001, η²p = .33. Post hoc: none is lower than weak and strong; weak and strong do not differ significantly

(Decimals may differ slightly from jamovi's output depending on sphericity corrections and the post hoc method.)

**Correlation (power_strong and immersion_strong)**

- r(18) = .57, p = .009 (moderate positive correlation)

**Example discussion**

Stronger vibration increases power, but pleasantness peaks at "weak" and drops back to the no-vibration level at "strong." Immersion does not differ between weak and strong. So, **to balance immersion and pleasantness, weak vibration is a strong candidate**. If power itself is the aim of the work, strong vibration may still be justified. Interpreting the numbers in light of the work's concept is what matters.
:::

<div style="text-align: left; margin-top: 2em;">

[← Previous: Choosing and Using Tests](/en/evaluate/stats-tests)

</div>
