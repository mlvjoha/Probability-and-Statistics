STAT.addChapter({
  id: 'ch8', num: 8, title: 'Confidence Intervals', short: 'Confidence Intervals', est: 120,
  source: 'chapter8.pptx (Sections 8.1–8.4)',
  blurb: 'z-based intervals for μ (σ known), the t distribution and t-based intervals (σ unknown), sample size determination, and confidence intervals for a population proportion.',
  topics: [
    { id: 'ch8.zci', name: 'z-based CI for μ (σ known)', section: 's-z' },
    { id: 'ch8.interp', name: 'Interpreting confidence and the effect of α', section: 's-interp' },
    { id: 'ch8.tci', name: 't distribution and t-based CI for μ (σ unknown)', section: 's-t' },
    { id: 'ch8.size', name: 'Sample size determination', section: 's-size' },
    { id: 'ch8.pci', name: 'CI for a population proportion', section: 's-p' },
    { id: 'ch8.choose', name: 'Choosing the right interval', section: 's-choose' }
  ],
  intro: {
    about: R`A point estimate (\(\bar x\), \(\hat p\)) is almost never exactly right. A <strong>confidence interval</strong> gives a range of plausible values for the parameter together with a level of confidence, e.g. "we are 95% confident that the mean mileage is between 31.33 and 31.78 mpg".`,
    why: R`Confidence intervals are the main tool of estimation in the course and in practice (polls, quality control, medical studies). Exams typically ask you to choose between z and t, compute the interval, interpret it correctly, and determine a required sample size.`,
    learn: ['Build z-based intervals \(\bar x\pm z_{\alpha/2}\sigma/\sqrt n\) and interpret them', 'Understand α, the confidence coefficient 1 − α, and the margin of error', 'Explain how confidence level and n affect the width', 'Use the t distribution with n − 1 degrees of freedom and the t table', 'Build t-based intervals \(\bar x\pm t_{\alpha/2}s/\sqrt n\)', 'Find the sample size for a desired margin of error (mean and proportion)', 'Build large-sample intervals for a proportion'],
    real: ['Mean mileage of a new car model for a tax credit', 'Bank’s mean debt-to-equity ratio', 'Proportion of patients with side effects (Phe-Mycin)', 'How many children to survey for a pet-ownership estimate'],
    prereq: ['Chapter 6: z table and z points', 'Chapter 7: σ_x̄ = σ/√n, CLT, σ_p̂']
  },
  sections: [
    { id: 's-z', title: '8.1 z-based confidence intervals for μ (σ known)', html: R`
<p>Start from the sampling distribution of \(\bar x\): if the population is normal (or n is large, by the CLT), \(\bar x\) is normal with mean μ and standard deviation \(\sigma_{\bar x} = \sigma/\sqrt n\).</p>
<h4>Building the idea: Example 8.1 (car mileage)</h4>
<p>Mileages are normal with σ = 0.8 mpg; μ is unknown. For n = 5, \(\sigma_{\bar x} = 0.8/\sqrt5 = 0.35777\). By the Empirical Rule, the probability is 0.9544 that \(\bar x\) is within \(2\sigma_{\bar x} = 0.7155\) of μ:
\[P(\mu - 0.7155 \le \bar x \le \mu + 0.7155) = 0.9544.\]
Turning this around: with probability 0.9544, the interval \([\bar x\pm0.7155]\) contains μ. This is the <strong>95.44% confidence interval</strong> for μ, and 0.7155 is the <strong>margin of error</strong>.</p>
<div class="figure" data-chart="ciIdea"><figcaption>Three possible samples: two intervals [x̄ ± 0.7155] contain μ, one (from an unusual x̄ in the tail) does not. Over all samples, 95.44% of intervals capture μ.</figcaption></div>
<h4>General interval</h4>
<p>Let α be the probability the interval does <em>not</em> contain μ. Then \(1-\alpha\) is the <strong>confidence coefficient</strong> and \(100(1-\alpha)\%\) the <strong>confidence level</strong>. \(z_{\alpha/2}\) is the normal point with right-tail area α/2.</p>
<div class="callout def"><div class="callout-title">z-based CI for μ, σ known</div>If σ is known and the population is normal or \(n\ge30\), a \(100(1-\alpha)\%\) confidence interval for μ is
\[\left[\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}\right],\qquad \text{margin of error } E = z_{\alpha/2}\frac{\sigma}{\sqrt n}.\]</div>
<ul><li>95%: \(1-\alpha = 0.95\), \(\alpha/2 = 0.025\); area between 0 and \(z_{0.025}\) is 0.475 → \(z_{0.025} = 1.96\).</li>
<li>99%: \(z_{0.005} = 2.575\) (between table entries). 90%: \(z_{0.05} = 1.645\). 98%: \(z_{0.01} = 2.33\).</li></ul>
<div class="callout tip"><div class="callout-title">Example 8.2: car mileage, n = 49, x̄ = 31.5531, σ = 0.8</div>
\(\sigma/\sqrt n = 0.8/7 = 0.1143\).<br>
95%: \(31.5531 \pm 1.96(0.1143) = 31.5531\pm0.2240 = [31.33,\ 31.78]\).<br>
99%: \(31.5531 \pm 2.575(0.1143) = 31.5531\pm0.2943 = [31.26,\ 31.85]\).<br>
We can be 95% confident the mean mileage is between 31.33 and 31.78 mpg — i.e., it exceeds the 31-mpg standard by at least 0.33 and at most 0.78 mpg.</div>
` },
    { id: 's-interp', title: '8.1 Interpreting confidence; the effect of α', html: R`
<div class="callout warn"><div class="callout-title">Correct interpretation</div>"95% confidence" describes the <strong>method</strong>: of all possible samples, 95% produce an interval that contains μ. For one computed interval, μ is either inside or not — we say "we are 95% confident that μ lies between …". It is <em>not</em> correct to say "there is a 95% probability that μ is in [31.33, 31.78]" (μ is fixed, not random), nor that 95% of individual cars are in the interval.</div>
<div data-widget="ci"></div>
<h4>Effect of the confidence level and n on the width</h4>
<ul><li>Higher confidence → larger \(z_{\alpha/2}\) → <strong>wider</strong> interval (99% is wider than 95%).</li>
<li>Larger n → smaller \(\sigma/\sqrt n\) → <strong>narrower</strong> interval.</li>
<li>Larger σ → wider interval.</li></ul>
<div class="figure" data-chart="widths"><figcaption>Mileage example: the 99% interval is slightly wider than the 95% interval because 2.575 > 1.96.</figcaption></div>
` },
    { id: 's-t', title: '8.2 t-based confidence intervals for μ (σ unknown)', html: R`
<p>Usually σ is unknown and we replace it by s. If the population is normal, the statistic
\[t = \frac{\bar x - \mu}{s/\sqrt n}\]
has the <strong>t distribution</strong> with \(df = n-1\) degrees of freedom.</p>
<h4>Properties of the t distribution</h4>
<ul><li>Symmetric and bell-shaped like the standard normal, but <strong>more spread out</strong> (heavier tails), because s adds extra uncertainty.</li>
<li>Its spread depends on the degrees of freedom: as df increases, the spread decreases and the t curve approaches the standard normal. For n ≥ 30 (df ≥ 29) it is very similar to z.</li>
<li>\(t_\alpha\) is the point with right-tail area α under the t curve with the given df.</li></ul>
<div class="figure" data-chart="tvz"><figcaption>t distribution with 3 df (dashed) vs the standard normal (solid): the t curve is lower in the middle and heavier in the tails.</figcaption></div>
<h4>Using the t table</h4>
<p>Rows = df (1 to 100, then 120, ∞); columns = right-tail area α. The ∞ row gives the z points. <em>Example:</em> n = 15, right-tail area 0.025 (95% confidence): row df = 14, column 0.025 → \(t_{0.025} = 2.145\).</p>
<div class="callout def"><div class="callout-title">t-based CI for μ, σ unknown</div>If the sampled population is normal (approximately; or n is large), a \(100(1-\alpha)\%\) confidence interval for μ is
\[\left[\bar x \pm t_{\alpha/2}\frac{s}{\sqrt n}\right],\qquad df = n-1.\]</div>
<div class="callout tip"><div class="callout-title">Example 8.4: debt-to-equity ratio</div>Random sample of n = 15 commercial loans: \(\bar x = 1.34\), s = 0.192, population assumed normal, σ unknown → use t.<br>
95%: α/2 = 0.025, df = 14, \(t_{0.025} = 2.145\).<br>
\(1.34 \pm 2.145\frac{0.192}{\sqrt{15}} = 1.34 \pm 2.145(0.04957) = 1.34\pm0.1063 = [1.2337,\ 1.4463]\).<br>
We are 95% confident the mean debt-to-equity ratio is between 1.23 and 1.45.</div>
` },
    { id: 's-size', title: '8.3 Sample size determination', html: R`
<p>How large a sample do we need so that \(\bar x\) is within E units of μ with \(100(1-\alpha)\%\) confidence? Set the margin of error equal to E and solve for n:</p>
\[n = \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2\qquad\text{(σ known)}\qquad\qquad n = \left(\frac{t_{\alpha/2}\,s}{E}\right)^2\qquad\text{(σ estimated by s from a preliminary sample)}\]
<p>For the t version, df = (preliminary sample size) − 1. <strong>Always round n UP</strong> to the next whole number.</p>
<div class="callout tip"><div class="callout-title">Example 8.6: car mileage, E = 0.3, 95%</div>
σ known = 0.8: \(n = (1.96\times0.8/0.3)^2 = (5.2267)^2 = 27.32\) → <b>28</b>.<br>
σ unknown, preliminary sample of 5 mileages with s = 0.7583: \(t_{0.025}\) with df = 4 is 2.776. \(n = (2.776\times0.7583/0.3)^2 = (7.0168)^2 = 49.24\) → <b>50</b>.</div>
<p>Notice the price of not knowing σ: the t point from a small preliminary sample is larger, so more observations are needed.</p>
` },
    { id: 's-p', title: '8.4 Confidence intervals for a population proportion', html: R`
<div class="callout def"><div class="callout-title">Large-sample CI for p</div>If n is large — \(n\hat p\ge5\) and \(n(1-\hat p)\ge5\) — a \(100(1-\alpha)\%\) confidence interval for p is
\[\left[\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}\right].\]</div>
<div class="callout tip"><div class="callout-title">Example 8.9: Phe-Mycin side effects</div>n = 200, 35 experience nausea: \(\hat p = 35/200 = 0.175\). Check: \(n\hat p = 35\), \(n(1-\hat p) = 165\), both ≥ 5.<br>
95%: \(0.175 \pm 1.96\sqrt{\frac{0.175(0.825)}{200}} = 0.175 \pm 1.96(0.02687) = 0.175\pm0.0527 = [0.122,\ 0.228]\).<br>
We are 95% confident that between 12.2% and 22.8% of all patients would experience nausea.</div>
<p><em>Example 8.8 (cheese spread):</em> \(\hat p = 63/1000 = 0.063\); 95% CI: \(0.063 \pm 1.96\sqrt{0.063(0.937)/1000} = 0.063\pm0.0151 = [0.0479, 0.0781]\). The whole interval is below 0.10 — consistent with adopting the spout.</p>
<p><em>Slide exercise (Arizona):</em> 175 of 500 executives plan to move: \(\hat p = 0.35\). 98% CI (\(z_{0.01} = 2.33\)): \(0.35\pm2.33\sqrt{0.35(0.65)/500} = 0.35\pm0.0497 = [0.300,\ 0.400]\).</p>
<h4>Sample size for a proportion</h4>
\[n = p(1-p)\left(\frac{z_{\alpha/2}}{E}\right)^2\]
<p>The formula needs a preliminary estimate of p. With no prior information use the <strong>conservative value p = 0.5</strong>, which gives the largest n. Round up.</p>
<p><em>Slide exercise (American Kennel Club):</em> E = 0.03, 95%, estimate p = 0.30: \(n = 0.3(0.7)(1.96/0.03)^2 = 0.21(4268.44) = 896.4\) → <b>897 children</b>. With p = 0.5: \(0.25(4268.44) = 1067.1\) → 1068.</p>
` },
    { id: 's-choose', title: 'Summary: selecting the appropriate interval', html: R`
<div data-table="choose"></div>
<div class="callout tip"><div class="callout-title">Insurance example (slides)</div>Mean repair cost from n = 40 accidents is $2300; population σ = $1025 (known). 95% CI: \(2300 \pm 1.96(1025/\sqrt{40}) = 2300\pm1.96(162.07) = 2300 \pm 317.65\), i.e. [$1982.35, $2617.65]. σ is known and n ≥ 30 → z-interval.</div>
` }
  ],
  charts: {
    ciIdea: function () {
      var W = 640, H = 230, b = '', mu = 320, sc = 160;
      b += '<line x1="' + mu + '" y1="20" x2="' + mu + '" y2="210" class="refline"/><text x="' + mu + '" y="16" class="tlabel" text-anchor="middle">μ</text>';
      [[0.25, true], [-0.4, true], [1.0, false]].forEach(function (s, i) {
        var y = 60 + i * 55, c = mu + s[0] * sc, e = 0.7155 * sc;
        b += '<line x1="' + (c - e) + '" y1="' + y + '" x2="' + (c + e) + '" y2="' + y + '" class="' + (s[1] ? 'ciok' : 'cibad') + '"/><circle cx="' + c + '" cy="' + y + '" r="5" class="cdot"/>';
        b += '<text x="' + (c + e + 10) + '" y="' + (y + 4) + '" class="ct" text-anchor="start">' + (s[1] ? 'contains μ' : 'misses μ') + '</text>';
      });
      return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + b + '</svg>';
    },
    widths: function () {
      var W = 640, H = 150, b = '', f = function (v) { return 60 + (v - 31.2) / 0.7 * 520; };
      [[31.33, 31.78, '95%: [31.33, 31.78]', 'ciok'], [31.26, 31.85, '99%: [31.26, 31.85]', 'cibad']].forEach(function (r, i) { var y = 50 + i * 50; b += '<line x1="' + f(r[0]) + '" y1="' + y + '" x2="' + f(r[1]) + '" y2="' + y + '" class="' + r[3] + '"/><text x="' + f(r[1]) + '" y="' + (y - 10) + '" class="ct" text-anchor="end">' + r[2] + '</text>'; });
      b += '<line x1="' + f(31.5531) + '" y1="25" x2="' + f(31.5531) + '" y2="125" class="refline"/><text x="' + f(31.5531) + '" y="140" class="clabel" text-anchor="middle">x̄ = 31.5531</text>';
      return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + b + '</svg>';
    },
    tvz: function () { var tpdf = function (x, v) { var c = Math.exp(lg((v + 1) / 2) - lg(v / 2)) / Math.sqrt(v * Math.PI); return c * Math.pow(1 + x * x / v, -(v + 1) / 2); }; function lg(z) { var g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], x = z, y = z, t = x + 5.5; t -= (x + 0.5) * Math.log(t); var s = 1.000000000190015; for (var j = 0; j < 6; j++) s += g[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); } return Charts.curve({ fn: function (x) { return M.normPdf(x, 0, 1); }, fn2: function (x) { return tpdf(x, 3); }, xmin: -4.5, xmax: 4.5, legend: ['standard normal z', 't, df = 3'] }); }
  },
  tables: {
    choose: function () { return Charts.table(['Parameter', 'Situation', 'Interval', 'Critical value'], [['μ', 'σ known; population normal or n ≥ 30', 'x̄ ± z<sub>α/2</sub> σ/√n', 'z table'], ['μ', 'σ unknown; population normal (or n large)', 'x̄ ± t<sub>α/2</sub> s/√n', 't table, df = n − 1'], ['p', 'np̂ ≥ 5 and n(1 − p̂) ≥ 5', 'p̂ ± z<sub>α/2</sub> √(p̂(1 − p̂)/n)', 'z table'], ['n for μ', 'margin E', 'n = (z<sub>α/2</sub>σ/E)²', 'round up'], ['n for p', 'margin E', 'n = p(1 − p)(z<sub>α/2</sub>/E)²', 'use p = 0.5 if unknown']]); }
  },
  formulas: [
    { id: 'f8-z', name: 'z-based CI for μ (σ known)', tex: R`\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}`, symbols: [['x̄', 'sample mean'], ['z_{α/2}', 'normal point with right-tail area α/2'], ['σ', 'known population SD'], ['n', 'sample size']], when: 'σ known and population normal or n ≥ 30.', example: R`\(31.5531\pm1.96(0.8/7) = [31.33, 31.78]\).` },
    { id: 'f8-moe', name: 'Margin of error (mean)', tex: R`E = z_{\alpha/2}\frac{\sigma}{\sqrt n}`, symbols: [['E', 'half-width of the interval']], when: 'Reporting precision; sample size planning.', example: R`\(1.96(0.1143) = 0.224\).` },
    { id: 'f8-t', name: 't-based CI for μ (σ unknown)', tex: R`\bar x \pm t_{\alpha/2}\frac{s}{\sqrt n},\quad df = n-1`, symbols: [['s', 'sample SD'], ['t_{α/2}', 't point with right-tail area α/2 and n − 1 df']], when: 'σ unknown, population (approximately) normal.', example: R`\(1.34\pm2.145(0.192/\sqrt{15}) = [1.2337, 1.4463]\).` },
    { id: 'f8-tstat', name: 't statistic', tex: R`t = \frac{\bar x - \mu}{s/\sqrt n}`, symbols: [['df', 'n − 1']], when: 'Basis of t intervals (and t tests).', example: R`Follows a t distribution with n − 1 df for a normal population.` },
    { id: 'f8-n', name: 'Sample size for estimating μ', tex: R`n = \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2\quad\text{or}\quad n=\left(\frac{t_{\alpha/2}s}{E}\right)^2`, symbols: [['E', 'desired margin of error'], ['s', 'SD of a preliminary sample (df = its size − 1)']], when: 'Planning a study; always round up.', example: R`\((1.96\cdot0.8/0.3)^2 = 27.32\) → 28.` },
    { id: 'f8-p', name: 'Large-sample CI for a proportion', tex: R`\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}`, symbols: [['p̂', 'sample proportion'], ['n', 'sample size (np̂ ≥ 5, n(1 − p̂) ≥ 5)']], when: 'Estimating a population proportion.', example: R`\(0.175\pm1.96(0.02687) = [0.122, 0.228]\).` },
    { id: 'f8-np', name: 'Sample size for estimating p', tex: R`n = p(1-p)\left(\frac{z_{\alpha/2}}{E}\right)^2`, symbols: [['p', 'preliminary estimate (0.5 if none)']], when: 'Planning a survey; round up.', example: R`\(0.21(1.96/0.03)^2 = 896.4\) → 897.` },
    { id: 'f8-zpts', name: 'Common z points', tex: R`z_{0.05}=1.645,\ z_{0.025}=1.96,\ z_{0.01}=2.33,\ z_{0.005}=2.575`, symbols: [['90/95/98/99%', 'confidence levels using these points']], when: 'Every z-based interval.', example: R`99% → 2.575.` }
  ],
  examples: [
    { title: 'z-interval: insurance repair costs', topic: 'ch8.zci', problem: 'n = 40, x̄ = $2300, σ = $1025. Find a 95% CI for μ.', given: ['n = 40', 'x̄ = 2300', 'σ = 1025 (known)'], formula: R`\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}`, steps: [R`σ known, n ≥ 30 → z-interval. \(z_{0.025} = 1.96\).`, R`\(\sigma/\sqrt n = 1025/6.3246 = 162.07\).`, R`\(E = 1.96(162.07) = 317.65\).`, R`CI: \([2300-317.65,\ 2300+317.65] = [1982.35,\ 2617.65]\).`], answer: '[$1982.35, $2617.65]', why: 'Known σ and a large sample make x̄ (approximately) normal, so the z-interval is valid.' },
    { title: 't-interval: small sample, σ unknown', topic: 'ch8.tci', problem: 'n = 15, x̄ = 1.34, s = 0.192, normal population. 95% CI.', given: ['n = 15', 'x̄ = 1.34', 's = 0.192'], formula: R`\bar x \pm t_{\alpha/2}\frac{s}{\sqrt n}`, steps: [R`df = 14, \(t_{0.025} = 2.145\).`, R`\(s/\sqrt n = 0.192/3.873 = 0.04957\).`, R`\(E = 2.145(0.04957) = 0.1063\).`, R`CI: \([1.2337,\ 1.4463]\).`], answer: '[1.234, 1.446]', why: 'σ unknown → use s and the t distribution with n − 1 df.' },
    { title: 't-interval at 99%', topic: 'ch8.tci', problem: 'A sample of n = 10 battery lives gives x̄ = 46 hours, s = 4 hours (normal). 99% CI for μ.', given: ['n = 10', 'x̄ = 46', 's = 4'], formula: R`\bar x \pm t_{0.005}\frac{s}{\sqrt n}`, steps: [R`df = 9, \(t_{0.005} = 3.250\).`, R`\(s/\sqrt n = 4/3.1623 = 1.2649\).`, R`\(E = 3.250(1.2649) = 4.111\).`, R`CI: \([41.89,\ 50.11]\).`], answer: '[41.89, 50.11] hours', why: 'Higher confidence and small df give a large t point and a wide interval.' },
    { title: 'Sample size for a mean', topic: 'ch8.size', problem: 'σ = 15. How many observations to estimate μ within ±3 with 99% confidence?', given: ['σ = 15', 'E = 3', 'z = 2.575'], formula: R`n = \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2`, steps: [R`\(2.575\times15/3 = 12.875\).`, R`\(12.875^2 = 165.77\).`, 'Round up → 166.'], answer: 'n = 166', why: 'Round up so the margin of error is no larger than required.' },
    { title: 'CI for a proportion', topic: 'ch8.pci', problem: '500 executives, 175 plan to move to Arizona. 98% CI for p.', given: ['n = 500', 'x = 175'], formula: R`\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}`, steps: [R`\(\hat p = 0.35\); \(n\hat p = 175\), \(n(1-\hat p) = 325\) ≥ 5 ✓.`, R`\(z_{0.01} = 2.33\).`, R`\(\sqrt{0.35(0.65)/500} = 0.02133\).`, R`\(E = 2.33(0.02133) = 0.0497\) → \([0.300,\ 0.400]\).`], answer: '[0.300, 0.400]', why: 'Large-sample conditions hold, so p̂ is approximately normal.' },
    { title: 'Sample size for a proportion', topic: 'ch8.size', problem: 'Estimate the proportion of children with a dog within 3% at 95% confidence; prior estimate p = 0.30.', given: ['E = 0.03', 'z = 1.96', 'p = 0.30'], formula: R`n = p(1-p)\left(\frac{z}{E}\right)^2`, steps: [R`\((1.96/0.03)^2 = 65.333^2 = 4268.44\).`, R`\(n = 0.21\times4268.44 = 896.4\).`, 'Round up → 897.'], answer: '897 children', why: 'The formula is the margin of error set equal to E and solved for n.' }
  ],
  mistakes: [
    { m: 'Using z when σ is unknown and n is small.', fix: 'σ unknown → t with n − 1 df (unless instructed otherwise).' },
    { m: 'Using df = n instead of n − 1.', fix: 'For a one-sample t interval, df = n − 1.' },
    { m: 'Looking up α instead of α/2 for a two-sided interval.', fix: '95% → α = 0.05 → α/2 = 0.025 → z = 1.96 or t₀.₀₂₅.' },
    { m: 'Saying "95% of the data lie in the interval".', fix: 'A CI is about the PARAMETER μ (or p), not individual values (that would be a tolerance interval).' },
    { m: 'Saying "P(μ is in this interval) = 0.95".', fix: 'Say "we are 95% confident"; 95% refers to the long-run success rate of the method.' },
    { m: 'Rounding the sample size down.', fix: 'Always round UP (27.32 → 28).' },
    { m: 'Forgetting the square root in the proportion standard error.', fix: '√(p̂(1−p̂)/n): 0.175 × 0.825/200 = 0.000722 → √ = 0.0269.' }
  ],
  summary: {
    concepts: ['A CI = point estimate ± margin of error', 'Confidence level 100(1 − α)% = long-run capture rate', 'z-interval (σ known) vs t-interval (σ unknown, df = n − 1)', 't distribution: heavier tails, → z as df grows', 'Width grows with confidence and σ, shrinks with n', 'Sample size formulas (round up); p = 0.5 is conservative', 'Proportion interval with np̂, n(1 − p̂) ≥ 5'],
    definitions: [['Confidence coefficient', '1 − α'], ['Margin of error', 'Half-width of the interval'], ['Degrees of freedom', 'n − 1 for a one-sample t'], ['t_α', 't point with right-tail area α']],
    formulas: [R`\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}`, R`\bar x\pm t_{\alpha/2}\frac{s}{\sqrt n}`, R`\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}`, R`n=\left(\frac{z\sigma}{E}\right)^2`, R`n=p(1-p)\left(\frac{z}{E}\right)^2`],
    remember: ['Mileage 95%: [31.33, 31.78]; 99%: [31.26, 31.85]', 'Debt-to-equity: t = 2.145, [1.234, 1.446]', 'Sample sizes 28 (σ known) and 50 (σ estimated)', 'Phe-Mycin: [0.122, 0.228]'],
    tips: ['Write the decision "σ known/unknown → z/t" explicitly', 'Show σ/√n, the critical value, E and the interval as separate lines', 'Finish with a one-sentence interpretation in context']
  },
  quiz: [
    { t: 'num', topic: 'ch8.zci', q: 'Critical value z_{α/2} for a 95% confidence interval?', a: 1.96, tol: 0.001, exp: 'α/2 = 0.025; cumulative area 0.975 → z = 1.96.' },
    { t: 'num', topic: 'ch8.zci', q: 'Critical value z_{α/2} for a 99% confidence interval (course value)?', a: 2.575, tol: 0.006, exp: 'Cumulative area 0.995 lies between z = 2.57 and 2.58 → 2.575.' },
    { t: 'num', topic: 'ch8.zci', q: 'x̄ = 31.5531, σ = 0.8, n = 49. Lower limit of the 95% CI? (2 decimals)', a: 31.33, tol: 0.005, exp: '31.5531 − 1.96(0.8/7) = 31.5531 − 0.2240 = 31.33.' },
    { t: 'mcq', topic: 'ch8.interp', q: 'A 95% CI for μ is [31.33, 31.78]. Which interpretation is correct?', o: ['95% of all cars get between 31.33 and 31.78 mpg', 'We are 95% confident that the population mean mileage is between 31.33 and 31.78 mpg', 'x̄ is between 31.33 and 31.78 with probability 0.95', 'μ changes 95% of the time'], a: 1, exp: 'The interval estimates the population MEAN. Statements about individual cars describe tolerance intervals; x̄ is known exactly.' },
    { t: 'mcq', topic: 'ch8.interp', q: 'Holding everything else fixed, increasing the confidence level from 95% to 99%:', o: ['Narrows the interval', 'Widens the interval', 'Does not change it', 'Changes the point estimate'], a: 1, exp: 'z rises from 1.96 to 2.575, so the margin of error is larger.' },
    { t: 'mcq', topic: 'ch8.interp', q: 'Increasing the sample size (other things fixed) makes a confidence interval:', o: ['Wider', 'Narrower', 'Unchanged', 'Invalid'], a: 1, exp: 'σ/√n decreases as n grows.' },
    { t: 'mcq', topic: 'ch8.tci', q: 'Compared to the standard normal curve, the t distribution:', o: ['Is less spread out', 'Is more spread out, approaching z as df increases', 'Is skewed right', 'Has mean 1'], a: 1, exp: 'Heavier tails due to estimating σ with s; it converges to z as df → ∞.' },
    { t: 'num', topic: 'ch8.tci', q: 'n = 15, 95% confidence. What is t_{0.025}?', a: 2.145, tol: 0.001, exp: 'df = 14, column 0.025 → 2.145.' },
    { t: 'num', topic: 'ch8.tci', q: 'x̄ = 1.34, s = 0.192, n = 15, t = 2.145. Upper limit of the 95% CI (4 decimals)?', a: 1.4463, tol: 0.0006, exp: '1.34 + 2.145(0.192/√15) = 1.34 + 0.1063 = 1.4463.' },
    { t: 'tf', topic: 'ch8.tci', q: 'For a t-based confidence interval for μ, the degrees of freedom are n − 1.', a: true, exp: 'One degree of freedom is used up by estimating μ with x̄.' },
    { t: 'num', topic: 'ch8.size', q: 'σ = 0.8, E = 0.3, 95%. Required n (rounded up)?', a: 28, tol: 0, exp: '(1.96 × 0.8/0.3)² = 27.32 → 28.' },
    { t: 'num', topic: 'ch8.size', q: 'Proportion: E = 0.03, 95%, no prior estimate. Required n (rounded up)?', a: 1068, tol: 0, exp: 'Use p = 0.5: 0.25 × (1.96/0.03)² = 1067.1 → 1068.' },
    { t: 'num', topic: 'ch8.pci', q: 'n = 200, 35 successes. Margin of error of a 95% CI for p (4 decimals)?', a: 0.0527, tol: 0.0004, exp: '1.96√(0.175 × 0.825/200) = 1.96(0.02687) = 0.0527.' },
    { t: 'mcq', topic: 'ch8.choose', q: 'A sample of 12 measurements from a normal population with unknown σ. Which interval for μ?', o: ['z-interval with s', 't-interval with 11 df', 't-interval with 12 df', 'Proportion interval'], a: 1, exp: 'σ unknown + normal population → t with df = n − 1 = 11.' },
    { t: 'mcq', topic: 'ch8.choose', q: 'Which critical value is used for a 90% z-based interval?', o: ['1.28', '1.645', '1.96', '2.33'], a: 1, exp: 'α/2 = 0.05 → z₀.₀₅ = 1.645.' },
    { t: 'fill', topic: 'ch8.zci', q: 'The quantity z_{α/2}·σ/√n is called the ______ of error.', a: ['margin'], exp: 'It is the margin of error E (half-width).' },
    { t: 'mcq', topic: 'ch8.interp', cat: 'chart', q: 'In a simulation, 20 independent 95% confidence intervals are drawn. About how many would you expect to miss μ?', chart: function () { var W = 640, H = 220, b = '<line x1="320" y1="10" x2="320" y2="210" class="refline"/>', r = M.rng(11); for (var i = 0; i < 20; i++) { var c = 320 + M.normRand(r) * 40, e = 78, y = 15 + i * 10; var ok = Math.abs(c - 320) <= e; if (i === 13) { c = 420; ok = false; } b += '<line x1="' + (c - e) + '" y1="' + y + '" x2="' + (c + e) + '" y2="' + y + '" class="' + (ok ? 'ciok' : 'cibad') + '"/>'; } return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + b + '</svg>'; }, o: ['0', '1', '5', '10'], a: 1, exp: '5% of 20 = 1 interval expected to miss μ (the red one in the picture). The actual number varies from simulation to simulation.' }
  ],
  exercises: [
    { id: 'e8-1', topic: 'ch8.zci', level: 1, q: 'σ = 0.8, n = 5. Margin of error at 95.44% confidence (2σ_x̄), 4 decimals.', a: 0.7155, tol: 0.0004, hint: '2 × σ/√n.', sol: R`\(2(0.8/\sqrt5) = 2(0.35777) = 0.7155\).` },
    { id: 'e8-2', topic: 'ch8.zci', level: 2, q: 'Car mileage n = 49, x̄ = 31.5531, σ = 0.8: upper limit of the 99% CI (2 decimals).', a: 31.85, tol: 0.005, hint: 'z = 2.575; σ/√n = 0.1143.', sol: R`\(31.5531 + 2.575(0.1143) = 31.5531 + 0.2943 = 31.85\).` },
    { id: 'e8-3', topic: 'ch8.zci', level: 2, q: 'Insurance: n = 40, x̄ = 2300, σ = 1025. Margin of error at 95% (2 decimals).', a: 317.65, tol: 0.2, hint: '1.96 × 1025/√40.', sol: R`\(1.96\times162.07 = 317.65\).` },
    { id: 'e8-4', topic: 'ch8.tci', level: 2, q: 'n = 25, x̄ = 80, s = 10, normal population. Lower limit of the 95% CI (2 decimals).', a: 75.87, tol: 0.01, hint: 'df = 24, t = 2.064.', sol: R`\(80 - 2.064(10/5) = 80 - 4.128 = 75.87\).` },
    { id: 'e8-5', topic: 'ch8.tci', level: 3, q: 'n = 10, x̄ = 46, s = 4 (normal). Upper limit of the 99% CI (2 decimals).', a: 50.11, tol: 0.01, hint: 'df = 9, t₀.₀₀₅ = 3.250.', sol: R`\(46 + 3.250(1.2649) = 50.11\).` },
    { id: 'e8-6', topic: 'ch8.size', level: 2, q: 'Car mileage, σ unknown: preliminary n = 5, s = 0.7583, E = 0.3, 95%. Required n (rounded up)?', a: 50, tol: 0, hint: 't₀.₀₂₅ with df = 4 is 2.776.', sol: R`\((2.776\times0.7583/0.3)^2 = 7.0168^2 = 49.24\) → 50.` },
    { id: 'e8-7', topic: 'ch8.size', level: 3, q: 'σ = 15, E = 3, 99%. Required n?', a: 166, tol: 0, hint: '(2.575·15/3)², round up.', sol: R`\(12.875^2 = 165.77\) → 166.` },
    { id: 'e8-8', topic: 'ch8.pci', level: 2, q: 'Cheese spread: n = 1000, p̂ = 0.063. Upper limit of the 95% CI (4 decimals).', a: 0.0781, tol: 0.0004, hint: '1.96√(0.063·0.937/1000).', sol: R`\(0.063 + 1.96(0.007683) = 0.063 + 0.0151 = 0.0781\).` },
    { id: 'e8-9', topic: 'ch8.size', level: 3, q: 'AKC: E = 0.03, 95%, p = 0.30. Required n?', a: 897, tol: 0, hint: 'p(1 − p)(z/E)².', sol: R`\(0.21(65.333)^2 = 896.4\) → 897.` },
    { id: 'e8-10', topic: 'ch8.pci', level: 4, q: 'Exam-style: in a poll of 1,200 voters, 540 support a proposal. Lower limit of a 95% CI for p (4 decimals).', a: 0.4219, tol: 0.0005, hint: 'p̂ = 0.45; SE = √(0.45·0.55/1200).', sol: R`\(SE = \sqrt{0.2475/1200} = 0.014362\); \(E = 1.96(0.014362) = 0.02815\); lower = \(0.45 - 0.02815 = 0.4219\).` },
    { id: 'e8-11', topic: 'ch8.tci', level: 4, q: 'Exam-style: 16 cans have mean fill 355.2 ml and s = 1.6 ml (normal). 90% CI upper limit (2 decimals).', a: 355.9, tol: 0.01, hint: 'df = 15, t₀.₀₅ = 1.753.', sol: R`\(355.2 + 1.753(1.6/4) = 355.2 + 0.7012 = 355.90\).` }
  ],
  flashcards: [
    ['z-interval for μ', 'x̄ ± z_{α/2}·σ/√n (σ known; normal population or n ≥ 30).'],
    ['t-interval for μ', 'x̄ ± t_{α/2}·s/√n with df = n − 1 (σ unknown, normal population).'],
    ['Proportion interval', 'p̂ ± z_{α/2}·√(p̂(1−p̂)/n), needs np̂ ≥ 5 and n(1−p̂) ≥ 5.'],
    ['Confidence coefficient', '1 − α; confidence level = 100(1 − α)%.'],
    ['Meaning of 95% confidence', '95% of all intervals built this way contain the parameter.'],
    ['Effect of higher confidence', 'Wider interval.'],
    ['Effect of larger n', 'Narrower interval.'],
    ['t vs z', 't is more spread out; approaches z as df → ∞.'],
    ['t₀.₀₂₅ with df = 14', '2.145'],
    ['Sample size for μ', 'n = (z_{α/2}σ/E)², round up.'],
    ['Sample size for p', 'n = p(1 − p)(z_{α/2}/E)², use p = 0.5 if no estimate.'],
    ['z points 90/95/98/99%', '1.645 / 1.96 / 2.33 / 2.575.'],
    ['Margin of error', 'Half-width of the CI: critical value × standard error.']
  ]
});
