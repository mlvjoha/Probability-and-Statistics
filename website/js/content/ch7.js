STAT.addChapter({
  id: 'ch7', num: 7, title: 'Sampling Distributions', short: 'Sampling Distributions', est: 100,
  source: 'chapter7.pptx (Sections 7.1–7.2)',
  blurb: 'The sampling distribution of the sample mean, its mean and standard deviation, the Central Limit Theorem, unbiased and minimum-variance estimates, and the sampling distribution of the sample proportion.',
  topics: [
    { id: 'ch7.idea', name: 'Idea of a sampling distribution', section: 's-idea' },
    { id: 'ch7.mean', name: 'Mean and standard deviation of x̄', section: 's-props' },
    { id: 'ch7.clt', name: 'Central Limit Theorem', section: 's-clt' },
    { id: 'ch7.xbarprob', name: 'Probabilities about x̄', section: 's-xbarprob' },
    { id: 'ch7.unbiased', name: 'Unbiased and minimum-variance estimates', section: 's-unbiased' },
    { id: 'ch7.prop', name: 'Sampling distribution of the sample proportion', section: 's-prop' }
  ],
  intro: {
    about: R`Different random samples from the same population give different sample means. The <strong>sampling distribution</strong> describes this variation: how sample means (or proportions) are distributed over <em>all possible samples</em>. It tells us how close a sample statistic is likely to be to the population parameter.`,
    why: R`This chapter is the theoretical heart of inference. The facts \(\mu_{\bar x} = \mu\), \(\sigma_{\bar x} = \sigma/\sqrt n\) and the Central Limit Theorem are exactly what make confidence intervals (Ch 8) and tests work. Expect at least one "probability that the sample mean exceeds …" exam question.`,
    learn: ['Explain what a sampling distribution is, using small enumerated examples', 'Use μ_x̄ = μ and σ_x̄ = σ/√n', 'State and apply the Central Limit Theorem (n ≥ 30)', 'Compute probabilities about x̄ with z = (x̄ − μ)/(σ/√n)', 'Define unbiased and minimum-variance estimates; explain why s² uses n − 1', 'Use the sampling distribution of p̂: mean p, SD √(p(1 − p)/n)', 'Use rare-event reasoning with sample proportions (cheese spread case)'],
    real: ['Mean of 4 soda bottles exceeding 32 oz', 'Consumer group testing a light-bulb lifetime claim', 'Polling voters for a candidate', 'Deciding whether to adopt a new cheese-spread spout'],
    prereq: ['Chapter 6: normal distribution and z table', 'Chapter 5: binomial (for proportions)', 'Combinations (counting samples)']
  },
  sections: [
    { id: 's-idea', title: '7.1 The idea of a sampling distribution', html: R`
<div class="callout def"><div class="callout-title">Sampling distribution of the sample mean</div>The probability distribution of the population of all sample means obtainable from all possible samples of size n from a population of size N.</div>
<p>Before we draw a sample, \(\bar x\) is a <strong>random variable</strong>: its value depends on which sample we get. Different samples of the same size from the same population yield different sample means.</p>
<p>Recall: the number of samples of size n chosen without regard to order is \(\binom{N}{n} = \frac{N!}{n!(N-n)!}\). E.g., 5 law-firm partners, samples of 2: \(\binom52 = 10\) samples.</p>
<h4>Example 7.1: The stock return case</h4>
<p>Population: six stocks A–F with returns 10%, 20%, 30%, 40%, 50%, 60%. Mean μ = 35%, standard deviation σ = 17.078%. Each stock equally likely → the population is a discrete uniform distribution.</p>
<p>All \(\binom62 = 15\) samples of size n = 2 (randomly, without replacement, without regard to order) and their means:</p>
<div data-table="stockSamples"></div>
<div class="figure" data-chart="stockHist"><figcaption>Left: population of 6 individual returns (flat/uniform). Right: the 15 sample means — centered at the same 35%, but bell-shaped and less spread out.</figcaption></div>
<p><strong>Observations:</strong> (1) the sample means are centered over the same mean, 35%; (2) their histogram looks bell-shaped and is <em>less spread out</em> than the individual returns.</p>
<p><em>Larger illustration:</em> all 1,815 NYSE stocks in 1987 had μ = −3.5% and σ = 26%. The means of all possible samples of size 5 are again bell-shaped, centered at −3.5%, with a much smaller standard deviation \(26/\sqrt5 = 11.63\%\). So 95.44% of all sample means lie in \(-3.5 \pm 2(11.63) = [-26.76\%, 19.76\%]\).</p>
` },
    { id: 's-props', title: '7.1 Properties of the sampling distribution of x̄', html: R`
<div class="callout def"><div class="callout-title">Properties</div>
<ol><li>If the population being sampled is <strong>normal</strong>, the sampling distribution of \(\bar x\) is normal (for any n).</li>
<li>Mean: \(\mu_{\bar x} = \mu\) — the mean of all possible sample means is the population mean.</li>
<li>Variance: \(\sigma^2_{\bar x} = \dfrac{\sigma^2}{n}\) — proportional to the population variance and inversely proportional to n.</li>
<li>Standard deviation: \(\sigma_{\bar x} = \dfrac{\sigma}{\sqrt n}\) — proportional to σ and inversely proportional to √n. (It is often called the <em>standard error</em> of the mean.)</li></ol></div>
<p><strong>Consequences:</strong> \(\bar x\) is a point estimate of μ, and the larger n is, the smaller \(\sigma_{\bar x}\) and the more tightly the sample means cluster around μ. <em>To reduce \(\sigma_{\bar x}\), take bigger samples.</em> Quadrupling n halves \(\sigma_{\bar x}\).</p>
<h4>Example 7.2: Car mileage</h4>
<p>Mileages are normal with σ = 0.8 mpg. For n = 5: \(\sigma_{\bar x} = 0.8/\sqrt5 = 0.3578\). For n = 49: \(\sigma_{\bar x} = 0.8/7 = 0.1143\). Sample means from 49 cars cluster much more closely around μ.</p>
<div class="figure" data-chart="mileageN"><figcaption>Sampling distributions of x̄ for n = 5 (σ_x̄ = 0.358) and n = 49 (σ_x̄ = 0.114): both centered at μ; the larger sample gives a narrower curve.</figcaption></div>
<p>The Empirical Rule applies: 95.44% of all sample means are within \(\pm2\sigma_{\bar x}\) of μ.</p>
<p class="small muted">Note: in the stock example (sampling without replacement from a tiny population N = 6) the actual SD of the 15 means is 10.80, slightly less than \(17.078/\sqrt2 = 12.08\), because of the finite population correction \(\sqrt{(N-n)/(N-1)}\). For large populations relative to n the correction is ≈ 1 and \(\sigma/\sqrt n\) is used, as in the course.</p>
` },
    { id: 's-clt', title: '7.1 The Central Limit Theorem', html: R`
<div class="callout def"><div class="callout-title">Central Limit Theorem (CLT)</div>No matter what probability distribution describes the population, if the sample size n is <strong>large enough</strong>, the population of all possible sample means is <strong>approximately normal</strong> with mean \(\mu_{\bar x} = \mu\) and standard deviation \(\sigma_{\bar x} = \sigma/\sqrt n\). The larger n, the better the approximation.</div>
<p><strong>How large is "large enough"?</strong> If \(n \ge 30\), the sampling distribution of \(\bar x\) is approximately normal for most populations. For a right-skewed (exponential) population, means of n = 5 are still slightly skewed; means of n = 30 look bell-shaped. If the population itself is normal, \(\bar x\) is normal for <em>any</em> n.</p>
<div class="callout tip"><div class="callout-title">Summary: when is x̄ (approximately) normal?</div>
<ul><li>n ≥ 30 (any population) — by the CLT.</li><li>n &lt; 30 <em>and</em> the population is normal.</li></ul></div>
<div data-widget="clt"></div>
` },
    { id: 's-xbarprob', title: '7.1 Probabilities about the sample mean', html: R`
<p>Standardize \(\bar x\) using <em>its own</em> standard deviation:
\[z = \frac{\bar x - \mu}{\sigma/\sqrt n}\]</p>
<h4>Example: soda bottles</h4>
<p>Amount of soda per "32-ounce" bottle ~ normal, μ = 32.2 oz, σ = 0.3 oz. A carton of 4 bottles: what is \(P(\bar x > 32)\)?</p>
<ol class="steps"><li>Population normal → \(\bar x\) normal with \(\mu_{\bar x} = 32.2\), \(\sigma_{\bar x} = 0.3/\sqrt4 = 0.15\).</li>
<li>\(z = (32 - 32.2)/0.15 = -1.33\).</li>
<li>\(P(\bar x > 32) = P(z > -1.33) = P(z<1.33) = 0.9082\).</li></ol>
<p>"There is about a 91% chance the mean of the four bottles will exceed 32 oz."</p>
<div class="figure" data-chart="soda"><figcaption>Sampling distribution of x̄ (μ = 32.2, σ_x̄ = 0.15): P(x̄ > 32) = 0.9082.</figcaption></div>
<h4>Example: light bulbs (testing a claim)</h4>
<p>Claim: lifetime μ = 54 months, σ = 6 months. A consumer group tests n = 50 bulbs. If the claim is true, what is \(P(\bar x \le 52)\)?</p>
<ol class="steps"><li>n = 50 ≥ 30 → by the CLT \(\bar x\) is approximately normal; \(\sigma_{\bar x} = 6/\sqrt{50} = 0.8485\).</li>
<li>\(z = (52-54)/0.8485 = -2.36\).</li>
<li>\(P(\bar x\le52) = P(z\le-2.36) = 0.0091\) (the slides round z to −2.35, giving 0.0094).</li></ol>
<p>Less than 1% — so if the group actually found \(\bar x \le 52\), it would be strong evidence that the true mean is less than 54 months.</p>
` },
    { id: 's-unbiased', title: '7.1 Unbiased and minimum-variance estimates', html: R`
<div class="callout def"><div class="callout-title">Unbiased estimate</div>A sample statistic is an <strong>unbiased point estimate</strong> of a parameter if the mean of all its possible values equals the parameter.</div>
<ul><li>\(\bar x\) is always unbiased for μ, because \(\mu_{\bar x} = \mu\).</li>
<li>The sample median is often, but not always, unbiased for μ.</li>
<li>\(s^2\) (divisor n − 1) is unbiased for \(\sigma^2\) when sampling an infinite population — that is why the divisor is n − 1. With divisor n the estimate would be biased (too small on average).</li>
<li>However, \(s\) is <em>not</em> an unbiased estimate of σ; since there is no easy unbiased estimate of σ, we still use s in practice.</li></ul>
<div class="callout def"><div class="callout-title">Minimum-variance estimate</div>Among unbiased estimates, we prefer the one whose sampling distribution has the <strong>smallest standard deviation (variance)</strong>, because its values cluster most tightly around the parameter. For normal populations, \(\bar x\) has smaller variance than the sample median, so \(\bar x\) is the preferred estimate of μ.</div>
<div class="figure" data-chart="bias"><figcaption>Left: unbiased (centered on the parameter) vs biased (centered elsewhere). Right: two unbiased estimates — the narrower one has minimum variance.</figcaption></div>
` },
    { id: 's-prop', title: '7.2 The sampling distribution of the sample proportion', html: R`
<p>For a population, let p be the proportion of units in a particular category. Select a sample of n units and compute the <strong>sample proportion</strong> \(\hat p\) = (number in the category)/n. \(\hat p\) is a random variable; its distribution over all samples is the <strong>sampling distribution of the sample proportion</strong>.</p>
<div class="callout def"><div class="callout-title">Properties of the sampling distribution of p̂</div>
If n is large — \(np\ge5\) and \(n(1-p)\ge5\) — then \(\hat p\) is approximately normal with
\[\mu_{\hat p} = p,\qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}\]</div>
<p><em>Voters example:</em> 200,000 eligible voters, 120,000 prefer candidate A → p = 0.6. Poll n = 100 voters, repeated 1,000 times: the histogram of \(\hat p\) is bell-shaped, centered at 0.6, with standard deviation \(\sqrt{0.6(0.4)/100} = 0.049\).</p>
<div class="figure" data-chart="voters"><figcaption>Sampling distribution of p̂ for p = 0.6, n = 100: approximately normal, mean 0.6, SD 0.049.</figcaption></div>
<h4>Example 7.4: The cheese spread case</h4>
<p>A new spout will be adopted only if fewer than 10% of current purchasers would stop buying. In a random sample of n = 1,000 purchasers, 63 say they would stop: \(\hat p = 0.063\). If p were 0.10, how likely is \(\hat p\le0.063\)?</p>
<ol class="steps"><li>Check: \(np = 100\ge5\), \(n(1-p) = 900\ge5\) → \(\hat p\) approximately normal.</li>
<li>\(\mu_{\hat p} = 0.10\), \(\sigma_{\hat p} = \sqrt{0.1(0.9)/1000} = 0.009487\).</li>
<li>\(z = (0.063-0.10)/0.009487 = -3.90\); \(P(\hat p\le0.063) = P(z\le-3.90) \approx 0.00005 < 0.001\).</li></ol>
<p>Such a small sample proportion would be extremely unlikely if p = 0.1, but it occurred → extremely strong evidence that p &lt; 0.10. The company can adopt the new spout.</p>
` }
  ],
  charts: {
    stockHist: function () { return '<div class="mini-grid two">' + Charts.bar({ labels: ['10', '20', '30', '40', '50', '60'], values: [1, 1, 1, 1, 1, 1], w: 380, h: 250, title: 'Population: 6 returns (%)', ymax: 1.6, gap: 0 }) + Charts.bar({ labels: ['15', '20', '25', '30', '35', '40', '45', '50', '55'], values: [1, 1, 2, 2, 3, 2, 2, 1, 1], w: 380, h: 250, title: '15 sample means (n = 2)', color: 'var(--c2)', ymax: 3.6 }) + '</div>'; },
    mileageN: function () { return Charts.curve({ fn: function (x) { return M.normPdf(x, 31.5, 0.3578); }, fn2: function (x) { return M.normPdf(x, 31.5, 0.1143); }, xmin: 30.2, xmax: 32.8, legend: ['n = 5', 'n = 49'], marks: [{ x: 31.5, label: 'μ' }], xLabel: 'Sample mean mileage' }); },
    soda: function () { return Charts.normal({ mu: 32.2, sd: 0.15, shade: [32, 32.8], marks: [{ x: 32, label: '32', sub: 'z = −1.33' }, { x: 32.2, label: '32.2' }], labels: [{ x: 32.25, y: 0.9, text: '0.9082' }], xLabel: 'x̄ (oz)' }); },
    bias: function () { return '<div class="mini-grid two">' + Charts.curve({ fn: function (x) { return M.normPdf(x, 0, 1); }, fn2: function (x) { return M.normPdf(x, 1.6, 1); }, xmin: -4, xmax: 5, w: 360, h: 220, legend: ['unbiased', 'biased'], marks: [{ x: 0, label: 'θ' }] }) + Charts.curve({ fn: function (x) { return M.normPdf(x, 0, 0.6); }, fn2: function (x) { return M.normPdf(x, 0, 1.4); }, xmin: -4, xmax: 4, w: 360, h: 220, legend: ['min. variance', 'larger variance'], marks: [{ x: 0, label: 'θ' }] }) + '</div>'; },
    voters: function () { return Charts.normal({ mu: 0.6, sd: 0.049, marks: [{ x: 0.502, label: '0.502' }, { x: 0.6, label: '0.6' }, { x: 0.698, label: '0.698' }], shade: [0.502, 0.698], labels: [{ x: 0.6, y: 3, text: '95.44%' }], xLabel: 'Sample proportion p̂' }); }
  },
  tables: {
    stockSamples: function () { var r = [10, 20, 30, 40, 50, 60], L = 'ABCDEF', rows = []; for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) rows.push([L[i] + L[j], r[i] + '%, ' + r[j] + '%', ((r[i] + r[j]) / 2) + '%']); return Charts.table(['Sample', 'Returns', 'Sample mean x̄'], rows, { caption: 'All 15 samples of size 2 (mean of the 15 means = 35%)', cls: 'compact' }); }
  },
  formulas: [
    { id: 'f7-mu', name: 'Mean of the sampling distribution of x̄', tex: R`\mu_{\bar x} = \mu`, symbols: [['μ_x̄', 'mean of all possible sample means'], ['μ', 'population mean']], when: 'Always — x̄ is unbiased for μ.', example: R`Stock case: mean of 15 sample means = 35% = μ.` },
    { id: 'f7-sd', name: 'Standard deviation (standard error) of x̄', tex: R`\sigma_{\bar x} = \frac{\sigma}{\sqrt n},\qquad \sigma^2_{\bar x} = \frac{\sigma^2}{n}`, symbols: [['σ', 'population standard deviation'], ['n', 'sample size']], when: 'Spread of sample means; denominators of z for x̄.', example: R`\(26/\sqrt5 = 11.63\%\).` },
    { id: 'f7-z', name: 'z for a sample mean', tex: R`z = \frac{\bar x - \mu}{\sigma/\sqrt n}`, symbols: [['x̄', 'value of the sample mean']], when: 'Probabilities about x̄ (normal population or n ≥ 30).', example: R`\((32 - 32.2)/0.15 = -1.33\).` },
    { id: 'f7-clt', name: 'Central Limit Theorem', tex: R`\bar x \overset{\text{approx}}{\sim} N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right)\ \text{ for } n\ge30`, symbols: [['N(μ, σ/√n)', 'normal with that mean and SD']], when: 'Any population shape with a large sample.', example: R`Bulbs: n = 50 → \(\sigma_{\bar x} = 0.8485\).` },
    { id: 'f7-phat', name: 'Sampling distribution of p̂', tex: R`\mu_{\hat p} = p,\qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`, symbols: [['p̂', 'sample proportion'], ['p', 'population proportion']], when: 'Proportions; approximately normal if np ≥ 5 and n(1 − p) ≥ 5.', example: R`\(\sqrt{0.1(0.9)/1000} = 0.009487\).` },
    { id: 'f7-zp', name: 'z for a sample proportion', tex: R`z = \frac{\hat p - p}{\sqrt{p(1-p)/n}}`, symbols: [['p', 'hypothesized/true proportion']], when: 'Probabilities about p̂.', example: R`\((0.063-0.1)/0.009487 = -3.90\).` }
  ],
  examples: [
    { title: 'Probability for a sample mean (normal population)', topic: 'ch7.xbarprob', problem: 'Bottles: μ = 32.2 oz, σ = 0.3 oz, normal. For n = 4, find P(x̄ > 32).', given: ['μ = 32.2', 'σ = 0.3', 'n = 4'], formula: R`z = \frac{\bar x-\mu}{\sigma/\sqrt n}`, steps: [R`\(\sigma_{\bar x} = 0.3/2 = 0.15\).`, R`\(z = (32-32.2)/0.15 = -1.33\).`, R`\(P(z>-1.33) = 1 - 0.0918 = 0.9082\).`], answer: '0.9082', why: 'The population is normal, so x̄ is normal even for n = 4.' },
    { title: 'Probability for a sample mean (CLT)', topic: 'ch7.xbarprob', problem: 'Bulbs: μ = 54, σ = 6, n = 50. Find P(x̄ ≤ 52).', given: ['μ = 54', 'σ = 6', 'n = 50'], formula: R`z = \frac{\bar x-\mu}{\sigma/\sqrt n}`, steps: [R`n ≥ 30 → CLT applies.`, R`\(\sigma_{\bar x} = 6/\sqrt{50} = 0.8485\).`, R`\(z = -2/0.8485 = -2.36\) → \(P = 0.0091\).`], answer: '≈ 0.0091 (slides: 0.0094 using z = −2.35)', why: 'Even without knowing the population shape, the CLT makes x̄ approximately normal for n = 50.' },
    { title: 'Effect of sample size on σ_x̄', topic: 'ch7.mean', problem: 'σ = 20. Compare σ_x̄ for n = 25 and n = 100.', given: ['σ = 20'], formula: R`\sigma_{\bar x} = \sigma/\sqrt n`, steps: [R`n = 25: \(20/5 = 4\).`, R`n = 100: \(20/10 = 2\).`], answer: '4 and 2: quadrupling n halves σ_x̄.', why: 'σ_x̄ is inversely proportional to √n.' },
    { title: 'Sample proportion probability', topic: 'ch7.prop', problem: 'p = 0.6, n = 100. Find P(p̂ < 0.5).', given: ['p = 0.6', 'n = 100'], formula: R`z = \frac{\hat p - p}{\sqrt{p(1-p)/n}}`, steps: [R`Check \(np = 60\), \(n(1-p) = 40\) ≥ 5 ✓.`, R`\(\sigma_{\hat p} = \sqrt{0.24/100} = 0.04899\).`, R`\(z = (0.5-0.6)/0.04899 = -2.04\) → \(P = 0.0207\).`], answer: '0.0207', why: 'Large n → p̂ approximately normal with mean p and SD √(p(1−p)/n).' }
  ],
  mistakes: [
    { m: 'Using σ instead of σ/√n when the question is about a SAMPLE MEAN.', fix: 'Individual value → σ; average of n values → σ/√n.' },
    { m: 'Applying the CLT to individual observations.', fix: 'The CLT is about the distribution of x̄, not of single values.' },
    { m: 'Claiming x̄ is normal for small n from a skewed population.', fix: 'For n < 30 you need a normal population.' },
    { m: 'Using p̂ inside σ_p̂ when p is given/claimed.', fix: 'For sampling-distribution probabilities use the population (claimed) p in √(p(1−p)/n).' },
    { m: 'Thinking a larger population needs a larger sample.', fix: 'σ_x̄ depends on n, not on N (for large populations).' }
  ],
  summary: {
    concepts: ['Sampling distribution = distribution of a statistic over all possible samples', 'μ_x̄ = μ, σ_x̄ = σ/√n', 'Normal population → x̄ normal; n ≥ 30 → x̄ approx normal (CLT)', 'Unbiased; minimum variance; why s² uses n − 1', 'p̂: mean p, SD √(p(1−p)/n), normal if np, n(1−p) ≥ 5'],
    definitions: [['Sampling distribution', 'Probability distribution of a sample statistic'], ['Standard error', 'Standard deviation of a sampling distribution, e.g. σ/√n'], ['Unbiased', 'Mean of the statistic’s sampling distribution equals the parameter'], ['CLT', 'For large n, x̄ is approximately normal regardless of the population']],
    formulas: [R`\mu_{\bar x}=\mu`, R`\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`, R`z=\frac{\bar x-\mu}{\sigma/\sqrt n}`, R`\sigma_{\hat p}=\sqrt{\frac{p(1-p)}{n}}`],
    remember: ['Soda: P(x̄ > 32) = 0.9082', 'Bulbs: P(x̄ ≤ 52) ≈ 0.009', 'Cheese: z = −3.90, P < 0.001 → adopt spout'],
    tips: ['Ask "one value or a mean?" before choosing σ or σ/√n', 'State why x̄ is normal (normal population or CLT) — it is often worth a mark']
  },
  quiz: [
    { t: 'mcq', topic: 'ch7.idea', q: 'The sampling distribution of the sample mean is:', o: ['The distribution of the values in one sample', 'The probability distribution of all possible sample means of size n', 'The population distribution', 'A histogram of the population'], a: 1, exp: 'It describes how x̄ varies over all possible samples of size n.' },
    { t: 'num', topic: 'ch7.idea', q: 'How many different samples of size 2 can be drawn (without replacement, order ignored) from 6 stocks?', a: 15, tol: 0, exp: 'C(6,2) = 15.' },
    { t: 'num', topic: 'ch7.mean', q: 'σ = 26, n = 5. Find σ_x̄ (2 decimals).', a: 11.63, tol: 0.01, exp: '26/√5 = 26/2.2361 = 11.63.' },
    { t: 'mcq', topic: 'ch7.mean', q: 'If the sample size is multiplied by 4, the standard deviation of x̄ is:', o: ['Multiplied by 4', 'Divided by 4', 'Divided by 2', 'Unchanged'], a: 2, exp: 'σ/√(4n) = (σ/√n)/2.' },
    { t: 'tf', topic: 'ch7.mean', q: 'The mean of all possible sample means equals the population mean.', a: true, exp: 'μ_x̄ = μ.' },
    { t: 'mcq', topic: 'ch7.clt', q: 'By the Central Limit Theorem, the sampling distribution of x̄ is approximately normal when:', o: ['The population is normal only', 'n is large (n ≥ 30), whatever the population shape', 'n < 30 for any population', 'σ is known'], a: 1, exp: 'The CLT applies to any population with a large enough sample (n ≥ 30 as a rule of thumb).' },
    { t: 'tf', topic: 'ch7.clt', q: 'If the population is normal, x̄ is normally distributed even for n = 3.', a: true, exp: 'A normal population gives a normal sampling distribution for any n.' },
    { t: 'num', topic: 'ch7.xbarprob', q: 'μ = 32.2, σ = 0.3, n = 4 (normal). P(x̄ > 32)? (4 decimals)', a: 0.9082, tol: 0.0004, exp: 'σ_x̄ = 0.15; z = −1.33; P = 0.9082.' },
    { t: 'num', topic: 'ch7.xbarprob', q: 'μ = 100, σ = 15, n = 36. Find the z-value for x̄ = 104.', a: 1.6, tol: 0.001, exp: 'σ_x̄ = 15/6 = 2.5; z = 4/2.5 = 1.6.' },
    { t: 'num', topic: 'ch7.xbarprob', q: 'μ = 100, σ = 15, n = 36. P(x̄ > 104)? (4 decimals)', a: 0.0548, tol: 0.0004, exp: 'z = 1.60; 1 − 0.9452 = 0.0548.' },
    { t: 'mcq', topic: 'ch7.unbiased', q: 'Why does the sample variance s² use the divisor n − 1?', o: ['To make it easier to compute', 'So that s² is an unbiased estimate of σ²', 'Because one value is always lost', 'So that s is unbiased for σ'], a: 1, exp: 's² with n − 1 is unbiased for σ²; note s itself is NOT unbiased for σ.' },
    { t: 'tf', topic: 'ch7.unbiased', q: 'The sample standard deviation s is an unbiased estimate of σ.', a: false, exp: 's is slightly biased for σ, but it is still used because there is no easy unbiased alternative.' },
    { t: 'num', topic: 'ch7.prop', q: 'p = 0.6, n = 100. Find σ_p̂ (4 decimals).', a: 0.049, tol: 0.0003, exp: '√(0.6 × 0.4/100) = √0.0024 = 0.0490.' },
    { t: 'mcq', topic: 'ch7.prop', q: 'The sampling distribution of p̂ is approximately normal when:', o: ['n ≥ 30 always', 'np ≥ 5 and n(1 − p) ≥ 5', 'p = 0.5 only', 'p̂ < 0.1'], a: 1, exp: 'Both expected counts must be at least 5.' },
    { t: 'num', topic: 'ch7.prop', q: 'Cheese spread: p = 0.10, n = 1000, p̂ = 0.063. Compute z (2 decimals).', a: -3.9, tol: 0.02, exp: 'σ_p̂ = 0.009487; z = −0.037/0.009487 = −3.90.' },
    { t: 'mcq', topic: 'ch7.clt', cat: 'chart', q: 'The two curves show sampling distributions of x̄ from the same population. Which curve corresponds to the larger sample size?', chart: function () { return Charts.curve({ fn: function (x) { return M.normPdf(x, 0, 1); }, fn2: function (x) { return M.normPdf(x, 0, 0.4); }, xmin: -4, xmax: 4, legend: ['Curve A', 'Curve B'] }); }, o: ['Curve A (wider)', 'Curve B (narrower)', 'Both the same n', 'Cannot tell'], a: 1, exp: 'Larger n → smaller σ/√n → narrower sampling distribution.' },
    { t: 'fill', topic: 'ch7.mean', q: 'The standard deviation of the sampling distribution of x̄ equals σ divided by the square root of ___ (letter).', a: ['n'], exp: 'σ_x̄ = σ/√n.' }
  ],
  exercises: [
    { id: 'e7-1', topic: 'ch7.mean', level: 1, q: 'σ = 0.8, n = 49. σ_x̄ (4 decimals)?', a: 0.1143, tol: 0.0003, hint: 'σ/√n with √49 = 7.', sol: R`\(0.8/7 = 0.1143\).` },
    { id: 'e7-2', topic: 'ch7.mean', level: 1, q: 'σ = 0.8, n = 5. σ_x̄ (4 decimals)?', a: 0.3578, tol: 0.0003, hint: '√5 = 2.2361.', sol: R`\(0.8/2.2361 = 0.3578\).` },
    { id: 'e7-3', topic: 'ch7.idea', level: 2, q: 'Stock case: which sample mean value occurs most often among the 15 samples (in %)?', a: 35, tol: 0, hint: 'Pairs AF, BE, CD.', sol: R`(10,60), (20,50), (30,40) all give 35% → 3 times.` },
    { id: 'e7-4', topic: 'ch7.xbarprob', level: 2, q: 'Bulbs: μ = 54, σ = 6, n = 50. P(x̄ ≤ 52)? (4 decimals; round z to 2 decimals)', a: 0.0091, tol: 0.0004, hint: 'σ_x̄ = 6/√50.', sol: R`\(z = -2/0.8485 = -2.36\) → 0.0091.` },
    { id: 'e7-5', topic: 'ch7.xbarprob', level: 3, q: 'NYSE: μ = −3.5%, σ = 26%, n = 5. Upper end of the interval containing 95.44% of sample means (2 decimals)?', a: 19.76, tol: 0.02, hint: 'μ + 2σ_x̄.', sol: R`\(-3.5 + 2(11.63) = 19.76\%\).` },
    { id: 'e7-6', topic: 'ch7.xbarprob', level: 3, q: 'Weights μ = 70 kg, σ = 12 kg. For n = 36, P(68 < x̄ < 72)? (4 decimals)', a: 0.6826, tol: 0.0004, hint: 'σ_x̄ = 2; z = ±1.', sol: R`\(P(-1 \lt z \lt 1) = 0.8413 - 0.1587 = 0.6826\).` },
    { id: 'e7-7', topic: 'ch7.prop', level: 2, q: 'p = 0.3, n = 200. σ_p̂ (4 decimals)?', a: 0.0324, tol: 0.0003, hint: '√(p(1−p)/n).', sol: R`\(\sqrt{0.21/200} = \sqrt{0.00105} = 0.0324\).` },
    { id: 'e7-8', topic: 'ch7.prop', level: 3, q: 'p = 0.6, n = 100. P(p̂ < 0.5)? (4 decimals)', a: 0.0207, tol: 0.0004, hint: 'z = (0.5 − 0.6)/0.049.', sol: R`\(z = -2.04\) → 0.0207.` },
    { id: 'e7-9', topic: 'ch7.xbarprob', level: 4, q: 'Exam-style: delivery times μ = 40 min, σ = 10 min (skewed). For n = 64 deliveries, P(x̄ > 42.5)? (4 decimals)', a: 0.0228, tol: 0.0004, hint: 'n ≥ 30 → CLT; σ_x̄ = 10/8.', sol: R`\(\sigma_{\bar x} = 1.25\); \(z = 2.5/1.25 = 2.00\); \(1 - 0.9772 = 0.0228\).` },
    { id: 'e7-10', topic: 'ch7.prop', level: 4, q: 'Exam-style: a firm claims 20% defects. Sample of 400 shows 64 defective. If the claim is true, P(p̂ ≤ 0.16)? (4 decimals)', a: 0.0228, tol: 0.0004, hint: 'σ_p̂ = √(0.2·0.8/400) = 0.02.', sol: R`\(\hat p = 0.16\); \(z = (0.16-0.20)/0.02 = -2.00\); \(P = 0.0228\). Fairly unlikely → some evidence that p &lt; 0.20.` }
  ],
  flashcards: [
    ['Sampling distribution of x̄', 'Distribution of all possible sample means of size n from the population.'],
    ['μ_x̄', 'Equals μ (x̄ is unbiased).'],
    ['σ_x̄', 'σ/√n — the standard error of the mean.'],
    ['When is x̄ normal?', 'Population normal (any n), or n ≥ 30 (CLT).'],
    ['Central Limit Theorem', 'For large n, x̄ is approximately normal with mean μ and SD σ/√n, whatever the population shape.'],
    ['z for x̄', 'z = (x̄ − μ)/(σ/√n).'],
    ['Effect of 4× sample size', 'σ_x̄ halves.'],
    ['Unbiased estimate', 'Its sampling distribution is centered on the parameter.'],
    ['Minimum-variance estimate', 'The unbiased estimate with the smallest spread.'],
    ['Is s unbiased for σ?', 'No (s² is unbiased for σ²), but s is still used.'],
    ['Sampling distribution of p̂', 'Mean p, SD √(p(1−p)/n), normal if np ≥ 5 and n(1−p) ≥ 5.'],
    ['Cheese spread conclusion', 'z = −3.90, P < 0.001 → strong evidence p < 0.10 → adopt the spout.']
  ]
});
