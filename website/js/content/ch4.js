STAT.addChapter({
  id: 'ch4', num: 4, title: 'Probability', short: 'Probability', est: 120,
  source: 'chapter4.pptx (Sections 4.1–4.5)',
  blurb: 'Experiments, sample spaces and events; classical, relative-frequency and subjective probability; complement, addition and multiplication rules; conditional probability, independence and Bayes’ Theorem.',
  topics: [
    { id: 'ch4.concept', name: 'Experiments, sample spaces, assigning probabilities', section: 's-concept' },
    { id: 'ch4.events', name: 'Events and equally likely outcomes', section: 's-events' },
    { id: 'ch4.rules', name: 'Complement, union, intersection, addition rule', section: 's-rules' },
    { id: 'ch4.cond', name: 'Conditional probability, multiplication rule, independence', section: 's-cond' },
    { id: 'ch4.bayes', name: 'Law of total probability and Bayes’ Theorem', section: 's-bayes' },
    { id: 'ch4.count', name: 'Counting rules: combinations and permutations', section: 's-count' }
  ],
  intro: {
    about: R`Probability is the mathematics of uncertainty. This chapter defines experiments, sample spaces and events, explains three ways to assign probabilities, and develops the rules for combining them: complements, unions (addition rule), intersections (multiplication rule), conditional probability, independence, and Bayes' Theorem for updating probabilities with new evidence.`,
    why: R`Probability is the bridge from describing data (Ch 2–3) to drawing conclusions from them (Ch 7–8, 13). Random variables (Ch 5–6) are built on these rules, and Bayes-type questions (medical tests, oil drilling) are exam favourites.`,
    learn: ['Define experiment, sample space, sample space outcome, event', 'Assign probabilities by the classical, relative-frequency and subjective methods', 'Use tree diagrams to list sample spaces', 'Apply the complement and addition rules; recognise mutually exclusive events', 'Compute conditional probabilities from a contingency table', 'Use the general multiplication rule and test independence', 'Apply the law of total probability and Bayes’ Theorem (prior → posterior)'],
    real: ['Medical diagnostic tests: what does a positive result really mean?', 'Gender issues in management (Novartis case)', 'Seismic tests before oil drilling', 'Card games, quizzes, quality control'],
    prereq: ['Fractions and decimals', 'Chapter 2 contingency tables']
  },
  sections: [
    { id: 's-concept', title: '4.1 The concept of probability', html: R`
<div class="callout def"><div class="callout-title">Definitions</div>
<ul><li>An <strong>experiment</strong> is any process of observation with an uncertain outcome.</li>
<li>The <strong>sample space</strong> is the set of all possible outcomes of the experiment; its elements are the <strong>sample space outcomes</strong> (experimental outcomes).</li>
<li><strong>Probability</strong> is a measure of the chance that an outcome will occur when the experiment is carried out.</li></ul></div>
<p>If E is a sample space outcome, \(P(E)\) is its probability, and:</p>
<ol class="steps"><li>\(0 \le P(E) \le 1\): \(P(E) = 0\) if E can never occur; \(P(E) = 1\) if E is certain.</li>
<li>The probabilities of all sample space outcomes sum to 1.</li></ol>
<h4>Three methods of assigning probabilities</h4>
<div class="three-col">
<div class="callout"><div class="callout-title">Classical</div>For <strong>equally likely</strong> outcomes. Fair coin: \(P(H) = 1/2\). Fair die: each face \(1/6\).</div>
<div class="callout"><div class="callout-title">Relative frequency</div>Use the <strong>long-run relative frequency</strong>: survey 1,000 consumers, 140 prefer Coca-Cola → \(P \approx 140/1000 = 0.14\).</div>
<div class="callout"><div class="callout-title">Subjective</div>Based on experience, expertise or intuition: the company president estimates a 0.7 probability of success — i.e., success in about 70% of similar repetitions.</div></div>
` },
    { id: 's-events', title: '4.2 Sample spaces and events', html: R`
<p>An <strong>event</strong> is a set of sample space outcomes (a subset of the sample space). <em>The probability of an event is the sum of the probabilities of the sample space outcomes that correspond to it.</em></p>
<h4>Example 4.3: Pop quizzes</h4>
<p>A student takes a 3-question quiz; each answer is correct (C) or incorrect (I). A <strong>tree diagram</strong> lists all \(2\times2\times2 = 8\) outcomes: CCC, CCI, CIC, CII, ICC, ICI, IIC, III.</p>
<div class="figure" data-chart="quizTree"><figcaption>Tree diagram for 3 questions answered by blind guessing (each branch has probability 0.5). Each complete path is one sample space outcome with probability 1/8.</figcaption></div>
<p>If the student guesses blindly (0.5 chance each), all 8 outcomes are equally likely, each with probability 1/8.</p>
<ul><li>All three correct: {CCC} → \(P = 1/8\).</li>
<li>Exactly two correct: {CCI, CIC, ICC} → \(P = 3/8\).</li>
<li>At least one correct: everything except III → \(P = 7/8\).</li></ul>
<div class="callout def"><div class="callout-title">Equally likely outcomes</div>If the sample space is finite and all outcomes are equally likely:
\[P(A) = \frac{\text{number of sample space outcomes in } A}{\text{total number of sample space outcomes}}\]</div>
` },
    { id: 's-rules', title: '4.3 Some elementary probability rules', html: R`
<h4>Complement</h4>
<p>The <strong>complement</strong> \(\bar A\) of event A is the set of all outcomes <em>not</em> in A. \[P(\bar A) = 1 - P(A)\] Useful for "at least one" questions: \(P(\text{at least one correct}) = 1 - P(\text{none}) = 1 - 1/8 = 7/8\).</p>
<h4>Union and intersection</h4>
<ul><li><strong>Intersection</strong> \(A\cap B\): outcomes in <em>both</em> A and B ("A and B").</li>
<li><strong>Union</strong> \(A\cup B\): outcomes in A or B <em>or both</em> ("A or B").</li></ul>
<div class="figure" data-chart="vennBoth"><figcaption>Venn diagrams: shaded region is \(A\cap B\) (left) and \(A\cup B\) (right). S is the sample space.</figcaption></div>
<h4>Mutually exclusive events</h4>
<p>A and B are <strong>mutually exclusive</strong> if they have no outcomes in common: \(P(A\cap B) = 0\) (e.g., drawing a jack and drawing a queen on one draw).</p>
<div class="callout def"><div class="callout-title">The Addition Rule</div>
\[P(A\cup B) = P(A) + P(B) - P(A\cap B)\]
If A and B are mutually exclusive, \(P(A\cup B) = P(A) + P(B)\).<br>We subtract \(P(A\cap B)\) because the overlap is counted twice in \(P(A) + P(B)\).</div>
<h4>Example 4.11: Selecting playing cards</h4>
<p>J = jack (4 cards), Q = queen (4), R = red card (26). \(P(J) = 4/52\), \(P(Q) = 4/52\), \(P(R) = 26/52\).</p>
<ul><li>Jack or queen (mutually exclusive): \(P(J\cup Q) = 4/52 + 4/52 = 8/52 = 0.1538\).</li>
<li>Jack or red card (2 red jacks are in both): \(P(J\cup R) = 4/52 + 26/52 - 2/52 = 28/52 = 0.5385\).</li></ul>
<h4>Probabilities from a contingency table</h4>
<div data-table="income"></div>
<p>With 500 households: \(P(H) = 200/500 = 0.40\), \(P(B) = 120/500 = 0.24\), joint \(P(H\cap B) = 80/500 = 0.16\), and \(P(H\cup B) = 0.40 + 0.24 - 0.16 = 0.48\). Joint probabilities come from <em>cells</em>; marginal probabilities from <em>totals</em>.</p>
` },
    { id: 's-cond', title: '4.4 Conditional probability and independence', html: R`
<div class="callout def"><div class="callout-title">Conditional probability</div>
The probability of A <em>given that</em> B has occurred:
\[P(A\mid B) = \frac{P(A\cap B)}{P(B)},\quad P(B)\ne 0;\qquad P(B\mid A) = \frac{P(A\cap B)}{P(A)}\]
Interpretation: <strong>restrict the sample space to B</strong>; \(P(A\mid B)\) is the chance of A in this new, smaller sample space.</div>
<p>From the table: \(P(B\mid H) = 0.16/0.40 = 0.40\) (or simply 80/200 — restrict to the High-income row). \(P(B\mid L) = 40/300 = 0.1333\).</p>
<div class="callout def"><div class="callout-title">General multiplication rule</div>
\[P(A\cap B) = P(A)\,P(B\mid A) = P(B)\,P(A\mid B)\]</div>
<div class="callout def"><div class="callout-title">Independence</div>
A and B are <strong>independent</strong> if \(P(A\mid B) = P(A)\) (equivalently \(P(B\mid A) = P(B)\)). Then
\[P(A\cap B) = P(A)P(B),\qquad P(A_1\cap\cdots\cap A_N) = P(A_1)\cdots P(A_N)\ \text{for independent events.}\]</div>
<p>Income and buying are <strong>not</strong> independent: \(P(B\mid H) = 0.40 \ne P(B) = 0.24\). Equivalently \(P(H)P(B) = 0.096 \ne 0.16\).</p>
<div class="callout warn"><div class="callout-title">Mutually exclusive ≠ independent</div>If A and B are mutually exclusive (and both have positive probability), they are <em>dependent</em>: knowing A occurred tells you B did not, so \(P(B\mid A) = 0 \ne P(B)\).</div>
<h4>Example: Gender issues at a pharmaceutical company (Novartis case)</h4>
<p>52% of sales reps are women (W), 44% of management reps (MGT) are women, 25% of reps have a management position. So \(P(W) = 0.52\), \(P(M) = 0.48\), \(P(MGT) = 0.25\), \(P(W\mid MGT) = 0.44\), \(P(M\mid MGT) = 0.56\).</p>
<ul><li>\(P(MGT\cap W) = P(MGT)P(W\mid MGT) = 0.25\times0.44 = 0.11\) → 11% are female managers.</li>
<li>\(P(MGT\mid W) = 0.11/0.52 = 0.2115\) → 21.15% of women are managers.</li>
<li>\(P(MGT\cap M) = 0.25\times0.56 = 0.14\); \(P(MGT\mid M) = 0.14/0.48 = 0.2917\).</li></ul>
<p>If gender and management were independent, both would equal \(P(MGT) = 0.25\). Instead \(0.2917/0.2115 = 1.3792\): a man was 37.92% more likely to be in management — evidence used in a real discrimination case (2002–2007).</p>
` },
    { id: 's-bayes', title: '4.5 Bayes’ Theorem', html: R`
<div class="callout def"><div class="callout-title">Law of total probability</div>
If \(S_1, S_2, \dots, S_k\) are pairwise disjoint (mutually exclusive) events whose union is the whole sample space, then for any event E:
\[P(E) = \sum_{i=1}^{k} P(S_i)P(E\mid S_i)\qquad\text{(two events: } P(E) = P(S)P(E\mid S) + P(\bar S)P(E\mid \bar S))\]</div>
<div class="callout def"><div class="callout-title">Bayes' Theorem (Thomas Bayes, 1763)</div>
\[P(S_i\mid E) = \frac{P(S_i)\,P(E\mid S_i)}{P(S_1)P(E\mid S_1) + \cdots + P(S_k)P(E\mid S_k)}\]
\(P(S_i)\) is the <strong>prior probability</strong>; \(P(S_i\mid E)\) is the <strong>posterior probability</strong> after observing evidence E. Bayes' Theorem computes a conditional probability without knowing the joint probability directly.</div>
<h4>Example: medical diagnostic test</h4>
<p>0.1% of people have a rare cancer: \(P(C) = 0.001\). True positive rate \(P(+\mid C) = 0.99\). False positive rate \(P(+\mid \bar C) = 0.05\). A patient tests positive — what is \(P(C\mid +)\)?</p>
<ol class="steps"><li>Total probability of a positive: \(P(+) = 0.001(0.99) + 0.999(0.05) = 0.00099 + 0.04995 = 0.05094\).</li>
<li>Bayes: \(P(C\mid +) = 0.00099/0.05094 = 0.0194\).</li></ol>
<p><strong>Surprising!</strong> Even after a positive test the probability of cancer is only about 0.019. Why? The disease is so rare that the many false positives from the 99.9% healthy people swamp the few true positives. If the false positive rate is reduced to 1%: \(P(C\mid +) = 0.00099/(0.00099 + 0.00999) = 0.0902\).</p>
<div class="figure" data-chart="cancerTree"><figcaption>Tree for the diagnostic test. Multiply along branches to get joint probabilities; the posterior is the "C and +" branch divided by the sum of all "+" branches.</figcaption></div>
<div data-widget="bayes"></div>
<h4>Example 4.18: Oil drilling</h4>
<p>Prior: \(P(\text{none}) = 0.7\), \(P(\text{some}) = 0.2\), \(P(\text{much}) = 0.1\). Seismic test reading "high": \(P(\text{high}\mid\text{none}) = 0.04\), \(P(\text{high}\mid\text{some}) = 0.02\), \(P(\text{high}\mid\text{much}) = 0.96\).</p>
<div data-table="oil"></div>
<p>A high reading raises the probability of "much oil" from the prior 0.10 to the posterior 0.75.</p>
` },
    { id: 's-count', title: '4.6 Counting rules for classical probability (from the coursework)', html: R`
<div class="callout warn"><div class="callout-title">Why this section was added</div>The lecture slides use combinations only briefly, but your <b>Probability Practice</b> sheet (Q4) and <b>Assignment 2</b> (Q3a–b) need counting rules. This section teaches exactly what those questions use.</div>
<p>When all outcomes are <strong>equally likely</strong>, \(P(A) = \dfrac{\text{number of outcomes in }A}{\text{total number of outcomes}}\). Counting rules give these two numbers without listing every outcome.</p>
<div class="callout def"><div class="callout-title">Multiplication (counting) principle</div>If a task has k steps with \(n_1, n_2, \dots, n_k\) ways to do each step, the whole task can be done in \(n_1\times n_2\times\cdots\times n_k\) ways.</div>
<div class="callout def"><div class="callout-title">Permutations — order matters</div>
Arranging all n distinct objects in a row: \(n! = n(n-1)\cdots2\cdot1\) ways (\(0! = 1\)).<br>
Choosing an <em>ordered</em> list of r out of n: \(P_r^n = \dfrac{n!}{(n-r)!}\) (e.g. chairperson then secretary).</div>
<div class="callout def"><div class="callout-title">Combinations — order does not matter</div>
Choosing a group of r out of n: \(\displaystyle\binom nr = \frac{n!}{r!\,(n-r)!}\) (committees, samples, hands of cards).</div>
<h4>Selecting without replacement from two kinds of items</h4>
<p>A box has \(N\) items: \(K\) of one kind ("successes") and \(N-K\) others. Choose n at random without replacement. Then</p>
\[P(\text{exactly } x \text{ successes}) = \frac{\binom Kx\binom{N-K}{n-x}}{\binom Nn}.\]
<p>This is <em>not</em> binomial: without replacement the trials are not independent, so p changes after each draw.</p>
<ol class="steps"><li><b>Assignment 2, Q3:</b> 15 videos, 5 misleading. Choose 4. \(P(\text{exactly 2}) = \frac{\binom52\binom{10}2}{\binom{15}4} = \frac{10\cdot45}{1365} = 0.3297\).</li>
<li>\(P(\text{at least one}) = 1 - \frac{\binom{10}4}{\binom{15}4} = 1 - \frac{210}{1365} = 0.8462\) (complement rule).</li></ol>
<h4>"Objects together" problems</h4>
<p>To count arrangements where certain objects must stand together, <strong>glue them into one block</strong>, arrange the block with the other objects, then multiply by the arrangements inside the block.</p>
<ol class="steps"><li><b>Practice sheet Q4(d):</b> 6 girls and 4 boys in a row: \(10! = 3{,}628{,}800\) arrangements.</li>
<li>Boys together: 7 units (6 girls + 1 block) → \(7!\); boys inside the block → \(4!\). Count \(= 7!\,4! = 120{,}960\).</li>
<li>\(P = \frac{7!\,4!}{10!} = \frac{1}{30} = 0.0333\).</li></ol>
<div class="callout tip"><div class="callout-title">Which rule?</div>Ask: <em>does the order of selection matter?</em> Ordered roles (president/secretary, positions in a row) → permutations. A group with no roles (committee, sample) → combinations.</div>
` }
  ],
  charts: {
    quizTree: function () { return Charts.tree({ first: [{ label: 'Q1: C', p: 0.5, children: [{ label: 'Q2: C → Q3', p: 0.5, leaf: 'CCC, CCI' }, { label: 'Q2: I → Q3', p: 0.5, leaf: 'CIC, CII' }] }, { label: 'Q1: I', p: 0.5, children: [{ label: 'Q2: C → Q3', p: 0.5, leaf: 'ICC, ICI' }, { label: 'Q2: I → Q3', p: 0.5, leaf: 'IIC, III' }] }] }); },
    vennBoth: function () { return '<div class="mini-grid two">' + Charts.venn({ shade: 'intersection', caption: 'A ∩ B' }) + Charts.venn({ shade: 'union', caption: 'A ∪ B' }) + '</div>'; },
    cancerTree: function () { return Charts.tree({ first: [{ label: 'C (0.001)', p: 0.001, children: [{ label: '+', p: 0.99, leaf: '0.001×0.99 = 0.00099' }, { label: '−', p: 0.01, leaf: '0.00001' }] }, { label: 'C̄ (0.999)', p: 0.999, children: [{ label: '+', p: 0.05, leaf: '0.999×0.05 = 0.04995' }, { label: '−', p: 0.95, leaf: '0.94905' }] }] }); }
  },
  tables: {
    income: function () { return Charts.table(['', 'Plan to buy (B)', 'Do not plan (B̄)', 'Total'], [['High income (H)', 80, 120, 200], ['Low income (L)', 40, 260, 300], { cls: 'total', cells: ['Total', 120, 380, 500] }], { caption: 'Purchase intention by income (illustrative survey of 500 households)' }); },
    oil: function () { return Charts.table(['State Sᵢ', 'Prior P(Sᵢ)', 'P(high | Sᵢ)', 'P(Sᵢ ∩ high)', 'Posterior P(Sᵢ | high)'], [['None', 0.7, 0.04, '0.028', '0.028/0.128 = 0.2188'], ['Some', 0.2, 0.02, '0.004', '0.004/0.128 = 0.0313'], ['Much', 0.1, 0.96, '0.096', '0.096/0.128 = 0.7500'], { cls: 'total', cells: ['Total', '1.0', '', 'P(high) = 0.128', '1.0000'] }]); }
  },
  formulas: [
    { id: 'f4-eq', name: 'Classical probability (equally likely outcomes)', tex: R`P(A) = \frac{\text{number of outcomes in } A}{\text{total number of outcomes}}`, symbols: [['A', 'event'], ['outcomes', 'equally likely sample space outcomes']], when: 'Finite sample space with equally likely outcomes (coins, dice, cards, random selection).', example: R`P(exactly 2 of 3 correct by guessing) = 3/8.` },
    { id: 'f4-comp', name: 'Complement rule', tex: R`P(\bar A) = 1 - P(A)`, symbols: [['Ā', 'all outcomes not in A']], when: '"At least one", "not" questions.', example: R`P(at least one correct) = 1 − 1/8 = 7/8.` },
    { id: 'f4-add', name: 'Addition rule', tex: R`P(A\cup B) = P(A) + P(B) - P(A\cap B)`, symbols: [['A ∪ B', 'A or B or both'], ['A ∩ B', 'A and B']], when: 'Probability of "A or B". If mutually exclusive, drop the last term.', example: R`P(J ∪ R) = 4/52 + 26/52 − 2/52 = 28/52.` },
    { id: 'f4-cond', name: 'Conditional probability', tex: R`P(A\mid B) = \frac{P(A\cap B)}{P(B)}`, symbols: [['A | B', 'A given B has occurred'], ['P(B)', 'must be non-zero']], when: 'Probability of A when you know B occurred (restricted sample space).', example: R`P(MGT | W) = 0.11/0.52 = 0.2115.` },
    { id: 'f4-mult', name: 'General multiplication rule', tex: R`P(A\cap B) = P(A)P(B\mid A) = P(B)P(A\mid B)`, symbols: [['A ∩ B', 'joint probability']], when: 'Probability that both A and B occur; tree diagrams.', example: R`P(MGT ∩ W) = 0.25 × 0.44 = 0.11.` },
    { id: 'f4-ind', name: 'Independence', tex: R`A, B \text{ independent} \iff P(A\mid B) = P(A) \iff P(A\cap B) = P(A)P(B)`, symbols: [['independent', 'occurrence of one does not change the probability of the other']], when: 'Testing independence; multiplying probabilities of independent trials.', example: R`Coin tosses: P(HHH) = 0.5³ = 0.125.` },
    { id: 'f4-total', name: 'Law of total probability', tex: R`P(E) = \sum_{i=1}^{k} P(S_i)P(E\mid S_i)`, symbols: [['Sᵢ', 'mutually exclusive events covering the sample space'], ['E', 'any event']], when: 'Overall probability of E combining all cases (denominator of Bayes).', example: R`P(+) = 0.001(0.99) + 0.999(0.05) = 0.05094.` },
    { id: 'f4-perm', name: 'Permutations', tex: R`n! \qquad P_r^n = \frac{n!}{(n-r)!}`, symbols: [['n!', 'ways to arrange n distinct objects in a row'], ['P_r^n', 'ordered selections of r from n']], when: 'Order matters: arrangements in a row, ordered roles.', example: R`10 students in a row: \(10! = 3{,}628{,}800\).` },
    { id: 'f4-hyper', name: 'Selecting without replacement (counting)', tex: R`P(x) = \frac{\binom Kx\binom{N-K}{n-x}}{\binom Nn}`, symbols: [['N', 'items in total'], ['K', 'items of the type of interest'], ['n', 'items selected without replacement'], ['x', 'number of the type of interest selected']], when: 'Random selection without replacement from two kinds of items (committees, flagged videos).', example: R`\(\binom52\binom{10}2/\binom{15}4 = 450/1365 = 0.3297\).` },
    { id: 'f4-bayes', name: 'Bayes’ Theorem', tex: R`P(S_i\mid E) = \frac{P(S_i)P(E\mid S_i)}{\sum_j P(S_j)P(E\mid S_j)}`, symbols: [['P(Sᵢ)', 'prior probability'], ['P(E | Sᵢ)', 'likelihood of evidence'], ['P(Sᵢ | E)', 'posterior probability']], when: 'Reversing a conditional probability; updating with new evidence.', example: R`P(C | +) = 0.00099/0.05094 = 0.0194.` }
  ],
  examples: [
    { title: 'Probabilities from a contingency table', topic: 'ch4.cond', problem: 'Using the 500-household table, find P(L), P(L ∩ B̄), P(L ∪ B) and P(B̄ | L).', given: ['L: 300 (40 buy, 260 do not)', 'B total 120', 'n = 500'], formula: R`P(A\cup B) = P(A)+P(B)-P(A\cap B),\quad P(A\mid B)=\frac{P(A\cap B)}{P(B)}`, steps: [R`\(P(L) = 300/500 = 0.60\).`, R`\(P(L\cap\bar B) = 260/500 = 0.52\).`, R`\(P(L\cup B) = 0.60 + 0.24 - 40/500 = 0.60 + 0.24 - 0.08 = 0.76\).`, R`\(P(\bar B\mid L) = 0.52/0.60 = 0.8667\) (= 260/300).`], answer: '0.60, 0.52, 0.76, 0.8667', why: 'Marginals from totals, joints from cells, conditionals by restricting to a row.' },
    { title: 'Independent events: quality control', topic: 'ch4.cond', problem: 'Each item from a machine is defective with probability 0.05, independently. Three items are inspected. Find P(none defective) and P(at least one defective).', given: ['P(D) = 0.05', 'independent items'], formula: R`P(A_1\cap A_2\cap A_3) = P(A_1)P(A_2)P(A_3)`, steps: [R`P(not defective) = 0.95.`, R`\(P(\text{none}) = 0.95^3 = 0.857375\).`, R`\(P(\text{at least one}) = 1 - 0.857375 = 0.142625\).`], answer: '0.8574 and 0.1426', why: 'Independence lets us multiply; "at least one" is easiest via the complement.' },
    { title: 'Bayes with three states (oil drilling)', topic: 'ch4.bayes', problem: 'Find P(none | high) given the priors 0.7, 0.2, 0.1 and likelihoods 0.04, 0.02, 0.96.', given: ['P(none)=0.7, P(some)=0.2, P(much)=0.1', 'P(high|none)=0.04, P(high|some)=0.02, P(high|much)=0.96'], formula: R`P(S_i\mid E) = \frac{P(S_i)P(E\mid S_i)}{\sum P(S_j)P(E\mid S_j)}`, steps: [R`Joint: \(0.7(0.04) = 0.028\), \(0.2(0.02) = 0.004\), \(0.1(0.96) = 0.096\).`, R`\(P(\text{high}) = 0.028 + 0.004 + 0.096 = 0.128\).`, R`\(P(\text{none}\mid\text{high}) = 0.028/0.128 = 0.21875\).`], answer: '≈ 0.2188', why: 'Bayes divides the joint probability of the state of interest by the total probability of the evidence.' },
    { title: 'Diagnostic test with a better specificity', topic: 'ch4.bayes', problem: 'Same cancer test but false positive rate 1%. Find P(C | +).', given: ['P(C)=0.001', 'P(+|C)=0.99', 'P(+|C̄)=0.01'], formula: R`P(C\mid+) = \frac{P(C)P(+\mid C)}{P(C)P(+\mid C) + P(\bar C)P(+\mid\bar C)}`, steps: [R`Numerator: \(0.001\times0.99 = 0.00099\).`, R`Denominator: \(0.00099 + 0.999\times0.01 = 0.00099 + 0.00999 = 0.01098\).`, R`\(P(C\mid +) = 0.00099/0.01098 = 0.0902\).`], answer: '≈ 0.0902', why: 'Reducing false positives raises the posterior, but with a rare disease it is still below 10%.' }
  ],
  mistakes: [
    { m: 'Adding P(A) + P(B) for events that overlap.', fix: 'Use the full addition rule and subtract P(A ∩ B) unless A and B are mutually exclusive.' },
    { m: 'Confusing P(A | B) with P(B | A).', fix: 'P(+ | cancer) = 0.99 is NOT P(cancer | +) = 0.019. Use Bayes to reverse.' },
    { m: 'Thinking mutually exclusive means independent.', fix: 'Mutually exclusive events (with positive probabilities) are always dependent.' },
    { m: 'Dividing by the grand total for a conditional probability.', fix: 'Divide by the total of the GIVEN event (restrict the sample space).' },
    { m: 'Multiplying probabilities of dependent events directly.', fix: 'Use P(A)P(B | A) unless independence is established.' },
    { m: 'Forgetting that probabilities of all outcomes must sum to 1.', fix: 'Check your tree: the leaf probabilities sum to 1.' }
  ],
  summary: {
    concepts: ['Experiment, sample space, outcome, event', 'Classical, relative frequency, subjective probability', 'Complement, union, intersection, mutually exclusive', 'Addition rule; contingency-table probabilities', 'Conditional probability; general multiplication rule; independence', 'Law of total probability; Bayes’ Theorem (prior → posterior)'],
    definitions: [['Sample space', 'Set of all possible outcomes'], ['Event', 'Set of sample space outcomes'], ['Mutually exclusive', 'No outcomes in common; P(A ∩ B) = 0'], ['Independent', 'P(A | B) = P(A)'], ['Prior / posterior', 'Probability before / after observing evidence']],
    formulas: [R`P(\bar A)=1-P(A)`, R`P(A\cup B)=P(A)+P(B)-P(A\cap B)`, R`P(A\mid B)=\frac{P(A\cap B)}{P(B)}`, R`P(A\cap B)=P(A)P(B\mid A)`, R`P(S_i\mid E)=\frac{P(S_i)P(E\mid S_i)}{\sum P(S_j)P(E\mid S_j)}`],
    remember: ['Rare disease + imperfect test → low posterior (0.019)', 'Novartis: P(MGT|W)=0.2115, P(MGT|M)=0.2917', 'Oil: P(much|high)=0.75'],
    tips: ['Draw a tree or a contingency table for every multi-step problem', 'Write events with letters and translate "and"/"or"/"given" into ∩, ∪, |']
  },
  quiz: [
    { t: 'mcq', topic: 'ch4.count', q: 'A chairperson and a secretary are chosen from a 4-person committee. The number of ways is:', o: ['C(4,2) = 6', '4 × 3 = 12', '4! = 24', '2! = 2'], a: 1, exp: 'Ordered roles → permutations: 4 choices for chair, then 3 for secretary = 12 (= 4!/2!).' },
    { t: 'num', topic: 'ch4.count', q: '15 videos, 5 misleading; 4 chosen without replacement. P(none misleading)? (4 decimals)', a: 0.1538, tol: 0.0003, exp: 'C(10,4)/C(15,4) = 210/1365 = 0.1538.' },
    { t: 'mcq', topic: 'ch4.concept', q: 'A company president estimates a 0.7 probability that a venture succeeds, based on experience. This is the:', o: ['Classical method', 'Relative frequency method', 'Subjective method', 'Bayes method'], a: 2, exp: 'Experience/intuition-based assessment is the subjective method.' },
    { t: 'mcq', topic: 'ch4.concept', q: 'Which of the following can NOT be a probability?', o: ['0', '0.999', '1', '1.2'], a: 3, exp: 'Probabilities lie between 0 and 1 inclusive.' },
    { t: 'num', topic: 'ch4.events', q: 'A student guesses on 3 true/false questions. What is the probability of exactly 2 correct? (decimal)', a: 0.375, tol: 0.001, exp: 'Outcomes CCI, CIC, ICC: 3 of 8 equally likely outcomes → 3/8 = 0.375.' },
    { t: 'num', topic: 'ch4.rules', q: 'P(A) = 0.35. Find P(Ā).', a: 0.65, tol: 0.001, exp: '1 − 0.35 = 0.65.' },
    { t: 'num', topic: 'ch4.rules', q: 'P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. Find P(A ∪ B).', a: 0.7, tol: 0.001, exp: '0.5 + 0.4 − 0.2 = 0.7.' },
    { t: 'num', topic: 'ch4.rules', q: 'One card from a standard 52-card deck. P(jack or red card)? (4 decimals)', a: 0.5385, tol: 0.0005, exp: '4/52 + 26/52 − 2/52 = 28/52 = 0.5385 (two red jacks counted once).' },
    { t: 'tf', topic: 'ch4.rules', q: 'If A and B are mutually exclusive, then P(A ∩ B) = 0.', a: true, exp: 'Mutually exclusive events share no outcomes.' },
    { t: 'num', topic: 'ch4.cond', q: 'P(A ∩ B) = 0.12 and P(B) = 0.4. Find P(A | B).', a: 0.3, tol: 0.001, exp: 'P(A | B) = 0.12/0.4 = 0.3.' },
    { t: 'mcq', topic: 'ch4.cond', q: 'P(A) = 0.3, P(B) = 0.5, P(A ∩ B) = 0.15. Are A and B independent?', o: ['Yes, because P(A)P(B) = P(A ∩ B)', 'No, because P(A ∩ B) ≠ 0', 'No, because P(A) ≠ P(B)', 'Cannot be determined'], a: 0, exp: '0.3 × 0.5 = 0.15 = P(A ∩ B), so A and B are independent. A non-zero intersection does not imply dependence.' },
    { t: 'tf', topic: 'ch4.cond', q: 'Two mutually exclusive events with positive probabilities are independent.', a: false, exp: 'If one occurs the other cannot, so P(B | A) = 0 ≠ P(B): they are dependent.' },
    { t: 'num', topic: 'ch4.cond', q: 'Novartis case: P(MGT) = 0.25, P(W | MGT) = 0.44, P(W) = 0.52. Find P(MGT | W). (4 decimals)', a: 0.2115, tol: 0.0005, exp: 'P(MGT ∩ W) = 0.25 × 0.44 = 0.11; P(MGT | W) = 0.11/0.52 = 0.2115.' },
    { t: 'num', topic: 'ch4.bayes', q: 'Disease prevalence 0.1%, P(+|D) = 0.99, P(+|no D) = 0.05. Find P(D | +). (4 decimals)', a: 0.0194, tol: 0.0005, exp: '0.00099/(0.00099 + 0.04995) = 0.00099/0.05094 = 0.0194.' },
    { t: 'mcq', topic: 'ch4.bayes', q: 'In Bayes’ Theorem, P(Sᵢ) is called the:', o: ['Posterior probability', 'Prior probability', 'Joint probability', 'Likelihood ratio'], a: 1, exp: 'P(Sᵢ) is the prior (before evidence); P(Sᵢ | E) is the posterior.' },
    { t: 'num', topic: 'ch4.bayes', q: 'Oil drilling: P(high) = 0.128 and P(much ∩ high) = 0.096. Find P(much | high).', a: 0.75, tol: 0.001, exp: '0.096/0.128 = 0.75.' },
    { t: 'mcq', topic: 'ch4.rules', cat: 'chart', q: 'Which event is shaded in this Venn diagram?', chart: function () { return Charts.venn({ shade: 'AnotB' }); }, o: ['A ∪ B', 'A ∩ B', 'A and not B (A ∩ B̄)', 'Complement of A'], a: 2, exp: 'Only the part of A outside B is shaded: outcomes in A but not in B.' },
    { t: 'num', topic: 'ch4.cond', q: 'A fair coin is tossed 4 times. Probability of 4 heads? (4 decimals)', a: 0.0625, tol: 0.0001, exp: 'Independent tosses: 0.5⁴ = 0.0625.' },
    { t: 'fill', topic: 'ch4.concept', q: 'The set of all possible outcomes of an experiment is called the ______ ______.', a: ['sample space'], exp: 'Definition from Section 4.1.' }
  ],
  exercises: [
    { id: 'e4-1', topic: 'ch4.events', level: 1, q: 'Two fair dice are rolled. Probability that the sum is 7? (4 decimals)', a: 0.1667, tol: 0.0005, hint: 'There are 36 equally likely outcomes; count pairs that sum to 7.', sol: R`(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → \(6/36 = 0.1667\).` },
    { id: 'e4-2', topic: 'ch4.rules', level: 1, q: 'One card: probability of a heart or a king? (4 decimals)', a: 0.3077, tol: 0.0005, hint: 'Addition rule; the king of hearts is in both.', sol: R`\(13/52 + 4/52 - 1/52 = 16/52 = 0.3077\).` },
    { id: 'e4-3', topic: 'ch4.rules', level: 2, q: 'P(A) = 0.6, P(B) = 0.5, P(A ∪ B) = 0.8. Find P(A ∩ B).', a: 0.3, tol: 0.001, hint: 'Rearrange the addition rule.', sol: R`\(P(A\cap B) = 0.6 + 0.5 - 0.8 = 0.3\).` },
    { id: 'e4-4', topic: 'ch4.cond', level: 2, q: 'Table: High income 200 (80 buy), Low 300 (40 buy). Find P(H | B), the probability a buyer is high income. (4 decimals)', a: 0.6667, tol: 0.0005, hint: 'Restrict to the B column (120 buyers).', sol: R`\(80/120 = 0.6667\).` },
    { id: 'e4-5', topic: 'ch4.cond', level: 2, q: 'P(A) = 0.4, P(B | A) = 0.25. Find P(A ∩ B).', a: 0.1, tol: 0.001, hint: 'General multiplication rule.', sol: R`\(0.4\times0.25 = 0.10\).` },
    { id: 'e4-6', topic: 'ch4.cond', level: 3, q: 'Two cards drawn without replacement. Probability both are aces? (4 decimals)', a: 0.0045, tol: 0.0002, hint: 'P(A1)·P(A2 | A1).', sol: R`\(\frac{4}{52}\times\frac{3}{51} = \frac{12}{2652} = 0.0045\).` },
    { id: 'e4-7', topic: 'ch4.cond', level: 3, q: 'Novartis case: find P(MGT | M) given P(MGT) = 0.25, P(M | MGT) = 0.56, P(M) = 0.48. (4 decimals)', a: 0.2917, tol: 0.0005, hint: 'Joint = 0.25 × 0.56, then divide by P(M).', sol: R`\(0.14/0.48 = 0.2917\).` },
    { id: 'e4-8', topic: 'ch4.bayes', level: 3, q: 'Factory: machine A makes 60% of items (2% defective), machine B 40% (5% defective). Probability a random item is defective? (4 decimals)', a: 0.032, tol: 0.0005, hint: 'Law of total probability.', sol: R`\(0.6(0.02) + 0.4(0.05) = 0.012 + 0.020 = 0.032\).` },
    { id: 'e4-9', topic: 'ch4.bayes', level: 4, q: 'Same factory: an item is defective. Probability it came from machine B? (4 decimals)', a: 0.625, tol: 0.0005, hint: 'Bayes: joint for B divided by P(defective).', sol: R`\(0.020/0.032 = 0.625\).` },
    { id: 'e4-10', topic: 'ch4.bayes', level: 4, q: 'Exam-style: prevalence 2%, sensitivity P(+|D) = 0.95, false positive rate 0.08. Find P(D | +). (4 decimals)', a: 0.1951, tol: 0.0005, hint: 'Numerator 0.02 × 0.95; denominator adds 0.98 × 0.08.', sol: R`\(0.019/(0.019 + 0.0784) = 0.019/0.0974 = 0.1951\).` },
    { id: 'e4-11', topic: 'ch4.events', level: 2, q: 'Pop quiz with 3 questions, blind guessing: P(at least one correct)? (decimal)', a: 0.875, tol: 0.001, hint: 'Use the complement of "none correct".', sol: R`\(1 - 1/8 = 7/8 = 0.875\).` },
    { id: 'e4-12', topic: 'ch4.count', level: 2, q: 'How many different 3-person committees can be chosen from 9 people?', a: 84, tol: 0, hint: 'Order does not matter: use a combination.', sol: R`\(\binom93 = \frac{9!}{3!\,6!} = \frac{9\cdot8\cdot7}{6} = 84\).` },
    { id: 'e4-13', topic: 'ch4.count', level: 3, q: 'A box has 12 bulbs, 4 defective. Choose 3 without replacement. P(exactly 1 defective)? (4 decimals)', a: 0.5091, tol: 0.0003, hint: 'C(4,1)·C(8,2) / C(12,3).', sol: R`\(\frac{\binom41\binom82}{\binom{12}3} = \frac{4\times28}{220} = \frac{112}{220} = 0.5091\).` },
    { id: 'e4-14', topic: 'ch4.count', level: 4, q: 'Exam-style: 5 different books (2 of them statistics books) are placed in a row at random. Probability the 2 statistics books are next to each other? (4 decimals)', a: 0.4, tol: 0.0003, hint: 'Glue the two books into one block: 4! arrangements × 2! inside the block.', sol: R`\(\frac{4!\,2!}{5!} = \frac{48}{120} = 0.4\).` }
  ],
  flashcards: [
    ['Permutation vs combination', 'Order matters (arrangements, ordered roles) → permutation n!/(n−r)!. Order does not matter (committees, samples) → combination n!/(r!(n−r)!).'],
    ['P(x of K chosen) without replacement', 'C(K,x)·C(N−K, n−x) / C(N,n). Not binomial, because draws without replacement are dependent.'],
    ['Objects that must stand together', 'Glue them into one block; arrange the units, then multiply by the arrangements inside the block (e.g. 7!·4!/10!).'],
    ['Experiment', 'Any process of observation with an uncertain outcome.'],
    ['Sample space', 'The set of all possible outcomes of an experiment.'],
    ['Event', 'A set of sample space outcomes; P(event) = sum of its outcomes’ probabilities.'],
    ['Three ways to assign probability', 'Classical (equally likely), relative frequency (long run), subjective (judgement).'],
    ['Complement rule', 'P(Ā) = 1 − P(A).'],
    ['Addition rule', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).'],
    ['Mutually exclusive', 'No common outcomes: P(A ∩ B) = 0.'],
    ['Conditional probability', 'P(A | B) = P(A ∩ B)/P(B): restrict the sample space to B.'],
    ['General multiplication rule', 'P(A ∩ B) = P(A)P(B | A).'],
    ['Independence test', 'P(A | B) = P(A), or P(A ∩ B) = P(A)P(B).'],
    ['Mutually exclusive vs independent', 'Mutually exclusive events (positive probabilities) are always DEPENDENT.'],
    ['Law of total probability', 'P(E) = Σ P(Sᵢ)P(E | Sᵢ) over a partition Sᵢ.'],
    ['Bayes’ Theorem', 'P(Sᵢ | E) = P(Sᵢ)P(E | Sᵢ) / Σ P(Sⱼ)P(E | Sⱼ).'],
    ['Prior vs posterior', 'Prior P(Sᵢ): before evidence. Posterior P(Sᵢ | E): after evidence.'],
    ['Why is P(cancer | +) only 0.019?', 'The disease is rare (0.1%), so false positives from healthy people far outnumber true positives.']
  ]
});
