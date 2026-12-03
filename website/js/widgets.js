/* Interactive learning widgets embedded in chapter pages via <div data-widget="name"> */
var WIDGETS = (function () {
  function h(html) { var d = document.createElement('div'); d.innerHTML = html; return d; }
  function num(el, sel) { return parseFloat(el.querySelector(sel).value); }
  function parseData(s) { return String(s).split(/[\s,;]+/).map(function (v) { return parseFloat(v); }).filter(function (v) { return !isNaN(v); }); }
  function math(el) { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch (e) { } }
  function shell(title, sub, body) { return '<div class="widget"><div class="widget-head"><span class="widget-badge">Interactive</span><h4>' + title + '</h4><p>' + sub + '</p></div>' + body + '</div>'; }
  function field(label, id, val, attrs) { return '<label class="fld"><span>' + label + '</span><input type="number" data-k="' + id + '" value="' + val + '" ' + (attrs || '') + '></label>'; }
  function slider(label, id, val, min, max, step) { return '<label class="fld sl"><span>' + label + ' = <b data-v="' + id + '">' + val + '</b></span><input type="range" data-k="' + id + '" value="' + val + '" min="' + min + '" max="' + max + '" step="' + step + '"></label>'; }

  var W = {};

  W.freq = function (el) {
    el.innerHTML = shell('Frequency distribution builder', 'Paste quantitative data; the course 5-step method is applied automatically.',
      '<textarea class="data-in" rows="3" aria-label="data">' + DATA.payment.join(', ') + '</textarea><div class="row"><button class="btn sm" data-act="go">Build table</button><button class="btn sm ghost" data-act="mile">Load car mileages</button><button class="btn sm ghost" data-act="pay">Load payment times</button></div><div class="w-out"></div>');
    var ta = el.querySelector('textarea'), out = el.querySelector('.w-out');
    function run() {
      var d = parseData(ta.value); if (d.length < 2) { out.innerHTML = '<p class="bad">Enter at least two numbers.</p>'; return; }
      var n = d.length, K = 1; while (Math.pow(2, K) < n) K++;
      var mn = Math.min.apply(null, d), mx = Math.max.apply(null, d), raw = (mx - mn) / K;
      var dec = d.some(function (v) { return Math.round(v) !== v; }) ? 1 : 0, unit = dec ? 0.1 : 1;
      var L = Math.ceil(raw / unit - 1e-9) * unit; if (L * K < mx - mn + unit - 1e-9) L += unit; L = M.round(L, dec);
      var rows = [], edges = [], counts = [], cum = 0;
      for (var i = 0; i < K; i++) {
        var lo = M.round(mn + i * L, dec), hi = M.round(lo + L - unit, dec);
        var c = d.filter(function (v) { return v >= lo - 1e-9 && v <= hi + 1e-9; }).length; cum += c;
        rows.push([lo.toFixed(dec) + ' – ' + hi.toFixed(dec), c, (c / n).toFixed(4), cum, M.round(lo - unit / 2, dec + 1) + ', ' + M.round(hi + unit / 2, dec + 1), M.round((lo + hi) / 2, dec + 1)]);
        edges.push(M.round(lo - unit / 2, dec + 1)); counts.push(c);
      }
      edges.push(M.round(mn + K * L - unit / 2, dec + 1));
      var lost = n - cum;
      out.innerHTML = '<ol class="steps small"><li>n = ' + n + ': \\(2^{' + (K - 1) + '} = ' + Math.pow(2, K - 1) + ' < ' + n + ' \\le 2^{' + K + '} = ' + Math.pow(2, K) + '\\) → K = <b>' + K + '</b></li><li>Class length: (' + mx + ' − ' + mn + ')/' + K + ' = ' + M.fmt(raw, 4) + ' → round up to <b>' + L + '</b></li><li>Classes start at the smallest value ' + mn + '.</li></ol>' +
        Charts.table(['Class', 'Frequency', 'Relative freq.', 'Cumulative', 'Boundaries', 'Midpoint'], rows.concat([{ cls: 'total', cells: ['Total', cum, (cum / n).toFixed(4), '', '', ''] }])) + (lost ? '<p class="bad small">Note: ' + lost + ' value(s) fell outside the classes; widen L.</p>' : '') +
        Charts.histogram({ edges: edges, counts: counts, xLabel: 'Class boundaries' });
      math(out);
    }
    el.querySelector('[data-act=go]').onclick = run;
    el.querySelector('[data-act=mile]').onclick = function () { ta.value = DATA.mileage.join(', '); run(); };
    el.querySelector('[data-act=pay]').onclick = function () { ta.value = DATA.payment.join(', '); run(); };
    run();
  };

  W.desc = function (el) {
    el.innerHTML = shell('Descriptive statistics calculator', 'Enter a sample; every statistic is computed with the course formulas (sample variance uses n − 1; percentiles use the course rule).',
      '<textarea class="data-in" rows="2" aria-label="data">' + DATA.dvd.join(', ') + '</textarea><div class="row"><button class="btn sm" data-act="go">Calculate</button><button class="btn sm ghost" data-act="pay">Payment times</button><button class="btn sm ghost" data-act="sal">Salaries</button></div><div class="w-out"></div>');
    var ta = el.querySelector('textarea'), out = el.querySelector('.w-out');
    function run() {
      var d = parseData(ta.value); if (d.length < 2) { out.innerHTML = '<p class="bad">Enter at least two numbers.</p>'; return; }
      var n = d.length, m = M.mean(d), v = M.variance(d), s = Math.sqrt(v), q1 = M.percentile(d, 25), md = M.median(d), q3 = M.percentile(d, 75), iqr = q3 - q1, mo = M.modes(d), so = M.sorted(d);
      var lf = q1 - 1.5 * iqr, uf = q3 + 1.5 * iqr, out1 = d.filter(function (x) { return x < lf || x > uf; });
      var inside = so.filter(function (x) { return x >= lf && x <= uf; });
      var stats = [['n', n], ['Mean x̄', M.fmt(m, 4)], ['Median', md], ['Mode', mo.length ? mo.join(', ') : 'none'], ['Range', M.fmt(so[n - 1] - so[0], 4)], ['Variance s²', M.fmt(v, 4)], ['Std. dev. s', M.fmt(s, 4)], ['CV', M.fmt(s / m * 100, 2) + '%'], ['Q1', q1], ['Q3', q3], ['IQR', M.fmt(iqr, 4)], ['Inner fences', M.fmt(lf, 3) + ', ' + M.fmt(uf, 3)], ['Outliers', out1.length ? out1.join(', ') : 'none']];
      out.innerHTML = '<p class="small mono">Sorted: ' + so.join(', ') + '</p><div class="stat-grid">' + stats.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div>' +
        Charts.boxplot({ boxes: [{ label: 'Sample', stats: [inside[0], q1, md, q3, inside[inside.length - 1]], outliers: out1, fences: [lf, uf] }], min: Math.min(so[0], lf) - iqr * 0.1 - 0.5, max: Math.max(so[n - 1], uf) + iqr * 0.1 + 0.5, annotate: true });
    }
    el.querySelector('[data-act=go]').onclick = run;
    el.querySelector('[data-act=pay]').onclick = function () { ta.value = DATA.payment.join(', '); run(); };
    el.querySelector('[data-act=sal]').onclick = function () { ta.value = DATA.salaries.join(', '); run(); };
    run();
  };

  W.normal = function (el) {
    el.innerHTML = shell('Normal probability explorer', 'Choose μ, σ and the interval. The steps mirror the exam procedure: standardize, round z to 2 decimals, use the cumulative table.',
      '<div class="fld-row">' + field('μ', 'mu', 33) + field('σ', 'sd', 0.7, 'min="0.0001" step="any"') + '<label class="fld"><span>Find</span><select data-k="mode"><option value="btw">P(a ≤ x ≤ b)</option><option value="lt">P(x ≤ a)</option><option value="gt">P(x ≥ a)</option></select></label>' + field('a', 'a', 32, 'step="any"') + field('b', 'b', 35, 'step="any"') + '</div><div class="w-out"></div>');
    var out = el.querySelector('.w-out');
    function run() {
      var mu = num(el, '[data-k=mu]'), sd = num(el, '[data-k=sd]'), a = num(el, '[data-k=a]'), b = num(el, '[data-k=b]'), mode = el.querySelector('[data-k=mode]').value;
      el.querySelector('[data-k=b]').parentNode.style.display = mode === 'btw' ? '' : 'none';
      if (!(sd > 0) || isNaN(mu) || isNaN(a)) { out.innerHTML = '<p class="bad">Enter valid numbers (σ > 0).</p>'; return; }
      var za = M.round((a - mu) / sd, 2), zb = M.round((b - mu) / sd, 2), pa = M.phiT(za), pb = M.phiT(zb), p, steps, shade;
      if (mode === 'btw') { if (b < a) { out.innerHTML = '<p class="bad">Need a ≤ b.</p>'; return; } p = pb - pa; shade = [a, b]; steps = '\\(z_a = (' + a + ' - ' + mu + ')/' + sd + ' = ' + za.toFixed(2) + '\\), \\(z_b = (' + b + ' - ' + mu + ')/' + sd + ' = ' + zb.toFixed(2) + '\\)<br>\\(P = ' + pb.toFixed(4) + ' - ' + pa.toFixed(4) + ' = ' + p.toFixed(4) + '\\)'; }
      else if (mode === 'lt') { p = pa; shade = [mu - 5 * sd, a]; steps = '\\(z = (' + a + ' - ' + mu + ')/' + sd + ' = ' + za.toFixed(2) + '\\) → table: \\(P(z \\le ' + za.toFixed(2) + ') = ' + p.toFixed(4) + '\\)'; }
      else { p = 1 - pa; shade = [a, mu + 5 * sd]; steps = '\\(z = ' + za.toFixed(2) + '\\) → \\(P(z \\ge ' + za.toFixed(2) + ') = 1 - ' + pa.toFixed(4) + ' = ' + p.toFixed(4) + '\\)'; }
      out.innerHTML = Charts.normal({ mu: mu, sd: sd, shade: shade, marks: [{ x: mu, label: 'μ' }].concat(mode === 'btw' ? [{ x: a, label: String(a) }, { x: b, label: String(b) }] : [{ x: a, label: String(a) }]).filter(function (m) { return Math.abs(m.x - mu) <= 3.8 * sd; }), h: 240 }) + '<div class="result-line">' + steps + '<div class="big">Probability = ' + p.toFixed(4) + '</div></div>';
      math(out);
    }
    el.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', run); });
    run();
  };

  W.binomial = function (el) {
    el.innerHTML = shell('Binomial explorer', 'Move the sliders: watch the shape change and see p(x) computed with the formula.',
      '<div class="fld-row">' + slider('n', 'n', 10, 1, 40, 1) + slider('p', 'p', 0.2, 0.01, 0.99, 0.01) + slider('x', 'x', 2, 0, 40, 1) + '</div><div class="w-out"></div>');
    var out = el.querySelector('.w-out');
    function run() {
      var n = num(el, '[data-k=n]'), p = num(el, '[data-k=p]'), xi = el.querySelector('[data-k=x]'); xi.max = n; var x = Math.min(num(el, '[data-k=x]'), n); xi.value = x;
      el.querySelectorAll('[data-v]').forEach(function (b) { b.textContent = el.querySelector('[data-k=' + b.getAttribute('data-v') + ']').value; });
      var xs = [], ps = []; for (var i = 0; i <= n; i++) { xs.push(i); ps.push(M.binom(i, n, p)); }
      var px = M.binom(x, n, p), cdf = M.binomCdf(x, n, p), mu = n * p, sd = Math.sqrt(n * p * (1 - p));
      out.innerHTML = Charts.pmf({ xs: xs, ps: ps, highlight: function (k) { return k === x; }, showValues: n <= 12, meanLine: mu, h: 250 }) +
        '<div class="result-line">\\(p(' + x + ') = \\binom{' + n + '}{' + x + '}(' + p + ')^{' + x + '}(' + M.round(1 - p, 2) + ')^{' + (n - x) + '} = ' + M.comb(n, x) + '\\times' + M.fmt(Math.pow(p, x), 6) + '\\times' + M.fmt(Math.pow(1 - p, n - x), 6) + ' = ' + px.toFixed(4) + '\\)<br>' +
        '\\(P(x\\le' + x + ') = ' + cdf.toFixed(4) + '\\), \\(P(x\\ge' + x + ') = ' + (1 - cdf + px).toFixed(4) + '\\)<br>\\(\\mu = np = ' + M.fmt(mu, 3) + '\\), \\(\\sigma = \\sqrt{npq} = ' + sd.toFixed(4) + '\\)' + (n * p >= 5 && n * (1 - p) >= 5 ? ' — normal approximation OK (np ≥ 5, nq ≥ 5)' : '') + '</div>';
      math(out);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', run); });
    run();
  };

  W.bayes = function (el) {
    el.innerHTML = shell('Bayes\u2019 Theorem calculator', 'Medical test: change prevalence, sensitivity and false positive rate. Notice how the posterior depends on the prior.',
      '<div class="fld-row">' + field('Prior P(C)', 'pr', 0.001, 'step="any" min="0" max="1"') + field('P(+ | C)', 'se', 0.99, 'step="any" min="0" max="1"') + field('P(+ | C̄)', 'fp', 0.05, 'step="any" min="0" max="1"') + '</div><div class="w-out"></div>');
    var out = el.querySelector('.w-out');
    function run() {
      var pr = num(el, '[data-k=pr]'), se = num(el, '[data-k=se]'), fp = num(el, '[data-k=fp]');
      if ([pr, se, fp].some(function (v) { return isNaN(v) || v < 0 || v > 1; })) { out.innerHTML = '<p class="bad">Probabilities must be between 0 and 1.</p>'; return; }
      var j1 = pr * se, j2 = (1 - pr) * fp, tot = j1 + j2, post = tot ? j1 / tot : 0;
      out.innerHTML = '<div class="result-line">\\(P(+) = ' + pr + '(' + se + ') + ' + M.fmt(1 - pr, 4) + '(' + fp + ') = ' + M.fmt(j1, 6) + ' + ' + M.fmt(j2, 6) + ' = ' + M.fmt(tot, 6) + '\\)<br>\\(P(C\\mid +) = \\dfrac{' + M.fmt(j1, 6) + '}{' + M.fmt(tot, 6) + '} = ' + post.toFixed(4) + '\\)</div>' +
        '<div class="meter"><div class="meter-bar" style="width:' + (post * 100) + '%"></div><span>Posterior ' + (post * 100).toFixed(2) + '%  vs prior ' + (pr * 100).toFixed(2) + '%</span></div>' +
        '<p class="small muted">Out of 100,000 people: about ' + Math.round(pr * 1e5 * se) + ' true positives and ' + Math.round((1 - pr) * 1e5 * fp) + ' false positives test +.</p>';
      math(out);
    }
    el.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', run); });
    run();
  };

  W.clt = function (el) {
    el.innerHTML = shell('Central Limit Theorem simulator', 'Draw 2,000 random samples of size n from a population and plot the 2,000 sample means.',
      '<div class="fld-row"><label class="fld"><span>Population</span><select data-k="pop"><option value="exp">Right-skewed (exponential, μ = σ = 10)</option><option value="uni">Uniform 0–20 (μ = 10, σ = 5.77)</option><option value="norm">Normal (μ = 10, σ = 4)</option></select></label>' + slider('n', 'n', 5, 1, 60, 1) + '<button class="btn sm" data-act="go">Simulate</button></div><div class="w-out"></div>');
    var out = el.querySelector('.w-out');
    function draw(pop, r) { return pop === 'exp' ? M.expRand(10, r) : pop === 'uni' ? r() * 20 : 10 + 4 * M.normRand(r); }
    function run() {
      var pop = el.querySelector('[data-k=pop]').value, n = num(el, '[data-k=n]'); el.querySelector('[data-v=n]').textContent = n;
      var r = Math.random, means = [], sigma = pop === 'exp' ? 10 : pop === 'uni' ? 20 / Math.sqrt(12) : 4;
      for (var k = 0; k < 2000; k++) { var s = 0; for (var i = 0; i < n; i++) s += draw(pop, r); means.push(s / n); }
      var lo = 0, hi = pop === 'exp' && n < 4 ? 40 : 20, bins = 30, w = (hi - lo) / bins, counts = new Array(bins).fill(0), edges = [];
      for (var b = 0; b <= bins; b++) edges.push(M.round(lo + b * w, 3));
      means.forEach(function (m) { var j = Math.floor((m - lo) / w); if (j >= 0 && j < bins) counts[j]++; });
      var popPts = []; for (var t = 0; t <= 400; t++) { var x = lo + (hi - lo) * t / 400; popPts.push(x); }
      out.innerHTML = '<div class="mini-grid two">' + Charts.curve({ fn: function (x) { return pop === 'exp' ? (x < 0 ? 0 : Math.exp(-x / 10) / 10) : pop === 'uni' ? (x >= 0 && x <= 20 ? 0.05 : 0) : M.normPdf(x, 10, 4); }, xmin: lo, xmax: hi, w: 360, h: 220, title: 'Population' }) +
        Charts.histogram({ edges: edges, counts: counts, showValues: false, w: 360, h: 220, title: 'Sample means (n = ' + n + ')', tickVals: [0, 5, 10, 15, 20].filter(function (v) { return v <= hi; }), yLabel: 'count' }) + '</div>' +
        '<div class="result-line">Mean of the sample means = <b>' + M.mean(means).toFixed(3) + '</b> (theory μ = 10). SD of the sample means = <b>' + M.sd(means).toFixed(3) + '</b> (theory σ/√n = ' + (sigma / Math.sqrt(n)).toFixed(3) + ').</div>';
    }
    el.querySelector('[data-act=go]').onclick = run;
    el.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('change', run); });
    el.querySelector('[data-k=n]').addEventListener('input', function () { el.querySelector('[data-v=n]').textContent = this.value; });
    run();
  };

  W.ci = function (el) {
    el.innerHTML = shell('Confidence interval simulator', 'True μ = 50, σ = 10. Each line is one sample\u2019s z-interval. Red intervals miss μ.',
      '<div class="fld-row"><label class="fld"><span>Confidence</span><select data-k="lev"><option value="1.645">90%</option><option value="1.96" selected>95%</option><option value="2.575">99%</option></select></label>' + slider('n', 'n', 25, 4, 100, 1) + '<button class="btn sm" data-act="go">Draw 50 samples</button></div><div class="w-out"></div>');
    var out = el.querySelector('.w-out'), total = 0, hits = 0;
    function run() {
      var z = num(el, '[data-k=lev]'), n = num(el, '[data-k=n]'); el.querySelector('[data-v=n]').textContent = n;
      var Wd = 640, H = 50 * 7 + 30, b = '', sx = function (v) { return 20 + (v - 38) / 24 * 600; }, cnt = 0;
      b += '<line x1="' + sx(50) + '" y1="5" x2="' + sx(50) + '" y2="' + (H - 18) + '" class="refline"/><text x="' + sx(50) + '" y="' + (H - 4) + '" class="clabel" text-anchor="middle">μ = 50</text>';
      for (var i = 0; i < 50; i++) {
        var s = 0; for (var j = 0; j < n; j++) s += 50 + 10 * M.normRand(); var xb = s / n, e = z * 10 / Math.sqrt(n), ok = xb - e <= 50 && 50 <= xb + e; if (ok) cnt++;
        var y = 10 + i * 7; b += '<line x1="' + sx(Math.max(38, xb - e)) + '" y1="' + y + '" x2="' + sx(Math.min(62, xb + e)) + '" y2="' + y + '" class="' + (ok ? 'ciok' : 'cibad') + ' thin"/>';
      }
      total += 50; hits += cnt;
      out.innerHTML = '<svg class="chart" viewBox="0 0 ' + Wd + ' ' + H + '">' + b + '</svg><div class="result-line">This run: <b>' + cnt + '/50</b> intervals contain μ (' + (cnt * 2) + '%). All runs so far: <b>' + hits + '/' + total + '</b> = ' + (hits / total * 100).toFixed(1) + '%. Margin of error = ' + z + ' × 10/√' + n + ' = ' + (z * 10 / Math.sqrt(n)).toFixed(3) + '.</div>';
    }
    el.querySelector('[data-act=go]').onclick = run;
    el.querySelector('[data-k=lev]').addEventListener('change', function () { total = 0; hits = 0; run(); });
    el.querySelector('[data-k=n]').addEventListener('change', function () { total = 0; hits = 0; run(); });
    el.querySelector('[data-k=n]').addEventListener('input', function () { el.querySelector('[data-v=n]').textContent = this.value; });
    run();
  };

  W.regression = function (el) {
    el.innerHTML = shell('Regression lab', 'Pick a course data set or type your own x and y values. All least-squares quantities are computed with the course formulas.',
      '<div class="fld-row"><label class="fld"><span>Data set</span><select data-k="ds"><option value="fuel">Fuel consumption vs temperature</option><option value="house">House price vs size</option><option value="unemployment">Unemployment vs year</option><option value="custom">Custom…</option></select></label><label class="fld chk"><input type="checkbox" data-k="res"> show residuals</label></div>' +
      '<div class="custom" hidden><label class="fld w100"><span>x values</span><input type="text" data-k="cx" value="1, 2, 3, 4, 5"></label><label class="fld w100"><span>y values</span><input type="text" data-k="cy" value="3, 5, 6, 8, 8"></label></div><div class="w-out"></div>');
    var out = el.querySelector('.w-out');
    function run() {
      var ds = el.querySelector('[data-k=ds]').value, x, y; el.querySelector('.custom').hidden = ds !== 'custom';
      if (ds === 'custom') { x = parseData(el.querySelector('[data-k=cx]').value); y = parseData(el.querySelector('[data-k=cy]').value); } else { x = DATA[ds].x; y = DATA[ds].y; }
      if (x.length !== y.length || x.length < 3) { out.innerHTML = '<p class="bad">Need at least 3 (x, y) pairs with equal counts.</p>'; return; }
      var r = M.regress(x, y), n = r.n, df = n - 2, t = M.tCrit(df, 0.025), tstat = r.b1 / r.sb1;
      var rows = [['n', n], ['Σx', M.fmt(r.sx, 4)], ['Σy', M.fmt(r.sy, 4)], ['Σx²', M.fmt(r.sxx, 4)], ['Σxy', M.fmt(r.sxy, 4)], ['SSxy', M.fmt(r.SSxy, 4)], ['SSxx', M.fmt(r.SSxx, 4)], ['b₁', M.fmt(r.b1, 5)], ['b₀', M.fmt(r.b0, 4)], ['SSE', M.fmt(r.sse, 4)], ['s', M.fmt(r.s, 4)], ['r²', M.fmt(r.r2, 4)], ['r', M.fmt(r.r, 4)], ['t (H₀: β₁ = 0)', M.fmt(tstat, 3)], ['t₀.₀₂₅, df ' + df, t]];
      out.innerHTML = Charts.scatter({ points: x.map(function (v, i) { return [v, y[i]]; }), line: { b0: r.b0, b1: r.b1 }, residuals: el.querySelector('[data-k=res]').checked, note: 'ŷ = ' + M.fmt(r.b0, 4) + (r.b1 < 0 ? ' − ' : ' + ') + M.fmt(Math.abs(r.b1), 5) + 'x' }) +
        '<div class="stat-grid">' + rows.map(function (q) { return '<div><span>' + q[0] + '</span><b>' + q[1] + '</b></div>'; }).join('') + '</div><p class="small">' + (Math.abs(tstat) > t ? 'Since |t| > t₀.₀₂₅, reject H₀: β₁ = 0 at α = 0.05 — x is significantly related to y.' : 'Since |t| ≤ t₀.₀₂₅, do not reject H₀ at α = 0.05.') + ' ' + M.fmt(r.r2 * 100, 2) + '% of the variation in y is explained by x.</p>';
    }
    el.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', run); i.addEventListener('change', run); });
    run();
  };

  function mount(root) {
    root.querySelectorAll('[data-widget]').forEach(function (el) { var k = el.getAttribute('data-widget'); if (W[k] && !el.__mounted) { el.__mounted = true; try { W[k](el); } catch (e) { el.innerHTML = '<p class="bad">Widget failed to load: ' + e.message + '</p>'; } } });
  }
  return { mount: mount, W: W };
})();
