STAT.addChapter({
  id: 'ch6', num: 6, title: 'Continuous Random Variables', short: 'Continuous RVs & Normal', est: 130,
  source: 'chapter6.pptx (Sections 6.1–6.6)',
  blurb: 'Probability as area under a curve; the uniform distribution; the normal distribution, z-scores and the standard normal table; finding z points; the normal approximation to the binomial; the exponential distribution; normal probability plots.',
  topics: [
    { id: 'ch6.cont', name: 'Continuous distributions: area = probability', section: 's-cont' },
    { id: 'ch6.unif', name: 'Uniform distribution', section: 's-unif' },
    { id: 'ch6.normal', name: 'Normal distribution and z-scores', section: 's-normal' },
    { id: 'ch6.table', name: 'Using the standard normal table', section: 's-table' },
    { id: 'ch6.inverse', name: 'Finding z points / percentiles (inverse problems)', section: 's-inverse' },
    { id: 'ch6.approx', name: 'Normal approximation to the binomial', section: 's-approx' },
    { id: 'ch6.expo', name: 'Exponential distribution', section: 's-expo' },
    { id: 'ch6.npp', name: 'Normal probability plot', section: 's-npp' }
  ],
  intro: {
    about: R`A continuous random variable can take any value in an interval, so we cannot list its values. Instead, probabilities are <strong>areas under a curve</strong> (a probability density function). This chapter covers the uniform, the all-important <strong>normal</strong>, and the exponential distributions, and teaches you to use the <strong>standard normal table</strong> forwards (x → probability) and backwards (probability → x).`,
    why: R`The normal distribution is the most important distribution in statistics: it describes many measurements directly and, through the Central Limit Theorem (Ch 7), it is the basis of confidence intervals (Ch 8) and regression inference (Ch 13). Normal-probability calculations are essentially guaranteed exam questions.`,
    learn: ['Interpret probabilities as areas; know P(x = a) = 0 for continuous x', 'Use the uniform distribution: f(x) = 1/(d − c), μ = (c + d)/2, σ = (d − c)/√12', 'State properties of the normal curve and standardize with z = (x − μ)/σ', 'Read the cumulative standard normal table for left, right and between areas', 'Find z points and x values for given areas (inventory, grade cut-offs, tolerance intervals)', 'Approximate binomial probabilities with the normal curve and continuity correction', 'Compute exponential probabilities', 'Construct and interpret a normal probability plot'],
    real: ['Elevator waiting times (uniform)', 'Car mileage between 32 and 35 mpg', 'Inventory: how many tapes to stock so stock-outs happen only 5% of the time', 'Grade cut-off for the top 15%', 'Time between air-traffic-control errors (exponential)'],
    prereq: ['Chapter 3: mean, standard deviation, z-scores, Empirical Rule', 'Chapter 5: binomial distribution']
  },
  sections: [
    { id: 's-cont', title: '6.1 Continuous probability distributions', html: R`
<p>A <strong>continuous random variable</strong> may assume any numerical value in one or more intervals (car mileage, temperature, time). We assign probabilities to <em>intervals</em> of values using a curve.</p>
<div class="callout def"><div class="callout-title">Continuous probability distribution</div>The curve \(f(x)\) is the continuous probability distribution (probability curve, <strong>probability density function</strong>) of x if the probability that x is in a specified interval is the <strong>area under the curve</strong> over that interval. Properties:
<ol><li>\(f(x) \ge 0\) for all x.</li><li>The total area under the curve equals 1.</li></ol></div>
<div class="figure" data-chart="area"><figcaption>The shaded area under f(x) between a and b is \(P(a\le x\le b)\).</figcaption></div>
<p><strong>Essential point:</strong> an area under the curve is a probability. A single point has zero width, so \(P(x = a) = 0\) and therefore \(P(a\le x\le b) = P(a \lt x \lt b)\) — for continuous variables, ≤ and &lt; give the same answer.</p>
<p>Shapes: the <strong>uniform</strong> is symmetric and rectangular; the <strong>normal</strong> is symmetric and bell-shaped; the <strong>exponential</strong> is skewed right.</p>
` },
    { id: 's-unif', title: '6.2 The uniform distribution', html: R`
<p>If c and d are numbers with c &lt; d, the uniform distribution on [c, d] has probability density</p>
\[f(x) = \begin{cases}\dfrac{1}{d-c}, & c\le x\le d\\ 0, & \text{otherwise}\end{cases}\]
<p>For any interval [a, b] inside [c, d] (that is, \(c\le a \lt b\le d\)):</p>
\[P(a\le x\le b) = \frac{b-a}{d-c}\]
<p>Mean and standard deviation:</p>
\[\mu_X = \frac{c+d}{2}\qquad\qquad \sigma_X = \frac{d-c}{\sqrt{12}}\]
<p>The distribution is a rectangle of width \(d - c\) and height \(1/(d-c)\), so its total area is 1. It is symmetric about its center \((c+d)/2\), which is also the median.</p>
<h4>Example 6.1: Elevator waiting time</h4>
<p>Waiting time x is uniform between 0 and 4 minutes, so \(f(x) = 1/4\).</p>
<ul><li>\(P(x\ge2.5) = P(2.5\le x\le4) = \tfrac14\times1.5 = 0.375\).</li>
<li>\(P(x\le1) = \tfrac14\times1 = 0.25\).</li>
<li>\(\mu = (0+4)/2 = 2\) minutes; \(\sigma = 4/\sqrt{12} = 1.1547\) minutes.</li></ul>
<div class="figure" data-chart="uniform"><figcaption>Uniform distribution on [0, 4]: P(x ≥ 2.5) is a rectangle of base 1.5 and height 0.25 → 0.375.</figcaption></div>
` },
    { id: 's-normal', title: '6.3 The normal distribution', html: R`
\[f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2},\qquad -\infty \lt x \lt \infty\]
<p>with mean μ, standard deviation σ, \(\pi = 3.14159\), \(e = 2.71828\).</p>
<h4>Properties</h4>
<ul><li>There are infinitely many normal curves; each is determined by its μ (position) and σ (spread).</li>
<li>The highest point is over the mean, which is also the median and mode.</li>
<li>The curve is symmetric about μ: area to the left of μ = area to the right = 0.5.</li>
<li>The tails extend to infinity in both directions, approaching but never touching the axis.</li></ul>
<div class="figure" data-chart="normals"><figcaption>Changing μ shifts the curve; a larger σ makes it flatter and wider.</figcaption></div>
<h4>Three important areas (Empirical Rule)</h4>
<p>\(P(\mu-\sigma\le x\le\mu+\sigma) = 0.6826\), \(P(\mu-2\sigma\le x\le\mu+2\sigma) = 0.9544\), \(P(\mu-3\sigma\le x\le\mu+3\sigma) = 0.9973\).</p>
<h4>The standard normal distribution</h4>
<p>If x is normal with mean μ and standard deviation σ, then
\[z = \frac{x-\mu}{\sigma}\]
is normally distributed with mean 0 and standard deviation 1 — the <strong>standard normal distribution</strong>. z measures how many standard deviations x is from μ; positive z means x is to the right of μ, negative to the left.</p>
<div data-widget="normal"></div>
` },
    { id: 's-table', title: '6.3 Using the cumulative standard normal table', html: R`
<p>The standard normal table lists <strong>cumulative areas</strong> \(P(z\le z_0)\) — the area to the <em>left</em> of \(z_0\) — for z from −3.99 to 3.99 in steps of 0.01. The row gives z to the first decimal; the column gives the second decimal.</p>
<ul><li>\(P(z\le2.00)\): row 2.0, column .00 → <b>0.9772</b>. Also \(P(z\le1.96) = 0.9750\).</li>
<li><strong>Right tail:</strong> \(P(z\ge z_0) = 1 - P(z\le z_0)\). E.g., \(P(z\ge1) = 1 - 0.8413 = 0.1587\).</li>
<li><strong>Negative z</strong> by symmetry: \(P(z\le -a) = 1 - P(z\le a)\). E.g., \(P(z\le-2.53) = 1 - 0.9943 = 0.0057\).</li>
<li><strong>Between:</strong> \(P(a\le z\le b) = P(z\le b) - P(z\le a)\). E.g., \(P(-2.53\le z\le2.53) = 0.9943 - 0.0057 = 0.9886\).</li>
<li>Right of a negative value: \(P(z\ge-1) = P(z\le1) = 0.8413\).</li></ul>
<div class="figure" data-chart="tableAreas"><figcaption>Left: cumulative area P(z ≤ 2) = 0.9772. Right: area between −2.53 and 2.53 = 0.9886.</figcaption></div>
<div class="callout def"><div class="callout-title">General procedure for normal probabilities</div>
<ol><li>Formulate the problem in terms of x.</li><li>Compute the corresponding z values, \(z = (x-\mu)/\sigma\), rounded to 2 decimals.</li><li>Find the areas with the table. <strong>Always draw a picture first.</strong></li></ol></div>
<h4>Example 6.2: The car mileage case</h4>
<p>x ~ normal, μ = 33 mpg, σ = 0.7 mpg. Find \(P(32\le x\le35)\).</p>
<ol class="steps"><li>\(z = (32-33)/0.7 = -1.43\) and \(z = (35-33)/0.7 = 2.86\).</li>
<li>\(P(32\le x\le35) = P(-1.43\le z\le2.86) = P(z\le2.86) - P(z\le-1.43) = 0.9979 - 0.0764 = 0.9215\).</li></ol>
<p>(Slides' version: area from −1.43 to 0 equals area 0 to 1.43 = 0.9236 − 0.5 = 0.4236; area 0 to 2.86 = 0.9979 − 0.5 = 0.4979; total 0.9215.)</p>
<div class="figure" data-chart="mileage"><figcaption>P(32 ≤ x ≤ 35) = 0.9215 for mileages with μ = 33, σ = 0.7.</figcaption></div>
<h4>Exercise from the slides: water usage</h4>
<p>Daily water use ~ normal, μ = 20, σ = 5 gallons. Percent using between 18 and 26: \(z = -0.40\) and \(z = 1.20\); area = 0.8849 − 0.3446 = <b>0.5403</b> (54.03%).</p>
<p><em>X ~ N(μ = 8, σ = 5):</em> \(P(X \lt 8.6) = P(z \lt 0.12) = 0.5478\); \(P(8 \lt X \lt 8.6) = 0.5478 - 0.5 = 0.0478\); \(P(7.4 \lt X \lt 8) = P(-0.12 \lt z \lt 0) = 0.0478\) (symmetry).</p>
` },
    { id: 's-inverse', title: '6.3 Finding z points on a normal curve (inverse problems)', html: R`
<p>Sometimes the area is given and we need the x value. Work backwards: area → z (from the body of the table) → \(x = \mu + z\sigma\).</p>
<h4>Example: stocking out of inventory</h4>
<p>Weekly demand x ~ normal, μ = 100 tapes, σ = 10. How many tapes \(s_t\) to stock so that \(P(x \ge s_t) = 0.05\)?</p>
<ol class="steps"><li>Right-tail area 0.05 → cumulative area to the left of z is \(1 - 0.05 = 0.95\).</li>
<li>Look in the body of the table for 0.95: it lies between 0.9495 (z = 1.64) and 0.9505 (z = 1.65), so use \(z_{0.05} = 1.645\).</li>
<li>\(s_t = \mu + z\sigma = 100 + 1.645(10) = 116.45\).</li>
<li>Round <strong>up</strong> to 117 tapes so the chance of running out is not more than 5%.</li></ol>
<div class="figure" data-chart="inventory"><figcaption>The stocking level 116.45 cuts off a right-tail area of 0.05.</figcaption></div>
<h4>Example: grade cut-off (Professor Mann)</h4>
<p>Scores ~ normal, μ = 72, σ = 5. Top 15% earn an A. Cumulative area below the cut-off = 0.85 → closest table entry 0.8508 at z = 1.04. Cut-off \(= 72 + 1.04(5) = 77.2\).</p>
<h4>Example: 20th percentile of X ~ N(8, 5)</h4>
<p>Area to the left = 0.20 → z = −0.84 (table 0.2005). \(x = 8 + (-0.84)(5) = 3.8\).</p>
<h4>Tolerance interval containing 99% of measurements</h4>
<p>\([\mu \pm z_{0.005}\sigma]\) with \(z_{0.005} = 2.575\) (area 0.995 to the left; midway between 2.57 and 2.58). Similarly 95% uses 1.96.</p>
<div data-table="zpoints"></div>
` },
    { id: 's-approx', title: '6.4 Approximating the binomial with the normal', html: R`
<p>As n gets larger and p gets closer to 0.5, the binomial distribution becomes symmetric and bell-shaped. If
\[np\ge5\quad\text{and}\quad n(1-p)\ge5,\]
a binomial x is approximately normal with \(\mu = np\) and \(\sigma = \sqrt{np(1-p)}\).</p>
<div class="callout warn"><div class="callout-title">Continuity correction</div>The binomial is discrete; the normal is continuous. Represent the integer value k by the interval \([k-0.5,\ k+0.5]\):
<ul><li>\(P(x = k) \approx P(k-0.5\le x\le k+0.5)\)</li><li>\(P(x\ge k) \approx P(x\ge k-0.5)\)</li><li>\(P(x\le k) \approx P(x\le k+0.5)\)</li><li>\(P(x > k) = P(x\ge k+1) \approx P(x\ge k+0.5)\)</li></ul></div>
<h4>Example 6.8</h4>
<p>n = 50, p = 0.5: \(\mu = 25\), \(\sigma = \sqrt{12.5} = 3.5355\). Estimate \(P(x = 23)\):</p>
<ol class="steps"><li>Continuity correction: \(P(22.5\le x\le23.5)\).</li>
<li>\(z = (22.5-25)/3.5355 = -0.71\), \(z = (23.5-25)/3.5355 = -0.42\).</li>
<li>\(P(-0.71\le z\le-0.42) = 0.3372 - 0.2389 = 0.0983\).</li></ol>
<p>(The exact binomial value is 0.0960 — the approximation is close.)</p>
<div class="figure" data-chart="approx"><figcaption>Binomial n = 50, p = 0.5 with its approximating normal curve. The bar at x = 23 corresponds to the area from 22.5 to 23.5.</figcaption></div>
<p><em>Slide exercise:</em> n = 50, p = 0.4, P(at least 21 successes): μ = 20, σ = √12 = 3.4641. \(P(x\ge20.5)\): \(z = 0.5/3.4641 = 0.14\), area \(= 1 - 0.5557 = 0.4443\).</p>
` },
    { id: 's-expo', title: '6.5 The exponential distribution', html: R`
<p>If events occur as a <strong>Poisson process</strong> with mean λ occurrences per unit interval, then x = the interval (time or space) between successive occurrences has the <strong>exponential distribution</strong>:
\[f(x) = \lambda e^{-\lambda x}\ (x\ge0),\qquad P(a\le x\le b) = e^{-\lambda a} - e^{-\lambda b},\qquad P(x\ge c) = e^{-\lambda c},\qquad P(x\le c) = 1 - e^{-\lambda c}\]
\[\mu_X = \frac1\lambda,\qquad \sigma_X = \frac1\lambda\]</p>
<p><em>Example (air-traffic control):</em> λ = 20.8 errors per year = 0.4 errors per week. Probability the time between errors is between 1 and 2 weeks:
\(P(1\le x\le2) = e^{-0.4} - e^{-0.8} = 0.6703 - 0.4493 = 0.2210\). Mean time between errors \(= 1/0.4 = 2.5\) weeks.</p>
<div class="figure" data-chart="expo"><figcaption>Exponential distribution with λ = 0.4: right-skewed. Shaded area P(1 ≤ x ≤ 2) = 0.2210.</figcaption></div>
` },
    { id: 's-npp', title: '6.6 The normal probability plot', html: R`
<p>A <strong>normal probability plot</strong> checks visually whether sample data come from a normal distribution. A straight-line pattern indicates normality; the more curved the line, the less normal the data.</p>
<ol class="steps"><li>Rank the data from smallest to largest.</li>
<li>For the data point in position i, compute \(i/(n+1)\).</li>
<li>Find the standardized normal quantile \(O_i\): the z value with area \(i/(n+1)\) to its left.</li>
<li>Plot the data values against \(O_i\). A straight line → normal.</li></ol>
<div data-table="npp"></div>
<div class="figure" data-chart="npp"><figcaption>Normal probability plot of the 9 values above — the points lie close to a straight line, so normality is reasonable. Skewed data would bend away from the line.</figcaption></div>
<p>(Chapter 13 uses a similar plot for regression residuals with area \((3i-1)/(3n+1)\).)</p>
` }
  ],
  charts: {
    area: function () { return Charts.curve({ fn: function (x) { return x * Math.exp(-x / 2) / 4; }, xmin: 0, xmax: 16, shade: [3, 7], marks: [{ x: 3, label: 'a' }, { x: 7, label: 'b' }], labels: [{ x: 5, y: 0.06, text: 'P(a ≤ x ≤ b)' }] }); },
    uniform: function () { return Charts.curve({ fn: function (x) { return x >= 0 && x <= 4 ? 0.25 : 0; }, xmin: -0.5, xmax: 4.5, ymax: 0.35, shade: [2.5, 4], marks: [{ x: 0, label: '0' }, { x: 2.5, label: '2.5' }, { x: 4, label: '4' }], labels: [{ x: 3.25, y: 0.12, text: '0.375' }], yAxis: true, xLabel: 'Waiting time (minutes)' }); },
    normals: function () { return Charts.curve({ fn: function (x) { return M.normPdf(x, 0, 1); }, fn2: function (x) { return M.normPdf(x, 2, 1.6); }, xmin: -4, xmax: 7, legend: ['μ = 0, σ = 1', 'μ = 2, σ = 1.6'] }); },
    tableAreas: function () { return '<div class="mini-grid two">' + Charts.normal({ w: 360, h: 220, shade: [-3.8, 2], marks: [{ x: 2, label: '2.00' }], labels: [{ x: 0, y: 0.15, text: '0.9772' }] }) + Charts.normal({ w: 360, h: 220, shade: [-2.53, 2.53], marks: [{ x: -2.53, label: '−2.53' }, { x: 2.53, label: '2.53' }], labels: [{ x: 0, y: 0.15, text: '0.9886' }] }) + '</div>'; },
    mileage: function () { return Charts.normal({ mu: 33, sd: 0.7, shade: [32, 35], marks: [{ x: 32, label: '32', sub: 'z = −1.43' }, { x: 33, label: '33' }, { x: 35, label: '35', sub: 'z = 2.86' }], labels: [{ x: 33.2, y: 0.22, text: '0.9215' }], xLabel: 'Mileage (mpg)', h: 280 }); },
    inventory: function () { return Charts.normal({ mu: 100, sd: 10, shade: [116.45, 140], marks: [{ x: 100, label: '100' }, { x: 116.45, label: '116.45', sub: 'z = 1.645' }], labels: [{ x: 124, y: 0.006, text: '0.05' }, { x: 98, y: 0.015, text: '0.95' }], xLabel: 'Weekly demand', h: 280 }); },
    approx: function () {
      var xs = [], ps = []; for (var i = 12; i <= 38; i++) { xs.push(i); ps.push(M.binom(i, 50, 0.5)); }
      var svg = Charts.pmf({ xs: xs, ps: ps, showValues: false, highlight: function (x) { return x === 23; }, xLabel: 'x (successes)', ymax: 0.13 });
      // overlay normal curve: rebuild using same frame logic is complex; draw an overlay curve chart below instead
      return svg + Charts.normal({ mu: 25, sd: 3.5355, shade: [22.5, 23.5], marks: [{ x: 22.5, label: '22.5' }, { x: 23.5, label: '23.5' }], xLabel: 'Approximating normal: μ = 25, σ = 3.5355', h: 220 });
    },
    expo: function () { return Charts.curve({ fn: function (x) { return x < 0 ? 0 : 0.4 * Math.exp(-0.4 * x); }, xmin: 0, xmax: 10, shade: [1, 2], marks: [{ x: 1, label: '1' }, { x: 2, label: '2' }, { x: 2.5, label: '', sub: 'μ = 2.5' }], labels: [{ x: 1.5, y: 0.12, text: '0.2210' }], yAxis: true, xLabel: 'Weeks between errors' }); },
    npp: function () { var d = [47, 51, 53, 55, 56, 58, 60, 62, 67], n = d.length, q = d.map(function (v, i) { return M.round(M.normInv((i + 1) / (n + 1)), 2); }), r = M.regress(q, d); return Charts.scatter({ points: d.map(function (v, i) { return [q[i], v]; }), xLabel: 'Normal quantile Oᵢ', yLabel: 'Data value', line: { b0: r.b0, b1: r.b1 } }); }
  },
  tables: {
    zpoints: function () { return Charts.table(['Confidence / central area', 'Tail area each side', 'z point'], [['90%', '0.05', '1.645'], ['95%', '0.025', '1.96'], ['98%', '0.01', '2.33'], ['99%', '0.005', '2.575']], { caption: 'Common z points (used again in Chapter 8)' }); },
    npp: function () { var d = [47, 51, 53, 55, 56, 58, 60, 62, 67], n = 9; return Charts.table(['i', 'Data', 'i/(n+1)', 'Oᵢ (z with that left area)'], d.map(function (v, i) { var a = (i + 1) / (n + 1); return [i + 1, v, a.toFixed(1), M.round(M.normInv(a), 2).toFixed(2)]; })); }
  },
  formulas: [
    { id: 'f6-unif', name: 'Uniform distribution', tex: R`f(x)=\frac{1}{d-c},\quad P(a\le x\le b)=\frac{b-a}{d-c}`, symbols: [['c, d', 'lower and upper limits'], ['a, b', 'interval of interest inside [c, d]']], when: 'All values in an interval are equally likely.', example: R`Elevator \([0,4]\): \(P(x\ge2.5) = 1.5/4 = 0.375\).` },
    { id: 'f6-unifmv', name: 'Uniform mean and SD', tex: R`\mu=\frac{c+d}{2},\qquad \sigma=\frac{d-c}{\sqrt{12}}`, symbols: [['μ', 'center = median'], ['σ', 'standard deviation']], when: 'Average and spread of a uniform variable.', example: R`\(\mu = 2\), \(\sigma = 4/\sqrt{12} = 1.1547\).` },
    { id: 'f6-normal', name: 'Normal density', tex: R`f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}`, symbols: [['μ', 'mean (center)'], ['σ', 'standard deviation (spread)']], when: 'Bell-shaped symmetric populations; you never integrate it by hand — use the table.', example: R`Mileage: μ = 33, σ = 0.7.` },
    { id: 'f6-z', name: 'Standardizing (z-value)', tex: R`z=\frac{x-\mu}{\sigma}`, symbols: [['z', 'standard normal value (mean 0, SD 1)']], when: 'Converting any normal probability question to the standard normal table.', example: R`\((35-33)/0.7 = 2.86\).` },
    { id: 'f6-areas', name: 'Using cumulative areas', tex: R`P(z\ge a)=1-P(z\le a),\quad P(a\le z\le b)=P(z\le b)-P(z\le a),\quad P(z\le-a)=1-P(z\le a)`, symbols: [['P(z ≤ a)', 'table value (area to the left)']], when: 'Right tails, between areas, negative z.', example: R`\(P(-2.53\le z\le 2.53) = 0.9943-0.0057 = 0.9886\).` },
    { id: 'f6-inv', name: 'From area to x (inverse)', tex: R`x = \mu + z\sigma`, symbols: [['z', 'z point with the required cumulative area']], when: 'Percentiles, cut-offs, stocking levels, tolerance intervals.', example: R`\(100 + 1.645(10) = 116.45\).` },
    { id: 'f6-approx', name: 'Normal approximation to the binomial', tex: R`\mu=np,\ \ \sigma=\sqrt{np(1-p)},\ \ \text{valid if } np\ge5,\ n(1-p)\ge5`, symbols: [['±0.5', 'continuity correction']], when: 'Binomial probabilities with large n.', example: R`\(P(x=23)\approx P(22.5\le x\le 23.5) = 0.0983\).` },
    { id: 'f6-expo', name: 'Exponential distribution', tex: R`f(x)=\lambda e^{-\lambda x},\quad P(a\le x\le b)=e^{-\lambda a}-e^{-\lambda b},\quad P(x\ge c)=e^{-\lambda c}`, symbols: [['λ', 'mean number of events per unit interval (Poisson rate)'], ['x', 'interval between events']], when: 'Waiting time between events of a Poisson process.', example: R`\(e^{-0.4}-e^{-0.8} = 0.2210\).` },
    { id: 'f6-expomv', name: 'Exponential mean and SD', tex: R`\mu_X = \sigma_X = \frac{1}{\lambda}`, symbols: [['1/λ', 'average time between events']], when: 'Average waiting time.', example: R`\(1/0.4 = 2.5\) weeks.` },
    { id: 'f6-npp', name: 'Normal probability plot quantile', tex: R`\text{area} = \frac{i}{n+1}\ \Rightarrow\ O_i = z \text{ with that left area}`, symbols: [['i', 'rank of the ordered data point'], ['n', 'sample size']], when: 'Checking normality graphically.', example: R`\(i=1, n=9\): area 0.1 → \(O_1 = -1.28\).` }
  ],
  examples: [
    { title: 'Normal probability: more than a value', topic: 'ch6.table', problem: 'Exam scores ~ normal(μ = 70, σ = 8). Find P(x > 82).', given: ['μ = 70', 'σ = 8'], formula: R`z = \frac{x-\mu}{\sigma},\ P(z>a)=1-P(z\le a)`, steps: [R`\(z = (82-70)/8 = 1.50\).`, R`Table: \(P(z\le1.50) = 0.9332\).`, R`\(P(x>82) = 1 - 0.9332 = 0.0668\).`], answer: '0.0668 (6.68% score above 82)', why: 'The table gives left areas; a right tail is 1 minus the left area.' },
    { title: 'Normal probability: between two values', topic: 'ch6.table', problem: 'Water usage ~ normal(20, 5). Find P(18 ≤ x ≤ 26).', given: ['μ = 20', 'σ = 5'], formula: R`P(a\le z\le b) = P(z\le b)-P(z\le a)`, steps: [R`\(z_1 = (18-20)/5 = -0.40\), \(z_2 = (26-20)/5 = 1.20\).`, R`\(P(z\le1.20) = 0.8849\), \(P(z\le-0.40) = 0.3446\).`, R`Answer: \(0.8849 - 0.3446 = 0.5403\).`], answer: '0.5403', why: 'Between-area = difference of two cumulative areas.' },
    { title: 'Inverse normal: top 15% cut-off', topic: 'ch6.inverse', problem: 'Scores ~ normal(72, 5). Lowest score for an A if the top 15% get A.', given: ['μ = 72', 'σ = 5', 'right-tail area 0.15'], formula: R`x = \mu + z\sigma`, steps: ['Cumulative area to the left of the cut-off: 1 − 0.15 = 0.85.', 'Table body: 0.8485 (z = 1.03), 0.8508 (z = 1.04) → closest is z = 1.04.', R`\(x = 72 + 1.04(5) = 77.2\).`], answer: 'About 77.2', why: 'Convert the area into z with the table body, then un-standardize.' },
    { title: 'Normal approximation with continuity correction', topic: 'ch6.approx', problem: 'n = 50, p = 0.4. Approximate P(x ≥ 21).', given: ['n = 50', 'p = 0.4'], formula: R`\mu=np,\ \sigma=\sqrt{np(1-p)}`, steps: [R`Check: \(np = 20\ge5\), \(n(1-p) = 30\ge5\) ✓.`, R`\(\mu = 20\), \(\sigma = \sqrt{12} = 3.4641\).`, R`Continuity correction: \(P(x\ge21)\approx P(x\ge20.5)\).`, R`\(z = (20.5-20)/3.4641 = 0.14\); \(P(z\ge0.14) = 1 - 0.5557 = 0.4443\).`], answer: '≈ 0.4443', why: 'The integer 21 occupies [20.5, 21.5], so "21 or more" starts at 20.5.' },
    { title: 'Uniform probability and moments', topic: 'ch6.unif', problem: 'A delivery arrives uniformly between 10:00 and 10:30 (x in minutes after 10:00, c = 0, d = 30). Find P(after 10:20), μ and σ.', given: ['c = 0, d = 30'], formula: R`P = \frac{b-a}{d-c},\ \mu=\frac{c+d}{2},\ \sigma=\frac{d-c}{\sqrt{12}}`, steps: [R`\(P(20\le x\le30) = 10/30 = 0.3333\).`, R`\(\mu = 15\) minutes.`, R`\(\sigma = 30/\sqrt{12} = 8.6603\) minutes.`], answer: '0.3333; μ = 15 min; σ = 8.66 min', why: 'Uniform areas are rectangles: base × height with height 1/(d − c).' },
    { title: 'Exponential waiting time', topic: 'ch6.expo', problem: 'Customers arrive at a rate of λ = 2 per minute (Poisson). Find the probability the time between arrivals exceeds 1 minute, and the mean time.', given: ['λ = 2 per minute'], formula: R`P(x\ge c) = e^{-\lambda c},\ \mu = 1/\lambda`, steps: [R`\(P(x\ge1) = e^{-2} = 0.1353\).`, R`\(\mu = 1/2 = 0.5\) minute.`], answer: '0.1353; 0.5 minute', why: 'Inter-arrival times of a Poisson process are exponential.' }
  ],
  mistakes: [
    { m: 'Reading the table value as a right-tail area.', fix: 'The course table is CUMULATIVE (area to the left). Right tail = 1 − table value.' },
    { m: 'Forgetting to standardize (looking up x instead of z).', fix: 'Always compute z = (x − μ)/σ first.' },
    { m: 'Using σ² instead of σ in the z formula.', fix: 'If the variance is given (e.g., 25), σ = 5.' },
    { m: 'Searching the table for the area in the margin when solving an inverse problem.', fix: 'Areas are in the BODY of the table; z is in the margins.' },
    { m: 'Using a right-tail area directly to find z (e.g., looking up 0.05 for the top 5%).', fix: 'Convert to the cumulative area: 1 − 0.05 = 0.95 → z = 1.645.' },
    { m: 'Forgetting the continuity correction in the normal approximation.', fix: 'P(x ≥ k) → P(x ≥ k − 0.5); P(x ≤ k) → P(x ≤ k + 0.5); P(x = k) → P(k − 0.5 ≤ x ≤ k + 0.5).' },
    { m: 'Rounding inventory levels down.', fix: 'Round UP so the stock-out probability does not exceed the target.' }
  ],
  summary: {
    concepts: ['Probability = area under a density curve; P(x = a) = 0', 'Uniform distribution', 'Normal distribution properties; standard normal z', 'Cumulative normal table: left, right, between areas', 'Inverse problems: area → z → x', 'Normal approximation to the binomial with continuity correction', 'Exponential distribution; normal probability plot'],
    definitions: [['Probability density function', 'Curve whose areas give probabilities'], ['Standard normal', 'Normal with mean 0, SD 1'], ['z_α', 'z point with right-tail area α'], ['Continuity correction', 'Using k ± 0.5 when approximating a discrete distribution']],
    formulas: [R`z=\frac{x-\mu}{\sigma}`, R`x=\mu+z\sigma`, R`P(a\le x\le b)=\frac{b-a}{d-c}`, R`\mu=np,\ \sigma=\sqrt{npq}`, R`P(x\ge c)=e^{-\lambda c}`],
    remember: ['z.05 = 1.645, z.025 = 1.96, z.01 = 2.33, z.005 = 2.575', 'Mileage: P(32 ≤ x ≤ 35) = 0.9215', 'Inventory: 116.45 → 117 tapes', 'Approximation needs np ≥ 5 and n(1 − p) ≥ 5'],
    tips: ['Sketch the curve and shade the area on every normal question', 'Round z to two decimals before using the table', 'Write P(x …) = P(z …) = area explicitly — it earns method marks']
  },
  quiz: [
    { t: 'tf', topic: 'ch6.cont', q: 'For a continuous random variable, P(x = 5) = 0.', a: true, exp: 'A single point has no width, so its area (probability) is zero.' },
    { t: 'num', topic: 'ch6.unif', q: 'x is uniform on [0, 4]. Find P(x ≥ 2.5).', a: 0.375, tol: 0.001, exp: '(4 − 2.5)/(4 − 0) = 1.5/4 = 0.375.' },
    { t: 'num', topic: 'ch6.unif', q: 'x is uniform on [2, 8]. Find the standard deviation (4 decimals).', a: 1.7321, tol: 0.0005, exp: 'σ = (8 − 2)/√12 = 6/3.4641 = 1.7321.' },
    { t: 'mcq', topic: 'ch6.normal', q: 'Which statement about the normal curve is FALSE?', o: ['It is symmetric about μ', 'Mean = median = mode', 'Its tails touch the horizontal axis at μ ± 3σ', 'Total area under it is 1'], a: 2, exp: 'The tails approach the axis but never touch it — they extend to infinity.' },
    { t: 'num', topic: 'ch6.table', q: 'Find P(z ≤ 1.96).', a: 0.975, tol: 0.0005, exp: 'Table value at 1.96 is 0.9750.' },
    { t: 'num', topic: 'ch6.table', q: 'Find P(z ≥ 1.00). (4 decimals)', a: 0.1587, tol: 0.0003, exp: '1 − 0.8413 = 0.1587.' },
    { t: 'num', topic: 'ch6.table', q: 'Find P(−2.53 ≤ z ≤ 2.53). (4 decimals)', a: 0.9886, tol: 0.0003, exp: '0.9943 − 0.0057 = 0.9886.' },
    { t: 'num', topic: 'ch6.normal', q: 'x ~ normal(μ = 50, σ = 4). What is the z-value for x = 56?', a: 1.5, tol: 0.001, exp: 'z = (56 − 50)/4 = 1.5.' },
    { t: 'num', topic: 'ch6.table', q: 'Car mileage ~ normal(33, 0.7). P(32 ≤ x ≤ 35)? (4 decimals)', a: 0.9215, tol: 0.0005, exp: 'z = −1.43 and 2.86: 0.9979 − 0.0764 = 0.9215.' },
    { t: 'num', topic: 'ch6.inverse', q: 'Demand ~ normal(100, 10). Stock level s so that P(demand ≥ s) = 0.05? (2 decimals)', a: 116.45, tol: 0.06, exp: 'z = 1.645; s = 100 + 1.645(10) = 116.45 (stock 117).' },
    { t: 'mcq', topic: 'ch6.inverse', q: 'To find the z with 10% of the area to its RIGHT, you look in the table body for:', o: ['0.10', '0.90', '0.05', '0.95'], a: 1, exp: 'The table is cumulative (left area), so look up 1 − 0.10 = 0.90 → z ≈ 1.28.' },
    { t: 'num', topic: 'ch6.approx', q: 'Normal approximation with continuity correction: for binomial x, P(x ≤ 30) ≈ P(x ≤ ?)', a: 30.5, tol: 0, exp: 'Include the whole bar for 30: up to 30.5.' },
    { t: 'mcq', topic: 'ch6.approx', q: 'The normal approximation to the binomial with n = 20 and p = 0.1 is:', o: ['Appropriate because n ≥ 20', 'Not appropriate because np = 2 < 5', 'Appropriate because p < 0.5', 'Appropriate for any n'], a: 1, exp: 'Need np ≥ 5 and n(1 − p) ≥ 5; here np = 2.' },
    { t: 'num', topic: 'ch6.expo', q: 'Exponential with λ = 0.4. Find P(1 ≤ x ≤ 2). (4 decimals)', a: 0.221, tol: 0.0005, exp: 'e^(−0.4) − e^(−0.8) = 0.6703 − 0.4493 = 0.2210.' },
    { t: 'num', topic: 'ch6.expo', q: 'Events occur at λ = 5 per hour. Mean time between events in hours?', a: 0.2, tol: 0.001, exp: 'μ = 1/λ = 1/5 = 0.2 hour (12 minutes).' },
    { t: 'mcq', topic: 'ch6.npp', q: 'In a normal probability plot, data that come from a normal distribution produce:', o: ['A curved pattern', 'An approximately straight line', 'A horizontal band', 'A U shape'], a: 1, exp: 'A straight-line pattern indicates normality; curvature indicates non-normality (e.g., skewness).' },
    { t: 'mcq', topic: 'ch6.table', cat: 'chart', q: 'The shaded area under the standard normal curve represents:', chart: function () { return Charts.normal({ shade: [1, 3.8], marks: [{ x: 1, label: '1' }] }); }, o: ['P(z ≤ 1) = 0.8413', 'P(z ≥ 1) = 0.1587', 'P(−1 ≤ z ≤ 1) = 0.6826', 'P(z ≥ −1) = 0.8413'], a: 1, exp: 'The shaded region is the right tail beyond z = 1: 1 − 0.8413 = 0.1587.' },
    { t: 'fill', topic: 'ch6.normal', q: 'The normal distribution with mean 0 and standard deviation 1 is called the ______ normal distribution.', a: ['standard'], exp: 'z = (x − μ)/σ has the standard normal distribution.' }
  ],
  exercises: [
    { id: 'e6-1', topic: 'ch6.unif', level: 1, q: 'Elevator wait uniform on [0, 4]. P(x ≤ 1)?', a: 0.25, tol: 0.001, hint: 'Rectangle: base × height (height 1/4).', sol: R`\(1\times\frac14 = 0.25\).` },
    { id: 'e6-2', topic: 'ch6.table', level: 1, q: 'P(z ≤ 2.00)? (4 decimals)', a: 0.9772, tol: 0.0002, hint: 'Row 2.0, column .00.', sol: R`0.9772.` },
    { id: 'e6-3', topic: 'ch6.table', level: 2, q: 'X ~ N(8, 5): P(X < 8.6)? (4 decimals)', a: 0.5478, tol: 0.0003, hint: 'z = 0.6/5 = 0.12.', sol: R`\(P(z<0.12) = 0.5478\).` },
    { id: 'e6-4', topic: 'ch6.table', level: 2, q: 'X ~ N(8, 5): P(7.4 < X < 8)? (4 decimals)', a: 0.0478, tol: 0.0003, hint: 'z from −0.12 to 0.', sol: R`\(0.5 - 0.4522 = 0.0478\).` },
    { id: 'e6-5', topic: 'ch6.table', level: 2, q: 'Weights ~ N(150, 20). Proportion heavier than 180? (4 decimals)', a: 0.0668, tol: 0.0003, hint: 'z = 1.5.', sol: R`\(1 - 0.9332 = 0.0668\).` },
    { id: 'e6-6', topic: 'ch6.inverse', level: 2, q: 'X ~ N(8, 5): value with only 20% of values below it? (2 decimals)', a: 3.8, tol: 0.03, hint: 'Cumulative area 0.20 → z ≈ −0.84.', sol: R`\(x = 8 + (-0.84)(5) = 3.8\).` },
    { id: 'e6-7', topic: 'ch6.inverse', level: 3, q: 'Scores ~ N(72, 5): cut-off for the top 15%? (1 decimal)', a: 77.2, tol: 0.06, hint: 'Cumulative 0.85 → z = 1.04.', sol: R`\(72 + 1.04(5) = 77.2\).` },
    { id: 'e6-8', topic: 'ch6.inverse', level: 3, q: 'Normal population μ = 33, σ = 0.7. Upper limit of the tolerance interval containing 99% of values? (2 decimals)', a: 34.8, tol: 0.01, hint: 'μ + 2.575σ.', sol: R`\(33 + 2.575(0.7) = 33 + 1.8025 = 34.80\).` },
    { id: 'e6-9', topic: 'ch6.approx', level: 3, q: 'Binomial n = 50, p = 0.5: approximate P(x = 23) with the normal (4 decimals).', a: 0.0983, tol: 0.0005, hint: 'z for 22.5 and 23.5 with μ = 25, σ = 3.5355.', sol: R`\(z = -0.71, -0.42\): \(0.3372 - 0.2389 = 0.0983\).` },
    { id: 'e6-10', topic: 'ch6.approx', level: 4, q: 'Exam-style: 60% of voters favour a policy. In a sample of 100, approximate P(at most 55 favour) with continuity correction. (4 decimals)', a: 0.1788, tol: 0.0006, hint: 'μ = 60, σ = √24 = 4.899; use 55.5.', sol: R`Check \(np = 60\ge5\), \(n(1-p) = 40\ge5\). \(\mu = 60\), \(\sigma = \sqrt{100(0.6)(0.4)} = 4.899\). Continuity correction: \(P(x\le55)\approx P(x\le55.5)\). \(z = (55.5-60)/4.899 = -0.92\); table: \(P(z\le-0.92) = 0.1788\).` },
    { id: 'e6-11', topic: 'ch6.expo', level: 2, q: 'λ = 0.4 per week: probability next error occurs within 1 week? (4 decimals)', a: 0.3297, tol: 0.0003, hint: 'P(x ≤ 1) = 1 − e^(−0.4).', sol: R`\(1 - 0.6703 = 0.3297\).` },
    { id: 'e6-12', topic: 'ch6.table', level: 4, q: 'Exam-style: bottles ~ N(500 ml, 4 ml). Proportion between 494 and 508 ml? (4 decimals)', a: 0.9104, tol: 0.0004, hint: 'z = −1.50 and 2.00.', sol: R`\(0.9772 - 0.0668 = 0.9104\).` }
  ],
  flashcards: [
    ['Probability for a continuous RV', 'Area under the density curve over an interval; P(x = a) = 0.'],
    ['Uniform: f(x), μ, σ', 'f = 1/(d − c); μ = (c + d)/2; σ = (d − c)/√12.'],
    ['Normal curve properties', 'Symmetric, bell-shaped, mean = median = mode, tails never touch the axis, total area 1.'],
    ['Standardize', 'z = (x − μ)/σ: number of SDs from the mean.'],
    ['What does the course normal table give?', 'Cumulative area to the LEFT of z.'],
    ['Right-tail area', 'P(z ≥ a) = 1 − P(z ≤ a).'],
    ['z.05, z.025, z.005', '1.645, 1.96, 2.575.'],
    ['Inverse normal', 'area → z (table body) → x = μ + zσ.'],
    ['Normal approximation conditions', 'np ≥ 5 and n(1 − p) ≥ 5; μ = np, σ = √(np(1 − p)).'],
    ['Continuity correction for P(x = k)', 'P(k − 0.5 ≤ x ≤ k + 0.5).'],
    ['Exponential distribution', 'Time between Poisson events: P(x ≥ c) = e^(−λc), μ = σ = 1/λ.'],
    ['Normal probability plot', 'Plot ordered data against z quantiles of i/(n+1); straight line → normal.'],
    ['Inventory example answer', 'Stock 116.45 → round up to 117 tapes.']
  ]
});
