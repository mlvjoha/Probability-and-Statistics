STAT.addChapter({
  id: 'ch1', num: 1, title: 'An Introduction to Statistics', short: 'Populations & Samples', est: 60,
  source: 'Chapter1.pptx (Sections 1.1–1.5)',
  blurb: 'Data, variables, populations vs samples, random sampling, scales of measurement, sampling designs and types of studies.',
  topics: [
    { id: 'ch1.data', name: 'Data, elements and variables', section: 's-data' },
    { id: 'ch1.types', name: 'Quantitative vs qualitative; cross-sectional vs time series', section: 's-types' },
    { id: 'ch1.popsamp', name: 'Population, sample, census, descriptive vs inferential', section: 's-pop' },
    { id: 'ch1.random', name: 'Random sampling, with/without replacement, systematic', section: 's-random' },
    { id: 'ch1.process', name: 'Processes and statistical control (runs plot)', section: 's-process' },
    { id: 'ch1.scales', name: 'Nominative, ordinal, interval, ratio scales', section: 's-scales' },
    { id: 'ch1.designs', name: 'Sampling designs and types of studies', section: 's-designs' }
  ],
  intro: {
    about: R`Chapter 1 gives you the vocabulary of statistics: what a variable is, which kind of variable you have, and the difference between a <strong>population</strong> and a <strong>sample</strong>. It then explains how to select a <strong>random sample</strong> so that the sample can be trusted to represent the population.`,
    why: R`Every method later in the course depends on two questions answered here: <em>What type of data do I have?</em> (it decides the graph and formula) and <em>Was the sample random?</em> (it decides whether inference is valid).`,
    learn: ['Define data set, element, variable, measurement', 'Classify variables: quantitative/qualitative, nominative/ordinal/interval/ratio', 'Distinguish population, sample, census, parameter-style questions', 'Explain descriptive statistics vs statistical inference', 'Select random and systematic samples; with vs without replacement', 'Recognise a process "in statistical control" from a runs plot', 'Describe stratified, cluster and systematic sampling; experimental vs observational studies'],
    real: ['Estimating cell-phone costs from a sample of 100 employees', 'Rating a new bottle design with 60 shoppers (mall intercept)', 'Checking a car model’s mileage for a tax credit with 50 cars', 'Monitoring coffee temperature at a restaurant every half hour'],
    prereq: ['Chapter 0 (what statistics is)']
  },
  sections: [
    { id: 's-data', title: '1.1 Data, elements and variables', html: R`
<div class="callout def"><div class="callout-title">Key definitions</div>
<ul><li><strong>Data</strong>: facts and figures from which conclusions can be drawn.</li>
<li><strong>Data set</strong>: the data collected for a particular study.</li>
<li><strong>Elements</strong>: the people, objects, events or other entries we collect data about.</li>
<li><strong>Variable</strong>: any characteristic of an element.</li>
<li><strong>Measurement</strong>: a way to assign a value of a variable to an element.</li></ul></div>
<p><em>Example (slides):</em> a bank measures the time for a credit-card holder's bill to be paid, to the nearest day. The <strong>element</strong> is the card holder (or the bill), the <strong>variable</strong> is "payment time", and the <strong>measurement</strong> is the number of days recorded, e.g. 18.</p>
<p>Think of a spreadsheet: each <em>row</em> is an element, each <em>column</em> is a variable, each <em>cell</em> is a measurement.</p>
` },
    { id: 's-types', title: '1.1 Types of variables and data', html: R`
<div class="two-col">
<div class="callout"><div class="callout-title">Quantitative variable</div>Measurements are <strong>numbers</strong> that represent quantities — "how much" or "how many". Examples: annual starting salary, age, number of children.</div>
<div class="callout"><div class="callout-title">Qualitative (categorical) variable</div>Measurements fall into <strong>categories</strong>. Examples: gender, make of an automobile, whether a purchaser is satisfied.</div></div>
<p>Qualitative variables come in two kinds:</p>
<ul><li><strong>Nominative</strong> — unranked categories (gender, car colour). There is no natural order.</li>
<li><strong>Ordinal</strong> — rank-ordered categories; ranks are relative to each other (low (1), moderate (2), high (3) risk; teaching effectiveness).</li></ul>
<p>Quantitative variables can be <strong>discrete</strong> (countable values such as number of children) or <strong>continuous</strong> (any value in an interval, such as time or mileage) — this distinction becomes central in Chapters 5 and 6.</p>
<h4>Cross-sectional vs time series data</h4>
<ul><li><strong>Cross-sectional data</strong>: collected at (approximately) the <em>same point in time</em> — e.g., salaries of this year's graduates.</li>
<li><strong>Time series data</strong>: collected over <em>different time periods</em> — e.g., monthly sales, yearly unemployment rates, coffee temperature every half hour.</li></ul>
<div class="figure" data-chart="timeseries"><figcaption>A time series: unemployment rate (%) by year, 1991–2000 (data from the Chapter 13 slides). The horizontal axis is time.</figcaption></div>
` },
    { id: 's-pop', title: '1.1 Populations, samples and inference', html: R`
<div class="callout def"><div class="callout-title">Definitions</div>
<ul><li><strong>Population</strong>: the set of <em>all</em> elements about which we wish to draw conclusions.</li>
<li><strong>Census</strong>: an examination of the entire population of measurements.</li>
<li><strong>Sample</strong>: a selected subset of the units of a population.</li>
<li><strong>Population of measurements</strong>: the value of the variable for every population unit (sometimes called observations).</li>
<li><strong>Sample of measurements</strong>: the measured values for the sampled units.</li></ul></div>
<div class="figure" data-chart="popSample"><figcaption>A sample is a subset of the population. We measure the sample and use it to learn about the whole population.</figcaption></div>
<p>Examples of populations from the slides: all of last year's Dartmouth MBA graduates; all Lincoln Town Cars produced last year; all accounts-receivable invoices of Procter &amp; Gamble last year; all fires reported last month to the Tulsa fire department.</p>
<p><strong>Why sample?</strong> A census is usually too expensive, too time-consuming and too much effort for a large population. A university that graduated 8,742 students cannot easily survey them all, so it selects a sample and records their starting salaries.</p>
<div class="two-col">
<div class="callout tip"><div class="callout-title">Descriptive statistics</div>The science of <strong>describing</strong> the important aspects of a set of measurements (how much to expect, what is high or low, how much values differ).</div>
<div class="callout tip"><div class="callout-title">Statistical inference</div>The science of using a <strong>sample</strong> of measurements to make <strong>generalizations</strong> about the important aspects of a population.</div></div>
<p>If the population is small enough, a census lets us describe it exactly — no inference is needed. If it is too large, we sample and infer. The key requirement: <em>the information in the sample must accurately reflect the population</em>. That is why the sample must be random.</p>
` },
    { id: 's-random', title: '1.2 Selecting a random sample', html: R`
<div class="callout def"><div class="callout-title">Random sample</div>A sample selected so that (1) each population unit has the <strong>same chance</strong> of being selected as every other unit, and (2) each possible sample of the same size has the <strong>same chance</strong> of being selected.</div>
<p><strong>Procedure (slips of paper):</strong> to pick 2 people from 15, number them 1–15, write each number on a slip, mix thoroughly, draw two slips. In practice we use random-number tables or software (e.g., numbering 7,823 invoices 0001–7823 and using random numbers to choose 65).</p>
<div class="two-col">
<div class="callout"><div class="callout-title">Sampling without replacement</div>A sampled unit is withheld from being selected again. Guarantees different units, so each contributes new information. <strong>This is the usual and customary method.</strong></div>
<div class="callout"><div class="callout-title">Sampling with replacement</div>Each sampled unit is put back before the next pick, so it could be selected again — but a repeated unit adds no new information.</div></div>
<h4>Approximately random samples — systematic sampling</h4>
<p>Sometimes the population cannot be listed and numbered (e.g., customers entering a store). A <strong>systematic sample</strong> approximates a random sample: <em>randomly enter the population and then sample every \(k\)th unit</em>. If you want \(n\) units from a list of \(N\), use \(k \approx N/n\), pick a random start between 1 and \(k\), then take every \(k\)th unit.</p>
<h4>Three case studies (slides)</h4>
<ul><li><strong>Cell Phone Case</strong>: random sample of 100 employees on a 500-minute plan to estimate usage (many overages and underages).</li>
<li><strong>Marketing Research Case</strong>: 60 shoppers rate a new bottle design using the "mall intercept" method.</li>
<li><strong>Car Mileage Case</strong>: a sample of 50 cars to show a new model qualifies for a fuel-economy tax credit.</li></ul>
` },
    { id: 's-process', title: '1.2 Sampling a process; statistical control', html: R`
<p>A <strong>process</strong> is a sequence of operations that takes inputs (labour, raw materials, methods, machines) and turns them into outputs (products, services). Because a process keeps producing output over time, its "population" is all output in the past, present and <em>yet-to-occur future</em> — an <strong>infinite population</strong>. A <strong>finite population</strong> has limited size.</p>
<p>A process is <strong>in statistical control</strong> if it does not exhibit any unusual process variations. To check, we sample the process often enough and draw a <strong>runs plot</strong> — a graph of individual measurements over time.</p>
<div class="figure" data-chart="runs"><figcaption>Runs plot (illustrative values in the style of the Coffee Temperature Case, sampled every half hour 10 A.M.–9:30 P.M.). The points form a horizontal band around a constant level: the process is in statistical control.</figcaption></div>
<p><strong>How to read it:</strong> in-control means a fairly constant <em>level</em> (the horizontal line) and a fairly constant amount of <em>spread</em>; points are as far above the line as below it, forming a horizontal band. Trends, sudden shifts or growing spread would signal the process is out of control.</p>
` },
    { id: 's-scales', title: '1.3 Scales of measurement', html: R`
<p>Four scales, from least to most informative:</p>
<div data-table="scales"></div>
<p><strong>Interval</strong> variables have all characteristics of ordinal, are numerical, but have an <em>arbitrary zero</em>: zero does not mean "none of the quantity". You can compare values only by their <em>difference</em> (interval). <em>Example:</em> temperature — 0°F means "cold", not "no heat", and 60°F is <strong>not</strong> twice as warm as 30°F.</p>
<p><strong>Ratio</strong> variables have a <em>meaningful zero</em> (zero means "none"), so both differences and ratios make sense: $30 is $20 more than $10 and three times as much; $0 means no money. In business most quantitative variables are ratio: earnings, profit, loss, age, distance, height, weight.</p>
<div class="callout tip"><div class="callout-title">Quick test</div>Ask: <em>"Does zero mean nothing?"</em> Yes → ratio. No (but numbers are equally spaced) → interval. Not numbers but ordered → ordinal. No order → nominative.</div>
` },
    { id: 's-designs', title: '1.4–1.5 Survey sampling and data acquisition', html: R`
<p>Methods for obtaining a sample are called <strong>sampling designs</strong>; the sample is sometimes called a <strong>sample survey</strong>.</p>
<ul><li><strong>Stratified random sampling</strong>: divide the population into non-overlapping groups of similar units (<strong>strata</strong>), take a random sample from each stratum, and combine them. Useful when groups differ (e.g., sample freshmen, sophomores, juniors, seniors separately).</li>
<li><strong>(Multi-stage) cluster sampling</strong>: divide the population into clusters (e.g., city blocks), randomly select clusters, then sample units within them. Cheaper when units are geographically spread.</li>
<li><strong>Systematic sampling</strong>: every \(k\)th unit after a random start.</li></ul>
<h4>Where data come from</h4>
<ul><li><strong>Existing sources</strong>: internet, library, private data sources.</li>
<li><strong>Experimental and observational studies</strong>: data we collect ourselves.</li></ul>
<p>First define the <strong>response variable</strong> (variable of interest), then the <strong>factors / independent variables</strong> that may be related to it.</p>
<ul><li>If we <strong>manipulate (control)</strong> the independent variables → <strong>experimental study</strong> (e.g., aspirin vs placebo assigned by researchers).</li>
<li>If we cannot control them, only observe → <strong>observational study</strong> (e.g., horseshoe crabs, surveys).</li></ul>
` }
  ],
  charts: {
    timeseries: function () { return Charts.line({ xs: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000], ys: DATA.unemployment.y, xLabel: 'Year', yLabel: 'Unemployed (%)', xTicks: [1991, 1993, 1995, 1997, 1999], xFmt: String }); },
    popSample: function () {
      var b = '<rect x="20" y="20" width="600" height="200" rx="18" class="vbox"/><text x="40" y="48" class="tlabel" text-anchor="start">Population (N units)</text>';
      var r = M.rng(7); for (var i = 0; i < 90; i++) { var x = 50 + r() * 330, y = 70 + r() * 130; b += '<circle cx="' + x + '" cy="' + y + '" r="5" class="pdot"/>'; }
      b += '<ellipse cx="500" cy="130" rx="95" ry="70" class="vfill"/><text x="500" y="80" class="tlabel">Sample (n units)</text>';
      for (i = 0; i < 12; i++) { b += '<circle cx="' + (450 + (i % 4) * 32) + '" cy="' + (105 + Math.floor(i / 4) * 30) + '" r="6" class="sdot"/>'; }
      b += '<path d="M385,130 L400,130" class="branch" marker-end="url(#arr)"/>';
      return '<svg class="chart" viewBox="0 0 640 240" role="img" aria-label="population and sample">' + b + '</svg>';
    },
    runs: function () { var ys = [], xs = [], r = M.rng(3); for (var i = 0; i < 24; i++) { xs.push(i + 1); ys.push(M.round(160 + M.normRand(r) * 4.5, 0)); } return Charts.line({ xs: xs, ys: ys, hline: 160, xLabel: 'Time order (half-hour intervals)', yLabel: 'Temperature (°F)', ymin: 145, ymax: 175 }); }
  },
  tables: {
    scales: function () { return Charts.table(['Scale', 'Type', 'Order?', 'Equal intervals?', 'True zero?', 'Example'], [['Nominative', 'Qualitative', '✗', '✗', '✗', 'Gender, car colour'], ['Ordinal', 'Qualitative', '✓', '✗', '✗', 'Risk: low/moderate/high'], ['Interval', 'Quantitative', '✓', '✓', '✗ (arbitrary)', 'Temperature (°F)'], ['Ratio', 'Quantitative', '✓', '✓', '✓', 'Salary, weight, age']]); }
  },
  formulas: [
    { id: 'f1-sys', name: 'Systematic sampling interval', tex: R`k \approx \frac{N}{n}`, symbols: [['N', 'population size (number of units in the list)'], ['n', 'desired sample size'], ['k', 'sample every k-th unit after a random start between 1 and k']], when: 'When you need an approximately random sample from a long list or a stream of units.', example: R`From \(N = 1000\) invoices choose \(n = 50\): \(k = 20\). Random start 7 → units 7, 27, 47, …` },
    { id: 'f1-nsamples', name: 'Number of possible samples (without replacement)', tex: R`\binom{N}{n} = \frac{N!}{n!(N-n)!}`, symbols: [['N', 'population size'], ['n', 'sample size']], when: 'To count how many different random samples are possible; each is equally likely in a random sample.', example: R`Choosing 2 people from 15: \(\binom{15}{2} = 105\) possible samples.` }
  ],
  examples: [
    { title: 'Classify the variables', topic: 'ch1.types', problem: 'For each variable state quantitative/qualitative and the scale: (a) car colour, (b) customer satisfaction (very dissatisfied … very satisfied), (c) temperature in °C, (d) annual salary.', given: ['Four variables'], formula: R`\text{Zero = nothing? → ratio; equal spacing but arbitrary zero → interval}`, steps: ['(a) Car colour: categories without order → qualitative, <strong>nominative</strong>.', '(b) Satisfaction: ordered categories → qualitative, <strong>ordinal</strong>.', '(c) Temperature: numbers with equal spacing, 0°C does not mean "no temperature" → quantitative, <strong>interval</strong>.', '(d) Salary: $0 means no money; $60k is twice $30k → quantitative, <strong>ratio</strong>.'], answer: 'Nominative, ordinal, interval, ratio.', why: 'The scale is determined by whether order, equal intervals and a true zero exist.' },
    { title: 'Selecting a systematic sample', topic: 'ch1.random', problem: 'A store wants a sample of 40 receipts from the 2,000 receipts of one day.', given: ['N = 2000', 'n = 40'], formula: R`k = N/n`, steps: [R`\(k = 2000/40 = 50\).`, 'Choose a random starting number between 1 and 50, say 23.', 'Sample receipts 23, 73, 123, 173, …, 1973 (40 receipts).'], answer: 'Take every 50th receipt starting from a random start (e.g., 23).', why: 'The random start gives every receipt the same chance of selection, so the systematic sample approximates a random sample.' },
    { title: 'How many random samples are possible?', topic: 'ch1.random', problem: 'How many different samples of 2 people can be drawn without replacement from 15 people? What is the probability of any particular pair?', given: ['N = 15', 'n = 2'], formula: R`\binom{N}{n}`, steps: [R`\(\binom{15}{2} = \frac{15\times14}{2} = 105\).`, R`In a random sample each of these is equally likely: \(P = 1/105 \approx 0.0095\).`], answer: '105 possible samples; each has probability 1/105.', why: 'Definition of random sample: every possible sample of the same size has the same chance.' }
  ],
  mistakes: [
    { m: 'Calling any numeric code quantitative (e.g., risk level 1, 2, 3).', fix: 'Codes for categories are still qualitative (ordinal). Ask whether the number measures "how much".' },
    { m: 'Saying 60°F is twice as hot as 30°F.', fix: 'Temperature is interval: zero is arbitrary, so ratios are meaningless.' },
    { m: 'Confusing population and sample.', fix: 'Population = everything you want to conclude about; sample = the subset you actually measured.' },
    { m: 'Believing a large sample is automatically good.', fix: 'A large non-random sample can be badly biased. Randomness, not size alone, makes a sample representative.' },
    { m: 'Mixing up stratified and cluster sampling.', fix: 'Stratified: sample from EVERY stratum. Cluster: randomly choose SOME clusters, then sample within them.' }
  ],
  summary: {
    concepts: ['Element → variable → measurement', 'Quantitative vs qualitative; nominative, ordinal, interval, ratio', 'Population vs sample; census', 'Descriptive statistics vs statistical inference', 'Random sample; with/without replacement; systematic sample', 'Processes, runs plots, statistical control', 'Stratified, cluster, systematic designs; experimental vs observational'],
    definitions: [['Variable', 'Any characteristic of an element'], ['Population', 'Set of all elements of interest'], ['Sample', 'Subset of the population'], ['Census', 'Examination of the entire population'], ['Random sample', 'Every unit and every same-size sample has the same chance'], ['Statistical inference', 'Using a sample to generalize about a population']],
    formulas: [R`k \approx N/n`, R`\binom{N}{n}=\frac{N!}{n!(N-n)!}`],
    remember: ['Sampling without replacement is the usual method', 'Interval: arbitrary zero; ratio: true zero', 'A process population is infinite (includes future output)'],
    tips: ['Classification questions are easy marks — practise the "does zero mean nothing?" test', 'Be able to explain WHY random sampling is needed']
  },
  quiz: [
    { t: 'mcq', topic: 'ch1.types', q: 'A person’s gender is an example of which kind of variable?', o: ['Quantitative, ratio', 'Qualitative, nominative', 'Qualitative, ordinal', 'Quantitative, interval'], a: 1, exp: 'Gender categories have no natural order, so it is qualitative and nominative. Ordinal would require a ranking.' },
    { t: 'mcq', topic: 'ch1.scales', q: 'Temperature measured in degrees Fahrenheit is measured on which scale?', o: ['Nominative', 'Ordinal', 'Interval', 'Ratio'], a: 2, exp: 'Equal spacing but 0°F is arbitrary (not "no heat"), so ratios are meaningless — interval scale.' },
    { t: 'tf', topic: 'ch1.scales', q: 'For a ratio variable, zero means "none" of the quantity.', a: true, exp: 'A meaningful zero is what distinguishes ratio from interval.' },
    { t: 'mcq', topic: 'ch1.popsamp', q: 'An examination of the entire population of measurements is called a:', o: ['Sample', 'Census', 'Statistic', 'Survey design'], a: 1, exp: 'A census measures every unit of the population.' },
    { t: 'mcq', topic: 'ch1.popsamp', q: 'Using the starting salaries of 100 sampled graduates to estimate the average salary of all 8,742 graduates is an example of:', o: ['Descriptive statistics', 'Statistical inference', 'A census', 'A time series'], a: 1, exp: 'Generalizing from a sample to a population is statistical inference.' },
    { t: 'tf', topic: 'ch1.random', q: 'Sampling with replacement is the usual and customary sampling method.', a: false, exp: 'Sampling WITHOUT replacement is customary, because each unit then contributes new information.' },
    { t: 'mcq', topic: 'ch1.random', q: 'A random sample is one in which:', o: ['Only volunteers are included', 'Each unit and each possible sample of the same size have the same chance of selection', 'The researcher chooses typical units', 'Units are chosen in alphabetical order'], a: 1, exp: 'Both conditions in the definition must hold. Volunteers and "typical" choices are not random and can be biased.' },
    { t: 'num', topic: 'ch1.random', q: 'How many different samples of size 3 can be drawn without replacement from a population of 10 units?', a: 120, tol: 0, exp: 'C(10,3) = 10·9·8/(3·2·1) = 120.' },
    { t: 'num', topic: 'ch1.random', q: 'For a systematic sample of n = 25 from a list of N = 500, every k-th unit is taken. What is k?', a: 20, tol: 0, exp: 'k = N/n = 500/25 = 20.' },
    { t: 'mcq', topic: 'ch1.types', q: 'Monthly sales of a company recorded from 2015 to 2024 are:', o: ['Cross-sectional data', 'Time series data', 'Nominative data', 'A census'], a: 1, exp: 'Data collected over different time periods are time series.' },
    { t: 'mcq', topic: 'ch1.process', cat: 'chart', q: 'This runs plot shows a process measurement over time. What should you conclude?', chart: function () { var ys = [], xs = []; for (var i = 0; i < 20; i++) { xs.push(i + 1); ys.push(50 + i * 1.2 + (i % 3 - 1) * 1.5); } return Charts.line({ xs: xs, ys: ys, xLabel: 'Time order', yLabel: 'Measurement' }); }, o: ['The process is in statistical control', 'The process is not in statistical control: the level is trending upward', 'The process has zero variation', 'A runs plot cannot show control'], a: 1, exp: 'In-control requires a constant level and spread (a horizontal band). Here the level rises steadily over time, an unusual variation.' },
    { t: 'mcq', topic: 'ch1.designs', q: 'Dividing a university’s students into year groups and randomly sampling from EACH year group is:', o: ['Cluster sampling', 'Stratified random sampling', 'Systematic sampling', 'Convenience sampling'], a: 1, exp: 'Non-overlapping groups of similar units (strata), with a random sample from every stratum = stratified sampling.' },
    { t: 'mcq', topic: 'ch1.designs', q: 'Researchers randomly assign patients to a new drug or a placebo. This is:', o: ['An observational study', 'An experimental study', 'A census', 'Systematic sampling'], a: 1, exp: 'The researchers control (manipulate) the independent variable (treatment), so it is experimental.' },
    { t: 'fill', topic: 'ch1.data', q: 'Any characteristic of an element is called a ______.', a: ['variable'], exp: 'Definition from Section 1.1.' },
    { t: 'tf', topic: 'ch1.process', q: 'The population generated by a process is finite because it only includes past output.', a: false, exp: 'A process population includes past, present and future output — it is infinite.' },
    { t: 'mcq', topic: 'ch1.scales', q: 'Which variable is measured on a ratio scale?', o: ['Shirt size S/M/L', 'Year of birth', 'Weight in kg', 'Postal code'], a: 2, exp: 'Weight has a true zero and ratios make sense. Year of birth has an arbitrary zero (interval); shirt size is ordinal; postal code is nominative.' }
  ],
  exercises: [
    { id: 'e1-1', topic: 'ch1.random', level: 1, q: 'How many different samples of size 2 can be selected without replacement from 6 stocks?', a: 15, tol: 0, hint: 'Use C(N, n).', sol: R`\(\binom62 = \frac{6\cdot5}{2} = 15\). (This is the Stock Return Case of Chapter 7.)` },
    { id: 'e1-2', topic: 'ch1.random', level: 1, q: 'Systematic sample: N = 7,823 invoices, n = 65. Compute k = N/n and round down to a whole number.', a: 120, tol: 0, hint: 'Divide and drop decimals.', sol: R`\(7823/65 = 120.35\) → \(k = 120\).` },
    { id: 'e1-3', topic: 'ch1.random', level: 2, q: 'Probability that a particular pair of people is the sample when 2 are chosen at random from 15? (4 decimals)', a: 0.0095, tol: 0.0002, hint: 'Every one of the C(15,2) samples is equally likely.', sol: R`\(1/\binom{15}{2} = 1/105 = 0.0095\).` },
    { id: 'e1-4', topic: 'ch1.random', level: 3, q: 'With replacement, how many ordered samples of size 2 can be drawn from 15 people?', a: 225, tol: 0, hint: 'Each draw has 15 possibilities.', sol: R`\(15 \times 15 = 225\). (Includes the same person twice, which adds no new information — one reason sampling without replacement is preferred.)` },
    { id: 'e1-5', topic: 'ch1.random', level: 2, q: 'In a random sample of 5 from 50 units, what is the probability that a specific unit is included? (decimal)', a: 0.1, tol: 0.001, hint: 'Each unit has the same chance: n/N.', sol: R`\(5/50 = 0.1\).` }
  ],
  flashcards: [
    ['Element vs variable vs measurement', 'Element = the unit (person, object); variable = a characteristic; measurement = the value assigned.'],
    ['Quantitative vs qualitative', 'Quantitative: numbers measuring how much/how many. Qualitative: categories.'],
    ['Nominative vs ordinal', 'Nominative: no order (colour). Ordinal: ordered categories (low/moderate/high).'],
    ['Interval vs ratio', 'Interval: arbitrary zero, only differences meaningful (°F). Ratio: true zero, ratios meaningful (salary).'],
    ['Cross-sectional vs time series', 'Same point in time vs over different time periods.'],
    ['Census', 'Examination of the entire population.'],
    ['Descriptive statistics', 'Describing the important aspects of a set of measurements.'],
    ['Statistical inference', 'Using a sample to make generalizations about a population.'],
    ['Random sample (2 conditions)', 'Every unit has the same chance AND every possible sample of the same size has the same chance.'],
    ['Why sample without replacement?', 'Guarantees different units, each contributing new information.'],
    ['Systematic sample', 'Random start, then every k-th unit (k ≈ N/n).'],
    ['Stratified vs cluster sampling', 'Stratified: random sample from every stratum. Cluster: randomly select whole clusters.'],
    ['In statistical control', 'No unusual variation: constant level and spread on a runs plot (horizontal band).'],
    ['Experimental vs observational study', 'Experimental: researcher controls independent variables. Observational: only observes.']
  ]
});
