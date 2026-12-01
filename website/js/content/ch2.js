STAT.addChapter({
  id: 'ch2', num: 2, title: 'Descriptive Statistics: Tabular and Graphical Methods', short: 'Tables & Graphs', est: 90,
  source: 'chapter2.pptx (Sections 2.1–2.7)',
  blurb: 'Frequency distributions, bar/pie/Pareto charts, histograms, polygons, ogives, dot plots, stem-and-leaf displays, contingency tables and scatter plots.',
  topics: [
    { id: 'ch2.qual', name: 'Frequency distributions of qualitative data; bar, pie, Pareto', section: 's-qual' },
    { id: 'ch2.freq', name: 'Constructing a frequency distribution (K, class length)', section: 's-freq' },
    { id: 'ch2.hist', name: 'Histograms, relative frequency, shapes and skewness', section: 's-hist' },
    { id: 'ch2.cum', name: 'Frequency polygons, cumulative distributions, ogives', section: 's-cum' },
    { id: 'ch2.stem', name: 'Dot plots and stem-and-leaf displays', section: 's-stem' },
    { id: 'ch2.cont', name: 'Contingency tables, row/column percentages', section: 's-cont' },
    { id: 'ch2.scatter', name: 'Scatter plots and misleading graphs', section: 's-scatter' }
  ],
  intro: {
    about: R`Raw data are hard to understand. This chapter shows how to organize data into <strong>tables</strong> (frequency distributions, contingency tables) and <strong>graphs</strong> (bar charts, pie charts, histograms, ogives, stem-and-leaf displays, scatter plots) so that the <em>shape</em>, <em>center</em> and <em>spread</em> of the data become visible.`,
    why: R`Graphs are the first thing to do with any data set: they reveal skewness, outliers and relationships, and they tell you which numerical methods (Chapter 3) and probability models (Chapters 5–6) are appropriate. Constructing a frequency distribution and histogram is a classic exam question.`,
    learn: ['Build frequency, relative frequency and percent frequency distributions', 'Draw and read bar charts, pie charts and Pareto charts', 'Find the number of classes K (2^K ≥ n) and the class length', 'Construct and interpret histograms; identify symmetric, right-skewed and left-skewed shapes', 'Build cumulative distributions and ogives', 'Construct dot plots and stem-and-leaf displays', 'Compute row and column percentages in contingency tables', 'Read scatter plots and spot misleading graphs'],
    real: ['The e-billing (payment time) case: did a new system reduce payment times below 39 days?', 'EPA car-mileage testing for a tax credit', 'Customer satisfaction surveys by fund type', 'Restaurant ratings: preference vs taste'],
    prereq: ['Chapter 1: qualitative vs quantitative variables']
  },
  sections: [
    { id: 's-qual', title: '2.1 Summarizing qualitative data', html: R`
<p>With qualitative data the categories have names. We summarize them with a <strong>frequency distribution</strong>: a table that summarizes the number (frequency) of items in each of several <em>non-overlapping</em> classes.</p>
<div class="callout def"><div class="callout-title">Relative and percent frequency</div>
The <strong>relative frequency</strong> of a class is the proportion of the data in that class:
\[\text{relative frequency} = \frac{\text{class frequency}}{n}\qquad\text{percent frequency} = \text{relative frequency}\times 100\]
Relative frequencies sum to 1; percent frequencies sum to 100.</div>
<div data-table="drinksRel"></div>
<h4>Bar charts and pie charts</h4>
<ul><li><strong>Bar chart</strong>: a vertical or horizontal rectangle for each category; height = frequency, relative frequency or percent frequency. Bars are separated by gaps because categories are distinct.</li>
<li><strong>Pie chart</strong>: a circle divided into slices; each slice's size is the relative (percent) frequency. Slice angle = relative frequency × 360°.</li></ul>
<div class="figure" data-chart="drinksBar"><figcaption>Percent frequency bar chart of favourite drinks (Chapter 0 survey, n = 50).</figcaption></div>
<h4>Pareto chart</h4>
<p>A <strong>Pareto chart</strong> is a bar chart with categories sorted from the most frequent to the least frequent, often with a cumulative-percentage line. It is used in quality control to identify the "vital few" causes that account for most problems (the Pareto principle).</p>
<div class="figure" data-chart="pareto"><figcaption>Pareto chart of causes of defects (illustrative data). The first two causes account for about 70% of all defects.</figcaption></div>
` },
    { id: 's-freq', title: '2.2 Constructing a frequency distribution for quantitative data', html: R`
<p>For quantitative data we "classify and count": group the measurements into classes and count how many fall in each. The table is the <strong>frequency distribution</strong>; its picture is the <strong>histogram</strong>.</p>
<h4>Steps (course method)</h4>
<ol class="steps">
<li><strong>Find the number of classes K</strong> — the smallest whole number such that \(2^K \ge n\) (the "Sturges rule" on the slides).</li>
<li><strong>Find the class length</strong> \(L \approx \dfrac{\text{largest} - \text{smallest}}{K}\), then round <em>up</em> to a convenient value.</li>
<li><strong>Form non-overlapping classes of equal width</strong>, starting at (or just below) the smallest value.</li>
<li><strong>Tally and count</strong> the measurements in each class. Check: frequencies sum to \(n\).</li>
<li><strong>Graph the histogram.</strong></li></ol>
<h4>Worked case: the e-billing payment times (n = 65)</h4>
<p>A consulting firm numbered 7,823 invoices and randomly selected 65. The payment times (days) range from 10 to 29.</p>
<ul><li><strong>K</strong>: \(2^6 = 64 < 65\) and \(2^7 = 128 \ge 65\), so \(K = 7\).</li>
<li><strong>Class length</strong>: \((29-10)/7 = 2.7143\); payments are whole days, so round up to \(L = 3\).</li>
<li><strong>Classes</strong>: the first class starts at the smallest value 10 and its upper limit is \(10 + (L-1) = 12\): 10–12, 13–15, 16–18, 19–21, 22–24, 25–27, 28–30.</li></ul>
<div data-table="payFreq"></div>
<p><strong>Class boundaries</strong> sit halfway between adjacent class limits (e.g., 12.5 between 12 and 13), so there are no gaps for continuous measurements. The <strong>class midpoint</strong> = (lower limit + upper limit)/2, e.g. (10 + 12)/2 = 11.</p>
<div data-widget="freq"></div>
` },
    { id: 's-hist', title: '2.2 Histograms and the shape of a distribution', html: R`
<p>A <strong>histogram</strong> is a graph in which rectangles represent the classes: the <em>base</em> is the class length and the <em>height</em> is the frequency (frequency histogram) or the relative frequency (relative frequency histogram). Unlike a bar chart, adjacent bars <strong>touch</strong>, because the classes cover a continuous number line.</p>
<div class="figure" data-chart="payHist"><figcaption>Frequency histogram of the 65 payment times. The right tail (long payment times) is longer than the left tail: the distribution is skewed to the right.</figcaption></div>
<div class="figure" data-chart="payRelHist"><figcaption>Relative frequency histogram — same shape, heights are proportions (sum to 1).</figcaption></div>
<h4>Shapes: symmetric and skewed</h4>
<p>A population is distributed according to its <strong>relative frequency curve</strong>. <strong>Skewed</strong> distributions are not symmetric about their center; they are lop-sided with a longer tail on one side. <em>The skew is named after the side with the longer tail.</em></p>
<div class="figure" data-chart="shapes"><figcaption>Left: skewed to the right (long right tail — e.g., payment times, incomes). Middle: symmetric (e.g., car mileages, approximately). Right: skewed to the left (long left tail — e.g., scores on an easy exam).</figcaption></div>
<p><strong>Interpretation of the payment-time histogram:</strong> all payment times are well below the 39-day typical time of the old billing system — the new system works — and the distribution is <em>right-skewed</em>.</p>
` },
    { id: 's-cum', title: '2.2 Frequency polygons, cumulative distributions and ogives', html: R`
<p>A <strong>frequency polygon</strong> plots a point above each class midpoint at height equal to the class frequency (or percent) and connects the points with line segments; it is useful for comparing several distributions on one graph.</p>
<div class="figure" data-chart="payPoly"><figcaption>Frequency polygon of payment times (points at the class midpoints 11, 14, …, 29, closed at both ends on the horizontal axis).</figcaption></div>
<p>A <strong>cumulative distribution</strong> uses the same classes, but instead of a count records the number of measurements that are <em>less than the upper boundary</em> of each class — a running total.</p>
<div data-table="payCum"></div>
<p>An <strong>ogive</strong> is the graph of a cumulative distribution: plot a point above each <em>upper class boundary</em> at the height of the cumulative frequency and connect the points with line segments. It can also be drawn with cumulative relative or percent frequencies.</p>
<div class="figure" data-chart="payOgive"><figcaption>Ogive of payment times (cumulative relative frequency). Reading across from 0.5 shows the median is about 17 days; 80% of payments took less than 21.5 days.</figcaption></div>
` },
    { id: 's-stem', title: '2.3–2.4 Dot plots and stem-and-leaf displays', html: R`
<p>A <strong>dot plot</strong> places a dot above a number line for each measurement; repeated values stack up. It shows the distribution of small data sets and makes outliers stand out.</p>
<div class="figure" data-chart="payDot"><figcaption>Dot plot of the 65 payment times.</figcaption></div>
<p>A <strong>stem-and-leaf display</strong> shows the overall pattern of the data by grouping them into classes, while keeping the actual values. It shows the variation from class to class, the amount of data in each class, and the distribution within each class. Best for small to moderately sized data sets.</p>
<h4>Constructing a stem-and-leaf display</h4>
<ol class="steps"><li>Decide the units for stems and leaves — choose stems so there are roughly 5 to 20 stems.</li>
<li>Place the stems in a column, smallest at the top.</li>
<li>Enter the leaf (a single digit) of each measurement in the row of its stem.</li>
<li>If desired, arrange the leaves in increasing order.</li></ol>
<div class="two-col"><div><p><strong>Car mileages (49 cars)</strong> — stem = whole mpg, leaf = tenths:</p>
<pre class="stem">29 | 8
30 | 13445666889
31 | 00123344455566777889
32 | 0001122344556788
33 | 3</pre><p class="small">29 | 8 means 29.8 mpg; 33 | 3 means 33.3 mpg.</p></div>
<div><p><strong>Split stems</strong> (more classes): starred stems hold leaves 0–4, unstarred 5–9:</p>
<pre class="stem">29  | 8
30* | 1344
30  | 5666889
31* | 001233444
31  | 55566777889
32* | 0001122344
32  | 556788
33* | 3</pre></div></div>
<p>The split display is almost symmetric — the upper part mirrors the lower part — with slightly more data in the lower portion, so the mileages are <em>slightly left-skewed</em>.</p>
<p><strong>Depths:</strong> in the payment-time display, a left column gives the cumulative count from the nearer end; "(8)" in the row for 17 days means 8 payments in the stem containing the median, and "26" next to 16 means 26 payments took 16 days or less. The longer tail on the high side again shows right skewness.</p>
` },
    { id: 's-cont', title: '2.5 Contingency tables (cross-tabulation)', html: R`
<p>A <strong>contingency table</strong> classifies data on two dimensions: rows by one variable, columns by a second, and the cells count the observations in each combination. Its main purpose is to investigate possible <strong>relationships</strong> between the variables.</p>
<div data-table="bond"></div>
<ul><li><strong>Row totals</strong> give a frequency distribution of fund type; <strong>column totals</strong> give a frequency distribution of satisfaction level.</li>
<li><strong>Row percentage</strong> = cell frequency ÷ row total × 100. <strong>Column percentage</strong> = cell frequency ÷ column total × 100.</li></ul>
<div data-table="bondRow"></div>
<p><strong>Interpretation:</strong> 80% of stock-fund owners are highly satisfied versus only 2.5% of tax-exempt owners. Because the row percentages differ a lot between rows, satisfaction appears <em>related</em> to fund type. (If the variables were unrelated, every row would show roughly the same percentages.)</p>
<p>Contingency tables can cross-classify two qualitative variables, a qualitative and a quantitative variable, or two quantitative variables — quantitative variables are first grouped into categories.</p>
` },
    { id: 's-scatter', title: '2.6–2.7 Scatter plots and misleading graphs', html: R`
<p>A <strong>scatter plot</strong> studies the relationship between two <em>numerical</em> variables: put one on the x-axis, the other on the y-axis, and place a dot at each pair \((x, y)\).</p>
<ul><li><strong>Positive linear</strong>: as x goes up, y goes up.</li><li><strong>Negative linear</strong>: as x goes up, y goes down.</li><li><strong>No linear relationship</strong>: no coordinated linear movement.</li></ul>
<div class="figure" data-chart="scatters"><figcaption>Left: positive linear relationship (house size vs price, Ch 13 data). Right: negative linear relationship (temperature vs fuel consumption, Ch 13 data).</figcaption></div>
<h4>Misleading graphs and charts</h4>
<ul><li><strong>Truncated vertical axis</strong>: starting the y-axis far above zero exaggerates small differences.</li>
<li><strong>Horizontal scale effects</strong>: stretching or compressing the time axis makes a trend look steeper or flatter.</li>
<li><strong>Area/3-D distortions</strong>: pictures scaled in two dimensions make a doubling look like a quadrupling.</li></ul>
<div class="figure" data-chart="misleading"><figcaption>The same two numbers (52 vs 54) plotted with a truncated axis (left) and a zero-based axis (right). The left graph exaggerates the difference.</figcaption></div>
` }
  ],
  charts: {
    drinksBar: function () { return Charts.bar({ labels: ['Orange', 'Apple', 'Coca Cola', 'Pepsi', 'Coconut'], values: [14, 16, 34, 14, 22], yLabel: 'Percent', valFmt: function (v) { return v + '%'; }, color: 'var(--c2)' }); },
    pareto: function () { return Charts.bar({ labels: ['Scratches', 'Dents', 'Wiring', 'Paint', 'Other'], values: [45, 25, 15, 10, 5], yLabel: 'Defects', pareto: true, ymax: 50 }); },
    payHist: function () { return Charts.histogram({ edges: [9.5, 12.5, 15.5, 18.5, 21.5, 24.5, 27.5, 30.5], counts: [3, 14, 23, 12, 8, 4, 1], xLabel: 'Payment time (days) — class boundaries', yLabel: 'Frequency' }); },
    payRelHist: function () { return Charts.histogram({ edges: [9.5, 12.5, 15.5, 18.5, 21.5, 24.5, 27.5, 30.5], counts: [3, 14, 23, 12, 8, 4, 1].map(function (c) { return M.round(c / 65, 4); }), xLabel: 'Payment time (days)', yLabel: 'Relative frequency', color: 'var(--c3)', valFmt: function (v) { return v.toFixed(3); } }); },
    payPoly: function () { return Charts.histogram({ edges: [9.5, 12.5, 15.5, 18.5, 21.5, 24.5, 27.5, 30.5], counts: [3, 14, 23, 12, 8, 4, 1], polygon: true, polygonOnly: true, tickVals: [8, 11, 14, 17, 20, 23, 26, 29, 32], xLabel: 'Class midpoint (days)' }); },
    payOgive: function () { return Charts.ogive({ edges: [9.5, 12.5, 15.5, 18.5, 21.5, 24.5, 27.5, 30.5], counts: [3, 14, 23, 12, 8, 4, 1], relative: true, xLabel: 'Upper class boundary (days)' }); },
    payDot: function () { return Charts.dotplot({ values: DATA.payment, xLabel: 'Payment time (days)' }); },
    shapes: function () {
      function mk(fn, lab) { return Charts.curve({ fn: fn, xmin: 0, xmax: 10, w: 300, h: 180, title: lab }); }
      return '<div class="mini-grid">' + mk(function (x) { return x * Math.exp(-x / 1.6); }, 'Right-skewed') + mk(function (x) { return M.normPdf(x, 5, 1.4); }, 'Symmetric') + mk(function (x) { return (10 - x) * Math.exp(-(10 - x) / 1.6); }, 'Left-skewed') + '</div>';
    },
    scatters: function () {
      var h = DATA.house, f = DATA.fuel;
      return '<div class="mini-grid two">' + Charts.scatter({ points: h.x.map(function (x, i) { return [x, h.y[i]]; }), xLabel: 'Square feet', yLabel: 'Price ($1000s)', w: 420, h: 300 }) + Charts.scatter({ points: f.x.map(function (x, i) { return [x, f.y[i]]; }), xLabel: 'Avg hourly temperature (°F)', yLabel: 'Fuel (MMcf)', w: 420, h: 300 }) + '</div>';
    },
    misleading: function () { return '<div class="mini-grid two">' + Charts.bar({ labels: ['2023', '2024'], values: [52, 54], w: 320, h: 260, ymin: 51.5, ymax: 54.5, title: 'Truncated axis (misleading)' }) +Charts.bar({ labels: ['2023', '2024'], values: [52, 54], w: 320, h: 260, ymax: 60, title: 'Axis from zero (honest)' }) + '</div>'; }
  },
  tables: {
    drinksRel: function () { var c = DATA.drinks.counts; return Charts.table(['Drink', 'Frequency', 'Relative frequency', 'Percent frequency'], DATA.drinks.labels.map(function (l, i) { return [l, c[i], (c[i] / 50).toFixed(2), (c[i] * 2) + '%']; }).concat([{ cls: 'total', cells: ['Total', 50, '1.00', '100%'] }])); },
    payFreq: function () { var cl = ['10–12', '13–15', '16–18', '19–21', '22–24', '25–27', '28–30'], f = [3, 14, 23, 12, 8, 4, 1]; return Charts.table(['Class (days)', 'Frequency', 'Relative freq.', 'Boundaries', 'Midpoint'], cl.map(function (c, i) { return [c, f[i], (f[i] / 65).toFixed(4), (9.5 + 3 * i) + ', ' + (12.5 + 3 * i), 11 + 3 * i]; }).concat([{ cls: 'total', cells: ['Total', 65, '1.0000', '', ''] }]), { caption: 'Frequency distribution of 65 payment times' }); },
    payCum: function () { var f = [3, 14, 23, 12, 8, 4, 1], c = 0; return Charts.table(['Class', 'Frequency', 'Cumulative freq. (&lt; upper boundary)', 'Cumulative relative freq.'], ['10–12', '13–15', '16–18', '19–21', '22–24', '25–27', '28–30'].map(function (l, i) { c += f[i]; return [l, f[i], c + ' (&lt; ' + (12.5 + 3 * i) + ')', (c / 65).toFixed(4)]; })); },
    bond: function () { return Charts.table(['Fund type', 'High', 'Medium', 'Low', 'Total'], [['Bond fund', 15, 12, 3, 30], ['Stock fund', 24, 4, 2, 30], ['Tax-exempt', 1, 24, 15, 40], { cls: 'total', cells: ['Total', 40, 40, 20, 100] }], { caption: 'Satisfaction by fund type (layout of the Bond Fund Satisfaction Survey; values illustrative)' }); },
    bondRow: function () { return Charts.table(['Fund type', 'High', 'Medium', 'Low', 'Total'], [['Bond fund', '50.0%', '40.0%', '10.0%', '100%'], ['Stock fund', '80.0%', '13.3%', '6.7%', '100%'], ['Tax-exempt', '2.5%', '60.0%', '37.5%', '100%']], { caption: 'Row percentages' }); }
  },
  formulas: [
    { id: 'f2-rel', name: 'Relative frequency & percent frequency', tex: R`\text{Rel. freq.} = \frac{f}{n},\qquad \text{Percent} = \frac{f}{n}\times 100`, symbols: [['f', 'class frequency'], ['n', 'total number of observations']], when: 'Comparing class sizes as proportions; drawing relative-frequency histograms and pie charts.', example: R`Class 16–18 days: \(23/65 = 0.3538\) (35.38%).` },
    { id: 'f2-K', name: 'Number of classes (Sturges rule as on slides)', tex: R`K = \text{smallest whole number with } 2^K \ge n`, symbols: [['K', 'number of classes'], ['n', 'number of observations']], when: 'Step 1 of constructing a frequency distribution.', example: R`\(n = 65\): \(2^6 = 64 < 65\), \(2^7 = 128 \ge 65\) → \(K = 7\).` },
    { id: 'f2-L', name: 'Class length', tex: R`L \approx \frac{\text{largest} - \text{smallest}}{K}\ \ (\text{round up})`, symbols: [['L', 'class length (width)'], ['K', 'number of classes']], when: 'Step 2 of constructing a frequency distribution.', example: R`\((29 - 10)/7 = 2.71\) → \(L = 3\) days.` },
    { id: 'f2-mid', name: 'Class midpoint and boundaries', tex: R`\text{midpoint} = \frac{\text{lower limit} + \text{upper limit}}{2}`, symbols: [['boundary', 'halfway between the upper limit of one class and the lower limit of the next']], when: 'Frequency polygons, grouped-data means (Ch 3).', example: R`Class 10–12: midpoint 11; boundaries 9.5 and 12.5.` },
    { id: 'f2-pie', name: 'Pie chart angle', tex: R`\text{angle} = \frac{f}{n}\times 360^\circ`, symbols: [['f/n', 'relative frequency']], when: 'Drawing a pie chart.', example: R`Coca Cola: \(0.34\times360° = 122.4°\).` },
    { id: 'f2-rowpct', name: 'Row and column percentages', tex: R`\text{row \%} = \frac{\text{cell}}{\text{row total}}\times100,\quad \text{col \%} = \frac{\text{cell}}{\text{column total}}\times100`, symbols: [['cell', 'frequency in that row/column combination']], when: 'Investigating relationships in a contingency table.', example: R`Stock fund, High: \(24/30 = 80\%\).` }
  ],
  examples: [
    { title: 'Frequency distribution for 49 car mileages', topic: 'ch2.freq', problem: 'The 49 mileages range from 29.8 to 33.3 mpg. Find K, the class length, and the classes.', given: ['n = 49', 'smallest 29.8, largest 33.3'], formula: R`2^K \ge n,\quad L = \frac{\max-\min}{K}`, steps: [R`\(2^5 = 32 < 49\), \(2^6 = 64 \ge 49\) → \(K = 6\).`, R`\(L = (33.3 - 29.8)/6 = 0.583\) → round up to 0.6.`, 'Classes (one decimal data): 29.8–30.3, 30.4–30.9, 31.0–31.5, 31.6–32.1, 32.2–32.7, 32.8–33.3.', 'Counting gives frequencies 3, 9, 12, 13, 9, 3 (sum 49 ✓). Relative frequency of 31.6–32.1 = 13/49 = 0.2653.'], answer: 'K = 6, L = 0.6, frequencies 3, 9, 12, 13, 9, 3.', why: 'This follows the course’s five-step method exactly; the frequencies match the slide table.' },
    { title: 'Reading the ogive / cumulative distribution', topic: 'ch2.cum', problem: 'Using the payment-time distribution, how many invoices were paid in less than 18.5 days, and what percent took 21.5 days or more?', given: ['Frequencies 3, 14, 23, 12, 8, 4, 1'], formula: R`\text{cumulative freq.} = \text{running total}`, steps: [R`Less than 18.5: \(3 + 14 + 23 = 40\).`, R`Less than 21.5: \(40 + 12 = 52\), i.e. \(52/65 = 0.80\).`, R`21.5 or more: \(1 - 0.80 = 0.20\) → 20%.`], answer: '40 invoices; 20%.', why: 'The cumulative frequency at an upper boundary counts all values below it; complements give the rest.' },
    { title: 'Row percentages and relationship', topic: 'ch2.cont', problem: 'In the fund table, compute the row percentages for the Bond fund and decide whether satisfaction depends on fund type.', given: ['Bond: 15 high, 12 medium, 3 low (total 30)'], formula: R`\text{row \%} = \text{cell}/\text{row total}\times100`, steps: [R`High: \(15/30 = 50\%\); Medium: \(12/30 = 40\%\); Low: \(3/30 = 10\%\).`, 'Stock: 80/13.3/6.7%; Tax-exempt: 2.5/60/37.5%.', 'The percentages differ strongly from row to row.'], answer: 'Bond 50%, 40%, 10% — satisfaction appears related to fund type.', why: 'If the variables were unrelated, each row would show approximately the same distribution as the column totals (40%, 40%, 20%).' }
  ],
  mistakes: [
    { m: 'Using a bar chart with touching bars for categories or a histogram with gaps.', fix: 'Bar charts (categories) have gaps; histograms (numeric classes) have touching bars.' },
    { m: 'Choosing K where 2^K < n.', fix: 'K must be the SMALLEST whole number with 2^K ≥ n. For n = 65, K = 7 (not 6, because 64 < 65).' },
    { m: 'Rounding the class length down.', fix: 'Round UP, otherwise the classes may not cover the largest value.' },
    { m: 'Overlapping classes like 10–13 and 13–16.', fix: 'Classes must be non-overlapping: 10–12, 13–15 or "10 to less than 13".' },
    { m: 'Naming skewness after the peak.', fix: 'Skewness is named after the LONGER TAIL. A peak on the left with a long right tail is right-skewed.' },
    { m: 'Plotting the ogive at class midpoints.', fix: 'Ogive points go above the UPPER class boundaries.' },
    { m: 'Dividing a contingency cell by the grand total when asked for a row percentage.', fix: 'Row percentage uses the ROW total; column percentage uses the COLUMN total.' }
  ],
  summary: {
    concepts: ['Frequency, relative and percent frequency distributions', 'Bar, pie and Pareto charts for qualitative data', 'Five steps: K, L, classes, tally, histogram', 'Shapes: symmetric, right-skewed, left-skewed (named by longer tail)', 'Frequency polygon, cumulative distribution, ogive', 'Dot plot and stem-and-leaf display', 'Contingency tables with row/column percentages', 'Scatter plots (positive, negative, none) and misleading graphs'],
    definitions: [['Frequency distribution', 'Table of counts in non-overlapping classes'], ['Histogram', 'Rectangles whose base is the class length and height the (relative) frequency'], ['Ogive', 'Graph of a cumulative distribution, points over upper boundaries'], ['Skewed right', 'Longer tail on the right'], ['Contingency table', 'Cross-classification of data by two variables']],
    formulas: [R`\frac{f}{n}`, R`2^K \ge n`, R`L \approx \frac{\max-\min}{K}`, R`\text{midpoint} = \frac{\text{lower}+\text{upper}}{2}`],
    remember: ['Check: frequencies sum to n, relative frequencies sum to 1', 'Payment times: K = 7, L = 3, right-skewed', 'Mileages: K = 6, L = 0.6, roughly symmetric (slightly left-skewed)'],
    tips: ['In exams, always show the 2^K table and the class length calculation', 'Label axes and state the shape in words when interpreting a histogram']
  },
  quiz: [
    { t: 'num', topic: 'ch2.freq', q: 'A data set has n = 100 observations. Using 2^K ≥ n, how many classes K should be used?', a: 7, tol: 0, exp: '2^6 = 64 < 100 and 2^7 = 128 ≥ 100, so K = 7.' },
    { t: 'num', topic: 'ch2.freq', q: 'Data range from 12 to 47 and K = 6. Compute (largest − smallest)/K (2 decimals) — the raw class length before rounding up.', a: 5.83, tol: 0.01, exp: '(47 − 12)/6 = 35/6 = 5.83; you would then round up to 6.' },
    { t: 'num', topic: 'ch2.qual', q: 'A class has frequency 18 out of n = 72. What is its relative frequency?', a: 0.25, tol: 0.001, exp: '18/72 = 0.25.' },
    { t: 'mcq', topic: 'ch2.hist', cat: 'chart', q: 'What is the shape of this histogram?', chart: function () { return Charts.histogram({ edges: [0, 10, 20, 30, 40, 50, 60], counts: [2, 4, 7, 12, 18, 9], xLabel: 'Score' }); }, o: ['Skewed to the right', 'Skewed to the left', 'Symmetric', 'Uniform'], a: 1, exp: 'The data pile up on the right and the longer tail stretches to the LEFT (low scores), so the distribution is skewed to the left.' },
    { t: 'tf', topic: 'ch2.hist', q: 'A distribution with a long tail to the right is called skewed to the right.', a: true, exp: 'Skewness is named after the side with the longer tail.' },
    { t: 'mcq', topic: 'ch2.qual', q: 'Which graph sorts categories from most to least frequent to identify the "vital few"?', o: ['Ogive', 'Pareto chart', 'Stem-and-leaf display', 'Scatter plot'], a: 1, exp: 'A Pareto chart is an ordered bar chart used in quality control.' },
    { t: 'mcq', topic: 'ch2.cum', q: 'An ogive is constructed by plotting points above:', o: ['Class midpoints at the class frequencies', 'Upper class boundaries at the cumulative frequencies', 'Lower class limits at relative frequencies', 'Each data value'], a: 1, exp: 'Cumulative frequency counts values less than the upper boundary, so ogive points are plotted there. Midpoints are used for frequency polygons.' },
    { t: 'num', topic: 'ch2.cum', q: 'Frequencies of classes are 4, 10, 16, 7, 3. What is the cumulative frequency of the third class?', a: 30, tol: 0, exp: '4 + 10 + 16 = 30.' },
    { t: 'num', topic: 'ch2.freq', q: 'What is the midpoint of the class 25–29?', a: 27, tol: 0, exp: '(25 + 29)/2 = 27.' },
    { t: 'fill', topic: 'ch2.stem', q: 'In the stem-and-leaf display "31 | 4", with stems in whole mpg and leaves in tenths, the value represented is ____ (number).', a: ['31.4'], exp: 'Stem 31 plus leaf 4 tenths = 31.4 mpg.' },
    { t: 'mcq', topic: 'ch2.cont', q: 'In a contingency table, a cell has 24 observations, its row total is 30 and its column total is 40. The row percentage is:', o: ['60%', '80%', '24%', '75%'], a: 1, exp: 'Row % = 24/30 × 100 = 80%. 24/40 = 60% would be the column percentage.' },
    { t: 'mcq', topic: 'ch2.scatter', cat: 'chart', q: 'What relationship does this scatter plot show?', chart: function () { var f = DATA.fuel; return Charts.scatter({ points: f.x.map(function (x, i) { return [x, f.y[i]]; }), xLabel: 'Temperature', yLabel: 'Fuel use' }); }, o: ['Positive linear', 'Negative linear', 'No relationship', 'Curvilinear increasing'], a: 1, exp: 'As temperature increases, fuel consumption decreases along a roughly straight line — negative linear relationship.' },
    { t: 'tf', topic: 'ch2.scatter', q: 'Starting the vertical axis of a bar chart well above zero can exaggerate small differences.', a: true, exp: 'A truncated axis is a classic misleading-graph technique.' },
    { t: 'mcq', topic: 'ch2.hist', q: 'What is the key visual difference between a histogram and a bar chart?', o: ['Histograms use colour', 'Histogram bars touch because classes cover a continuous scale; bar-chart bars are separated', 'Bar charts cannot show percentages', 'There is no difference'], a: 1, exp: 'Histograms display quantitative classes on a number line; bar charts display separate categories.' },
    { t: 'num', topic: 'ch2.qual', q: 'A category has relative frequency 0.15. What angle (degrees) does its pie slice have?', a: 54, tol: 0.1, exp: '0.15 × 360° = 54°.' },
    { t: 'mcq', topic: 'ch2.stem', q: 'For which data sets is a stem-and-leaf display best suited?', o: ['Very large data sets (millions)', 'Small to moderately sized data sets', 'Only qualitative data', 'Only time series'], a: 1, exp: 'The slides state stem-and-leaf displays are best for small to moderately sized distributions.' }
  ],
  exercises: [
    { id: 'e2-1', topic: 'ch2.freq', level: 1, q: 'n = 40 observations. Smallest K with 2^K ≥ n?', a: 6, tol: 0, hint: 'List powers of 2: 32, 64, …', sol: R`\(2^5=32<40\), \(2^6=64\ge40\) → \(K=6\).` },
    { id: 'e2-2', topic: 'ch2.freq', level: 1, q: 'Payment times: relative frequency of class 13–15 (frequency 14, n = 65)? (4 decimals)', a: 0.2154, tol: 0.0002, hint: 'f/n.', sol: R`\(14/65 = 0.2154\).` },
    { id: 'e2-3', topic: 'ch2.freq', level: 2, q: 'Data: n = 30, min = 52, max = 98. Compute K, then the class length rounded UP to a whole number.', a: 10, tol: 0, hint: 'First K from 2^K ≥ 30, then (98 − 52)/K.', sol: R`\(2^5 = 32 \ge 30\) → \(K = 5\). \(L = 46/5 = 9.2\) → round up to 10.` },
    { id: 'e2-4', topic: 'ch2.cum', level: 2, q: 'Payment times: what proportion of invoices were paid in less than 15.5 days? (4 decimals)', a: 0.2615, tol: 0.0003, hint: 'Add the first two class frequencies (3 and 14), divide by 65.', sol: R`\((3+14)/65 = 17/65 = 0.2615\).` },
    { id: 'e2-5', topic: 'ch2.cont', level: 2, q: 'Fund table: column percentage of "Medium" satisfaction that are Tax-exempt owners (24 of 40)? Enter percent.', a: 60, tol: 0.1, unit: '%', hint: 'Divide by the COLUMN total.', sol: R`\(24/40 \times 100 = 60\%\).` },
    { id: 'e2-6', topic: 'ch2.freq', level: 3, q: 'Mileages: relative frequency of class 31.6–32.1 (frequency 13 of 49)? (4 decimals)', a: 0.2653, tol: 0.0003, hint: 'f/n.', sol: R`\(13/49 = 0.2653\).` },
    { id: 'e2-7', topic: 'ch2.stem', level: 3, q: 'From the car-mileage stem-and-leaf (30 | 13445666889), how many cars got at least 30.5 but less than 31.0 mpg?', a: 7, tol: 0, hint: 'Count leaves 5–9 in the 30 row.', sol: R`Leaves 5,6,6,6,8,8,9 → 7 cars (matches the unstarred "30" row of the split display).` },
    { id: 'e2-8', topic: 'ch2.cum', level: 4, q: 'Exam-style: frequencies for classes 0–9, 10–19, 20–29, 30–39, 40–49 are 5, 12, 20, 9, 4. What percent of observations are below 29.5?', a: 74, tol: 0.1, unit: '%', hint: 'Cumulative frequency up to the 20–29 class over n.', sol: R`\(n = 50\). Below 29.5: \(5+12+20 = 37\). \(37/50 = 74\%\).` }
  ],
  flashcards: [
    ['Frequency distribution', 'A table summarizing the number of items in each of several non-overlapping classes.'],
    ['Relative frequency', 'Class frequency ÷ n (proportion). Sums to 1.'],
    ['How to choose K (number of classes)?', 'Smallest whole number with 2^K ≥ n.'],
    ['Class length', '(largest − smallest)/K, rounded up to a convenient value.'],
    ['Histogram vs bar chart', 'Histogram: numeric classes, bars touch. Bar chart: categories, bars separated.'],
    ['Right-skewed', 'Longer tail on the right (e.g., payment times, incomes).'],
    ['Left-skewed', 'Longer tail on the left (e.g., easy-exam scores).'],
    ['Pareto chart', 'Bar chart sorted from most to least frequent; finds the "vital few".'],
    ['Frequency polygon', 'Points above class midpoints at class frequencies, joined by line segments.'],
    ['Ogive', 'Graph of a cumulative distribution: points above upper class boundaries.'],
    ['Stem-and-leaf display', 'Groups data into classes (stems) while keeping each value (leaves); 5–20 stems.'],
    ['Contingency table', 'Cross-classifies data by two variables to study their relationship.'],
    ['Row percentage', 'Cell frequency ÷ row total × 100.'],
    ['Scatter plot', 'Plot of (x, y) pairs to study the relationship between two numerical variables.'],
    ['Payment-time case results', 'n = 65, K = 7, L = 3, right-skewed; all times well below the old 39 days.']
  ]
});
