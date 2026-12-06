/* Lightweight SVG chart library. Every function returns an SVG string sized by viewBox (responsive). */
var Charts = (function () {
  var PAL = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)', 'var(--c7)'];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function num(v, d) { if (d === undefined) d = 2; var r = M.round(v, d); return String(r); }
  function niceStep(range, count) {
    var raw = range / Math.max(1, count), mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag;
    var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10; return step * mag;
  }
  function ticks(min, max, count) {
    if (max === min) { max = min + 1; }
    var st = niceStep(max - min, count || 5), out = [], s = Math.ceil(min / st - 1e-9) * st;
    for (var v = s; v <= max + st * 1e-6; v += st) out.push(M.round(v, 10));
    return out;
  }
  function svg(w, h, body, label) {
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || 'chart') + '" preserveAspectRatio="xMidYMid meet">' + body + '</svg>';
  }
  function text(x, y, s, opt) {
    opt = opt || {};
    return '<text x="' + x + '" y="' + y + '" class="' + (opt.cls || 'ct') + '" text-anchor="' + (opt.anchor || 'middle') + '"' + (opt.rotate ? ' transform="rotate(' + opt.rotate + ' ' + x + ' ' + y + ')"' : '') + (opt.size ? ' font-size="' + opt.size + '"' : '') + '>' + esc(s) + '</text>';
  }
  function line(x1, y1, x2, y2, cls, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'axis') + '" ' + (extra || '') + '/>'; }
  /* Build an x/y frame */
  function frame(o) {
    var W = o.w || 640, H = o.h || 320, ml = o.ml || 56, mr = o.mr || 20, mt = o.mt || (o.title ? 34 : 16), mb = o.mb || 48;
    var x0 = o.xmin, x1 = o.xmax, y0 = o.ymin, y1 = o.ymax;
    var sx = function (v) { return ml + (v - x0) / (x1 - x0) * (W - ml - mr); };
    var sy = function (v) { return H - mb - (v - y0) / (y1 - y0) * (H - mt - mb); };
    var b = '';
    if (o.title) b += text(W / 2, 20, o.title, { cls: 'ctitle' });
    if (!o.noYGrid) ticks(y0, y1, o.yTicks || 5).forEach(function (t) { if (t < y0 - 1e-9 || t > y1 + 1e-9) return; b += line(ml, sy(t), W - mr, sy(t), 'grid') + text(ml - 8, sy(t) + 4, o.yFmt ? o.yFmt(t) : num(t, 4), { anchor: 'end' }); });
    b += line(ml, H - mb, W - mr, H - mb, 'axis');
    if (!o.noYAxis) b += line(ml, mt, ml, H - mb, 'axis');
    if (o.xLabel) b += text((ml + W - mr) / 2, H - 8, o.xLabel, { cls: 'clabel' });
    if (o.yLabel) b += text(14, (mt + H - mb) / 2, o.yLabel, { cls: 'clabel', rotate: -90 });
    return { W: W, H: H, ml: ml, mr: mr, mt: mt, mb: mb, sx: sx, sy: sy, body: b };
  }
  function xTicks(f, list, fmt) {
    var b = ''; list.forEach(function (t) { b += line(f.sx(t), f.H - f.mb, f.sx(t), f.H - f.mb + 5, 'axis') + text(f.sx(t), f.H - f.mb + 18, fmt ? fmt(t) : num(t, 4)); }); return b;
  }

  /* ---------- Bar chart (categorical) ---------- */
  function bar(o) {
    var vals = o.values, labels = o.labels, n = vals.length, max = o.ymax || Math.max.apply(null, vals) * 1.15;
    var base = o.ymin || 0;
    var f = frame({ w: o.w, h: o.h || 300, xmin: 0, xmax: n, ymin: base, ymax: max, xLabel: o.xLabel, yLabel: o.yLabel, title: o.title, yFmt: o.yFmt, mb: o.mb || 54 });
    var b = f.body, bw = (f.sx(1) - f.sx(0)) * (o.gap === 0 ? 1 : 0.62);
    vals.forEach(function (v, i) {
      var cx = f.sx(i + 0.5), y = f.sy(v), col = o.colors ? o.colors[i % o.colors.length] : (o.color || PAL[0]);
      b += '<rect class="bar" x="' + (cx - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + (f.sy(base) - y) + '" rx="4" style="fill:' + col + '"><title>' + esc(labels[i] + ': ' + v) + '</title></rect>';
      if (o.showValues !== false) b += text(cx, y - 6, o.valFmt ? o.valFmt(v) : String(v), { cls: 'cval' });
      b += text(cx, f.H - f.mb + 18, labels[i], { size: n > 7 ? 10 : 12 });
    });
    if (o.pareto) {
      var tot = M.sum(vals), cum = 0, pts = [];
      vals.forEach(function (v, i) { cum += v; pts.push([f.sx(i + 0.5), f.mt + (1 - cum / tot) * (f.H - f.mt - f.mb)]); });
      b += '<polyline class="cline" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>';
      pts.forEach(function (p, i) { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" class="cdot"/>'; });
      b += text(f.W - f.mr, f.mt - 4, 'line = cumulative %', { anchor: 'end', cls: 'clabel' });
    }
    return svg(f.W, f.H, b, o.title || 'bar chart');
  }

  /* ---------- Pie chart ---------- */
  function pie(o) {
    var W = o.w || 640, H = o.h || 300, cx = 170, cy = H / 2 + (o.title ? 10 : 0), r = Math.min(120, H / 2 - 24), tot = M.sum(o.values), a = -Math.PI / 2, b = '';
    if (o.title) b += text(W / 2, 20, o.title, { cls: 'ctitle' });
    o.values.forEach(function (v, i) {
      var ang = v / tot * Math.PI * 2, a2 = a + ang, large = ang > Math.PI ? 1 : 0;
      var x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      b += '<path class="slice" d="M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x2 + ',' + y2 + ' Z" style="fill:' + PAL[i % PAL.length] + '"><title>' + esc(o.labels[i]) + '</title></path>';
      var mid = (a + a2) / 2, pct = v / tot * 100;
      if (pct > 6) b += text(cx + r * 0.62 * Math.cos(mid), cy + r * 0.62 * Math.sin(mid) + 4, M.round(pct, 1) + '%', { cls: 'cpie' });
      a = a2;
      var ly = 50 + i * 28 + (o.title ? 10 : 0);
      b += '<rect x="340" y="' + (ly - 11) + '" width="14" height="14" rx="3" style="fill:' + PAL[i % PAL.length] + '"/>' + text(362, ly, o.labels[i] + ' — ' + v + ' (' + M.round(pct, 1) + '%)', { anchor: 'start' });
    });
    return svg(W, H, b, o.title || 'pie chart');
  }

  /* ---------- Histogram (+ optional frequency polygon) ---------- */
  function histogram(o) {
    var e = o.edges, c = o.counts, max = o.ymax || Math.max.apply(null, c) * 1.18;
    var pad = (e[1] - e[0]);
    var f = frame({ w: o.w, h: o.h || 300, xmin: o.polygon ? e[0] - pad : e[0], xmax: o.polygon ? e[e.length - 1] + pad : e[e.length - 1], ymin: 0, ymax: max, xLabel: o.xLabel, yLabel: o.yLabel || 'Frequency', title: o.title, yFmt: o.yFmt });
    var b = f.body;
    c.forEach(function (v, i) {
      var x1 = f.sx(e[i]), x2 = f.sx(e[i + 1]), y = f.sy(v);
      if (!o.polygonOnly) b += '<rect class="bar hist" x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="' + (f.sy(0) - y) + '" style="fill:' + (o.color || PAL[0]) + '"><title>[' + e[i] + ', ' + e[i + 1] + '): ' + v + '</title></rect>';
      if (o.showValues !== false && !o.polygonOnly) b += text((x1 + x2) / 2, y - 6, o.valFmt ? o.valFmt(v) : String(v), { cls: 'cval' });
    });
    b += xTicks(f, o.tickVals || e, o.xFmt);
    if (o.polygon) {
      var pts = [[e[0] - pad / 2, 0]];
      c.forEach(function (v, i) { pts.push([(e[i] + e[i + 1]) / 2, v]); });
      pts.push([e[e.length - 1] + pad / 2, 0]);
      b += '<polyline class="cline" points="' + pts.map(function (p) { return f.sx(p[0]) + ',' + f.sy(p[1]); }).join(' ') + '"/>';
      pts.forEach(function (p) { b += '<circle cx="' + f.sx(p[0]) + '" cy="' + f.sy(p[1]) + '" r="3.5" class="cdot"/>'; });
    }
    return svg(f.W, f.H, b, o.title || 'histogram');
  }

  /* ---------- Ogive ---------- */
  function ogive(o) {
    var e = o.edges, c = o.counts, n = M.sum(c), cum = 0, pts = [[e[0], 0]];
    c.forEach(function (v, i) { cum += v; pts.push([e[i + 1], o.relative ? cum / n : cum]); });
    var f = frame({ w: o.w, h: o.h || 300, xmin: e[0], xmax: e[e.length - 1], ymin: 0, ymax: o.relative ? 1 : n * 1.05, xLabel: o.xLabel, yLabel: o.yLabel || (o.relative ? 'Cumulative relative frequency' : 'Cumulative frequency'), title: o.title });
    var b = f.body + xTicks(f, e, o.xFmt);
    b += '<polyline class="cline" points="' + pts.map(function (p) { return f.sx(p[0]) + ',' + f.sy(p[1]); }).join(' ') + '"/>';
    pts.forEach(function (p) { b += '<circle cx="' + f.sx(p[0]) + '" cy="' + f.sy(p[1]) + '" r="4" class="cdot"><title>&lt; ' + p[0] + ': ' + (o.relative ? M.round(p[1], 4) : p[1]) + '</title></circle>'; });
    return svg(f.W, f.H, b, o.title || 'ogive');
  }

  /* ---------- Line / runs plot ---------- */
  function lineChart(o) {
    var xs = o.xs, ys = o.ys, ymin = o.ymin !== undefined ? o.ymin : Math.min.apply(null, ys), ymax = o.ymax !== undefined ? o.ymax : Math.max.apply(null, ys);
    var pad = (ymax - ymin) * 0.12 || 1;
    var f = frame({ w: o.w, h: o.h || 280, xmin: xs[0], xmax: xs[xs.length - 1], ymin: o.ymin !== undefined ? o.ymin : ymin - pad, ymax: o.ymax !== undefined ? o.ymax : ymax + pad, xLabel: o.xLabel, yLabel: o.yLabel, title: o.title });
    var b = f.body + xTicks(f, o.xTicks || ticks(xs[0], xs[xs.length - 1], 8), o.xFmt);
    if (o.hline !== undefined) b += line(f.ml, f.sy(o.hline), f.W - f.mr, f.sy(o.hline), 'refline');
    b += '<polyline class="cline" points="' + xs.map(function (x, i) { return f.sx(x) + ',' + f.sy(ys[i]); }).join(' ') + '"/>';
    xs.forEach(function (x, i) { b += '<circle cx="' + f.sx(x) + '" cy="' + f.sy(ys[i]) + '" r="3.5" class="cdot"><title>' + x + ': ' + ys[i] + '</title></circle>'; });
    return svg(f.W, f.H, b, o.title || 'line chart');
  }

  /* ---------- Scatter (+ regression line, residuals) ---------- */
  function scatter(o) {
    var p = o.points, xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
    var xmin = o.xmin !== undefined ? o.xmin : Math.min.apply(null, xs), xmax = o.xmax !== undefined ? o.xmax : Math.max.apply(null, xs);
    var ymin = o.ymin !== undefined ? o.ymin : Math.min.apply(null, ys), ymax = o.ymax !== undefined ? o.ymax : Math.max.apply(null, ys);
    var px = (xmax - xmin) * 0.06 || 1, py = (ymax - ymin) * 0.1 || 1;
    if (o.xmin === undefined) { xmin -= px; xmax += px; } if (o.ymin === undefined) { ymin -= py; ymax += py; }
    var f = frame({ w: o.w, h: o.h || 320, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax, xLabel: o.xLabel, yLabel: o.yLabel, title: o.title });
    var b = f.body + xTicks(f, ticks(xmin, xmax, 7).filter(function (t) { return t >= xmin && t <= xmax; }), o.xFmt);
    if (o.line) {
      var l = o.line, yA = l.b0 + l.b1 * xmin, yB = l.b0 + l.b1 * xmax;
      if (o.residuals) p.forEach(function (q) { b += line(f.sx(q[0]), f.sy(q[1]), f.sx(q[0]), f.sy(l.b0 + l.b1 * q[0]), 'resid'); });
      b += '<clipPath id="clip' + (scatter.k = (scatter.k || 0) + 1) + '"><rect x="' + f.ml + '" y="' + f.mt + '" width="' + (f.W - f.ml - f.mr) + '" height="' + (f.H - f.mt - f.mb) + '"/></clipPath>';
      b += '<line clip-path="url(#clip' + scatter.k + ')" x1="' + f.sx(xmin) + '" y1="' + f.sy(yA) + '" x2="' + f.sx(xmax) + '" y2="' + f.sy(yB) + '" class="regline"/>';
    }
    p.forEach(function (q) { b += '<circle cx="' + f.sx(q[0]) + '" cy="' + f.sy(q[1]) + '" r="5" class="sdot"><title>(' + q[0] + ', ' + q[1] + ')</title></circle>'; });
    if (o.note) b += text(f.W - f.mr, f.mt + 12, o.note, { anchor: 'end', cls: 'clabel' });
    return svg(f.W, f.H, b, o.title || 'scatter plot');
  }

  /* ---------- Box-and-whiskers (one or several, horizontal) ---------- */
  function boxplot(o) {
    var boxes = o.boxes, W = o.w || 640, rowH = 70, H = (o.title ? 34 : 14) + boxes.length * rowH + 44;
    var lo = o.min, hi = o.max;
    var f = frame({ w: W, h: H, xmin: lo, xmax: hi, ymin: 0, ymax: boxes.length, noYGrid: true, noYAxis: true, ml: o.ml || 90, xLabel: o.xLabel, title: o.title, mb: 44 });
    var b = f.body + xTicks(f, ticks(lo, hi, 8).filter(function (t) { return t >= lo && t <= hi; }), o.xFmt);
    boxes.forEach(function (bx, i) {
      var cy = f.mt + rowH * i + rowH / 2, h = 30, s = bx.stats; // [wLo, Q1, Md, Q3, wHi]
      b += text(f.ml - 10, cy + 4, bx.label || '', { anchor: 'end' });
      b += line(f.sx(s[0]), cy, f.sx(s[1]), cy, 'whisker') + line(f.sx(s[3]), cy, f.sx(s[4]), cy, 'whisker');
      b += line(f.sx(s[0]), cy - 10, f.sx(s[0]), cy + 10, 'axis') + line(f.sx(s[4]), cy - 10, f.sx(s[4]), cy + 10, 'axis');
      b += '<rect x="' + f.sx(s[1]) + '" y="' + (cy - h / 2) + '" width="' + (f.sx(s[3]) - f.sx(s[1])) + '" height="' + h + '" rx="4" class="box" style="fill:' + PAL[i % PAL.length] + '"/>';
      b += line(f.sx(s[2]), cy - h / 2, f.sx(s[2]), cy + h / 2, 'median');
      (bx.outliers || []).forEach(function (v) { b += text(f.sx(v), cy + 6, '*', { cls: 'outlier' }); });
      if (bx.fences) bx.fences.forEach(function (v) { if (v >= lo && v <= hi) b += line(f.sx(v), cy - 22, f.sx(v), cy + 22, 'refline'); });
      if (o.annotate) [['Q1', s[1]], ['Md', s[2]], ['Q3', s[3]]].forEach(function (a, k) { b += text(f.sx(a[1]), cy - h / 2 - 6 - (k === 1 ? 10 : 0), a[0], { cls: 'clabel' }); });
    });
    return svg(W, H, b, o.title || 'box plot');
  }

  /* ---------- Dot plot ---------- */
  function dotplot(o) {
    var v = o.values, lo = o.min !== undefined ? o.min : Math.min.apply(null, v), hi = o.max !== undefined ? o.max : Math.max.apply(null, v), cnt = {};
    v.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; });
    var maxc = Math.max.apply(null, Object.keys(cnt).map(function (k) { return cnt[k]; }));
    var H = Math.max(160, 70 + maxc * 16), f = frame({ w: o.w, h: H, xmin: lo - 0.5, xmax: hi + 0.5, ymin: 0, ymax: 1, noYGrid: true, noYAxis: true, ml: 20, xLabel: o.xLabel, title: o.title });
    var b = f.body + xTicks(f, ticks(lo, hi, 10).filter(function (t) { return t >= lo && t <= hi; }));
    Object.keys(cnt).forEach(function (k) { for (var j = 0; j < cnt[k]; j++) b += '<circle cx="' + f.sx(+k) + '" cy="' + (f.H - f.mb - 9 - j * 15) + '" r="6" class="sdot"/>'; });
    return svg(f.W, f.H, b, o.title || 'dot plot');
  }

  /* ---------- Discrete probability distribution (pmf bars) ---------- */
  function pmf(o) {
    var xs = o.xs, ps = o.ps, max = o.ymax || Math.max.apply(null, ps) * 1.2;
    var f = frame({ w: o.w, h: o.h || 280, xmin: xs[0] - 0.7, xmax: xs[xs.length - 1] + 0.7, ymin: 0, ymax: max, xLabel: o.xLabel || 'x', yLabel: o.yLabel || 'p(x)', title: o.title });
    var b = f.body, bw = Math.min(46, (f.sx(1) - f.sx(0)) * 0.6);
    xs.forEach(function (x, i) {
      var hl = o.highlight && o.highlight(x);
      b += '<rect class="bar" x="' + (f.sx(x) - bw / 2) + '" y="' + f.sy(ps[i]) + '" width="' + bw + '" height="' + (f.sy(0) - f.sy(ps[i])) + '" rx="3" style="fill:' + (hl ? 'var(--c2)' : 'var(--c1)') + '"><title>p(' + x + ') = ' + M.round(ps[i], 4) + '</title></rect>';
      if (xs.length <= 12 && o.showValues !== false) b += text(f.sx(x), f.sy(ps[i]) - 6, M.fix(ps[i], o.dp || 4).replace(/^0/, ''), { cls: 'cval', size: 10 });
      if (xs.length <= 25 || x % 5 === 0) b += text(f.sx(x), f.H - f.mb + 18, String(x));
    });
    if (o.meanLine !== undefined) b += line(f.sx(o.meanLine), f.mt, f.sx(o.meanLine), f.H - f.mb, 'refline') + text(f.W - f.mr, f.mt + 4, '- - -  mean μ = ' + M.round(o.meanLine, 3), { cls: 'clabel', anchor: 'end' });
    return svg(f.W, f.H, b, o.title || 'probability distribution');
  }

  /* ---------- Continuous curve with shaded region(s) ---------- */
  function curve(o) {
    var fn = o.fn, x0 = o.xmin, x1 = o.xmax, N = 200, pts = [], ymax = 0;
    for (var i = 0; i <= N; i++) { var x = x0 + (x1 - x0) * i / N, y = fn(x); pts.push([x, y]); if (isFinite(y)) ymax = Math.max(ymax, y); }
    if (o.fn2) for (i = 0; i <= N; i++) { ymax = Math.max(ymax, o.fn2(x0 + (x1 - x0) * i / N)); }
    var f = frame({ w: o.w, h: o.h || 260, xmin: x0, xmax: x1, ymin: 0, ymax: o.ymax || ymax * 1.15, xLabel: o.xLabel, title: o.title, noYGrid: true, noYAxis: !o.yAxis, ml: o.yAxis ? 56 : 20, mb: 44 });
    var b = f.body;
    (o.shade ? (Array.isArray(o.shade[0]) ? o.shade : [o.shade]) : []).forEach(function (s, k) {
      var a = Math.max(s[0], x0), c = Math.min(s[1], x1), d = 'M' + f.sx(a) + ',' + f.sy(0);
      for (var j = 0; j <= 80; j++) { var xx = a + (c - a) * j / 80; d += ' L' + f.sx(xx) + ',' + f.sy(fn(xx)); }
      d += ' L' + f.sx(c) + ',' + f.sy(0) + ' Z';
      b += '<path d="' + d + '" class="shade" style="fill:' + (o.shadeColors ? o.shadeColors[k] : 'var(--c1)') + '"/>';
    });
    b += '<polyline class="curve" points="' + pts.map(function (p) { return f.sx(p[0]) + ',' + f.sy(p[1]); }).join(' ') + '"/>';
    if (o.fn2) { var p2 = []; for (i = 0; i <= N; i++) { var xx2 = x0 + (x1 - x0) * i / N; p2.push(f.sx(xx2) + ',' + f.sy(o.fn2(xx2))); } b += '<polyline class="curve2" points="' + p2.join(' ') + '"/>'; }
    (o.marks || []).forEach(function (m) { b += line(f.sx(m.x), f.H - f.mb, f.sx(m.x), f.sy(fn(m.x)), 'mark') + text(f.sx(m.x), f.H - f.mb + 18, m.label !== undefined ? m.label : num(m.x, 3)); if (m.sub) b += text(f.sx(m.x), f.H - f.mb + 32, m.sub, { cls: 'clabel' }); });
    (o.labels || []).forEach(function (l) { b += text(f.sx(l.x), f.sy(l.y !== undefined ? l.y : fn(l.x) * 0.45), l.text, { cls: l.cls || 'cval' }); });
    if (o.legend) o.legend.forEach(function (l, k) { b += '<line x1="' + (f.W - 170) + '" y1="' + (24 + k * 18) + '" x2="' + (f.W - 146) + '" y2="' + (24 + k * 18) + '" class="' + (k ? 'curve2' : 'curve') + '"/>' + text(f.W - 140, 28 + k * 18, l, { anchor: 'start' }); });
    return svg(f.W, f.H, b, o.title || 'probability curve');
  }
  function normal(o) {
    var mu = o.mu || 0, s = o.sd || 1;
    return curve(Object.assign({ fn: function (x) { return M.normPdf(x, mu, s); }, xmin: mu - 3.8 * s, xmax: mu + 3.8 * s }, o));
  }

  /* ---------- Probability tree (two stages) ---------- */
  function tree(o) {
    // o.first: [{label, p, children:[{label,p}]}], o.leafText(i,j) optional
    var W = o.w || 640, rows = 0; o.first.forEach(function (a) { rows += a.children.length; });
    var H = Math.max(200, rows * 44 + 30), b = '', y = 20, x0 = 30, x1 = 230, x2 = 430;
    var startY = H / 2;
    b += '<circle cx="' + x0 + '" cy="' + startY + '" r="5" class="cdot"/>';
    o.first.forEach(function (a) {
      var ys = [], top = y; a.children.forEach(function () { ys.push(y + 14); y += 44; });
      var my = (ys[0] + ys[ys.length - 1]) / 2;
      b += line(x0, startY, x1, my, 'branch') + text((x0 + x1) / 2 - 6, (startY + my) / 2 - 6, String(a.p), { cls: 'cval' });
      b += '<circle cx="' + x1 + '" cy="' + my + '" r="4" class="cdot"/>' + text(x1, my - 10, a.label, { cls: 'tlabel' });
      a.children.forEach(function (c, j) {
        b += line(x1, my, x2, ys[j], 'branch') + text((x1 + x2) / 2, (my + ys[j]) / 2 - 6, String(c.p), { cls: 'cval' });
        b += text(x2 + 8, ys[j] + 4, c.label + (c.leaf ? '   ' + c.leaf : ''), { anchor: 'start' });
      });
    });
    return svg(W, H, b, o.title || 'probability tree');
  }

  /* ---------- Venn diagram ---------- */
  function venn(o) {
    var W = 420, H = 230, b = '', shade = o.shade || '';
    var A = '<circle cx="165" cy="118" r="80"/>', B = '<circle cx="255" cy="118" r="80"/>';
    b += '<defs><clipPath id="vA' + (venn.k = (venn.k || 0) + 1) + '">' + A + '</clipPath><clipPath id="vB' + venn.k + '">' + B + '</clipPath><mask id="vmA' + venn.k + '"><rect width="420" height="230" fill="white"/><circle cx="165" cy="118" r="80" fill="black"/></mask><mask id="vmB' + venn.k + '"><rect width="420" height="230" fill="white"/><circle cx="255" cy="118" r="80" fill="black"/></mask></defs>';
    b += '<rect x="10" y="10" width="400" height="210" rx="10" class="vbox' + (shade === 'Ac' ? ' vfill' : '') + '"/>';
    if (shade === 'Ac') b += '<circle cx="165" cy="118" r="80" class="vbg"/>';
    if (shade === 'A' || shade === 'union') b += '<circle cx="165" cy="118" r="80" class="vfill"/>';
    if (shade === 'B' || shade === 'union') b += '<circle cx="255" cy="118" r="80" class="vfill"/>';
    if (shade === 'AnotB') b += '<circle cx="165" cy="118" r="80" class="vfill" mask="url(#vmB' + venn.k + ')"/>';
    if (shade === 'intersection') b += '<circle cx="255" cy="118" r="80" class="vfill" clip-path="url(#vA' + venn.k + ')"/>';
    b += '<circle cx="165" cy="118" r="80" class="vline"/><circle cx="255" cy="118" r="80" class="vline"/>';
    b += text(120, 60, o.a || 'A', { cls: 'tlabel' }) + text(300, 60, o.b || 'B', { cls: 'tlabel' }) + text(30, 30, 'S', { cls: 'tlabel', anchor: 'start' });
    if (o.labels) { b += text(125, 122, o.labels[0]) + text(210, 122, o.labels[1]) + text(295, 122, o.labels[2]); }
    if (o.caption) b += text(210, 214, o.caption, { cls: 'clabel' });
    return svg(W, H, b, o.title || 'Venn diagram');
  }

  /* ---------- Three-set Venn diagram with region counts ---------- */
  function venn3(o) {
    // o.r = {a, b, c, ab, ac, bc, abc, out} (region-only counts); o.names = ['A','B','C']
    var W = 420, H = 300, r = o.r || {}, nm = o.names || ['A', 'B', 'C'], b = '';
    b += '<rect x="10" y="10" width="400" height="280" rx="10" class="vbox"/>';
    var C = [[170, 120], [250, 120], [210, 190]];
    C.forEach(function (c, i) { b += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="78" class="vline" style="fill:' + PAL[i] + ';fill-opacity:.13"/>'; });
    b += text(110, 50, nm[0], { cls: 'tlabel' }) + text(310, 50, nm[1], { cls: 'tlabel' }) + text(300, 280, nm[2], { cls: 'tlabel' }) + text(30, 34, 'S', { cls: 'tlabel', anchor: 'start' });
    function v(k) { return r[k] === undefined ? '' : String(r[k]); }
    b += text(140, 105, v('a')) + text(280, 105, v('b')) + text(210, 240, v('c')) + text(210, 92, v('ab')) + text(165, 178, v('ac')) + text(255, 178, v('bc')) + text(210, 148, v('abc'), { cls: 'cval' }) + text(380, 270, v('out'));
    return svg(W, H, b, o.title || 'three-set Venn diagram');
  }

  /* ---------- Simple HTML table helper ---------- */
  function table(head, rows, opt) {
    opt = opt || {};
    var h = '<div class="table-wrap"><table class="dtable' + (opt.cls ? ' ' + opt.cls : '') + '">';
    if (opt.caption) h += '<caption>' + opt.caption + '</caption>';
    h += '<thead><tr>' + head.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r) { h += '<tr' + (r.cls ? ' class="' + r.cls + '"' : '') + '>' + (r.cells || r).map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }

  return { bar: bar, pie: pie, histogram: histogram, ogive: ogive, line: lineChart, scatter: scatter, boxplot: boxplot, dotplot: dotplot, pmf: pmf, curve: curve, normal: normal, tree: tree, venn: venn, venn3: venn3, table: table, ticks: ticks, PAL: PAL };
})();
