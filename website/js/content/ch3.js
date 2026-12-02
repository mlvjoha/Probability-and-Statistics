STAT.addChapter({
  id: 'ch3', num: 3, title: 'Descriptive Statistics: Numerical Methods', short: 'Numerical Summaries', est: 120,
  source: 'chapter3.pptx (Sections 3.1–3.6)',
  blurb: 'Mean, median, mode; range, variance, standard deviation; Empirical Rule, Chebyshev, z-scores, CV; percentiles, quartiles, box plots; covariance, correlation; weighted, grouped and geometric means.',
  topics: [
    { id: 'ch3.center', name: 'Mean, median, mode; parameters vs statistics', section: 's-center' },
    { id: 'ch3.var', name: 'Range, variance and standard deviation', section: 's-var' },
    { id: 'ch3.emp', name: 'Empirical Rule, tolerance intervals, Chebyshev', section: 's-emp' },
    { id: 'ch3.z', name: 'z-scores and coefficient of variation', section: 's-z' },
    { id: 'ch3.pct', name: 'Percentiles, quartiles, box plots, outliers', section: 's-pct' },
    { id: 'ch3.corr', name: 'Covariance, correlation, least squares line', section: 's-corr' },
    { id: 'ch3.group', name: 'Weighted means, grouped data, geometric mean', section: 's-group' }
  ],
  intro: {
    about: R`Chapter 2 described data with pictures; Chapter 3 describes them with <strong>numbers</strong>. You will measure the <em>center</em> (mean, median, mode), the <em>spread</em> (range, variance, standard deviation), <em>relative position</em> (percentiles, z-scores) and the <em>relationship</em> between two variables (covariance, correlation).`,
    why: R`These summaries appear in every later chapter: \(\bar x\) and \(s\) are the building blocks of sampling distributions (Ch 7), confidence intervals (Ch 8) and regression (Ch 13). Calculating \(\bar x\), \(s^2\), \(s\), quartiles and a box plot by hand is a very common exam question.`,
    learn: ['Distinguish parameters (μ, σ) from statistics (x̄, s)', 'Compute and interpret mean, median and mode; relate them to skewness', 'Compute range, variance and standard deviation (population and sample)', 'Apply the Empirical Rule, tolerance intervals and Chebyshev’s Theorem', 'Compute z-scores and coefficients of variation', 'Find percentiles and quartiles with the course rule; draw box-and-whiskers plots; detect outliers with fences', 'Compute covariance, correlation and the least squares line', 'Compute weighted means, grouped-data statistics and geometric means'],
    real: ['Expected payment time of invoices (mean 18.108 days)', 'Quality tolerance intervals for car mileage', 'Comparing investment risk with the coefficient of variation', 'Salary percentiles; customer satisfaction box plots', 'Average investment return with the geometric mean'],
    prereq: ['Chapter 2 (frequency distributions, skewness)', 'Summation notation Σ — explained below']
  },
  sections: [
    { id: 's-center', title: '3.1 Measures of central tendency', html: R`
<div class="callout def"><div class="callout-title">Parameters and statistics</div>
A <strong>population parameter</strong> is a number calculated from the population measurements (e.g., μ, σ). A <strong>sample statistic</strong> is a number calculated from the sample measurements (e.g., \(\bar x\), \(s\)). A <strong>point estimate</strong> is a one-number estimate of a parameter — we use sample statistics as point estimates of population parameters.</div>
<p><strong>Summation notation.</strong> \(\sum_{i=1}^{n} x_i = x_1 + x_2 + \dots + x_n\) means "add up all the values".</p>
<h4>The mean</h4>
\[\mu = \frac{\sum_{i=1}^{N} x_i}{N}\quad(\text{population mean}),\qquad \bar x = \frac{\sum_{i=1}^{n} x_i}{n}\quad(\text{sample mean})\]
<p>The mean is the "balance point" of the data and the average or expected value. The sample mean \(\bar x\) is the point estimate of μ.</p>
<p><em>Example 3.1 (Car Mileage):</em> first five mileages 30.8, 31.7, 30.1, 31.6, 32.1: \(\bar x = 156.3/5 = 31.26\) mpg.</p>
<h4>The median \(M_d\)</h4>
<p>A value such that 50% of the measurements, arranged in order, lie at or below it and 50% at or above it.</p>
<ul><li><strong>n odd</strong>: the middlemost measurement, position \((n+1)/2\). Mileages ordered: 30.1, 30.8, <b>31.6</b>, 31.7, 32.1 → \(M_d = 31.6\).</li>
<li><strong>n even</strong>: the average of the two middlemost measurements. Six exercise classes 15, 30, 30, 34, 41, 60 → \(M_d = (30+34)/2 = 32\).</li></ul>
<h4>The mode \(M_o\)</h4>
<p>The measurement that occurs most frequently. Two modes → <em>bimodal</em>; more → <em>multimodal</em>. For grouped data, the class with the highest frequency is the <em>modal class</em>.</p>
<h4>Relationship among mean, median and mode</h4>
<div class="figure" data-chart="mmm"><figcaption>In a right-skewed distribution the long right tail pulls the mean to the right: \(M_o < M_d < \mu\). Symmetric: all three are equal. Left-skewed: \(\mu < M_d < M_o\).</figcaption></div>
<div class="callout tip"><div class="callout-title">Payment Time Case (n = 65)</div>Mean = 18.108 days, median = 17 days, mode = 16 days. Mode &lt; median &lt; mean confirms the right skew seen in the histogram. Interpretation: we <em>expect</em> 18.108 days on average; a "long" payment is above 17 days and a "short" one below 17; the most <em>typical</em> payment time is 16 days.</div>
<p>The median is <strong>resistant</strong> to outliers; the mean is not. For skewed data (incomes, house prices), the median is often a better "typical" value.</p>
` },
    { id: 's-var', title: '3.2 Measures of variation', html: R`
<p>Two data sets can have the same mean but very different spreads. Measures of variation describe how spread out the values are.</p>
<ul><li><strong>Range</strong> = largest − smallest. Simple, but uses only two values and is sensitive to outliers.</li>
<li><strong>Variance</strong> = average squared deviation from the mean.</li>
<li><strong>Standard deviation</strong> = square root of the variance (back in the original units).</li></ul>
\[\sigma^2 = \frac{\sum_{i=1}^{N}(x_i-\mu)^2}{N},\qquad s^2 = \frac{\sum_{i=1}^{n}(x_i-\bar x)^2}{n-1},\qquad \sigma=\sqrt{\sigma^2},\ s = \sqrt{s^2}\]
<div class="callout warn"><div class="callout-title">Why divide by n − 1 for a sample?</div>Deviations from \(\bar x\) are on average slightly smaller than deviations from the unknown μ. Dividing by \(n-1\) corrects this, making \(s^2\) an <strong>unbiased</strong> estimate of \(\sigma^2\) (explained in Chapter 7).</div>
<p><strong>Shortcut formula</strong> (same answer, easier by hand):
\[s^2 = \frac{1}{n-1}\left[\sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}\right]\]</p>
<div data-table="mileVar"></div>
<p>So \(s^2 = 2.572/4 = 0.643\) and \(s = \sqrt{0.643} = 0.8019\) mpg.</p>
<p><strong>Payment Time Case:</strong> \(s^2 = 15.6913\) and \(s = 3.9612\) days.</p>
` },
    { id: 's-emp', title: '3.2 The Empirical Rule, tolerance intervals and Chebyshev', html: R`
<p>A <strong>normal curve</strong> is a symmetrical, bell-shaped curve; its height over a point shows the relative proportion of values near that point.</p>
<div class="callout def"><div class="callout-title">The Empirical Rule (for normal populations)</div>
If a population with mean μ and standard deviation σ is described by a normal curve:
<ul><li>68.26% of the measurements lie within \([\mu-\sigma,\ \mu+\sigma]\)</li>
<li>95.44% lie within \([\mu-2\sigma,\ \mu+2\sigma]\)</li>
<li>99.73% lie within \([\mu-3\sigma,\ \mu+3\sigma]\)</li></ul>
It also holds approximately for mound-shaped (single-peaked) distributions that are not very skewed.</div>
<div class="figure" data-chart="empirical"><figcaption>The Empirical Rule: 68.26%, 95.44% and 99.73% of a normal population lie within 1, 2 and 3 standard deviations of the mean.</figcaption></div>
<p>A <strong>tolerance interval</strong> contains a specified percentage of the individual measurements of a population. The intervals \(\bar x \pm s,\ \bar x\pm2s,\ \bar x\pm3s\) are <em>estimated</em> tolerance intervals containing about 68.26%, 95.44% and 99.73% of the measurements. The three-sigma interval contains almost all measurements.</p>
<div class="callout tip"><div class="callout-title">Car Mileage Case (n = 49: x̄ = 31.5531, s = 0.7992)</div>
\([\bar x \pm s] = [30.75, 32.35]\): actually contains 31 of 49 = 63.3% of mileages.<br>
\([\bar x \pm 2s] = [29.95, 33.15]\): contains 47 of 49 = 95.9%.<br>
\([\bar x \pm 3s] = [29.16, 33.95]\): contains 49 of 49 = 100%.<br>
These are close to 68.26/95.44/99.73, so the Empirical Rule approximately holds. (Payment times: 69.2%, 95.4%, 100%.)</div>
<h4>Chebyshev's Theorem</h4>
<p>For <strong>any</strong> population (any shape), and any \(k > 1\), at least \(100\left(1-\frac{1}{k^2}\right)\%\) of the measurements lie in \([\mu-k\sigma,\ \mu+k\sigma]\).</p>
<ul><li>\(k = 2\): at least \(1 - 1/4 = 75\%\)</li><li>\(k = 3\): at least \(1 - 1/9 = 88.89\%\)</li></ul>
<p>Chebyshev is a guaranteed <em>minimum</em> — it is conservative. Use the Empirical Rule when the distribution is mound-shaped and not very skewed; use Chebyshev when it is not (e.g., strongly skewed or unknown shape).</p>
` },
    { id: 's-z', title: '3.2 z-scores and the coefficient of variation', html: R`
<div class="callout def"><div class="callout-title">z-score</div>
\[z = \frac{x - \text{mean}}{\text{standard deviation}}\qquad\left(z=\frac{x-\mu}{\sigma}\ \text{or}\ \frac{x-\bar x}{s}\right)\]
The z-score is the number of standard deviations that x is from the mean. Positive → above the mean; negative → below; the mean has z = 0.</div>
<p><em>Example:</em> a payment time of 25 days: \(z = (25 - 18.108)/3.9612 = 1.74\) — 1.74 standard deviations above the mean. A value with \(|z| > 3\) is unusual and may be an outlier.</p>
<p>z-scores let us compare values from different distributions: a score of 80 on an exam with mean 70, sd 5 (\(z=2\)) is relatively better than 85 on an exam with mean 80, sd 10 (\(z = 0.5\)).</p>
<div class="callout def"><div class="callout-title">Coefficient of variation</div>
\[CV = \frac{\text{standard deviation}}{\text{mean}}\times 100\%\]
Measures the size of the standard deviation <em>relative</em> to the mean. Used to compare variability of data sets with different means/units and to measure <strong>risk</strong>.</div>
<p><em>Example:</em> Stock A: mean return 10%, sd 4% → CV = 40%. Stock B: mean 20%, sd 6% → CV = 30%. Although B has the larger sd, it is <em>relatively</em> less risky per unit of return.</p>
` },
    { id: 's-pct', title: '3.3 Percentiles, quartiles and box-and-whiskers displays', html: R`
<p>For data arranged in increasing order, the <strong>pth percentile</strong> is a value such that p percent of the measurements fall at or below it and (100 − p) percent at or above it.</p>
<ul><li>\(Q_1\) = 25th percentile (first quartile); \(M_d\) = 50th percentile; \(Q_3\) = 75th percentile.</li>
<li><strong>Interquartile range</strong> \(IQR = Q_3 - Q_1\) (spread of the middle 50%).</li></ul>
<div class="callout def"><div class="callout-title">Course rule for calculating the pth percentile</div>
<ol><li>Arrange the measurements in increasing order.</li>
<li>Calculate the index \(i = \left(\dfrac{p}{100}\right)n\).</li>
<li>If \(i\) is <strong>not an integer</strong>, round <em>up</em>: the next integer greater than \(i\) gives the position of the pth percentile.</li>
<li>If \(i\) <strong>is an integer</strong>, the pth percentile is the average of the measurements in positions \(i\) and \(i+1\).</li></ol></div>
<p><em>Example (12 salaries):</em> 7,524; 11,070; 18,211; 26,817; 36,551; 41,286; 49,312; 57,283; 72,814; 90,416; 135,540; 190,250.</p>
<ul><li>10th percentile: \(i = 0.10\times12 = 1.2\) → round up to 2 → <b>11,070</b>.</li>
<li>\(Q_1\): \(i = 3\) (integer) → average of 3rd and 4th: \((18{,}211 + 26{,}817)/2 = \)<b>22,514</b>.</li>
<li>\(M_d\): \(i = 6\) → \((41{,}286+49{,}312)/2 = \)<b>45,299</b>. \(Q_3\): \(i = 9\) → \((72{,}814+90{,}416)/2 = \)<b>81,615</b>.</li></ul>
<h4>Five-number summary and box plot</h4>
<p>Smallest, \(Q_1\), \(M_d\), \(Q_3\), largest. The <strong>box-and-whiskers plot</strong> draws a box from \(Q_1\) to \(Q_3\) with a line at the median, and whiskers outward.</p>
<ul><li><strong>Inner fences</strong>: \(Q_1 - 1.5\,IQR\) and \(Q_3 + 1.5\,IQR\).</li>
<li><strong>Outer fences</strong>: \(Q_1 - 3\,IQR\) and \(Q_3 + 3\,IQR\).</li>
<li><strong>Outliers</strong> are measurements beyond the inner fences, plotted with "*" (beyond the outer fences = extreme outliers). The whiskers go to the most extreme measurements that are still inside the inner fences (if there are no outliers, to the smallest and largest values).</li></ul>
<div class="callout tip"><div class="callout-title">DVD recorder satisfaction (20 ratings)</div>
1 3 5 5 7 8 8 8 8 8 8 9 9 9 9 9 10 10 10 10<br>
\(Q_1\): \(i = 5\) → \((7+8)/2 = 7.5\); \(M_d\): \(i = 10\) → \((8+8)/2 = 8\); \(Q_3\): \(i = 15\) → \((9+9)/2 = 9\); \(IQR = 1.5\).<br>
Inner fences: \(7.5 - 2.25 = 5.25\) and \(9 + 2.25 = 11.25\). Outer fences: \(7.5-4.5 = 3\) and \(9+4.5=13.5\).<br>
Values 1, 3, 5, 5 are below 5.25 → outliers (1 is beyond the outer fence: extreme). The left whisker goes to 7.</div>
<div class="figure" data-chart="dvdBox"><figcaption>Box plot of DVD satisfaction ratings: the box is short (IQR 1.5), the dashed lines are the inner fences, and the four low ratings are outliers (*). The long lower tail shows left skew.</figcaption></div>
<div class="figure" data-chart="payBox"><figcaption>Payment times: five-number summary 10, 15, 17, 21, 29 (Q1: i = 16.25 → 17th value = 15; Q3: i = 48.75 → 49th value = 21). IQR = 6, inner fences 6 and 30 → no outliers. The longer right whisker shows right skew.</figcaption></div>
<div data-widget="desc"></div>
` },
    { id: 's-corr', title: '3.4 Covariance, correlation and the least squares line', html: R`
<p>For paired data \((x_i, y_i)\) we measure how the two variables move together.</p>
\[s_{xy} = \frac{\sum (x_i-\bar x)(y_i-\bar y)}{n-1}\qquad r = \frac{s_{xy}}{s_x s_y}\]
<ul><li><strong>Covariance</strong> \(s_{xy}\) &gt; 0: positive linear relationship (x up, y up); &lt; 0: negative linear relationship.</li>
<li>The <em>magnitude</em> of covariance depends on units, so it does not show strength. The <strong>correlation coefficient</strong> \(r\) is unit-free and always between −1 and +1: near +1 strong positive, near −1 strong negative, near 0 no linear relationship. \(r\) estimates the population correlation \(\rho\).</li></ul>
<p>The <strong>least squares line</strong> \(\hat y = b_0 + b_1 x\) is the straight line that best fits the points (minimizes the sum of squared vertical distances):
\[b_1 = \frac{SS_{xy}}{SS_{xx}} = \frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad b_0 = \bar y - b_1\bar x\]
\(b_1\) is the slope, \(b_0\) the y-intercept. This is developed fully in Chapter 13.</p>
<div data-table="corrTable"></div>
<p>Here \(\bar x = 3\), \(\bar y = 4\), \(SS_{xy} = 6\), \(SS_{xx} = 10\), \(SS_{yy} = 6\). So \(s_{xy} = 6/4 = 1.5\), \(s_x = \sqrt{10/4} = 1.5811\), \(s_y = \sqrt{6/4} = 1.2247\), \(r = 1.5/(1.5811\times1.2247) = 0.7746\). Line: \(b_1 = 0.6\), \(b_0 = 4 - 0.6(3) = 2.2\), so \(\hat y = 2.2 + 0.6x\).</p>
<div class="figure" data-chart="corrScatter"><figcaption>Scatter plot of the five points with the least squares line ŷ = 2.2 + 0.6x (moderately strong positive correlation, r = 0.77).</figcaption></div>
` },
    { id: 's-group', title: '3.5–3.6 Weighted means, grouped data and the geometric mean', html: R`
<h4>Weighted mean</h4>
<p>When some measurements are more important than others, assign weights \(w_i\):
\[\bar x_w = \frac{\sum w_i x_i}{\sum w_i}\]
<em>Example:</em> homework 85 (weight 10%), midterm 72 (30%), final 80 (60%): \(\bar x_w = (0.10\cdot85 + 0.30\cdot72 + 0.60\cdot80)/1 = 8.5 + 21.6 + 48 = 78.1\).</p>
<h4>Descriptive statistics for grouped data</h4>
<p>Data already in a frequency distribution (no raw values) are <strong>grouped data</strong>. Use class midpoints \(M_i\) and frequencies \(f_i\):
\[\bar x = \frac{\sum f_i M_i}{n},\qquad s^2 = \frac{\sum f_i (M_i - \bar x)^2}{n-1}\qquad\left(\mu = \frac{\sum f_iM_i}{N},\ \sigma^2 = \frac{\sum f_i(M_i-\mu)^2}{N}\ \text{for a population}\right)\]</p>
<div data-table="grouped"></div>
<p>\(\bar x = 1177/65 = 18.108\) and \(s^2 = 1018.246/64 = 15.910\), \(s = 3.989\) — very close to the raw-data values 18.108 and 3.961.</p>
<h4>The geometric mean (rates of return)</h4>
<p>For rates of return \(R_1, R_2, \dots, R_n\) over n periods:
\[R_g = \left[(1+R_1)(1+R_2)\cdots(1+R_n)\right]^{1/n} - 1\]
<em>Example:</em> an investment gains 50% then loses 50%. Arithmetic mean = 0%, but $100 → $150 → $75 is a loss! \(R_g = (1.5\times0.5)^{1/2} - 1 = 0.866 - 1 = -0.134\), i.e. −13.4% per period, which correctly describes the growth.</p>
` }
  ],
  charts: {
    mmm: function () {
      var fn = function (x) { return x * x * Math.exp(-x / 1.5); };
      return Charts.curve({ fn: fn, xmin: 0, xmax: 16, marks: [{ x: 3, label: 'Mode' }, { x: 4.0, label: '', sub: 'Median' }, { x: 4.5, label: 'Mean' }], title: 'Right-skewed: Mode < Median < Mean' });
    },
    empirical: function () { return Charts.normal({ mu: 0, sd: 1, shade: [[-3, 3], [-2, 2], [-1, 1]], shadeColors: ['var(--c3)', 'var(--c2)', 'var(--c1)'], marks: [{ x: -3, label: 'μ−3σ' }, { x: -2, label: 'μ−2σ' }, { x: -1, label: 'μ−σ' }, { x: 0, label: 'μ' }, { x: 1, label: 'μ+σ' }, { x: 2, label: 'μ+2σ' }, { x: 3, label: 'μ+3σ' }], labels: [{ x: 0, y: 0.12, text: '68.26%' }, { x: -1.5, y: 0.03, text: '95.44%' }, { x: 2.6, y: 0.03, text: '99.73%' }] }); },
    dvdBox: function () { return Charts.boxplot({ boxes: [{ label: 'Ratings', stats: [7, 7.5, 8, 9, 10], outliers: [1, 3, 5], fences: [5.25, 11.25] }], min: 0, max: 12, xLabel: 'Satisfaction rating', annotate: true }); },
    payBox: function () { return Charts.boxplot({ boxes: [{ label: 'Days', stats: [10, 15, 17, 21, 29] }], min: 8, max: 31, xLabel: 'Payment time (days)', annotate: true }); },
    corrScatter: function () { return Charts.scatter({ points: [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]], line: { b0: 2.2, b1: 0.6 }, xmin: 0, xmax: 6, ymin: 0, ymax: 6, xLabel: 'x', yLabel: 'y', note: 'ŷ = 2.2 + 0.6x' }); }
  },
  tables: {
    mileVar: function () { var x = [30.8, 31.7, 30.1, 31.6, 32.1]; return Charts.table(['x', 'x − x̄', '(x − x̄)²'], x.map(function (v) { var d = M.round(v - 31.26, 2); return [v, d.toFixed(2), M.round(d * d, 4).toFixed(4)]; }).concat([{ cls: 'total', cells: ['Σ = 156.3', '0', '2.5720'] }]), { caption: 'Sample variance of five car mileages (x̄ = 31.26)' }); },
    corrTable: function () { var x = [1, 2, 3, 4, 5], y = [2, 4, 5, 4, 5]; return Charts.table(['x', 'y', 'x − x̄', 'y − ȳ', '(x − x̄)(y − ȳ)', '(x − x̄)²', '(y − ȳ)²'], x.map(function (v, i) { var dx = v - 3, dy = y[i] - 4; return [v, y[i], dx, dy, dx * dy, dx * dx, dy * dy]; }).concat([{ cls: 'total', cells: ['15', '20', '0', '0', '6', '10', '6'] }])); },
    grouped: function () { var mid = [11, 14, 17, 20, 23, 26, 29], f = [3, 14, 23, 12, 8, 4, 1], m = 1177 / 65; return Charts.table(['Class', 'f', 'Midpoint M', 'fM', '(M − x̄)²', 'f(M − x̄)²'], mid.map(function (v, i) { var d2 = (v - m) * (v - m); return [(v - 1) + '–' + (v + 1), f[i], v, f[i] * v, d2.toFixed(3), (f[i] * d2).toFixed(3)]; }).concat([{ cls: 'total', cells: ['Total', 65, '', 1177, '', '1018.246'] }]), { caption: 'Grouped payment times' }); }
  },
  formulas: [
    { id: 'f3-mean', name: 'Population and sample mean', tex: R`\mu = \frac{\sum_{i=1}^N x_i}{N},\qquad \bar x = \frac{\sum_{i=1}^n x_i}{n}`, symbols: [['μ', 'population mean (parameter)'], ['x̄', 'sample mean (statistic, point estimate of μ)'], ['N, n', 'population size, sample size']], when: 'Measuring the center (balance point) of data.', example: R`\((30.8+31.7+30.1+31.6+32.1)/5 = 31.26\).` },
    { id: 'f3-median', name: 'Median position', tex: R`M_d = x_{\left(\frac{n+1}{2}\right)}\ (n\text{ odd});\quad M_d = \tfrac{1}{2}\left[x_{(n/2)} + x_{(n/2+1)}\right]\ (n\text{ even})`, symbols: [['x₍ᵢ₎', 'i-th value after sorting']], when: 'Center that is resistant to outliers; skewed data.', example: R`15, 30, 30, 34, 41, 60 → \((30+34)/2 = 32\).` },
    { id: 'f3-var', name: 'Population and sample variance', tex: R`\sigma^2 = \frac{\sum (x_i-\mu)^2}{N},\qquad s^2 = \frac{\sum (x_i-\bar x)^2}{n-1}`, symbols: [['σ²', 'population variance'], ['s²', 'sample variance (unbiased estimate of σ²)'], ['n − 1', 'degrees of freedom divisor']], when: 'Measuring spread around the mean.', example: R`Five mileages: \(s^2 = 2.572/4 = 0.643\).` },
    { id: 'f3-short', name: 'Shortcut formula for sample variance', tex: R`s^2 = \frac{1}{n-1}\left[\sum x_i^2 - \frac{(\sum x_i)^2}{n}\right]`, symbols: [['Σx²', 'sum of squared values'], ['(Σx)²', 'square of the sum']], when: 'Hand calculation when the mean is not a round number.', example: R`x = 2, 4, 6: \(\sum x^2 = 56\), \((\sum x)^2/n = 144/3 = 48\) → \(s^2 = 8/2 = 4\).` },
    { id: 'f3-sd', name: 'Standard deviation', tex: R`\sigma = \sqrt{\sigma^2},\qquad s = \sqrt{s^2}`, symbols: [['s', 'sample standard deviation, same units as data']], when: 'Spread in original units; Empirical Rule, z-scores.', example: R`\(s = \sqrt{0.643} = 0.8019\) mpg.` },
    { id: 'f3-range', name: 'Range and interquartile range', tex: R`\text{Range} = x_{\max} - x_{\min},\qquad IQR = Q_3 - Q_1`, symbols: [['Q₁, Q₃', 'first and third quartiles']], when: 'Quick spread measure; IQR for box plots and outliers.', example: R`DVD: \(IQR = 9 - 7.5 = 1.5\).` },
    { id: 'f3-emp', name: 'Empirical Rule', tex: R`\mu\pm\sigma:\ 68.26\%,\quad \mu\pm2\sigma:\ 95.44\%,\quad \mu\pm3\sigma:\ 99.73\%`, symbols: [['μ ± kσ', 'interval k standard deviations around the mean']], when: 'Normal or mound-shaped, not very skewed populations; tolerance intervals.', example: R`Mileage: \(31.5531 \pm 2(0.7992) = [29.95, 33.15]\).` },
    { id: 'f3-cheb', name: 'Chebyshev’s Theorem', tex: R`\text{At least } 100\left(1-\frac{1}{k^2}\right)\%\ \text{ within } [\mu-k\sigma,\ \mu+k\sigma],\ k>1`, symbols: [['k', 'number of standard deviations (> 1)']], when: 'Any distribution shape (guaranteed minimum).', example: R`\(k = 2\): at least 75%; \(k=3\): at least 88.89%.` },
    { id: 'f3-z', name: 'z-score', tex: R`z = \frac{x-\mu}{\sigma}\quad\text{or}\quad z=\frac{x-\bar x}{s}`, symbols: [['z', 'number of standard deviations x is from the mean']], when: 'Relative position; comparing values from different distributions; outlier check.', example: R`\((25-18.108)/3.9612 = 1.74\).` },
    { id: 'f3-cv', name: 'Coefficient of variation', tex: R`CV = \frac{\sigma}{\mu}\times100\%\quad\left(\frac{s}{\bar x}\times100\%\right)`, symbols: [['CV', 'standard deviation relative to the mean']], when: 'Comparing variability/risk when means or units differ.', example: R`\(4/10 = 40\%\) vs \(6/20 = 30\%\).` },
    { id: 'f3-pct', name: 'Percentile index (course rule)', tex: R`i = \left(\frac{p}{100}\right)n`, symbols: [['p', 'percentile wanted'], ['i', 'position: not integer → round up; integer → average positions i and i+1']], when: 'Percentiles and quartiles of sorted data.', example: R`\(p=10, n=12\): \(i=1.2\) → 2nd value.` },
    { id: 'f3-fence', name: 'Inner and outer fences', tex: R`\text{Inner: } Q_1 - 1.5\,IQR,\ Q_3 + 1.5\,IQR;\qquad \text{Outer: } Q_1 - 3\,IQR,\ Q_3 + 3\,IQR`, symbols: [['IQR', 'Q₃ − Q₁']], when: 'Identifying outliers in a box plot.', example: R`DVD: inner fences 5.25 and 11.25.` },
    { id: 'f3-cov', name: 'Sample covariance', tex: R`s_{xy} = \frac{\sum (x_i-\bar x)(y_i-\bar y)}{n-1}`, symbols: [['s_xy', 'covariance: sign shows direction of linear relationship']], when: 'Direction of a linear relationship between two variables.', example: R`\(SS_{xy}=6, n=5\): \(s_{xy} = 1.5\).` },
    { id: 'f3-r', name: 'Correlation coefficient', tex: R`r = \frac{s_{xy}}{s_x s_y},\qquad -1 \le r \le 1`, symbols: [['s_x, s_y', 'standard deviations of x and y'], ['r', 'sample correlation (estimate of ρ)']], when: 'Strength and direction of a linear relationship, unit-free.', example: R`\(1.5/(1.5811\cdot1.2247) = 0.7746\).` },
    { id: 'f3-ls', name: 'Least squares line', tex: R`b_1 = \frac{SS_{xy}}{SS_{xx}},\quad b_0 = \bar y - b_1\bar x,\quad \hat y = b_0 + b_1x`, symbols: [['b₁', 'slope'], ['b₀', 'y-intercept']], when: 'Best-fitting straight line through paired data.', example: R`\(b_1 = 6/10 = 0.6\), \(b_0 = 4 - 1.8 = 2.2\).` },
    { id: 'f3-wmean', name: 'Weighted mean', tex: R`\bar x_w = \frac{\sum w_i x_i}{\sum w_i}`, symbols: [['wᵢ', 'weight (importance) of value xᵢ']], when: 'Values have different importance (course grades, portfolio returns).', example: R`\(0.1(85)+0.3(72)+0.6(80) = 78.1\).` },
    { id: 'f3-grouped', name: 'Grouped data mean and variance (sample)', tex: R`\bar x = \frac{\sum f_iM_i}{n},\qquad s^2 = \frac{\sum f_i(M_i-\bar x)^2}{n-1}`, symbols: [['fᵢ', 'class frequency'], ['Mᵢ', 'class midpoint'], ['n', 'Σfᵢ']], when: 'Only a frequency distribution is available.', example: R`Payment: \(1177/65 = 18.108\); \(s^2 = 15.910\).` },
    { id: 'f3-geo', name: 'Geometric mean rate of return', tex: R`R_g = \left[(1+R_1)(1+R_2)\cdots(1+R_n)\right]^{1/n} - 1`, symbols: [['Rᵢ', 'rate of return in period i (decimal)']], when: 'Average growth rate of an investment over several periods.', example: R`+50%, −50%: \(\sqrt{1.5\cdot0.5} - 1 = -13.4\%\).` }
  ],
  examples: [
    { title: 'Mean, median and mode of a small data set', topic: 'ch3.center', problem: 'Waiting times (minutes): 4, 8, 2, 7, 8, 5, 15. Find the mean, median and mode and describe the shape.', given: ['n = 7'], formula: R`\bar x = \frac{\sum x}{n}`, steps: [R`\(\sum x = 4+8+2+7+8+5+15 = 49\), so \(\bar x = 49/7 = 7\).`, R`Ordered: 2, 4, 5, <b>7</b>, 8, 8, 15. n odd → position \((7+1)/2 = 4\) → \(M_d = 7\).`, R`Mode: 8 appears twice → \(M_o = 8\).`, 'The single large value 15 creates a right tail, but mean = median = 7 here, so the distribution is roughly symmetric apart from the outlying 15.'], answer: 'x̄ = 7, Md = 7, Mo = 8.', why: 'Mean = sum/n; median from the ordered list; mode = most frequent value.' },
    { title: 'Sample variance and standard deviation (definition and shortcut)', topic: 'ch3.var', problem: 'Find s² and s for the sample 2, 4, 6, 8, 10.', given: ['n = 5'], formula: R`s^2 = \frac{\sum(x-\bar x)^2}{n-1} = \frac{\sum x^2 - (\sum x)^2/n}{n-1}`, steps: [R`\(\bar x = 30/5 = 6\). Deviations: −4, −2, 0, 2, 4. Squares: 16, 4, 0, 4, 16; sum = 40.`, R`\(s^2 = 40/4 = 10\).`, R`Shortcut: \(\sum x^2 = 4+16+36+64+100 = 220\); \((\sum x)^2/n = 900/5 = 180\); \(s^2 = (220-180)/4 = 10\) ✓.`, R`\(s = \sqrt{10} = 3.1623\).`], answer: 's² = 10, s = 3.1623', why: 'Both formulas are algebraically identical; divide by n − 1 because the data are a sample.' },
    { title: 'Empirical Rule tolerance intervals', topic: 'ch3.emp', problem: 'Car mileage sample: x̄ = 31.5531, s = 0.7992. Give the estimated tolerance intervals containing 68.26%, 95.44% and 99.73% of all cars.', given: ['x̄ = 31.5531', 's = 0.7992', 'mileages approximately normal'], formula: R`\bar x \pm k s`, steps: [R`\(k=1\): \(31.5531 \pm 0.7992 = [30.75, 32.35]\).`, R`\(k=2\): \(31.5531 \pm 1.5984 = [29.95, 33.15]\).`, R`\(k=3\): \(31.5531 \pm 2.3976 = [29.16, 33.95]\).`], answer: '[30.75, 32.35], [29.95, 33.15], [29.16, 33.95] mpg', why: 'The mileage histogram is mound-shaped and nearly symmetric, so the Empirical Rule applies; the actual coverages (63.3%, 95.9%, 100%) confirm it.' },
    { title: 'Chebyshev’s Theorem for a skewed distribution', topic: 'ch3.emp', problem: 'Incomes in a town have mean $48,000 and sd $12,000 (strongly right-skewed). At least what percent of incomes lie between $24,000 and $72,000?', given: ['μ = 48,000', 'σ = 12,000'], formula: R`1 - 1/k^2`, steps: [R`Distance from mean: \(72{,}000 - 48{,}000 = 24{,}000 = 2\sigma\), so \(k = 2\).`, R`At least \(1 - 1/2^2 = 0.75\) → 75%.`], answer: 'At least 75%', why: 'The distribution is skewed, so the Empirical Rule (95.44%) cannot be used; Chebyshev holds for any shape.' },
    { title: 'Quartiles, IQR and outliers', topic: 'ch3.pct', problem: 'Find Q1, Md, Q3, the fences and any outliers for: 12, 15, 16, 18, 19, 21, 22, 24, 25, 48.', given: ['n = 10, already ordered'], formula: R`i = (p/100)n`, steps: [R`\(Q_1\): \(i = 2.5\) → round up to 3 → 16.`, R`\(M_d\): \(i = 5\) (integer) → average of 5th and 6th = \((19+21)/2 = 20\).`, R`\(Q_3\): \(i = 7.5\) → 8th value = 24. \(IQR = 24 - 16 = 8\).`, R`Inner fences: \(16 - 12 = 4\) and \(24 + 12 = 36\). Outer fences: \(16 - 24 = -8\) and \(24 + 24 = 48\).`, '48 > 36 → outlier (it equals the outer fence, so it is not beyond it — a mild outlier).'], answer: 'Q1 = 16, Md = 20, Q3 = 24, IQR = 8; 48 is an outlier.', why: 'The course percentile rule and the 1.5·IQR inner fences define outliers.' },
    { title: 'Coefficient of variation to compare risk', topic: 'ch3.z', problem: 'Fund X: mean return 8%, sd 2%. Fund Y: mean 15%, sd 4.5%. Which is relatively riskier?', given: ['x̄ and s for each fund'], formula: R`CV = s/\bar x \times 100\%`, steps: [R`\(CV_X = 2/8 = 25\%\).`, R`\(CV_Y = 4.5/15 = 30\%\).`], answer: 'Fund Y is relatively riskier (CV 30% > 25%).', why: 'CV measures risk per unit of mean return, so it is the right comparison when means differ.' }
  ],
  mistakes: [
    { m: 'Dividing by n instead of n − 1 for a sample variance.', fix: 'Sample: n − 1. Population: N. Read the question: "sample" or "population".' },
    { m: 'Forgetting to sort the data before finding the median/percentiles.', fix: 'Always write the ordered list first.' },
    { m: 'Using the wrong percentile rule (e.g., interpolating).', fix: 'Course rule: i = (p/100)n; non-integer → round UP; integer → average positions i and i+1.' },
    { m: 'Reporting the variance when asked for the standard deviation (or vice versa).', fix: 'Standard deviation = √variance and has the same units as the data.' },
    { m: 'Applying the Empirical Rule to a strongly skewed distribution.', fix: 'Use Chebyshev for non-mound-shaped or skewed data.' },
    { m: 'Saying Chebyshev gives "exactly 75%".', fix: 'Chebyshev gives AT LEAST 100(1 − 1/k²)%.' },
    { m: 'Interpreting a large covariance as a strong relationship.', fix: 'Covariance depends on units; use r for strength.' },
    { m: 'Averaging rates of return arithmetically.', fix: 'Use the geometric mean for growth rates.' }
  ],
  summary: {
    concepts: ['Parameter (population) vs statistic (sample); point estimates', 'Mean, median, mode and skewness', 'Range, variance, standard deviation', 'Empirical Rule, tolerance intervals, Chebyshev', 'z-scores, coefficient of variation', 'Percentiles, quartiles, five-number summary, box plots, fences, outliers', 'Covariance, correlation, least squares line', 'Weighted mean, grouped data, geometric mean'],
    definitions: [['Point estimate', 'One-number estimate of a population parameter'], ['Median', '50% of ordered values at or below it'], ['Variance', 'Average squared deviation from the mean'], ['Tolerance interval', 'Interval containing a specified % of individual measurements'], ['z-score', 'Number of SDs a value is from the mean'], ['Outlier', 'Value beyond the inner fences']],
    formulas: [R`\bar x = \frac{\sum x}{n}`, R`s^2 = \frac{\sum(x-\bar x)^2}{n-1}`, R`z = \frac{x-\mu}{\sigma}`, R`1 - \frac{1}{k^2}`, R`i = \frac{p}{100}n`, R`r = \frac{s_{xy}}{s_xs_y}`, R`R_g = \left[\prod(1+R_i)\right]^{1/n}-1`],
    remember: ['Right skew: Mode < Median < Mean', 'Payment: x̄ = 18.108, Md = 17, Mo = 16, s = 3.961', 'Empirical: 68.26 / 95.44 / 99.73', 'Chebyshev k = 2 → 75%, k = 3 → 88.89%'],
    tips: ['Set up a table with columns x, x − x̄, (x − x̄)² — examiners give marks for working', 'State which percentile rule you used', 'For box plots, compute fences before deciding the whiskers']
  },
  quiz: [
    { t: 'num', topic: 'ch3.center', q: 'Find the mean of 30.8, 31.7, 30.1, 31.6, 32.1.', a: 31.26, tol: 0.005, exp: 'Sum = 156.3; 156.3/5 = 31.26.' },
    { t: 'num', topic: 'ch3.center', q: 'Find the median of 15, 30, 30, 34, 41, 60.', a: 32, tol: 0, exp: 'n = 6 (even): average of 3rd and 4th values: (30 + 34)/2 = 32.' },
    { t: 'mcq', topic: 'ch3.center', q: 'For a distribution skewed to the right, the usual ordering is:', o: ['Mean < Median < Mode', 'Mode < Median < Mean', 'Median < Mode < Mean', 'All equal'], a: 1, exp: 'The long right tail pulls the mean to the right of the median, which is right of the mode (payment times: 16 < 17 < 18.108).' },
    { t: 'num', topic: 'ch3.var', q: 'Sample 3, 5, 7, 9, 11: compute the sample variance s².', a: 10, tol: 0.01, exp: 'x̄ = 7; squared deviations 16, 4, 0, 4, 16 sum to 40; s² = 40/(5 − 1) = 10.' },
    { t: 'num', topic: 'ch3.var', q: 'A sample has s² = 0.643. What is s? (4 decimals)', a: 0.8019, tol: 0.0005, exp: '√0.643 = 0.8019.' },
    { t: 'mcq', topic: 'ch3.var', q: 'Why is the sample variance computed with divisor n − 1?', o: ['To make the result larger for safety', 'So that s² is an unbiased estimate of σ²', 'Because one observation is always an outlier', 'It is a rounding convention'], a: 1, exp: 'Deviations from x̄ underestimate deviations from μ; dividing by n − 1 corrects the bias (Ch 7).' },
    { t: 'mcq', topic: 'ch3.emp', q: 'For a normal population, about what percentage of measurements lie within μ ± 2σ?', o: ['68.26%', '75%', '95.44%', '99.73%'], a: 2, exp: 'Empirical Rule: 95.44% within two standard deviations. 75% is Chebyshev’s minimum for k = 2.' },
    { t: 'num', topic: 'ch3.emp', q: 'By Chebyshev’s Theorem, at least what percent of any data lie within 3 standard deviations of the mean? (2 decimals)', a: 88.89, tol: 0.01, exp: '100(1 − 1/9) = 88.89%.' },
    { t: 'num', topic: 'ch3.z', q: 'Mean 70, standard deviation 8. What is the z-score of x = 58?', a: -1.5, tol: 0.001, exp: 'z = (58 − 70)/8 = −1.5 (1.5 SDs below the mean).' },
    { t: 'num', topic: 'ch3.z', q: 'Mean 50, standard deviation 7.5. Coefficient of variation in percent?', a: 15, tol: 0.01, exp: 'CV = 7.5/50 × 100 = 15%.' },
    { t: 'num', topic: 'ch3.pct', q: 'Using the course rule, the 30th percentile of 20 sorted values is at position…? (If the index is an integer the answer is the average of two positions — here enter the index i.)', a: 6, tol: 0, exp: 'i = 0.30 × 20 = 6 (integer) → average of the 6th and 7th values.' },
    { t: 'num', topic: 'ch3.pct', q: 'Q1 = 40, Q3 = 60. What is the upper inner fence?', a: 90, tol: 0, exp: 'IQR = 20; Q3 + 1.5(20) = 60 + 30 = 90.' },
    { t: 'mcq', topic: 'ch3.pct', cat: 'chart', q: 'Based on this box plot, which statement is correct?', chart: function () { return Charts.boxplot({ boxes: [{ label: 'Data', stats: [12, 20, 24, 40, 70], outliers: [] }], min: 10, max: 75, annotate: true }); }, o: ['The distribution is skewed left', 'The distribution is skewed right', 'The median equals the mean exactly', 'IQR = 58'], a: 1, exp: 'The median is close to Q1 and the right whisker is much longer, so the data are skewed right. IQR = 40 − 20 = 20, not 58 (that is the range).' },
    { t: 'tf', topic: 'ch3.corr', q: 'A correlation coefficient of −0.95 indicates a strong negative linear relationship.', a: true, exp: 'Values near −1 indicate strong negative linear correlation.' },
    { t: 'tf', topic: 'ch3.corr', q: 'A large covariance always means a strong relationship.', a: false, exp: 'Covariance depends on the units; only r (unit-free) measures strength.' },
    { t: 'num', topic: 'ch3.corr', q: 'SSxy = 30, SSxx = 15, x̄ = 4, ȳ = 10. Find the intercept b0 of the least squares line.', a: 2, tol: 0.001, exp: 'b1 = 30/15 = 2; b0 = 10 − 2(4) = 2.' },
    { t: 'num', topic: 'ch3.group', q: 'Weighted mean: values 90, 70, 80 with weights 0.2, 0.3, 0.5.', a: 79, tol: 0.01, exp: '0.2(90) + 0.3(70) + 0.5(80) = 18 + 21 + 40 = 79.' },
    { t: 'num', topic: 'ch3.group', q: 'Returns +10% and +20% in two years. Geometric mean rate of return in % (2 decimals)?', a: 14.89, tol: 0.02, exp: '√(1.10 × 1.20) − 1 = √1.32 − 1 = 1.1489 − 1 = 14.89%.' },
    { t: 'fill', topic: 'ch3.center', q: 'A number calculated from the population measurements is called a population ______.', a: ['parameter'], exp: 'Parameters describe populations; statistics describe samples.' }
  ],
  exercises: [
    { id: 'e3-1', topic: 'ch3.center', level: 1, q: 'Find the mean of 12, 15, 9, 20, 14.', a: 14, tol: 0.001, hint: 'Add and divide by 5.', sol: R`\(70/5 = 14\).` },
    { id: 'e3-2', topic: 'ch3.center', level: 1, q: 'Median of 7, 3, 9, 1, 5, 11?', a: 6, tol: 0.001, hint: 'Sort first; n is even.', sol: R`1, 3, 5, 7, 9, 11 → \((5+7)/2 = 6\).` },
    { id: 'e3-3', topic: 'ch3.var', level: 2, q: 'Sample variance of 4, 6, 9, 13 (2 decimals).', a: 15.33, tol: 0.01, hint: 'x̄ = 8; sum the squared deviations and divide by n − 1 = 3.', sol: R`Deviations −4, −2, 1, 5; squares 16, 4, 1, 25 = 46. \(s^2 = 46/3 = 15.33\).` },
    { id: 'e3-4', topic: 'ch3.var', level: 2, q: 'Shortcut: n = 6, Σx = 48, Σx² = 420. Find s².', a: 7.2, tol: 0.01, hint: 's² = [Σx² − (Σx)²/n]/(n − 1).', sol: R`\((420 - 2304/6)/5 = (420 - 384)/5 = 36/5 = 7.2\).` },
    { id: 'e3-5', topic: 'ch3.var', level: 3, q: 'Population (N = 4): 2, 4, 4, 6. Find the population standard deviation σ (4 decimals).', a: 1.4142, tol: 0.0005, hint: 'Divide by N, not N − 1.', sol: R`\(\mu = 4\); squared deviations 4, 0, 0, 4 = 8; \(\sigma^2 = 8/4 = 2\); \(\sigma = 1.4142\).` },
    { id: 'e3-6', topic: 'ch3.emp', level: 2, q: 'IQ scores are normal with μ = 100, σ = 15. Upper end of the interval containing 95.44% of scores?', a: 130, tol: 0, hint: 'μ + 2σ.', sol: R`\(100 + 2(15) = 130\) (interval [70, 130]).` },
    { id: 'e3-7', topic: 'ch3.emp', level: 3, q: 'Chebyshev: at least what percent of values lie within 2.5 SDs of the mean?', a: 84, tol: 0.01, unit: '%', hint: '1 − 1/k².', sol: R`\(1 - 1/6.25 = 0.84\) → 84%.` },
    { id: 'e3-8', topic: 'ch3.z', level: 2, q: 'Payment times: x̄ = 18.108, s = 3.9612. z-score of a 12-day payment (2 decimals)?', a: -1.54, tol: 0.01, hint: '(x − x̄)/s.', sol: R`\((12 - 18.108)/3.9612 = -1.54\).` },
    { id: 'e3-9', topic: 'ch3.pct', level: 2, q: 'Salaries example (n = 12): position index for the 90th percentile? Then give the 90th percentile value.', a: 135540, tol: 0, hint: 'i = 0.9 × 12 = 10.8 → round up.', sol: R`\(i = 10.8\) → 11th value = 135,540.` },
    { id: 'e3-10', topic: 'ch3.pct', level: 3, q: 'Payment times (n = 65): position of Q3 by the course rule (enter the position number).', a: 49, tol: 0, hint: 'i = 0.75 × 65.', sol: R`\(i = 48.75\) → round up to 49 → 49th ordered value = 21 days.` },
    { id: 'e3-11', topic: 'ch3.corr', level: 3, q: 'x: 1, 2, 3; y: 2, 3, 7. Compute the correlation r (4 decimals).', a: 0.9449, tol: 0.001, hint: 'Compute SSxy, SSxx, SSyy; r = SSxy/√(SSxx·SSyy).', sol: R`\(\bar x=2, \bar y=4\). \(SS_{xy} = (-1)(-2)+0+(1)(3) = 5\); \(SS_{xx} = 2\); \(SS_{yy} = 4+1+9 = 14\). \(r = 5/\sqrt{28} = 0.9449\).` },
    { id: 'e3-12', topic: 'ch3.group', level: 3, q: 'Grouped data: midpoints 5, 15, 25 with frequencies 4, 10, 6. Find x̄.', a: 16, tol: 0.001, hint: 'Σf·M / Σf.', sol: R`\((20 + 150 + 150)/20 = 320/20 = 16\).` },
    { id: 'e3-13', topic: 'ch3.group', level: 4, q: 'Exam-style: same grouped data (midpoints 5, 15, 25; f = 4, 10, 6). Find the sample variance s² (2 decimals).', a: 51.58, tol: 0.02, hint: 'Σf(M − x̄)² / (n − 1) with x̄ = 16.', sol: R`\(4(121) + 10(1) + 6(81) = 484 + 10 + 486 = 980\). \(s^2 = 980/19 = 51.58\).` },
    { id: 'e3-14', topic: 'ch3.group', level: 4, q: 'Exam-style: returns +20%, −10%, +5% in three years. Geometric mean return in % (2 decimals).', a: 4.28, tol: 0.03, hint: '[(1.2)(0.9)(1.05)]^(1/3) − 1.', sol: R`\(1.2\times0.9\times1.05 = 1.134\); \(1.134^{1/3} = 1.0428\) → 4.28%.` }
  ],
  flashcards: [
    ['Parameter vs statistic', 'Parameter: computed from the population (μ, σ). Statistic: computed from a sample (x̄, s).'],
    ['Median for even n', 'Average of the two middlemost ordered values.'],
    ['Right skew ordering', 'Mode < Median < Mean.'],
    ['Sample variance formula', 's² = Σ(x − x̄)²/(n − 1).'],
    ['Shortcut variance formula', 's² = [Σx² − (Σx)²/n]/(n − 1).'],
    ['Empirical Rule', '68.26% within 1σ, 95.44% within 2σ, 99.73% within 3σ (normal/mound-shaped).'],
    ['Chebyshev’s Theorem', 'At least 100(1 − 1/k²)% within k SDs, for ANY distribution, k > 1.'],
    ['Tolerance interval', 'Interval containing a specified percentage of individual measurements.'],
    ['z-score', 'z = (x − mean)/SD: number of SDs from the mean.'],
    ['Coefficient of variation', 'CV = SD/mean × 100%; compares relative variability/risk.'],
    ['Percentile index (course rule)', 'i = (p/100)n: non-integer → round up; integer → average positions i and i+1.'],
    ['Five-number summary', 'Min, Q1, Median, Q3, Max.'],
    ['Inner fences', 'Q1 − 1.5·IQR and Q3 + 1.5·IQR; values beyond are outliers.'],
    ['Outer fences', 'Q1 − 3·IQR and Q3 + 3·IQR; beyond = extreme outliers.'],
    ['Correlation r', 'r = s_xy/(s_x s_y), between −1 and +1, unit-free strength of linear relationship.'],
    ['Least squares slope and intercept', 'b1 = SSxy/SSxx; b0 = ȳ − b1·x̄.'],
    ['Geometric mean return', 'R_g = [(1+R1)…(1+Rn)]^(1/n) − 1.'],
    ['Grouped data mean', 'x̄ = Σf·M/n using class midpoints M.']
  ]
});
