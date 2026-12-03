STAT.addChapter({
  id: 'ch5', num: 5, title: 'Discrete Random Variables', short: 'Discrete RVs', est: 110,
  source: 'chapter5.pptx (Sections 5.1–5.4)',
  blurb: 'Random variables, discrete probability distributions, expected value, variance and standard deviation, the binomial distribution and the Poisson distribution.',
  topics: [
    { id: 'ch5.rv', name: 'Random variables: discrete vs continuous', section: 's-rv' },
    { id: 'ch5.dist', name: 'Discrete probability distributions', section: 's-dist' },
    { id: 'ch5.ev', name: 'Expected value, variance and standard deviation', section: 's-ev' },
    { id: 'ch5.binom', name: 'Binomial distribution', section: 's-binom' },
    { id: 'ch5.binommv', name: 'Mean and variance of a binomial; rare events', section: 's-binommv' },
    { id: 'ch5.pois', name: 'Poisson distribution', section: 's-pois' }
  ],
  intro: {
    about: R`A <strong>random variable</strong> attaches a number to each outcome of an experiment. This chapter studies <strong>discrete</strong> random variables — those whose values can be counted — and their probability distributions, expected values and standard deviations, with two famous models: the <strong>binomial</strong> (number of successes in n trials) and the <strong>Poisson</strong> (number of occurrences in an interval).`,
    why: R`Discrete distributions model counts everywhere: sales per week, defective items, patients with side effects, correct guesses on a quiz. The binomial is the foundation of sample proportions (Ch 7) and confidence intervals for proportions (Ch 8). Binomial calculations are almost certain to appear on the exam.`,
    learn: ['Define a random variable; classify as discrete or continuous', 'Build a discrete probability distribution from relative frequencies', 'Compute μ = Σx p(x), σ² = Σ(x − μ)² p(x) and σ', 'Check the four binomial conditions; compute binomial probabilities with the formula or table', 'Use μ = np and σ = √(npq)', 'Use rare-event reasoning to question a claim', 'Compute Poisson probabilities; μ = σ² = μ'],
    real: ['Radios sold per week at Sound City', 'Customers making a purchase at a discount store', 'Nausea side effects of Phe-Mycin', 'Guessing on a multiple-choice quiz', 'Errors per week in air-traffic control (Poisson)'],
    prereq: ['Chapter 4: probability rules, independence, complements', 'Combinations C(n, x)']
  },
  sections: [
    { id: 's-rv', title: '5.1 Two types of random variables', html: R`
<div class="callout def"><div class="callout-title">Random variable</div>A <strong>random variable</strong> is a variable that assumes numerical values determined by the outcome of an experiment, where one and only one numerical value is assigned to each outcome. Formally, a random variable X is a function mapping the probability space (S, P) into the real line ℝ.</div>
<p>Before the experiment, the outcome is uncertain, so a random variable represents an <em>uncertain numerical outcome</em>.</p>
<p><em>Example:</em> toss a coin 3 times; let X = number of heads. Outcomes TTT, TTH, THT, THH, HTT, HTH, HHT, HHH give X = 0, 1, 1, 2, 1, 2, 2, 3. So X takes the values 0, 1, 2, 3.</p>
<div class="two-col">
<div class="callout"><div class="callout-title">Discrete</div>Possible values can be <strong>counted or listed</strong>: number of TVs sold in a day (0, 1, 2, …); family size; pet ownership coded 1–4.</div>
<div class="callout"><div class="callout-title">Continuous</div>May assume <strong>any value in one or more intervals</strong>: waiting time for credit-card authorization; interest rate on a loan; distance from home to a store (Ch 6).</div></div>
` },
    { id: 's-dist', title: '5.2 Discrete probability distributions', html: R`
<p>The <strong>probability distribution</strong> of a discrete random variable is a table, graph or formula giving the probability \(p(x)\) of each possible value x.</p>
<div class="callout def"><div class="callout-title">Properties</div>
<ol><li>\(p(x) \ge 0\) for every value x.</li><li>\(\sum_{\text{all } x} p(x) = 1\).</li></ol></div>
<h4>Example 5.3: Radios sold per week at Sound City</h4>
<p>Over the past 100 weeks, f(x) = number of weeks with x radios sold: f(0) = 3, f(1) = 20, f(2) = 50, f(3) = 20, f(4) = 5, f(5) = 2. Assuming sales are stable, interpret relative frequencies as probabilities: \(p(x) = f(x)/n\).</p>
<div data-table="radios"></div>
<div class="figure" data-chart="radiosPmf"><figcaption>Probability distribution of weekly radio sales. The bars sum to 1; the dashed line marks the mean μ = 2.1.</figcaption></div>
<ul><li>\(P(x = 2) = 0.50\).</li>
<li>Fewer than 2: \(P(x < 2) = p(0) + p(1) = 0.03 + 0.20 = 0.23\).</li>
<li>Three or more: \(P(x \ge 3) = 0.20 + 0.05 + 0.02 = 0.27\).</li></ul>
<p>We may add because different values of x are mutually exclusive (addition rule, Ch 4).</p>
` },
    { id: 's-ev', title: '5.2 Expected value, variance and standard deviation', html: R`
<p>Imagine repeating the experiment an indefinitely large number of times and recording x each time. This population of values has a mean \(\mu_X\), the <strong>expected value</strong> of X — the value expected to occur in the long run, on average.</p>
\[\mu_X = E(X) = \sum_{\text{all }x} x\,p(x)\qquad \sigma_X^2 = \sum_{\text{all }x}(x-\mu_X)^2p(x)\qquad \sigma_X = \sqrt{\sigma_X^2}\]
<div data-table="radiosEV"></div>
<p>So \(\mu_X = 2.1\) radios per week (on average), \(\sigma_X^2 = 0.89\) and \(\sigma_X = \sqrt{0.89} = 0.9434\) radios. The variance is the average of the squared deviations of the values from the expected value; σ measures the spread of X around μ.</p>
<div class="callout tip"><div class="callout-title">Interpretation</div>"Expected" does not mean "most likely" or even possible: you can never sell 2.1 radios in a week. It is the long-run average over many weeks.</div>
<p>Shortcut: \(\sigma_X^2 = \sum x^2 p(x) - \mu_X^2\). For the radios: \(\sum x^2p(x) = 0(0.03)+1(0.20)+4(0.50)+9(0.20)+16(0.05)+25(0.02) = 5.30\), so \(\sigma^2 = 5.30 - 2.1^2 = 5.30 - 4.41 = 0.89\) ✓.</p>
` },
    { id: 's-binom', title: '5.3 The binomial distribution', html: R`
<div class="callout def"><div class="callout-title">The binomial experiment</div>
<ol><li>The experiment consists of <strong>n identical trials</strong>.</li>
<li>Each trial results in either <strong>success</strong> or <strong>failure</strong>.</li>
<li>The probability of success <strong>p is constant</strong> from trial to trial (failure \(q = 1-p\)).</li>
<li>The trials are <strong>independent</strong>.</li></ol>
If x = total number of successes in the n trials, x is a <strong>binomial random variable</strong>.</div>
<h4>Building the formula</h4>
<p>40% of customers make a purchase (p = 0.4). What is the probability that exactly two of the next three customers buy? The outcomes with two S are SSF, SFS, FSS, each with probability \((0.4)^2(0.6)\) by independence. So \(P(x=2) = 3(0.4)^2(0.6) = 0.288\).</p>
<div class="callout def"><div class="callout-title">Binomial distribution</div>
\[p(x) = \frac{n!}{x!\,(n-x)!}\,p^x q^{n-x},\qquad x = 0, 1, \dots, n\]
The first factor \(\binom{n}{x} = \frac{n!}{x!(n-x)!}\) counts the <em>number of ways</em> to get x successes and n − x failures; the second, \(p^xq^{n-x}\), is the probability of <em>any one particular arrangement</em>. Here \(n! = n(n-1)\cdots1\), \(0! = 1\).</div>
<p><em>Example (purchases):</em> p = 0.4, probability that exactly 3 of the next 5 buy:
\[p(3) = \frac{5!}{3!\,2!}(0.4)^3(0.6)^2 = 10(0.064)(0.36) = 0.2304.\]</p>
<h4>Example 5.10: Incidence of nausea (Phe-Mycin)</h4>
<p>The company claims at most 10% of patients get nausea. Test n = 4 patients, p = 0.1, q = 0.9.</p>
<ul><li>Exactly 2: \(p(2) = \frac{4!}{2!2!}(0.1)^2(0.9)^2 = 6(0.01)(0.81) = 0.0486\) (matches Table 5.7, p = 0.10).</li>
<li>At least 3: \(P(x\ge3) = p(3) + p(4) = 4(0.1)^3(0.9) + (0.1)^4 = 0.0036 + 0.0001 = 0.0037\).</li></ul>
<div class="figure" data-chart="binomShapes"><figcaption>Binomial distributions with n = 10: p = 0.1 is right-skewed, p = 0.5 is symmetric, p = 0.9 is left-skewed. As n grows and p is near 0.5 the shape approaches the normal curve (Ch 6).</figcaption></div>
<div data-widget="binomial"></div>
<p><strong>Binomial tables</strong> list p(x) for given n and p (e.g., Table 5.7(a), n = 4, p = 0.10 gives P(x = 2) = 0.0486). To use: find the block for n, the column for p, and the row for x.</p>
` },
    { id: 's-binommv', title: '5.3 Mean and variance of a binomial; rare events', html: R`
\[\mu_X = np,\qquad \sigma_X^2 = npq,\qquad \sigma_X = \sqrt{npq}\]
<p><em>Example (TV manufacturer):</em> p = 0.95 of TVs pass inspection, n = 8: \(\mu = 8(0.95) = 7.6\), \(\sigma^2 = 8(0.95)(0.05) = 0.38\), \(\sigma = 0.6164\).</p>
<h4>Example: Pat Statsdud guesses on a quiz</h4>
<p>10 multiple-choice questions, 5 choices each, one correct: n = 10, p = 0.2. Conditions: correct/incorrect; fixed n = 10; answers independent; p = 0.2 constant ✓.</p>
<ul><li>No answer correct: \(p(0) = (0.8)^{10} = 0.1074\).</li>
<li>Two correct: \(p(2) = 45(0.2)^2(0.8)^8 = 0.3020\).</li>
<li>Fails (fewer than 5 correct): \(P(x\le4) = 0.1074 + 0.2684 + 0.3020 + 0.2013 + 0.0881 = 0.9672\).</li>
<li>Class mean and SD if everyone guesses: \(\mu = 10(0.2) = 2\), \(\sigma = \sqrt{10(0.2)(0.8)} = 1.26\).</li></ul>
<div class="figure" data-chart="patPmf"><figcaption>Distribution of Pat's score (n = 10, p = 0.2). Highlighted bars (x ≤ 4) give P(fail) = 0.9672.</figcaption></div>
<h4>Rare-event reasoning</h4>
<p>Suppose at least 3 of the 4 tested patients actually experienced nausea. If p = 0.1 were true, this would happen with probability only 0.0037 (37 in 10,000) — very unlikely, yet it occurred. This is <strong>very strong evidence that p is not 0.1</strong>; in fact p is greater than 0.1, so the company's claim is doubtful. This logic is the basis of hypothesis testing.</p>
` },
    { id: 's-pois', title: '5.4 The Poisson distribution', html: R`
<p>Consider the number of times an event occurs over an interval of time (or space), and assume:</p>
<ol class="steps"><li>The probability of an occurrence is the same for any intervals of equal length.</li>
<li>Occurrences in non-overlapping intervals are independent.</li></ol>
<p>Then x = number of occurrences in an interval is a <strong>Poisson random variable</strong>:
\[p(x) = \frac{e^{-\mu}\mu^x}{x!},\qquad x = 0, 1, 2, \dots\]
where μ is the mean number of occurrences in the interval and \(e = 2.71828\).</p>
\[\mu_X = \mu,\qquad \sigma_X^2 = \mu,\qquad \sigma_X = \sqrt{\mu}\]
<p><em>Example (air-traffic control errors):</em> errors occur at 20.8 per year, i.e. \(\mu = 20.8/52 = 0.4\) per week.</p>
<ul><li>\(P(x = 0) = e^{-0.4} = 0.6703\).</li>
<li>\(P(x = 1) = e^{-0.4}(0.4) = 0.2681\).</li>
<li>\(P(x \ge 2) = 1 - 0.6703 - 0.2681 = 0.0616\).</li>
<li>\(\sigma = \sqrt{0.4} = 0.6325\).</li></ul>
<div class="figure" data-chart="poisShapes"><figcaption>Poisson distributions with μ = 0.4, 2 and 5. Small μ: strongly right-skewed; as μ grows the distribution becomes more symmetric.</figcaption></div>
<p>A Poisson table (Table 5.5) gives p(x) for values of μ — find the column for μ and the row for x.</p>
` }
  ],
  charts: {
    radiosPmf: function () { return Charts.pmf({ xs: DATA.radios.x, ps: DATA.radios.p, xLabel: 'Radios sold per week (x)', meanLine: 2.1, dp: 2 }); },
    binomShapes: function () { var xs = []; for (var i = 0; i <= 10; i++) xs.push(i); return '<div class="mini-grid">' + [0.1, 0.5, 0.9].map(function (p) { return Charts.pmf({ xs: xs, ps: xs.map(function (x) { return M.binom(x, 10, p); }), w: 320, h: 220, title: 'n = 10, p = ' + p, showValues: false, ymax: 0.42 }); }).join('') + '</div>'; },
    patPmf: function () { var xs = []; for (var i = 0; i <= 10; i++) xs.push(i); return Charts.pmf({ xs: xs, ps: xs.map(function (x) { return M.binom(x, 10, 0.2); }), highlight: function (x) { return x <= 4; }, xLabel: 'Number correct (x)' }); },
    poisShapes: function () { var xs = []; for (var i = 0; i <= 10; i++) xs.push(i); return '<div class="mini-grid">' + [0.4, 2, 5].map(function (m) { return Charts.pmf({ xs: xs, ps: xs.map(function (x) { return M.poisson(x, m); }), w: 320, h: 220, title: 'μ = ' + m, showValues: false, ymax: 0.72 }); }).join('') + '</div>'; }
  },
  tables: {
    radios: function () { var f = [3, 20, 50, 20, 5, 2]; return Charts.table(['Radios x', 'Frequency f(x)', 'Relative frequency', 'p(x)'], f.map(function (v, i) { return [i, v, v + '/100', (v / 100).toFixed(2)]; }).concat([{ cls: 'total', cells: ['Total', 100, '1.00', '1.00'] }])); },
    radiosEV: function () { var p = DATA.radios.p; return Charts.table(['x', 'p(x)', 'x·p(x)', '(x − 2.1)²·p(x)'], p.map(function (v, x) { return [x, v.toFixed(2), (x * v).toFixed(2), ((x - 2.1) * (x - 2.1) * v).toFixed(4)]; }).concat([{ cls: 'total', cells: ['Σ', '1.00', 'μ = 2.10', 'σ² = 0.8900'] }])); }
  },
  formulas: [
    { id: 'f5-prop', name: 'Properties of a discrete distribution', tex: R`p(x)\ge 0,\qquad \sum_{\text{all }x} p(x) = 1`, symbols: [['p(x)', 'probability that X = x']], when: 'Checking whether a table is a valid probability distribution.', example: R`0.03 + 0.20 + 0.50 + 0.20 + 0.05 + 0.02 = 1.`},
    { id: 'f5-ev', name: 'Expected value (mean) of a discrete RV', tex: R`\mu_X = \sum_{\text{all }x} x\,p(x)`, symbols: [['μ_X', 'long-run average value of X']], when: 'Average outcome, expected profit/sales.', example: R`Radios: \(\mu = 2.1\).` },
    { id: 'f5-var', name: 'Variance and SD of a discrete RV', tex: R`\sigma_X^2 = \sum (x-\mu_X)^2 p(x) = \sum x^2p(x) - \mu_X^2,\qquad \sigma_X=\sqrt{\sigma_X^2}`, symbols: [['σ²_X', 'variance'], ['σ_X', 'standard deviation']], when: 'Spread (risk) of a random variable.', example: R`Radios: \(\sigma^2 = 0.89\), \(\sigma = 0.9434\).` },
    { id: 'f5-binom', name: 'Binomial probability', tex: R`p(x) = \frac{n!}{x!(n-x)!}p^xq^{n-x}`, symbols: [['n', 'number of trials'], ['x', 'number of successes'], ['p', 'probability of success'], ['q', '1 − p']], when: 'n independent identical success/failure trials with constant p.', example: R`\(n=4, p=0.1\): \(p(2) = 6(0.01)(0.81) = 0.0486\).` },
    { id: 'f5-binmv', name: 'Binomial mean and variance', tex: R`\mu = np,\qquad \sigma^2 = npq,\qquad \sigma = \sqrt{npq}`, symbols: [['np', 'expected number of successes']], when: 'Average and spread of binomial counts; normal approximation (Ch 6).', example: R`Pat: \(\mu = 2\), \(\sigma = \sqrt{1.6} = 1.26\).` },
    { id: 'f5-pois', name: 'Poisson probability', tex: R`p(x) = \frac{e^{-\mu}\mu^x}{x!}`, symbols: [['μ', 'mean number of occurrences per interval'], ['e', '2.71828']], when: 'Counting occurrences in a time/space interval at a constant rate.', example: R`\(\mu = 0.4\): \(p(0) = e^{-0.4} = 0.6703\).` },
    { id: 'f5-poismv', name: 'Poisson mean and variance', tex: R`\mu_X = \mu,\qquad \sigma_X^2 = \mu,\qquad \sigma_X = \sqrt{\mu}`, symbols: [['μ', 'Poisson mean']], when: 'Spread of a Poisson count.', example: R`\(\mu = 0.4\): \(\sigma = 0.6325\).` },
    { id: 'f5-fact', name: 'Factorial', tex: R`n! = n(n-1)(n-2)\cdots1,\quad 0! = 1`, symbols: [['n!', 'defined for non-negative integers only']], when: 'Binomial coefficients and Poisson denominators.', example: R`\(5! = 120\).` }
  ],
  examples: [
    { title: 'Expected value of a game', topic: 'ch5.ev', problem: 'A game pays $10 with probability 0.2 and you lose $3 with probability 0.8. Find the expected gain and the standard deviation.', given: ['x = 10, p = 0.2', 'x = −3, p = 0.8'], formula: R`\mu = \sum xp(x),\ \sigma^2 = \sum x^2p(x) - \mu^2`, steps: [R`\(\mu = 10(0.2) + (-3)(0.8) = 2 - 2.4 = -0.40\).`, R`\(\sum x^2p(x) = 100(0.2) + 9(0.8) = 20 + 7.2 = 27.2\).`, R`\(\sigma^2 = 27.2 - 0.16 = 27.04\), \(\sigma = 5.2\).`], answer: 'Expected gain −$0.40 per play; σ = $5.20', why: 'On average you lose 40 cents per play in the long run, even though a single play is either +10 or −3.' },
    { title: 'Binomial: exactly and at least', topic: 'ch5.binom', problem: 'P(purchase) = 0.4 for each of 5 customers (independent). Find P(exactly 3) and P(at least 1).', given: ['n = 5', 'p = 0.4, q = 0.6'], formula: R`p(x) = \binom{n}{x}p^xq^{n-x}`, steps: [R`\(p(3) = \binom{5}{3}(0.4)^3(0.6)^2 = 10(0.064)(0.36) = 0.2304\).`, R`\(p(0) = (0.6)^5 = 0.07776\).`, R`\(P(x\ge1) = 1 - 0.07776 = 0.92224\).`], answer: '0.2304 and 0.9222', why: 'Check the binomial conditions; use the complement for "at least one".' },
    { title: 'Binomial cumulative probability (Pat)', topic: 'ch5.binom', problem: 'n = 10, p = 0.2. Verify P(x = 1) = 0.2684 and P(x = 4) = 0.0881.', given: ['n = 10', 'p = 0.2'], formula: R`p(x) = \binom{n}{x}p^xq^{n-x}`, steps: [R`\(p(1) = 10(0.2)(0.8)^9 = 10(0.2)(0.134218) = 0.2684\).`, R`\(p(4) = \binom{10}{4}(0.2)^4(0.8)^6 = 210(0.0016)(0.262144) = 0.0881\).`], answer: '0.2684 and 0.0881', why: 'These are two terms of P(x ≤ 4) = 0.9672.' },
    { title: 'Poisson arrivals', topic: 'ch5.pois', problem: 'Calls arrive at a help desk at an average of 3 per 10 minutes. Find P(exactly 2 calls in 10 minutes) and P(at most 1).', given: ['μ = 3'], formula: R`p(x) = \frac{e^{-\mu}\mu^x}{x!}`, steps: [R`\(e^{-3} = 0.049787\).`, R`\(p(2) = 0.049787\times 9/2 = 0.2240\).`, R`\(p(0) = 0.0498\), \(p(1) = 0.049787\times3 = 0.1494\); \(P(x\le1) = 0.1991\).`], answer: '0.2240 and 0.1991', why: 'Arrivals in non-overlapping intervals are independent with a constant rate → Poisson.' }
  ],
  mistakes: [
    { m: 'Using the binomial when trials are not independent or p changes (e.g., sampling without replacement from a small population).', fix: 'Check all four conditions before using the binomial formula.' },
    { m: 'Forgetting the combination factor C(n, x).', fix: 'P(one arrangement) × number of arrangements: 0.4²·0.6 is for SSF only; multiply by 3.' },
    { m: 'Computing "at least 3" as p(3) only.', fix: '"At least 3" = p(3) + p(4) + … + p(n); "fewer than 5" = p(0) + … + p(4).' },
    { m: 'Using σ = npq instead of √(npq).', fix: 'npq is the VARIANCE; take the square root for σ.' },
    { m: 'Thinking the expected value must be a possible value.', fix: 'E(X) = 2.1 radios is a long-run average.' },
    { m: 'For Poisson, using a μ for the wrong interval length.', fix: 'Rescale μ to the interval asked: 20.8 per year → 0.4 per week.' }
  ],
  summary: {
    concepts: ['Random variable; discrete vs continuous', 'Probability distribution: p(x) ≥ 0, Σp(x) = 1', 'μ = Σx p(x), σ² = Σ(x − μ)²p(x)', 'Binomial: four conditions, formula, tables, mean/variance', 'Rare-event reasoning against a claimed p', 'Poisson: occurrences in an interval; mean = variance'],
    definitions: [['Random variable', 'Numerical value determined by the outcome of an experiment'], ['Expected value', 'Long-run average of X'], ['Binomial RV', 'Number of successes in n independent trials with constant p'], ['Poisson RV', 'Number of occurrences in an interval with constant rate']],
    formulas: [R`\mu=\sum xp(x)`, R`\sigma^2=\sum(x-\mu)^2p(x)`, R`p(x)=\frac{n!}{x!(n-x)!}p^xq^{n-x}`, R`\mu=np,\ \sigma=\sqrt{npq}`, R`p(x)=\frac{e^{-\mu}\mu^x}{x!}`],
    remember: ['Radios: μ = 2.1, σ² = 0.89', 'Phe-Mycin n = 4, p = 0.1: p(2) = 0.0486, P(x ≥ 3) = 0.0037', 'Pat: P(x ≤ 4) = 0.9672, μ = 2, σ = 1.26'],
    tips: ['Write "Let x = number of …; n = …, p = …" before calculating — it earns method marks', 'Translate words: "at least", "at most", "fewer than", "more than" into inequalities carefully']
  },
  quiz: [
    { t: 'mcq', topic: 'ch5.rv', q: 'Which random variable is discrete?', o: ['Time to complete an exam', 'Number of customers arriving in an hour', 'Weight of a package', 'Interest rate on a loan'], a: 1, exp: 'A count of customers can be listed 0, 1, 2, …; the others can take any value in an interval (continuous).' },
    { t: 'tf', topic: 'ch5.dist', q: 'The table x: 0, 1, 2 with p(x): 0.3, 0.5, 0.3 is a valid probability distribution.', a: false, exp: 'The probabilities sum to 1.1, not 1.' },
    { t: 'num', topic: 'ch5.dist', q: 'Radios: p(0)=0.03, p(1)=0.20, p(2)=0.50, p(3)=0.20, p(4)=0.05, p(5)=0.02. Find P(x ≥ 3).', a: 0.27, tol: 0.001, exp: '0.20 + 0.05 + 0.02 = 0.27.' },
    { t: 'num', topic: 'ch5.ev', q: 'x: 1, 2, 3 with p(x): 0.2, 0.5, 0.3. Find E(X).', a: 2.1, tol: 0.001, exp: '1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1.' },
    { t: 'num', topic: 'ch5.ev', q: 'Same distribution (x: 1, 2, 3; p: 0.2, 0.5, 0.3; μ = 2.1). Find the variance σ².', a: 0.49, tol: 0.001, exp: 'Σx²p = 0.2 + 2.0 + 2.7 = 4.9; σ² = 4.9 − 2.1² = 4.9 − 4.41 = 0.49.' },
    { t: 'mcq', topic: 'ch5.binom', q: 'Which is NOT a condition of a binomial experiment?', o: ['n identical trials', 'Each trial is success or failure', 'Probability of success changes each trial', 'Trials are independent'], a: 2, exp: 'p must be CONSTANT from trial to trial.' },
    { t: 'num', topic: 'ch5.binom', q: 'n = 4, p = 0.1. Find P(x = 2). (4 decimals)', a: 0.0486, tol: 0.0002, exp: 'C(4,2)(0.1)²(0.9)² = 6(0.01)(0.81) = 0.0486.' },
    { t: 'num', topic: 'ch5.binom', q: 'n = 5, p = 0.4. Find P(x = 3). (4 decimals)', a: 0.2304, tol: 0.0002, exp: '10 × 0.064 × 0.36 = 0.2304.' },
    { t: 'num', topic: 'ch5.binom', q: 'n = 10, p = 0.2. Find P(x = 0). (4 decimals)', a: 0.1074, tol: 0.0002, exp: '0.8^10 = 0.1074.' },
    { t: 'num', topic: 'ch5.binommv', q: 'Binomial with n = 8 and p = 0.95. Find the mean μ.', a: 7.6, tol: 0.001, exp: 'μ = np = 8 × 0.95 = 7.6.' },
    { t: 'num', topic: 'ch5.binommv', q: 'Binomial with n = 10 and p = 0.2. Find σ (2 decimals).', a: 1.26, tol: 0.01, exp: 'σ = √(10 × 0.2 × 0.8) = √1.6 = 1.26.' },
    { t: 'mcq', topic: 'ch5.binommv', q: 'A company claims at most 10% of patients get nausea. In a test of 4 patients, 3 get nausea (P(x ≥ 3 | p = 0.1) = 0.0037). The best conclusion is:', o: ['The claim is confirmed', 'The result is very unlikely if p = 0.1, so there is strong evidence p > 0.1', 'The sample proves p = 0.75 exactly', 'Nothing can be concluded from probability'], a: 1, exp: 'Rare-event reasoning: an outcome this unlikely under the claim is strong evidence against the claim.' },
    { t: 'num', topic: 'ch5.pois', q: 'Poisson with μ = 0.4. Find P(x = 0). (4 decimals)', a: 0.6703, tol: 0.0003, exp: 'e^(−0.4) = 0.6703.' },
    { t: 'num', topic: 'ch5.pois', q: 'Poisson with μ = 2. Find P(x = 2). (4 decimals)', a: 0.2707, tol: 0.0003, exp: 'e^(−2) 2²/2! = 0.135335 × 2 = 0.2707.' },
    { t: 'tf', topic: 'ch5.pois', q: 'For a Poisson random variable the mean and the variance are equal.', a: true, exp: 'μ_X = σ²_X = μ.' },
    { t: 'mcq', topic: 'ch5.binom', cat: 'chart', q: 'This binomial distribution has n = 10. Which value of p is most likely?', chart: function () { var xs = []; for (var i = 0; i <= 10; i++) xs.push(i); return Charts.pmf({ xs: xs, ps: xs.map(function (x) { return M.binom(x, 10, 0.8); }), showValues: false }); }, o: ['p = 0.2', 'p = 0.5', 'p = 0.8', 'p = 1.0'], a: 2, exp: 'The distribution peaks at x = 8 and is left-skewed, consistent with mean np = 8, i.e. p = 0.8.' },
    { t: 'fill', topic: 'ch5.ev', q: 'The long-run average value of a random variable is called its ______ value.', a: ['expected'], exp: 'μ_X = E(X), the expected value.' }
  ],
  exercises: [
    { id: 'e5-1', topic: 'ch5.dist', level: 1, q: 'Radios: probability that fewer than 2 radios are sold in a week?', a: 0.23, tol: 0.001, hint: 'p(0) + p(1).', sol: R`\(0.03 + 0.20 = 0.23\).` },
    { id: 'e5-2', topic: 'ch5.ev', level: 2, q: 'Radios: compute σ_X (4 decimals) given σ² = 0.89.', a: 0.9434, tol: 0.0005, hint: 'Square root.', sol: R`\(\sqrt{0.89} = 0.9434\).` },
    { id: 'e5-3', topic: 'ch5.ev', level: 2, q: 'x: 0, 1, 2, 3 with p: 0.1, 0.3, 0.4, 0.2. Find E(X).', a: 1.7, tol: 0.001, hint: 'Σ x·p(x).', sol: R`\(0 + 0.3 + 0.8 + 0.6 = 1.7\).` },
    { id: 'e5-4', topic: 'ch5.ev', level: 3, q: 'Same distribution (x: 0–3, p: 0.1, 0.3, 0.4, 0.2). Find σ² (2 decimals).', a: 0.81, tol: 0.005, hint: 'Σx²p(x) − μ².', sol: R`\(\sum x^2p = 0 + 0.3 + 1.6 + 1.8 = 3.7\); \(3.7 - 1.7^2 = 3.7 - 2.89 = 0.81\).` },
    { id: 'e5-5', topic: 'ch5.binom', level: 2, q: 'n = 6, p = 0.5. P(x = 3)? (4 decimals)', a: 0.3125, tol: 0.0003, hint: 'C(6,3) = 20.', sol: R`\(20(0.5)^6 = 20/64 = 0.3125\).` },
    { id: 'e5-6', topic: 'ch5.binom', level: 3, q: 'Phe-Mycin: n = 4, p = 0.1. P(x ≥ 3)? (4 decimals)', a: 0.0037, tol: 0.0002, hint: 'p(3) + p(4).', sol: R`\(4(0.001)(0.9) + 0.0001 = 0.0036 + 0.0001 = 0.0037\).` },
    { id: 'e5-7', topic: 'ch5.binom', level: 3, q: 'Pat (n = 10, p = 0.2): probability of passing, i.e. at least 5 correct? (4 decimals)', a: 0.0328, tol: 0.0003, hint: 'Complement of P(x ≤ 4) = 0.9672.', sol: R`\(1 - 0.9672 = 0.0328\).` },
    { id: 'e5-8', topic: 'ch5.binommv', level: 2, q: 'TV example n = 8, p = 0.95: σ (4 decimals).', a: 0.6164, tol: 0.0005, hint: '√(npq).', sol: R`\(\sqrt{8(0.95)(0.05)} = \sqrt{0.38} = 0.6164\).` },
    { id: 'e5-9', topic: 'ch5.binom', level: 4, q: 'Exam-style: 20% of items are defective. In a random sample of 6 items, find P(at most 1 defective). (4 decimals)', a: 0.6554, tol: 0.0004, hint: 'p(0) + p(1) with n = 6, p = 0.2.', sol: R`\(p(0) = 0.8^6 = 0.262144\); \(p(1) = 6(0.2)(0.8)^5 = 0.393216\). Sum = 0.6554.` },
    { id: 'e5-10', topic: 'ch5.pois', level: 2, q: 'ATC errors μ = 0.4 per week: P(x = 1)? (4 decimals)', a: 0.2681, tol: 0.0003, hint: 'e^(−0.4)·0.4.', sol: R`\(0.6703\times0.4 = 0.2681\).` },
    { id: 'e5-11', topic: 'ch5.pois', level: 3, q: 'ATC errors μ = 0.4 per week: P(at least 2 errors)? (4 decimals)', a: 0.0616, tol: 0.0004, hint: '1 − p(0) − p(1).', sol: R`\(1 - 0.6703 - 0.2681 = 0.0616\).` },
    { id: 'e5-12', topic: 'ch5.pois', level: 4, q: 'Exam-style: a website gets 1.5 complaints per day on average (Poisson). P(more than 2 complaints in a day)? (4 decimals)', a: 0.1912, tol: 0.0005, hint: '1 − [p(0) + p(1) + p(2)].', sol: R`\(e^{-1.5} = 0.22313\). \(p(0) = 0.2231\), \(p(1) = 0.3347\), \(p(2) = 0.2510\). Sum 0.8088 → \(1 - 0.8088 = 0.1912\).` }
  ],
  flashcards: [
    ['Random variable', 'A variable whose numerical value is determined by the outcome of an experiment.'],
    ['Discrete vs continuous RV', 'Discrete: countable values. Continuous: any value in an interval.'],
    ['Valid discrete distribution', 'p(x) ≥ 0 for all x and Σp(x) = 1.'],
    ['Expected value', 'μ = Σ x p(x): long-run average.'],
    ['Variance of discrete RV', 'σ² = Σ(x − μ)²p(x) = Σx²p(x) − μ².'],
    ['Four binomial conditions', 'n identical trials; success/failure; constant p; independent trials.'],
    ['Binomial formula', 'p(x) = n!/[x!(n−x)!] · p^x · q^(n−x).'],
    ['Binomial mean & SD', 'μ = np, σ = √(npq).'],
    ['Phe-Mycin p(2)', 'n = 4, p = 0.1: 0.0486.'],
    ['Rare-event reasoning', 'If an observed result is very unlikely under a claim, it is strong evidence against the claim.'],
    ['Poisson conditions', 'Same probability for equal-length intervals; independence across non-overlapping intervals.'],
    ['Poisson formula', 'p(x) = e^(−μ) μ^x / x!.'],
    ['Poisson mean & variance', 'Both equal μ.'],
    ['0! = ?', '1']
  ]
});
