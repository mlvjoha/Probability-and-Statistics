STAT.addChapter({
  id: 'ch13', num: 13, label: 'Ch 13/14', title: 'Simple Linear Regression Analysis', short: 'Regression', est: 150,
  source: 'chapter13.pptx and chapter14.pptx — the two decks have identical slides and figures; Sections 13.1–13.9 are numbered 14.1–14.9 in the Chapter 14 deck',
  blurb: 'The simple linear regression model, least squares estimates, assumptions and the standard error, testing the slope, confidence and prediction intervals, r² and r, testing ρ, the F test and residual analysis.',
  topics: [
    { id: 'ch13.model', name: 'Regression model and least squares estimates', section: 's-model' },
    { id: 'ch13.interp', name: 'Interpreting b0, b1; prediction; extrapolation', section: 's-interp' },
    { id: 'ch13.se', name: 'Assumptions, SSE, s² and s', section: 's-se' },
    { id: 'ch13.test', name: 'Testing the significance of the slope', section: 's-test' },
    { id: 'ch13.intervals', name: 'Confidence and prediction intervals', section: 's-intervals' },
    { id: 'ch13.r2', name: 'Coefficient of determination r² and correlation r', section: 's-r2' },
    { id: 'ch13.ftest', name: 'Testing ρ and the F test', section: 's-ftest' },
    { id: 'ch13.resid', name: 'Residual analysis', section: 's-resid' }
  ],
  intro: {
    about: R`Regression analysis uses observed data to relate a <strong>dependent variable</strong> y to an <strong>independent variable</strong> x with a straight line \(\hat y = b_0 + b_1x\). You will learn how to find the best-fitting (least squares) line, interpret it, judge how well it fits (\(r^2\)), test whether x really helps predict y, build confidence and prediction intervals, and check the model's assumptions with residuals.`,
    why: R`Regression is the most widely used statistical method in business, economics, science and machine learning (supervised learning). It combines everything from the course: descriptive statistics, the normal and t distributions, confidence intervals and hypothesis tests.`,
    learn: ['State the model y = β0 + β1x + ε and its four assumptions', 'Compute b1 = SSxy/SSxx and b0 = ȳ − b1x̄ from raw data or from sums', 'Interpret slope and intercept; predict; avoid extrapolation', 'Compute SSE, s² = SSE/(n − 2) and s', 'Test H0: β1 = 0 with t = b1/s_b1 (df = n − 2); build a CI for β1', 'Compute confidence intervals for a mean y and prediction intervals for an individual y', 'Compute and interpret r² and r; test ρ; use the F test', 'Read residual plots for constant variance, linearity, normality and independence'],
    real: ['Predicting unemployment trends', 'House price vs size (real-estate pricing)', 'Natural gas fuel consumption vs temperature', 'Sales vs population (Tasty Sub Shop)', 'Home upkeep expenditure vs home value (QHIC)'],
    prereq: ['Chapter 2–3: scatter plots, covariance, correlation, least squares line', 'Chapter 8: t distribution and confidence intervals']
  },
  sections: [
    { id: 's-model', title: '13.1 The simple linear regression model and least squares', html: R`
<p><strong>Correlation vs regression.</strong> A scatter diagram shows the relationship between two variables. <em>Correlation analysis</em> measures the strength of the linear association — it implies no cause and effect. <em>Regression analysis</em> is used to <strong>predict</strong> the value of a dependent variable from an independent variable and to <strong>explain</strong> the impact of changes in x on y.</p>
<ul><li><strong>Dependent (response) variable y</strong>: the variable we wish to predict or explain.</li>
<li><strong>Independent (predictor) variable x</strong>: the variable used to explain y.</li></ul>
<p>The term "regression" was coined by Francis Galton: heights of descendants of tall ancestors tend to <em>regress</em> toward the average. Yule and Pearson later extended the idea to general statistics.</p>
<div class="figure" data-chart="unemp"><figcaption>Unemployment rate vs years after 1991 with the least squares line ŷ = 7.3382 − 0.3885x: a strong, negative linear pattern.</figcaption></div>
<div class="callout def"><div class="callout-title">Simple linear regression model</div>
\[y = \beta_0 + \beta_1x + \varepsilon\]
\(\beta_0\) = population y-intercept, \(\beta_1\) = population slope (the <em>regression parameters</em>), \(\beta_0+\beta_1x\) = the linear component (mean value of y at x), \(\varepsilon\) = random error term (everything else that affects y). Since \(\beta_0, \beta_1\) are unknown, we estimate them from sample data by \(b_0, b_1\):
\[\hat y = b_0 + b_1x\qquad(\text{the prediction line})\]</div>
<h4>The least squares method</h4>
<p>Choose \(b_0, b_1\) to <strong>minimize the sum of squared residuals</strong> \(SSE = \sum (y_i - \hat y_i)^2\). The solution:
\[b_1 = \frac{SS_{xy}}{SS_{xx}},\qquad b_0 = \bar y - b_1\bar x\]
\[SS_{xy} = \sum(x_i-\bar x)(y_i-\bar y) = \sum x_iy_i - \frac{(\sum x_i)(\sum y_i)}{n},\qquad SS_{xx} = \sum(x_i-\bar x)^2 = \sum x_i^2 - \frac{(\sum x_i)^2}{n}\]</p>
<div class="callout tip"><div class="callout-title">Unemployment data (Table 14.1 on the slides)</div>
x = years from 1991 (0–9), y = % unemployed (6.8, 7.5, 6.9, 6.1, 5.6, 5.4, 4.9, 4.5, 4.2, 4.0).<br>
\(\sum x = 45\), \(\sum y = 55.9\), \(\sum x^2 = 285\), \(\sum xy = 219.5\), n = 10.<br>
\(SS_{xy} = 219.5 - (45)(55.9)/10 = 219.5 - 251.55 = -32.05\); \(SS_{xx} = 285 - 45^2/10 = 82.5\).<br>
\(b_1 = -32.05/82.5 = -0.38848\); \(b_0 = 5.59 - (-0.38848)(4.5) = 7.3382\).<br>
Prediction for 2005 (x = 14): \(\hat y = 7.3382 - 0.38848(14) = 1.90\%\) — but x = 14 is far outside the observed range 0–9, so this <strong>extrapolation</strong> is unreliable.</div>
<div data-widget="regression"></div>
` },
    { id: 's-interp', title: '13.1 Interpreting the estimates; prediction', html: R`
<h4>House price case</h4>
<p>A real-estate agent samples 10 houses: y = price ($1000s), x = size (square feet).</p>
<div data-table="house"></div>
<p>Results: \(\hat y = 98.248 + 0.10977x\).</p>
<div class="figure" data-chart="house"><figcaption>House price vs square feet with the least squares line (slope 0.10977, intercept 98.248).</figcaption></div>
<ul><li><strong>Slope \(b_1\)</strong> measures the estimated change in the <em>average</em> value of y for a one-unit increase in x. Here: each additional square foot raises the average price by 0.10977($1000) = <b>$109.77</b>.</li>
<li><strong>Intercept \(b_0\)</strong> is the estimated average y when x = 0 — meaningful only if x = 0 is within the observed range. No house has 0 sq ft, so \(b_0 = 98.248\) just means $98,248 is the portion of price not explained by size (for houses in the observed range).</li></ul>
<p><strong>Prediction:</strong> a 2000 sq ft house: \(\hat y = 98.248 + 0.10977(2000) = 317.79\) ($1000s) — the slides report 317.85 using unrounded coefficients ≈ $317,850.</p>
<div class="callout warn"><div class="callout-title">Interpolation vs extrapolation</div>Only predict within the <strong>relevant range</strong> of observed x values (here 1,100–2,450 sq ft). Predicting outside it (extrapolation) assumes the straight line continues, which may be false.</div>
<h4>Tasty Sub Shop case (computing from sums)</h4>
<p>n = 10 restaurants, x = population near the restaurant (thousands), y = yearly revenue ($1000s). Sums: \(\sum y = 8603.1\), \(\sum x = 434.1\), \(\sum x^2 = 20757.41\), \(\sum xy = 403296.96\). Once we have these totals we no longer need the raw data:</p>
<ol class="steps"><li>\(SS_{xy} = 403296.96 - (434.1)(8603.1)/10 = 403296.96 - 373460.57 = 29836.39\).</li>
<li>\(SS_{xx} = 20757.41 - 434.1^2/10 = 20757.41 - 18844.28 = 1913.13\).</li>
<li>\(b_1 = 29836.39/1913.13 = 15.596\); \(b_0 = 860.31 - 15.596(43.41) = 183.31\).</li>
<li>For x = 20.8: \(\hat y = 183.31 + 15.59(20.8) = 507.69\). If the observed revenue is 527.1, the <strong>residual</strong> is \(e = y - \hat y = 527.1 - 507.69 = 19.41\).</li></ol>
` },
    { id: 's-se', title: '13.2 Model assumptions and the standard error', html: R`
<div class="callout def"><div class="callout-title">The four regression assumptions (about ε)</div>
<ol><li><strong>Mean of zero:</strong> at any x, the error terms have mean 0 (so the mean of y is \(\beta_0+\beta_1x\)).</li>
<li><strong>Constant variance:</strong> the variance \(\sigma^2\) of the errors does not depend on x.</li>
<li><strong>Normality:</strong> at any x, the errors are normally distributed.</li>
<li><strong>Independence:</strong> any one error is statistically independent of any other.</li></ol></div>
<div class="figure" data-chart="assump"><figcaption>At each x, the y values are normally distributed around the regression line with the same spread σ.</figcaption></div>
<p>The variance \(\sigma^2\) of the errors is estimated from the residuals:
\[SSE = \sum(y_i-\hat y_i)^2,\qquad s^2 = MSE = \frac{SSE}{n-2},\qquad s = \sqrt{\frac{SSE}{n-2}}\]
s is the <strong>standard error</strong> of the estimate — the typical size of a residual. We divide by n − 2 because two parameters (\(b_0, b_1\)) were estimated. Shortcut: \(SSE = SS_{yy} - b_1SS_{xy}\).</p>
<div class="callout tip"><div class="callout-title">Fuel consumption case (Example 13.3, 13.5)</div>
x = average hourly temperature (°F), y = weekly natural-gas consumption (MMcf), n = 8 weeks.<br>
x: 28.0, 28.0, 32.5, 39.0, 45.9, 57.8, 58.1, 62.5 · y: 12.4, 11.7, 12.4, 10.8, 9.4, 9.5, 8.0, 7.5<br>
\(\bar x = 43.975\), \(\bar y = 10.2125\), \(SS_{xy} = -179.6475\), \(SS_{xx} = 1404.355\), \(SS_{yy} = 25.549\).<br>
\(b_1 = -0.1279\), \(b_0 = 15.84\): \(\hat y = 15.84 - 0.1279x\).<br>
\(SSE = 2.568\), \(s^2 = 2.568/6 = 0.428\), \(s = 0.6542\).</div>
` },
    { id: 's-test', title: '13.3 Testing the significance of the slope', html: R`
<div class="callout"><div class="callout-title">Hypothesis-testing basics (needed here)</div>A <strong>hypothesis test</strong> compares a <em>null hypothesis</em> \(H_0\) (no effect, the status quo) with an <em>alternative</em> \(H_a\). We compute a <em>test statistic</em> and reject \(H_0\) if it is too extreme to be believable when \(H_0\) is true — the same rare-event logic used in Chapters 5 and 7. The <strong>level of significance</strong> α (e.g., 0.05) is the probability of rejecting a true \(H_0\) (a <em>Type I error</em>; failing to reject a false \(H_0\) is a <em>Type II error</em>). The <strong>p-value</strong> is the probability, if \(H_0\) were true, of a test statistic at least as extreme as the one observed; reject \(H_0\) when p-value &lt; α. (No separate hypothesis-testing chapter was included in the uploaded slides — check with your lecturer how deeply this is examined.)</div>
<p>A regression model is useful only if there is a significant relationship between x and y. Test
\[H_0: \beta_1 = 0\ (\text{x is not linearly related to y})\quad\text{vs}\quad H_a: \beta_1\ne0.\]</p>
<div class="callout def"><div class="callout-title">t test for the slope</div>
\[t = \frac{b_1}{s_{b_1}},\qquad s_{b_1} = \frac{s}{\sqrt{SS_{xx}}},\qquad df = n-2\]
Reject \(H_0\) at level α if \(|t| > t_{\alpha/2}\) (equivalently p-value &lt; α). A \(100(1-\alpha)\%\) confidence interval for \(\beta_1\) is \(\left[b_1 \pm t_{\alpha/2}\,s_{b_1}\right]\).</div>
<div class="callout tip"><div class="callout-title">Fuel consumption</div>
\(s_{b_1} = 0.6542/\sqrt{1404.355} = 0.6542/37.475 = 0.01746\); \(t = -0.1279/0.01746 = -7.33\).<br>
df = 6, \(t_{0.025} = 2.447\). Since \(|-7.33| > 2.447\), reject \(H_0\): temperature is significantly related to fuel consumption (p-value ≈ 0.0003).<br>
95% CI for \(\beta_1\): \(-0.1279 \pm 2.447(0.01746) = [-0.1706,\ -0.0852]\) — we are 95% confident each 1°F increase reduces mean weekly fuel use by between 0.085 and 0.171 MMcf.</div>
<div class="figure" data-chart="ttest"><figcaption>Rejection regions for the two-sided t test (df = 6, α = 0.05): reject if t < −2.447 or t > 2.447. The observed t = −7.33 is far into the left rejection region.</figcaption></div>
<p><em>House price:</em> \(t = 3.329\) with df = 8, \(t_{0.025} = 2.306\) → reject \(H_0\); size is a significant predictor of price.</p>
<p>The intercept can be tested the same way with \(t = b_0/s_{b_0}\), where \(s_{b_0} = s\sqrt{\frac1n + \frac{\bar x^2}{SS_{xx}}}\).</p>
` },
    { id: 's-intervals', title: '13.4 Confidence and prediction intervals', html: R`
<p>The point on the line \(\hat y = b_0 + b_1x_0\) is both the point estimate of the <strong>mean</strong> value of y when \(x = x_0\) and the point prediction of an <strong>individual</strong> value of y. Both intervals use the <strong>distance value</strong>
\[\text{Distance value} = \frac1n + \frac{(x_0-\bar x)^2}{SS_{xx}},\]
which grows as \(x_0\) moves away from \(\bar x\).</p>
<div class="callout def"><div class="callout-title">Intervals (df = n − 2)</div>
Confidence interval for the <strong>mean</strong> value of y at \(x_0\):
\[\left[\hat y \pm t_{\alpha/2}\, s\sqrt{\text{Distance value}}\right]\]
Prediction interval for an <strong>individual</strong> value of y at \(x_0\):
\[\left[\hat y \pm t_{\alpha/2}\, s\sqrt{1 + \text{Distance value}}\right]\]</div>
<p><strong>Which to use?</strong> Use the prediction interval to predict one individual value; use the confidence interval to estimate a mean value. The prediction interval is <strong>always wider</strong> (it includes the extra "1" for the scatter of individual values around the mean).</p>
<div class="callout tip"><div class="callout-title">Fuel consumption at x₀ = 40°F (Example 13.9)</div>
\(\hat y = 15.84 - 0.1279(40) = 10.72\).<br>
Distance value \(= 1/8 + (40-43.975)^2/1404.355 = 0.125 + 0.01125 = 0.1363\).<br>
95% CI for mean: \(10.72 \pm 2.447(0.6542)\sqrt{0.1363} = 10.72\pm0.59 = [10.13,\ 11.31]\).<br>
95% PI for one week: \(10.72 \pm 2.447(0.6542)\sqrt{1.1363} = 10.72\pm1.71 = [9.01,\ 12.43]\).</div>
<div class="figure" data-chart="bands"><figcaption>95% confidence band (inner) and prediction band (outer) for the fuel data: both are narrowest at x̄ = 43.975 and widen toward the ends.</figcaption></div>
` },
    { id: 's-r2', title: '13.5 The coefficient of determination and correlation', html: R`
<p>How useful is the model? Split the variation in y:</p>
\[\underbrace{\sum(y_i-\bar y)^2}_{\text{Total variation }SS_{yy}} = \underbrace{\sum(\hat y_i-\bar y)^2}_{\text{Explained variation}} + \underbrace{\sum(y_i-\hat y_i)^2}_{\text{Unexplained variation }SSE}\]
<div class="callout def"><div class="callout-title">Simple coefficient of determination</div>
\[r^2 = \frac{\text{Explained variation}}{\text{Total variation}},\qquad 0\le r^2\le1\]
\(r^2\) is the <strong>proportion of the total variation in y explained by the simple linear regression model</strong>.</div>
<p><em>Fuel:</em> total = 25.549, unexplained = 2.568, explained = 22.981 → \(r^2 = 22.981/25.549 = 0.8995\): about 90% of the variation in weekly fuel consumption is explained by temperature. <em>House price:</em> \(r^2 = 0.5808\) (58% explained by size). <em>Unemployment:</em> \(r^2 = 0.9398\).</p>
<div class="callout def"><div class="callout-title">Simple correlation coefficient</div>
\[r = \pm\sqrt{r^2}\ \ (\text{sign of } b_1),\qquad\text{or}\qquad r = \frac{SS_{xy}}{\sqrt{SS_{xx}SS_{yy}}}\]
r measures the strength of the linear relationship, from −1 to +1: negative → inverse relationship, positive → direct; ±1 perfect; near 0 weak.</div>
<p><em>Fuel:</em> \(b_1<0\), so \(r = -\sqrt{0.8995} = -0.9484\). <em>House:</em> \(r = +\sqrt{0.5808} = 0.7621\).</p>
<div class="figure" data-chart="rvals"><figcaption>Scatter plots with different correlations: r ≈ 0.95 (strong positive), r ≈ 0 (none), r ≈ −0.95 (strong negative).</figcaption></div>
` },
    { id: 's-ftest', title: '13.6–13.7 Testing ρ and the F test for the model', html: R`
<p>The population correlation coefficient ρ measures the linear relationship among all (x, y) pairs; r estimates ρ. Test \(H_0: \rho = 0\) vs \(H_a: \rho\ne0\) with
\[t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}},\qquad df = n-2.\]
This gives <strong>the same t</strong> (and conclusion) as the test of \(\beta_1 = 0\). Fuel: \(t = -0.9484\sqrt6/\sqrt{0.1005} = -7.33\).</p>
<div class="callout def"><div class="callout-title">F test for the model</div>
\[F(\text{model}) = \frac{\text{Explained variation}}{(\text{Unexplained variation})/(n-2)}\]
Reject \(H_0: \beta_1 = 0\) if \(F > F_\alpha\) (1 numerator, n − 2 denominator df) or p-value &lt; α. For simple regression \(F = t^2\). The F test is the only overall test used for multiple regression.</div>
<p><em>Fuel:</em> \(F = 22.981/(2.568/6) = 22.981/0.428 = 53.7\). With \(F_{0.05}(1, 6) = 5.99\), reject \(H_0\). Check: \((-7.33)^2 = 53.7\) ✓.</p>
` },
    { id: 's-resid', title: '13.8 Residual analysis', html: R`
<p>The residual \(e_i = y_i - \hat y_i\) is the point estimate of the error \(\varepsilon_i\). If the assumptions hold, residuals should look like independent draws from a normal distribution with mean 0 and constant variance. Real data never fit exactly; we look for <strong>pronounced</strong> departures only.</p>
<p><strong>Residual plots:</strong> residuals vs x, residuals vs \(\hat y\), and residuals vs time (for time series).</p>
<ul><li><strong>Constant variance:</strong> a horizontal band of even width = OK; a pattern that <em>fans out</em> = variance increasing; <em>funnels in</em> = variance decreasing.</li>
<li><strong>Correct functional form:</strong> a curved pattern in the residuals suggests the relationship is not linear.</li>
<li><strong>Normality:</strong> a histogram/stem-and-leaf of residuals should be bell-shaped; or a normal plot of residuals: order them, plot \(e_{(i)}\) against \(z_{(i)}\) with left area \((3i-1)/(3n+1)\). A straight line supports normality.</li>
<li><strong>Independence:</strong> mostly a concern for time series. <em>Positive autocorrelation</em>: positive errors tend to follow positive errors (cyclical pattern); <em>negative autocorrelation</em>: positive errors tend to be followed by negative ones (alternating pattern).</li></ul>
<div class="figure" data-chart="residPatterns"><figcaption>Residual plots: (a) horizontal band — assumptions OK; (b) fanning out — non-constant variance; (c) curved — wrong functional form.</figcaption></div>
<div class="figure" data-chart="fuelResid"><figcaption>Residuals vs x for the fuel data: no obvious pattern (n = 8 is small, so only gross violations would be visible).</figcaption></div>
<p><em>QHIC case:</em> 40 homeowners, upkeep expenditure vs home value: \(\hat y = -348.3921 + 7.2583x\). Its residual plot fans out (larger homes vary more in upkeep), a classic sign of non-constant variance.</p>
` }
  ],
  charts: {
    unemp: function () { var d = DATA.unemployment, r = M.regress(d.x, d.y); return Charts.scatter({ points: d.x.map(function (x, i) { return [x, d.y[i]]; }), line: { b0: r.b0, b1: r.b1 }, xLabel: 'Years from 1991', yLabel: '% unemployed', note: 'ŷ = 7.3382 − 0.3885x' }); },
    house: function () { var d = DATA.house; return Charts.scatter({ points: d.x.map(function (x, i) { return [x, d.y[i]]; }), line: { b0: 98.248, b1: 0.10977 }, xLabel: 'Square feet', yLabel: 'Price ($1000s)', note: 'ŷ = 98.248 + 0.10977x' }); },
    assump: function () {
      var W = 640, H = 280, b = '', sx = function (x) { return 80 + x * 50; }, sy = function (y) { return 240 - y * 18; };
      b += '<line x1="' + sx(0) + '" y1="' + sy(2) + '" x2="' + sx(10.5) + '" y2="' + sy(10.4) + '" class="regline"/>';
      [2, 5, 8].forEach(function (x) { var my = 2 + 0.8 * x, pts = []; for (var t = -3; t <= 3; t += 0.1) pts.push((sx(x) + Math.exp(-t * t / 2) * 60) + ',' + sy(my + t * 1.2)); b += '<polyline class="curve" points="' + pts.join(' ') + '"/><line x1="' + sx(x) + '" y1="' + sy(my - 4) + '" x2="' + sx(x) + '" y2="' + sy(my + 4) + '" class="grid"/><text x="' + sx(x) + '" y="262" class="ct" text-anchor="middle">x = ' + x + '</text>'; });
      b += '<text x="590" y="' + (sy(10.4) - 8) + '" class="clabel" text-anchor="end">μ_y = β₀ + β₁x</text>';
      return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + b + '</svg>';
    },
    ttest: function () { var tp = function (x) { return Math.pow(1 + x * x / 6, -3.5) * 0.383; }; return Charts.curve({ fn: tp, xmin: -8, xmax: 8, shade: [[-8, -2.447], [2.447, 8]], shadeColors: ['var(--bad)', 'var(--bad)'], marks: [{ x: -7.33, label: '−7.33', sub: 'observed' }, { x: -2.447, label: '−2.447' }, { x: 2.447, label: '2.447' }], xLabel: 't (df = 6)' }); },
    bands: function () {
      var d = DATA.fuel, r = M.regress(d.x, d.y), t = 2.447, xs = [], ci = [], pi = [];
      var W = 640, H = 320, x0 = 25, x1 = 66, y0 = 5, y1 = 15, ml = 56, mb = 44, mt = 16, mr = 20;
      var sx = function (x) { return ml + (x - x0) / (x1 - x0) * (W - ml - mr); }, sy = function (y) { return H - mb - (y - y0) / (y1 - y0) * (H - mt - mb); };
      var up = [], lo = [], upP = [], loP = [];
      for (var x = 26; x <= 64; x += 1) { var yh = r.b0 + r.b1 * x, dv = 1 / r.n + (x - r.xbar) * (x - r.xbar) / r.SSxx, e1 = t * r.s * Math.sqrt(dv), e2 = t * r.s * Math.sqrt(1 + dv); up.push(sx(x) + ',' + sy(yh + e1)); lo.unshift(sx(x) + ',' + sy(yh - e1)); upP.push(sx(x) + ',' + sy(yh + e2)); loP.unshift(sx(x) + ',' + sy(yh - e2)); }
      var b = '<polygon points="' + upP.concat(loP).join(' ') + '" class="band2"/><polygon points="' + up.concat(lo).join(' ') + '" class="band1"/>';
      b += '<line x1="' + sx(26) + '" y1="' + sy(r.b0 + r.b1 * 26) + '" x2="' + sx(64) + '" y2="' + sy(r.b0 + r.b1 * 64) + '" class="regline"/>';
      d.x.forEach(function (x, i) { b += '<circle cx="' + sx(x) + '" cy="' + sy(d.y[i]) + '" r="5" class="sdot"/>'; });
      b += '<line x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '" class="axis"/><line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" class="axis"/>';
      [30, 40, 50, 60].forEach(function (v) { b += '<text x="' + sx(v) + '" y="' + (H - mb + 18) + '" class="ct" text-anchor="middle">' + v + '</text>'; });
      [6, 8, 10, 12, 14].forEach(function (v) { b += '<text x="' + (ml - 8) + '" y="' + (sy(v) + 4) + '" class="ct" text-anchor="end">' + v + '</text>'; });
      b += '<text x="' + (W / 2) + '" y="' + (H - 8) + '" class="clabel" text-anchor="middle">Temperature (°F)</text>';
      return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + b + '</svg>';
    },
    rvals: function () { var r = M.rng(5); function mk(rho, title) { var p = []; for (var i = 0; i < 40; i++) { var a = M.normRand(r), c = M.normRand(r); p.push([M.round(a, 2), M.round(rho * a + Math.sqrt(1 - rho * rho) * c, 2)]); } return Charts.scatter({ points: p, w: 300, h: 240, title: title }); } return '<div class="mini-grid">' + mk(0.95, 'r ≈ 0.95') + mk(0, 'r ≈ 0') + mk(-0.95, 'r ≈ −0.95') + '</div>'; },
    residPatterns: function () { var r = M.rng(9); function mk(fn, title) { var p = []; for (var i = 0; i < 40; i++) { var x = 1 + i * 0.25; p.push([M.round(x, 2), M.round(fn(x, M.normRand(r)), 2)]); } return Charts.scatter({ points: p, w: 300, h: 230, title: title, line: { b0: 0, b1: 0 } }); } return '<div class="mini-grid">' + mk(function (x, e) { return e; }, '(a) OK') + mk(function (x, e) { return e * x * 0.4; }, '(b) Fan out') + mk(function (x, e) { return (x - 5.9) * (x - 5.9) * 0.4 - 1.5 + e * 0.4; }, '(c) Curved') + '</div>'; },
    fuelResid: function () { var d = DATA.fuel, r = M.regress(d.x, d.y); return Charts.scatter({ points: d.x.map(function (x, i) { return [x, M.round(d.y[i] - (r.b0 + r.b1 * x), 3)]; }), line: { b0: 0, b1: 0 }, xLabel: 'Temperature (°F)', yLabel: 'Residual e' }); }
  },
  tables: {
    house: function () { var d = DATA.house; return Charts.table(['House', 'Square feet (x)', 'Price $1000s (y)'], d.x.map(function (x, i) { return [i + 1, x, d.y[i]]; }), { cls: 'compact' }); }
  },
  formulas: [
    { id: 'f13-model', name: 'Simple linear regression model', tex: R`y = \beta_0 + \beta_1x + \varepsilon`, symbols: [['β₀', 'population y-intercept'], ['β₁', 'population slope'], ['ε', 'random error term']], when: 'Describing how y depends linearly on x in the population.', example: R`Fuel use = β₀ + β₁·temperature + ε.` },
    { id: 'f13-ss', name: 'Sums of squares', tex: R`SS_{xy}=\sum x_iy_i-\frac{\sum x_i\sum y_i}{n},\quad SS_{xx}=\sum x_i^2-\frac{(\sum x_i)^2}{n},\quad SS_{yy}=\sum y_i^2-\frac{(\sum y_i)^2}{n}`, symbols: [['Σ', 'sum over the n observations']], when: 'Computing b₁, r, SSE from data or totals.', example: R`Unemployment: \(SS_{xy} = -32.05\), \(SS_{xx} = 82.5\).` },
    { id: 'f13-b', name: 'Least squares point estimates', tex: R`b_1 = \frac{SS_{xy}}{SS_{xx}},\qquad b_0 = \bar y - b_1\bar x`, symbols: [['b₁', 'estimated slope'], ['b₀', 'estimated intercept']], when: 'Finding the best-fitting line.', example: R`\(b_1 = -32.05/82.5 = -0.3885\), \(b_0 = 7.3382\).` },
    { id: 'f13-pred', name: 'Prediction equation and residual', tex: R`\hat y = b_0 + b_1x,\qquad e = y - \hat y`, symbols: [['ŷ', 'predicted value / estimated mean'], ['e', 'residual']], when: 'Predicting y; measuring prediction error.', example: R`Tasty Sub: \(527.1 - 507.69 = 19.41\).` },
    { id: 'f13-s', name: 'SSE, mean square error and standard error', tex: R`SSE=\sum(y_i-\hat y_i)^2 = SS_{yy}-b_1SS_{xy},\quad s^2=\frac{SSE}{n-2},\quad s=\sqrt{s^2}`, symbols: [['n − 2', 'df: two parameters estimated']], when: 'Estimating σ, the spread of points around the line.', example: R`Fuel: \(s^2 = 2.568/6 = 0.428\), \(s = 0.6542\).` },
    { id: 'f13-t', name: 't test for the slope', tex: R`t = \frac{b_1}{s_{b_1}},\qquad s_{b_1} = \frac{s}{\sqrt{SS_{xx}}},\qquad df = n-2`, symbols: [['H₀', 'β₁ = 0'], ['reject', 'if |t| > t_{α/2}']], when: 'Is x significantly (linearly) related to y?', example: R`Fuel: \(t = -0.1279/0.01746 = -7.33\).` },
    { id: 'f13-cib1', name: 'Confidence interval for the slope', tex: R`b_1 \pm t_{\alpha/2}\,s_{b_1}`, symbols: [['df', 'n − 2']], when: 'Estimating the change in mean y per unit of x.', example: R`\(-0.1279\pm2.447(0.01746) = [-0.1706, -0.0852]\).` },
    { id: 'f13-dv', name: 'Distance value', tex: R`\text{DV} = \frac1n + \frac{(x_0-\bar x)^2}{SS_{xx}}`, symbols: [['x₀', 'value of x at which we estimate/predict']], when: 'Both CI for mean y and PI for individual y.', example: R`Fuel \(x_0 = 40\): \(0.125 + 0.01125 = 0.1363\).` },
    { id: 'f13-ci', name: 'Confidence interval for a mean value of y', tex: R`\hat y \pm t_{\alpha/2}\,s\sqrt{\text{DV}}`, symbols: [['df', 'n − 2']], when: 'Estimating the AVERAGE y at x₀.', example: R`\(10.72\pm0.59 = [10.13, 11.31]\).` },
    { id: 'f13-pi', name: 'Prediction interval for an individual y', tex: R`\hat y \pm t_{\alpha/2}\,s\sqrt{1+\text{DV}}`, symbols: [['1 +', 'extra variability of individual values']], when: 'Predicting ONE future y at x₀ (always wider).', example: R`\(10.72\pm1.71 = [9.01, 12.43]\).` },
    { id: 'f13-r2', name: 'Coefficient of determination', tex: R`r^2 = \frac{\text{Explained variation}}{\text{Total variation}} = 1 - \frac{SSE}{SS_{yy}}`, symbols: [['Total', 'Σ(y − ȳ)²'], ['Explained', 'Σ(ŷ − ȳ)²'], ['Unexplained', 'SSE']], when: 'Proportion of variation in y explained by the model.', example: R`Fuel: \(22.981/25.549 = 0.8995\).` },
    { id: 'f13-r', name: 'Simple correlation coefficient', tex: R`r = \pm\sqrt{r^2}\ (\text{sign of } b_1) = \frac{SS_{xy}}{\sqrt{SS_{xx}SS_{yy}}}`, symbols: [['r', 'between −1 and +1']], when: 'Strength and direction of linear association.', example: R`Fuel: \(r = -0.9484\).` },
    { id: 'f13-trho', name: 't test for ρ', tex: R`t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}`, symbols: [['H₀', 'ρ = 0'], ['df', 'n − 2']], when: 'Testing whether the population correlation is zero (same result as the slope test).', example: R`Fuel: \(t = -7.33\).` },
    { id: 'f13-F', name: 'F test for the model', tex: R`F = \frac{\text{Explained variation}}{\text{Unexplained variation}/(n-2)}`, symbols: [['df', '1 and n − 2'], ['F = t²', 'in simple regression']], when: 'Overall significance of the regression.', example: R`Fuel: \(F = 53.7 > 5.99\).` }
  ],
  examples: [
    { title: 'Least squares line from raw data', topic: 'ch13.model', problem: 'x: 1, 2, 3, 4, 5; y: 3, 5, 6, 8, 8. Find the least squares line and predict y at x = 3.5.', given: ['n = 5'], formula: R`b_1 = \frac{SS_{xy}}{SS_{xx}},\ b_0 = \bar y - b_1\bar x`, steps: [R`\(\sum x = 15\), \(\sum y = 30\), \(\sum x^2 = 55\), \(\sum xy = 3+10+18+32+40 = 103\).`, R`\(SS_{xy} = 103 - 15(30)/5 = 13\); \(SS_{xx} = 55 - 225/5 = 10\).`, R`\(b_1 = 1.3\); \(b_0 = 6 - 1.3(3) = 2.1\). Line: \(\hat y = 2.1 + 1.3x\).`, R`At x = 3.5: \(\hat y = 2.1 + 4.55 = 6.65\).`], answer: 'ŷ = 2.1 + 1.3x; ŷ(3.5) = 6.65', why: 'Using the computational formulas avoids computing every deviation; 3.5 is inside the observed x range (interpolation).' },
    { title: 'Standard error and slope test', topic: 'ch13.test', problem: 'Same data (ŷ = 2.1 + 1.3x). Compute SSE, s, s_b1 and test H0: β1 = 0 at α = 0.05.', given: ['SSyy = Σy² − (Σy)²/n = 198 − 180 = 18', 'b1 = 1.3, SSxy = 13, SSxx = 10'], formula: R`SSE = SS_{yy}-b_1SS_{xy},\ s_{b_1}=s/\sqrt{SS_{xx}}`, steps: [R`\(SSE = 18 - 1.3(13) = 1.1\).`, R`\(s^2 = 1.1/3 = 0.3667\), \(s = 0.6055\).`, R`\(s_{b_1} = 0.6055/\sqrt{10} = 0.1915\); \(t = 1.3/0.1915 = 6.79\).`, R`df = 3, \(t_{0.025} = 3.182\). \(6.79 > 3.182\) → reject \(H_0\).`], answer: 't = 6.79 → reject H0; x is significantly related to y', why: 'The t statistic measures how many standard errors b1 is from 0.' },
    { title: 'r² and r', topic: 'ch13.r2', problem: 'Same data: compute r² and r.', given: ['SSE = 1.1', 'SSyy = 18', 'b1 > 0'], formula: R`r^2 = 1 - SSE/SS_{yy}`, steps: [R`Explained = 18 − 1.1 = 16.9.`, R`\(r^2 = 16.9/18 = 0.9389\).`, R`\(r = +\sqrt{0.9389} = 0.9690\) (positive because \(b_1>0\)).`], answer: 'r² = 0.9389, r = 0.9690', why: '93.9% of the variation in y is explained by x.' },
    { title: 'Prediction vs confidence interval', topic: 'ch13.intervals', problem: 'Fuel case: 95% intervals at x₀ = 40 (ŷ = 10.72, s = 0.6542, DV = 0.1363, t = 2.447).', given: ['n = 8, df = 6'], formula: R`\hat y\pm t s\sqrt{DV},\ \hat y\pm ts\sqrt{1+DV}`, steps: [R`CI half-width: \(2.447(0.6542)(0.3692) = 0.591\) → [10.13, 11.31].`, R`PI half-width: \(2.447(0.6542)(1.0660) = 1.706\) → [9.01, 12.43].`], answer: 'CI [10.13, 11.31]; PI [9.01, 12.43]', why: 'An individual week varies around the mean, so the PI must be wider.' }
  ],
  mistakes: [
    { m: 'Swapping x and y.', fix: 'y = the variable you want to PREDICT (dependent); x = the predictor.' },
    { m: 'Using n − 1 for s² in regression.', fix: 'Regression uses n − 2 (two estimated parameters); t tests also use df = n − 2.' },
    { m: 'Interpreting b0 when x = 0 is outside the data range.', fix: 'Say the intercept has no practical meaning there.' },
    { m: 'Extrapolating far beyond the observed x values.', fix: 'Only predict within the relevant range.' },
    { m: 'Forgetting the sign of r when taking √r².', fix: 'r has the same sign as b1.' },
    { m: 'Using the CI when asked to predict one individual value.', fix: 'Individual → prediction interval (with "1 +"). Mean → confidence interval.' },
    { m: 'Concluding causation from correlation.', fix: 'A significant slope shows association; causation needs a designed experiment.' }
  ],
  summary: {
    concepts: ['Model y = β0 + β1x + ε; four assumptions', 'Least squares estimates b1 = SSxy/SSxx, b0 = ȳ − b1x̄', 'Slope interpretation; intercept caution; no extrapolation', 'SSE, s² = SSE/(n − 2), s', 't test for β1 (df n − 2), CI for β1', 'Distance value; CI for mean y; wider PI for individual y', 'r² = explained/total; r sign = sign of b1', 'Test ρ, F = t²; residual plots'],
    definitions: [['Dependent variable', 'Variable to predict/explain (y)'], ['Residual', 'e = y − ŷ'], ['Standard error s', 'Estimated SD of the errors'], ['r²', 'Proportion of variation in y explained by x'], ['Extrapolation', 'Predicting outside the observed range of x']],
    formulas: [R`b_1=\frac{SS_{xy}}{SS_{xx}}`, R`b_0=\bar y-b_1\bar x`, R`s=\sqrt{\frac{SSE}{n-2}}`, R`t=\frac{b_1}{s/\sqrt{SS_{xx}}}`, R`\hat y\pm t_{\alpha/2}s\sqrt{1+\tfrac1n+\tfrac{(x_0-\bar x)^2}{SS_{xx}}}`, R`r^2=\frac{\text{Explained}}{\text{Total}}`],
    remember: ['Fuel: ŷ = 15.84 − 0.1279x, s = 0.6542, t = −7.33, r² = 0.8995', 'House: ŷ = 98.248 + 0.10977x, r² = 0.5808', 'Unemployment: ŷ = 7.3382 − 0.3885x'],
    tips: ['Build a table of x, y, x², xy (and y²) — sums give everything', 'State H0, Ha, test statistic, critical value, decision and conclusion in context', 'Report r² as a percentage of explained variation']
  },
  quiz: [
    { t: 'mcq', topic: 'ch13.model', q: 'In simple linear regression, the dependent variable is:', o: ['The variable used to make predictions', 'The variable we wish to predict or explain', 'Always time', 'The error term'], a: 1, exp: 'y is the response (dependent) variable; x is the predictor.' },
    { t: 'num', topic: 'ch13.model', q: 'SSxy = −32.05 and SSxx = 82.5. Compute b1 (4 decimals).', a: -0.3885, tol: 0.0003, exp: 'b1 = −32.05/82.5 = −0.3885.' },
    { t: 'num', topic: 'ch13.model', q: 'b1 = 2, x̄ = 5, ȳ = 18. Compute b0.', a: 8, tol: 0.001, exp: 'b0 = 18 − 2(5) = 8.' },
    { t: 'num', topic: 'ch13.interp', q: 'House model ŷ = 98.248 + 0.10977x (price in $1000s). Predicted price for 1,800 sq ft (in $1000s, 2 decimals)?', a: 295.83, tol: 0.05, exp: '98.248 + 0.10977(1800) = 98.248 + 197.586 = 295.83.' },
    { t: 'mcq', topic: 'ch13.interp', q: 'The slope b1 = 0.10977 in the house model ($1000s per sq ft) means:', o: ['Each house costs $109.77', 'Average price increases by about $109.77 for each additional square foot', 'Price doubles every 0.11 sq ft', '10.98% of variation is explained'], a: 1, exp: '0.10977 × $1000 = $109.77 per additional square foot, on average.' },
    { t: 'tf', topic: 'ch13.interp', q: 'It is safe to use the regression line to predict far outside the range of observed x values.', a: false, exp: 'That is extrapolation; the linear relationship may not hold outside the observed range.' },
    { t: 'num', topic: 'ch13.se', q: 'SSE = 2.568 with n = 8. Compute s (4 decimals).', a: 0.6542, tol: 0.0005, exp: 's² = 2.568/(8 − 2) = 0.428; s = 0.6542.' },
    { t: 'mcq', topic: 'ch13.se', q: 'Which is NOT one of the regression assumptions about the error term?', o: ['Mean zero', 'Constant variance', 'Normality', 'The errors increase with x'], a: 3, exp: 'Errors increasing with x would VIOLATE the constant-variance assumption.' },
    { t: 'num', topic: 'ch13.test', q: 'b1 = −0.1279 and s_b1 = 0.01746. Compute the t statistic (2 decimals).', a: -7.33, tol: 0.02, exp: 't = −0.1279/0.01746 = −7.33.' },
    { t: 'mcq', topic: 'ch13.test', q: 'For testing H0: β1 = 0 with n = 8 observations, the t statistic has how many degrees of freedom?', o: ['8', '7', '6', '1'], a: 2, exp: 'df = n − 2 = 6.' },
    { t: 'mcq', topic: 'ch13.test', q: 'With df = 8, t = 3.329 and t₀.₀₂₅ = 2.306 (α = 0.05, two-sided), the conclusion is:', o: ['Do not reject H0', 'Reject H0: x is significantly related to y', 'Accept H0', 'The test is invalid'], a: 1, exp: '|3.329| > 2.306, so reject H0: β1 = 0.' },
    { t: 'mcq', topic: 'ch13.intervals', q: 'At the same x₀ and confidence level, compared with the confidence interval for the mean of y, the prediction interval for an individual y is:', o: ['Narrower', 'The same', 'Wider', 'Sometimes narrower'], a: 2, exp: 'It adds 1 under the square root for individual variability, so it is always wider.' },
    { t: 'num', topic: 'ch13.intervals', q: 'n = 8, x̄ = 43.975, SSxx = 1404.355. Distance value at x₀ = 40 (4 decimals)?', a: 0.1363, tol: 0.0003, exp: '1/8 + (40 − 43.975)²/1404.355 = 0.125 + 0.01125 = 0.1363.' },
    { t: 'num', topic: 'ch13.r2', q: 'Explained variation = 22.981, total variation = 25.549. Compute r² (4 decimals).', a: 0.8995, tol: 0.0003, exp: '22.981/25.549 = 0.8995.' },
    { t: 'num', topic: 'ch13.r2', q: 'r² = 0.5808 and b1 > 0. Compute r (4 decimals).', a: 0.7621, tol: 0.0003, exp: 'r = +√0.5808 = 0.7621 (positive slope).' },
    { t: 'num', topic: 'ch13.ftest', q: 'In simple regression the slope t statistic is −7.33. What is the F statistic (1 decimal)?', a: 53.7, tol: 0.1, exp: 'F = t² = 53.73.' },
    { t: 'mcq', topic: 'ch13.resid', cat: 'chart', q: 'This residual plot suggests that:', chart: function () { var r = M.rng(4), p = []; for (var i = 0; i < 40; i++) { var x = 1 + i * 0.25; p.push([M.round(x, 2), M.round(M.normRand(r) * x * 0.45, 2)]); } return Charts.scatter({ points: p, line: { b0: 0, b1: 0 }, xLabel: 'x', yLabel: 'Residual' }); }, o: ['All assumptions are met', 'The constant variance assumption is violated (fanning out)', 'The relationship is curved', 'Errors are negatively autocorrelated'], a: 1, exp: 'The spread of the residuals increases with x — a fan shape — so the error variance is not constant.' },
    { t: 'fill', topic: 'ch13.model', q: 'The least squares method chooses b0 and b1 to minimize the sum of squared ______.', a: ['residuals', 'residual', 'errors'], exp: 'It minimizes SSE = Σ(y − ŷ)².' }
  ],
  exercises: [
    { id: 'e13-1', topic: 'ch13.model', level: 1, q: 'ŷ = 183.31 + 15.59x. Predict y at x = 20.8 (2 decimals).', a: 507.58, tol: 0.15, hint: 'Substitute x.', sol: R`\(183.31 + 15.59(20.8) = 183.31 + 324.27 = 507.58\) (slides: 507.69 using the unrounded slope 15.596).` },
    { id: 'e13-2', topic: 'ch13.interp', level: 1, q: 'Observed y = 527.1 and ŷ = 507.69. Residual?', a: 19.41, tol: 0.01, hint: 'e = y − ŷ.', sol: R`\(527.1 - 507.69 = 19.41\).` },
    { id: 'e13-3', topic: 'ch13.model', level: 2, q: 'Tasty Sub: n = 10, Σx = 434.1, Σy = 8603.1, Σx² = 20757.41, Σxy = 403296.96. Compute b1 (3 decimals).', a: 15.596, tol: 0.003, hint: 'b1 = SSxy/SSxx using the shortcut formulas.', sol: R`\(SS_{xy} = 29836.39\), \(SS_{xx} = 1913.13\); \(b_1 = 15.596\).` },
    { id: 'e13-4', topic: 'ch13.model', level: 2, q: 'Tasty Sub: with b1 = 15.596, compute b0 (2 decimals).', a: 183.31, tol: 0.03, hint: 'b0 = ȳ − b1·x̄ with ȳ = 860.31, x̄ = 43.41.', sol: R`\(860.31 - 15.596(43.41) = 860.31 - 677.02 = 183.29\approx183.31\).` },
    { id: 'e13-5', topic: 'ch13.model', level: 2, q: 'x: 2, 4, 6, 8; y: 3, 7, 8, 12. Compute b1.', a: 1.4, tol: 0.001, hint: 'SSxy = Σxy − ΣxΣy/n; SSxx = Σx² − (Σx)²/n.', sol: R`\(\sum x = 20, \sum y = 30, \sum xy = 6+28+48+96 = 178, \sum x^2 = 120\). \(SS_{xy} = 178 - 150 = 28\); \(SS_{xx} = 120 - 100 = 20\); \(b_1 = 1.4\).` },
    { id: 'e13-6', topic: 'ch13.model', level: 2, q: 'Same data (x: 2, 4, 6, 8; y: 3, 7, 8, 12). Compute b0.', a: 0.5, tol: 0.001, hint: 'ȳ = 7.5, x̄ = 5.', sol: R`\(7.5 - 1.4(5) = 0.5\).` },
    { id: 'e13-7', topic: 'ch13.se', level: 3, q: 'Same data: SSyy = Σy² − (Σy)²/n = 266 − 225 = 41. Compute SSE = SSyy − b1·SSxy.', a: 1.8, tol: 0.001, hint: 'b1 = 1.4, SSxy = 28.', sol: R`\(41 - 1.4(28) = 41 - 39.2 = 1.8\).` },
    { id: 'e13-8', topic: 'ch13.r2', level: 3, q: 'Same data: r² (4 decimals).', a: 0.9561, tol: 0.0003, hint: '1 − SSE/SSyy.', sol: R`\(1 - 1.8/41 = 0.9561\).` },
    { id: 'e13-9', topic: 'ch13.test', level: 3, q: 'Same data: s = √(SSE/(n − 2)) and t = b1/(s/√SSxx). Compute t (2 decimals).', a: 6.6, tol: 0.02, hint: 's = √0.9; s_b1 = s/√20.', sol: R`\(s = \sqrt{1.8/2} = 0.9487\); \(s_{b_1} = 0.9487/4.4721 = 0.2121\); \(t = 1.4/0.2121 = 6.60\).` },
    { id: 'e13-10', topic: 'ch13.test', level: 4, q: 'Exam-style: Fuel case 95% CI for β1: lower limit (4 decimals). b1 = −0.1279, s_b1 = 0.01746, df = 6.', a: -0.1706, tol: 0.0004, hint: 't₀.₀₂₅,₆ = 2.447.', sol: R`\(-0.1279 - 2.447(0.01746) = -0.1279 - 0.0427 = -0.1706\).` },
    { id: 'e13-11', topic: 'ch13.intervals', level: 4, q: 'Exam-style: Fuel case 95% prediction interval at x₀ = 40: upper limit (2 decimals). ŷ = 10.72, s = 0.6542, DV = 0.1363.', a: 12.43, tol: 0.02, hint: 'ŷ + t·s·√(1 + DV) with t = 2.447.', sol: R`\(10.72 + 2.447(0.6542)\sqrt{1.1363} = 10.72 + 1.706 = 12.43\).` },
    { id: 'e13-12', topic: 'ch13.ftest', level: 4, q: 'Exam-style: n = 12, explained variation 180, SSE = 60. Compute F.', a: 30, tol: 0.01, hint: 'F = explained/(SSE/(n − 2)).', sol: R`\(180/(60/10) = 180/6 = 30\). Compare with \(F_{0.05}(1,10) = 4.96\) → reject \(H_0\).` }
  ],
  flashcards: [
    ['Regression vs correlation', 'Correlation measures strength of linear association; regression predicts y from x.'],
    ['Simple linear regression model', 'y = β0 + β1x + ε.'],
    ['Least squares estimates', 'b1 = SSxy/SSxx; b0 = ȳ − b1x̄.'],
    ['Interpretation of b1', 'Estimated change in the mean of y for a one-unit increase in x.'],
    ['When is b0 meaningful?', 'Only if x = 0 is within the observed range of x.'],
    ['Four assumptions', 'Errors: mean zero, constant variance, normal, independent.'],
    ['Standard error s', 's = √(SSE/(n − 2)).'],
    ['t test for slope', 't = b1/s_b1, s_b1 = s/√SSxx, df = n − 2; reject H0: β1 = 0 if |t| > t_{α/2}.'],
    ['Distance value', '1/n + (x0 − x̄)²/SSxx.'],
    ['CI for mean y vs PI for individual y', 'ŷ ± t·s√DV vs ŷ ± t·s√(1 + DV); PI is wider.'],
    ['r²', 'Explained variation / total variation.'],
    ['r from r²', 'r = ±√r² with the sign of b1.'],
    ['F test (simple regression)', 'F = explained/(SSE/(n − 2)), df (1, n − 2), F = t².'],
    ['Fan-shaped residual plot', 'Non-constant variance (increasing).'],
    ['Curved residual plot', 'Wrong functional form (relationship not linear).'],
    ['Type I error', 'Rejecting H0 when it is true (probability α).'],
    ['p-value', 'Probability, if H0 is true, of a test statistic at least as extreme as observed; reject if p < α.']
  ]
});
