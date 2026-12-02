STAT.addChapter({
  id: 'ch0', num: 0, title: 'Course Introduction: What Is Statistics?', short: 'Intro', est: 35,
  source: 'Chapter0.pptx (course overview, Dr. Feng Zhenghui)',
  blurb: 'What statistics is, why it matters, the course map, and three classic studies that show statistical thinking in action.',
  topics: [
    { id: 'ch0.what', name: 'What statistics is', section: 's-what' },
    { id: 'ch0.data', name: 'Data and frequency tables', section: 's-data' },
    { id: 'ch0.studies', name: 'Classic studies (tea taster, aspirin)', section: 's-studies' }
  ],
  intro: {
    about: R`This opening lecture explains what the subject of statistics is about, how the course (MATH1004E, textbook: Bowerman et al., <em>Essentials of Business Statistics</em>) is organized, and shows real studies where statistics drives a decision.`,
    why: R`Before learning formulas you need the "big picture": statistics is a <strong>process</strong> — collect → summarize → analyze → interpret. Every later chapter is one step of this process.`,
    learn: ['What statistics and data are', 'The four activities of statistics', 'How to summarize a categorical survey in a frequency table', 'Why randomization and blinding matter in experiments (tea taster, aspirin study)', 'How the course chapters fit together'],
    real: ['Choosing a university, a car or a house from data', 'Medical trials (aspirin and heart attacks)', 'Machine learning datasets such as MNIST and CIFAR-10', 'Market surveys (favourite drink survey)'],
    prereq: ['Basic arithmetic, fractions and percentages', 'No previous statistics needed']
  },
  sections: [
    { id: 's-what', title: '1. What is statistics all about?', html: R`
<p><strong>Statistics</strong> is the study of how to <em>collect, summarize, analyze and interpret data</em>. Your lecturer summarizes it as <em>"the art of learning from data."</em> It is a mathematical science, but its goal is practical: to make good <strong>decisions</strong> when information is incomplete or uncertain.</p>
<div class="callout def"><div class="callout-title">Definition — Data</div><strong>Data</strong> are numerical facts and figures (or category labels) from which conclusions can be drawn.</div>
<p>Statistics is concerned with:</p>
<ol class="steps">
<li><strong>Collection</strong> of data — surveys, experiments, existing records (Chapter 1).</li>
<li><strong>Description / summary</strong> — tables, charts, averages, spreads (Chapters 2–3).</li>
<li><strong>Analysis</strong> — probability models that describe randomness (Chapters 4–7).</li>
<li><strong>Interpretation / inference</strong> — drawing conclusions about a population from a sample (Chapters 8 and 13).</li>
</ol>
<p>Survey questions produce data of different kinds. "How many brothers/sisters do you have?" gives a count. "How often do you exercise? Never(1), rarely(2), often(3), always(4)" gives an ordered category coded by a number. "How happy are you, 1–10?" gives a rating. Recognising the <em>type</em> of data decides which chart and which formula you may use — this is the main theme of Chapter 1.</p>
<h4>Why study statistics?</h4>
<ul><li>Numerical information is everywhere: prices, exam scores, medical results, social media metrics.</li>
<li>Whatever your career, you will make professional decisions that involve data.</li>
<li>Statistical methods tell you <em>what</em> method to use, <em>how</em>, <em>when</em> — and <em>why</em> a method can or cannot be applied (a stated course emphasis).</li></ul>
<h4>Course map (from the course topics slide)</h4>
<div class="map-grid">
<div><b>Introduction</b><span>Role in decision-making, ethics — Ch 0–1</span></div>
<div><b>Descriptive statistics</b><span>Center, variability, graphs — Ch 2–3</span></div>
<div><b>Probability</b><span>Rules and distributions — Ch 4–6</span></div>
<div><b>Sampling &amp; estimation</b><span>Sampling distributions, confidence intervals, sample size — Ch 7–8</span></div>
<div><b>Hypothesis testing</b><span>H₀/Hₐ, errors, p-values — listed in course topics (see note)</span></div>
<div><b>Correlation &amp; regression</b><span>Linear regression — Ch 13/14</span></div>
</div>
<div class="callout warn"><div class="callout-title">Gap in the uploaded materials</div>The course topic list includes <em>Hypothesis Testing</em>, but no stand-alone hypothesis-testing slide deck (textbook Chapter 9) was uploaded. The basic ideas you need (null/alternative hypotheses, test statistic, rejecting H₀) are taught inside Chapter 13 (testing the slope), and the "rare event" reasoning appears in Chapters 5 and 7. Ask your lecturer whether Chapter 9 is examinable. None of the quizzes or assignments asks a hypothesis-testing question.</div>
<div class="callout tip"><div class="callout-title">The final exam (from the exam notice)</div>Closed book, <b>2 hours</b>, written answers with <b>full steps</b> (method marks), simple calculator only, black gel pen. Name and student ID on the papers, or the score is zero. See <a href="#/coursework">Course Work</a> for the full notice, your quizzes and assignments with solutions, and timed 2-hour written practice papers.</div>
` },
    { id: 's-data', title: '2. From raw data to a frequency table', html: R`
<p>A survey asked 50 people: "Which is your favourite: Orange juice (O), Apple juice (A), Coca Cola (C), Pepsi (P) or Coconut juice (L)?" The raw answers are a long list of letters — hard to read. Statistics first <strong>summarizes</strong> them by counting.</p>
<p class="mono small">O, A, C, A, C, P, C, A, C, C, C, A, L, O, C, P, A, O, L, P, L, O, C, L, P, O, O, C, A, L, C, L, L, C, C, L, C, L, P, O, C, A, P, A, C, C, L, L, C, P</p>
<div data-table="drinks"></div>
<p>The <strong>percentage</strong> for each drink is \(\dfrac{\text{frequency}}{50}\times 100\). For Coca Cola: \(17/50 \times 100 = 34\%\). The answer to "Which one is the most popular?" is now obvious: <strong>Coca Cola</strong>.</p>
<div class="figure" data-chart="drinksBar"><figcaption>Bar chart of favourite drinks — the height of each bar is the frequency. The tallest bar (Coca Cola, 17) is the mode.</figcaption></div>
<div class="figure" data-chart="drinksPie"><figcaption>Pie chart — each slice's angle is proportional to the percentage (34% of 360° = 122.4° for Coca Cola).</figcaption></div>
<p>Notice the two checks every frequency table must pass: frequencies add to \(n = 50\) and percentages add to 100%.</p>
` },
    { id: 's-studies', title: '3. Statistical thinking in classic studies', html: R`
<h4>Fisher's tea taster (the "Lady Tasting Tea")</h4>
<p>A colleague of R.A. Fisher at Rothamsted claimed she could tell whether milk or tea was poured first. Fisher's <strong>designed experiment</strong>: 8 cups, 4 milk-first and 4 tea-first, presented in <strong>random order</strong>; she knew there were four of each and had to pick the four milk-first cups.</p>
<p>Why is this clever? If she were only guessing, every choice of 4 cups out of 8 is equally likely. The number of possible choices is
\[\binom{8}{4} = \frac{8!}{4!\,4!} = 70.\]
Only one choice is completely correct, so \(P(\text{all 4 correct by luck}) = 1/70 \approx 0.0143\). If she gets all four right, either she was very lucky (1.4% chance) or she really can taste the difference. This is the logic of <strong>hypothesis testing</strong>: a result that would be very rare under "pure guessing" is evidence against pure guessing. You will meet the same "rare event" reasoning in Chapter 5 (nausea example) and Chapter 7 (cheese spread example).</p>
<h4>Aspirin and heart attacks (Physicians' Health Study)</h4>
<p>A five-year <strong>randomized</strong> study at Harvard Medical School: every other day, male physicians took either aspirin or a <strong>placebo</strong>. The study was <strong>blind</strong> — participants did not know which pill they took.</p>
<div data-table="aspirin"></div>
<p>Heart-attack rate: placebo \(189/11034 = 0.0171\); aspirin \(104/11037 = 0.0094\). The placebo group had about \(0.0171/0.0094 \approx 1.82\) times the rate. <strong>Randomization</strong> makes the groups comparable, and <strong>blinding</strong> stops expectations from influencing results, so the difference can be attributed to aspirin.</p>
<h4>Horseshoe crabs and their satellites</h4>
<p>For each female crab, researchers recorded color (C), spine condition (S), width (W), weight (Wt) and the number of satellite males (Sa, the <em>response</em>). This is an <strong>observational study</strong>: the variables were measured, not controlled. Color and spine condition are qualitative (ordinal), width and weight are quantitative (continuous), and the number of satellites is a quantitative count (discrete).</p>
<h4>Extensions: big data and machine learning</h4>
<p>Modern datasets — MNIST (70,000 handwritten digits: 60,000 training + 10,000 test) and CIFAR-10 (60,000 32×32 colour images in 10 classes, 6,000 per class) — are analyzed with machine learning, which is built on statistical ideas: supervised learning (predict a labelled response, like regression in Ch 13), unsupervised learning, and anomaly (outlier) detection (outliers appear in Ch 3).</p>
` }
  ],
  charts: {
    drinksBar: function () { return Charts.bar({ labels: ['Orange', 'Apple', 'Coca Cola', 'Pepsi', 'Coconut'], values: DATA.drinks.counts, yLabel: 'Frequency', title: 'Favourite drink (n = 50)' }); },
    drinksPie: function () { return Charts.pie({ labels: DATA.drinks.labels, values: DATA.drinks.counts, title: 'Percentage of favourite drink' }); }
  },
  tables: {
    drinks: function () { return Charts.table(['Drink', 'Frequency', 'Percentage'], [['Orange juice', 7, '14%'], ['Apple juice', 8, '16%'], ['Coca Cola', 17, '34%'], ['Pepsi', 7, '14%'], ['Coconut juice', 11, '22%'], { cls: 'total', cells: ['Total', 50, '100%'] }], { caption: 'Frequency and percentage of favourite drink' }); },
    aspirin: function () { return Charts.table(['Group', 'Heart attack', 'No heart attack', 'Total'], [['Placebo', 189, '10,845', '11,034'], ['Aspirin', 104, '10,933', '11,037']], { caption: 'Physicians’ Health Study (myocardial infarction)' }); }
  },
  formulas: [
    { id: 'f0-pct', name: 'Percentage (percent frequency)', tex: R`\text{Percentage} = \frac{f}{n}\times 100\%`, symbols: [['f', 'frequency (count) of the category'], ['n', 'total number of observations']], when: 'Summarizing how often each category occurs.', example: R`Coca Cola: \(17/50\times100 = 34\%\).` },
    { id: 'f0-comb', name: 'Number of combinations', tex: R`\binom{n}{k} = \frac{n!}{k!\,(n-k)!}`, symbols: [['n', 'number of items available'], ['k', 'number chosen (order does not matter)'], ['n!', 'n factorial = n(n−1)…1, with 0! = 1']], when: 'Counting the number of equally likely selections (tea taster, sampling in Ch 7, binomial in Ch 5).', example: R`\(\binom{8}{4} = 70\) ways to pick 4 cups out of 8.` }
  ],
  examples: [
    { title: 'Building the drink frequency table', topic: 'ch0.data', problem: 'From the 50 survey answers, compute the percentage for Coconut juice and verify the table is consistent.', given: ['n = 50', 'Coconut juice frequency f = 11'], formula: R`\text{Percentage} = \frac{f}{n}\times100\%`, steps: [R`Percentage \(= 11/50 \times 100 = 22\%\).`, R`Check frequencies: \(7+8+17+7+11 = 50 = n\) ✓.`, R`Check percentages: \(14+16+34+14+22 = 100\%\) ✓.`], answer: 'Coconut juice: 22%. Table is consistent.', why: 'A frequency table must account for every observation exactly once, so counts sum to n and percentages to 100%.' },
    { title: 'How unlikely is a perfect tea-tasting by luck?', topic: 'ch0.studies', problem: 'The lady picks 4 of 8 cups at random. What is the probability she picks all 4 milk-first cups? Exactly 3?', given: ['8 cups: 4 milk-first, 4 tea-first', 'She chooses 4 cups; all choices equally likely if guessing'], formula: R`P = \frac{\text{favourable choices}}{\binom{8}{4}}`, steps: [R`Total choices: \(\binom{8}{4} = \frac{8\cdot7\cdot6\cdot5}{4\cdot3\cdot2\cdot1} = 70\).`, R`All 4 correct: only 1 choice, so \(P = 1/70 = 0.0143\).`, R`Exactly 3 correct: pick 3 of the 4 milk cups AND 1 of the 4 tea cups: \(\binom{4}{3}\binom{4}{1} = 4\times4 = 16\).`, R`\(P(\text{exactly }3) = 16/70 = 0.2286\).`], answer: 'P(all 4) ≈ 0.0143; P(exactly 3) ≈ 0.2286', why: 'With equally likely outcomes, probability = favourable / total (classical method, Chapter 4). A perfect score is rare under guessing, so it is evidence of real skill; 3 of 4 is common (23%) and is not convincing.' },
    { title: 'Comparing risks in the aspirin study', topic: 'ch0.studies', problem: 'Compute the heart-attack proportions for each group and their ratio.', given: ['Placebo: 189 of 11,034', 'Aspirin: 104 of 11,037'], formula: R`\hat p = \frac{\text{cases}}{\text{group size}}`, steps: [R`Placebo: \(189/11034 = 0.0171\).`, R`Aspirin: \(104/11037 = 0.0094\).`, R`Ratio: \(0.0171/0.0094 \approx 1.82\).`], answer: 'The placebo group had about 1.8 times the heart-attack rate of the aspirin group.', why: 'Comparing proportions (not raw counts) is fair because group sizes differ slightly; randomization makes the comparison causal.' }
  ],
  mistakes: [
    { m: 'Thinking statistics is only "calculating averages".', fix: 'Statistics is a full process: collection, description, analysis and interpretation. Most exam marks come from choosing and interpreting the right method.' },
    { m: 'Comparing raw counts between groups of different sizes.', fix: 'Convert to proportions/percentages first (e.g., 189/11034 vs 104/11037).' },
    { m: 'Forgetting to check that frequencies sum to n.', fix: 'Always add a Total row; it catches tallying mistakes.' },
    { m: 'Treating a number code (1 = never, 2 = rarely…) as a true quantity.', fix: 'Coded categories are ordinal: order matters, but differences/averages of codes may not be meaningful.' }
  ],
  summary: {
    concepts: ['Statistics = collect, summarize, analyze, interpret data', 'Descriptive vs inferential statistics (detailed in Ch 1)', 'Randomization and blinding in experiments', 'Rare-event reasoning: an outcome very unlikely under an assumption is evidence against it'],
    definitions: [['Data', 'Facts and figures from which conclusions can be drawn'], ['Frequency', 'Number of observations in a category'], ['Placebo', 'An inactive pill given to a control group'], ['Blind study', 'Participants do not know which treatment they receive']],
    formulas: [R`\text{Percentage} = \frac{f}{n}\times 100\%`, R`\binom{n}{k} = \frac{n!}{k!(n-k)!}`],
    remember: ['Every chapter is one step of the statistical process', 'Hypothesis testing is listed in topics but no slides were provided — check with the lecturer', 'Final exam: closed book, 2 hours, full written steps, simple calculator'],
    tips: ['Be ready to define "statistics" and "data" in one sentence', 'Know why randomization/blinding make a study trustworthy']
  },
  quiz: [
    { t: 'mcq', topic: 'ch0.what', q: 'Which best describes the subject of statistics, as defined in the course?', o: ['The study of how to collect, summarize, analyze and interpret data', 'The study of computing averages only', 'A branch of computer science for storing data', 'The study of random numbers'], a: 0, exp: 'The course defines statistics as the study of how to collect, summarize, analyze and interpret data ("the art of learning from data"). Averages are only one descriptive tool; storage is not statistics.' },
    { t: 'tf', topic: 'ch0.what', q: 'Data are numerical facts and figures from which conclusions can be drawn.', a: true, exp: 'This is exactly the course definition of data.' },
    { t: 'num', topic: 'ch0.data', q: 'In the drink survey (n = 50), Apple juice was chosen 8 times. What percentage chose Apple juice? (Enter a number, e.g. 16)', a: 16, tol: 0.01, exp: '8/50 × 100 = 16%.' },
    { t: 'mcq', topic: 'ch0.data', cat: 'chart', q: 'Using the bar chart, which drink is the mode (most popular)?', chart: function () { return Charts.bar({ labels: ['Orange', 'Apple', 'Coca Cola', 'Pepsi', 'Coconut'], values: DATA.drinks.counts, yLabel: 'Frequency' }); }, o: ['Coconut juice', 'Coca Cola', 'Apple juice', 'Pepsi'], a: 1, exp: 'The tallest bar is Coca Cola with frequency 17 (34%). Coconut juice is second with 11.' },
    { t: 'num', topic: 'ch0.studies', q: 'In the tea-tasting experiment, how many different ways can 4 cups be chosen from 8?', a: 70, tol: 0, exp: 'C(8,4) = 8!/(4!4!) = (8·7·6·5)/(4·3·2·1) = 70.' },
    { t: 'num', topic: 'ch0.studies', q: 'If the tea taster is purely guessing, what is the probability she identifies all 4 milk-first cups? (4 decimals)', a: 0.0143, tol: 0.0005, exp: 'Only 1 of the 70 equally likely selections is fully correct: 1/70 = 0.0143.' },
    { t: 'mcq', topic: 'ch0.studies', q: 'Why was the aspirin study "blind"?', o: ['So the physicians could not see the pills', 'So participants’ knowledge of their treatment could not influence the results', 'To make the sample larger', 'Because aspirin and placebo have different colours'], a: 1, exp: 'Blinding prevents expectations (placebo effect, reporting bias) from affecting outcomes. It does not change sample size.' },
    { t: 'tf', topic: 'ch0.studies', q: 'The horseshoe crab study is a designed experiment because the researchers controlled the crabs’ widths.', a: false, exp: 'Researchers only measured color, spine, width, weight and satellites — nothing was controlled, so it is an observational study.' },
    { t: 'fill', topic: 'ch0.studies', q: 'An inactive pill given to the control group in a medical trial is called a ______.', a: ['placebo'], exp: 'A placebo looks like the real treatment but has no active ingredient.' },
    { t: 'mcq', topic: 'ch0.what', q: 'Which of these is NOT one of the four activities of statistics listed in the course?', o: ['Collection of data', 'Description/summary of data', 'Analysis and interpretation', 'Encryption of data'], a: 3, exp: 'Collection, description, analysis and interpretation are the activities; encryption is a computer-security topic.' },
    { t: 'num', topic: 'ch0.studies', q: 'Aspirin study: compute the placebo group’s heart-attack proportion 189/11034 (4 decimals).', a: 0.0171, tol: 0.0002, exp: '189 ÷ 11034 = 0.01713 ≈ 0.0171.' }
  ],
  exercises: [
    { id: 'e0-1', topic: 'ch0.data', level: 1, q: 'In the drink survey, what percentage of the 50 people chose Pepsi (frequency 7)?', a: 14, tol: 0.01, unit: '%', hint: 'Percentage = frequency / n × 100.', sol: R`\(7/50 \times 100 = 14\%\).` },
    { id: 'e0-2', topic: 'ch0.data', level: 1, q: 'What angle (degrees) should the Coca Cola slice (34%) have in a pie chart?', a: 122.4, tol: 0.1, unit: '°', hint: 'A full circle is 360°.', sol: R`\(0.34 \times 360° = 122.4°\).` },
    { id: 'e0-3', topic: 'ch0.studies', level: 2, q: 'Tea taster guessing: probability of picking exactly 3 of the 4 milk-first cups? (4 decimals)', a: 0.2286, tol: 0.0005, hint: 'Choose 3 of the 4 milk cups and 1 of the 4 tea cups; divide by C(8,4).', sol: R`\(\binom43\binom41/\binom84 = 16/70 = 0.2286\).` },
    { id: 'e0-4', topic: 'ch0.studies', level: 2, q: 'Aspirin group heart-attack proportion 104/11037 (4 decimals)?', a: 0.0094, tol: 0.0002, hint: 'Divide cases by group size.', sol: R`\(104/11037 = 0.00942\).` },
    { id: 'e0-5', topic: 'ch0.studies', level: 3, q: 'Tea taster guessing: probability of getting at least 3 correct (3 or 4)? (4 decimals)', a: 0.2429, tol: 0.0005, hint: 'Add P(exactly 3) and P(exactly 4).', sol: R`\(16/70 + 1/70 = 17/70 = 0.2429\).` }
  ],
  flashcards: [
    ['What is statistics?', 'The study of how to collect, summarize, analyze and interpret data — "the art of learning from data".'],
    ['What are data?', 'Numerical facts and figures (or categories) from which conclusions can be drawn.'],
    ['Four activities of statistics', 'Collection, description (summary), analysis, interpretation (inference).'],
    ['Why randomize in an experiment?', 'To make the treatment groups comparable so that differences can be attributed to the treatment.'],
    ['What is a blind study?', 'Participants do not know which treatment (real or placebo) they receive.'],
    ['Tea taster: P(all correct by guessing)?', '1 / C(8,4) = 1/70 ≈ 0.0143.'],
    ['Rare-event reasoning', 'If a result would be very unlikely under an assumption, the result is evidence that the assumption is false.'],
    ['Textbook of the course', 'Bowerman, O’Connell, Murphree & Orris — Essentials of Business Statistics.']
  ]
});
