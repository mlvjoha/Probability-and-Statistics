/* Core namespace, math helpers and statistical tables. */
var R = String.raw;

var STAT = {
  chapters: [],
  topics: {},           // topicId -> { name, chapter, section }
  addChapter: function (ch) {
    this.chapters.push(ch);
    (ch.topics || []).forEach(function (t) {
      STAT.topics[t.id] = { name: t.name, chapter: ch.id, section: t.section || null };
    });
  },
  chapter: function (id) {
    for (var i = 0; i < this.chapters.length; i++) if (this.chapters[i].id === id) return this.chapters[i];
    return null;
  }
};

var M = (function () {
  function erf(x) {
    // Abramowitz & Stegun 7.1.26 refined via series for small |x|
    var sign = x < 0 ? -1 : 1; x = Math.abs(x);
    if (x < 2.5) {
      // Taylor series: accurate to ~1e-12 here
      var sum = x, term = x, n = 0;
      do { n++; term *= -x * x / n; sum += term / (2 * n + 1); } while (Math.abs(term / (2 * n + 1)) > 1e-15 && n < 200);
      return sign * 2 / Math.sqrt(Math.PI) * sum;
    }
    // continued fraction for erfc
    var t = 1 / (1 + 0.5 * x);
    var y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return sign * (1 - y);
  }
  function phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  function normPdf(x, mu, sd) { mu = mu || 0; sd = sd || 1; var z = (x - mu) / sd; return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI)); }
  function normInv(p) {
    // Acklam's algorithm
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    var pl = 0.02425, q, r;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p <= 1 - pl) { q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  /* Table-style lookup: round z to 2 decimals, then give Φ to 4 decimals (like the textbook table). */
  function phiT(z) { return round(phi(round(z, 2)), 4); }
  function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function comb(n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function binom(x, n, p) { return comb(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x); }
  function binomCdf(x, n, p) { var s = 0; for (var i = 0; i <= x; i++) s += binom(i, n, p); return s; }
  function poisson(x, mu) { return Math.exp(-mu) * Math.pow(mu, x) / fact(x); }
  function round(x, d) { var f = Math.pow(10, d || 0); return Math.round((x + (x >= 0 ? 1e-12 : -1e-12)) * f) / f; }
  function fmt(x, d) { if (d === undefined) d = 4; var r = round(x, d); return r.toFixed(d).replace(/\.?0+$/, function (m) { return m.indexOf('.') >= 0 ? '' : m; }); }
  function fix(x, d) { return round(x, d).toFixed(d); }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function mean(a) { return sum(a) / a.length; }
  function variance(a, pop) { var m = mean(a); return sum(a.map(function (v) { return (v - m) * (v - m); })) / (a.length - (pop ? 0 : 1)); }
  function sd(a, pop) { return Math.sqrt(variance(a, pop)); }
  function sorted(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function median(a) { var s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function modes(a) { var c = {}, best = 0; a.forEach(function (v) { c[v] = (c[v] || 0) + 1; best = Math.max(best, c[v]); }); if (best === 1) return []; return Object.keys(c).filter(function (k) { return c[k] === best; }).map(Number).sort(function (x, y) { return x - y; }); }
  /* Course (Bowerman) percentile rule: i = (p/100) n; if not integer round up; if integer average positions i and i+1 */
  function percentile(a, p) {
    var s = sorted(a), n = s.length, i = p / 100 * n;
    if (Math.abs(i - Math.round(i)) < 1e-9) { i = Math.round(i); if (i <= 0) return s[0]; if (i >= n) return s[n - 1]; return (s[i - 1] + s[i]) / 2; }
    return s[Math.ceil(i) - 1];
  }
  function regress(x, y) {
    var n = x.length, sx = sum(x), sy = sum(y), sxx = 0, sxy = 0, syy = 0;
    for (var i = 0; i < n; i++) { sxx += x[i] * x[i]; sxy += x[i] * y[i]; syy += y[i] * y[i]; }
    var SSxy = sxy - sx * sy / n, SSxx = sxx - sx * sx / n, SSyy = syy - sy * sy / n;
    var b1 = SSxy / SSxx, b0 = sy / n - b1 * sx / n, sse = 0;
    for (i = 0; i < n; i++) { var e = y[i] - (b0 + b1 * x[i]); sse += e * e; }
    var s = n > 2 ? Math.sqrt(sse / (n - 2)) : NaN;
    return { n: n, sx: sx, sy: sy, sxx: sxx, sxy: sxy, SSxy: SSxy, SSxx: SSxx, SSyy: SSyy, b1: b1, b0: b0, sse: sse, s: s, r2: 1 - sse / SSyy, r: SSxy / Math.sqrt(SSxx * SSyy), sb1: s / Math.sqrt(SSxx), xbar: sx / n, ybar: sy / n };
  }
  /* t critical values: right-tail areas .10 .05 .025 .01 .005 */
  var tAlphas = [0.10, 0.05, 0.025, 0.01, 0.005];
  var tRows = {
    1: [3.078, 6.314, 12.706, 31.821, 63.657], 2: [1.886, 2.920, 4.303, 6.965, 9.925], 3: [1.638, 2.353, 3.182, 4.541, 5.841],
    4: [1.533, 2.132, 2.776, 3.747, 4.604], 5: [1.476, 2.015, 2.571, 3.365, 4.032], 6: [1.440, 1.943, 2.447, 3.143, 3.707],
    7: [1.415, 1.895, 2.365, 2.998, 3.499], 8: [1.397, 1.860, 2.306, 2.896, 3.355], 9: [1.383, 1.833, 2.262, 2.821, 3.250],
    10: [1.372, 1.812, 2.228, 2.764, 3.169], 11: [1.363, 1.796, 2.201, 2.718, 3.106], 12: [1.356, 1.782, 2.179, 2.681, 3.055],
    13: [1.350, 1.771, 2.160, 2.650, 3.012], 14: [1.345, 1.761, 2.145, 2.624, 2.977], 15: [1.341, 1.753, 2.131, 2.602, 2.947],
    16: [1.337, 1.746, 2.120, 2.583, 2.921], 17: [1.333, 1.740, 2.110, 2.567, 2.898], 18: [1.330, 1.734, 2.101, 2.552, 2.878],
    19: [1.328, 1.729, 2.093, 2.539, 2.861], 20: [1.325, 1.725, 2.086, 2.528, 2.845], 21: [1.323, 1.721, 2.080, 2.518, 2.831],
    22: [1.321, 1.717, 2.074, 2.508, 2.819], 23: [1.319, 1.714, 2.069, 2.500, 2.807], 24: [1.318, 1.711, 2.064, 2.492, 2.797],
    25: [1.316, 1.708, 2.060, 2.485, 2.787], 26: [1.315, 1.706, 2.056, 2.479, 2.779], 27: [1.314, 1.703, 2.052, 2.473, 2.771],
    28: [1.313, 1.701, 2.048, 2.467, 2.763], 29: [1.311, 1.699, 2.045, 2.462, 2.756], 30: [1.310, 1.697, 2.042, 2.457, 2.750],
    40: [1.303, 1.684, 2.021, 2.423, 2.704], 60: [1.296, 1.671, 2.000, 2.390, 2.660], 120: [1.289, 1.658, 1.980, 2.358, 2.617],
    Infinity: [1.282, 1.645, 1.960, 2.326, 2.576]
  };
  function tCrit(df, alpha) {
    var col = tAlphas.indexOf(alpha); if (col < 0) return NaN;
    if (tRows[df]) return tRows[df][col];
    var keys = [30, 40, 60, 120];
    for (var i = 0; i < keys.length; i++) if (df < keys[i]) return tRows[keys[i - 1] || 30][col]; // conservative: smaller df row
    return tRows.Infinity[col];
  }
  /* seeded RNG */
  function rng(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function shuffle(arr, rand) { rand = rand || Math.random; var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(arr, rand) { return arr[Math.floor((rand || Math.random)() * arr.length)]; }
  function randInt(lo, hi, rand) { return lo + Math.floor((rand || Math.random)() * (hi - lo + 1)); }
  function expRand(mean, rand) { return -mean * Math.log(1 - (rand || Math.random)()); }
  function normRand(rand) { rand = rand || Math.random; var u = 1 - rand(), v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  /* Parse a numeric answer typed by a student: supports 0.25, .25, 3/8, 25%, 1,234 */
  function parseNum(s) {
    if (s === null || s === undefined) return NaN;
    s = String(s).trim().replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '');
    s = s.replace(',', '.');
    if (!s) return NaN;
    var pct = /%$/.test(s); if (pct) s = s.slice(0, -1);
    var v;
    if (/^-?\d*\.?\d+\/-?\d*\.?\d+$/.test(s)) { var p = s.split('/'); v = parseFloat(p[0]) / parseFloat(p[1]); }
    else if (/^-?\d*\.?\d+(e-?\d+)?$/i.test(s)) v = parseFloat(s);
    else return NaN;
    return pct ? v / 100 : v;
  }
  function close(v, ans, tol) {
    if (isNaN(v)) return false;
    if (tol === undefined || tol === null) tol = Math.max(Math.abs(ans) * 0.006, 0.0006);
    return Math.abs(v - ans) <= tol + 1e-12;
  }
  return { erf: erf, phi: phi, phiT: phiT, normPdf: normPdf, normInv: normInv, fact: fact, comb: comb, binom: binom, binomCdf: binomCdf, poisson: poisson, round: round, fmt: fmt, fix: fix, sum: sum, mean: mean, variance: variance, sd: sd, sorted: sorted, median: median, modes: modes, percentile: percentile, regress: regress, tCrit: tCrit, tRows: tRows, tAlphas: tAlphas, rng: rng, shuffle: shuffle, pick: pick, randInt: randInt, expRand: expRand, normRand: normRand, parseNum: parseNum, close: close };
})();

/* Real course datasets (from the lecture slides) */
var DATA = {
  payment: [22, 29, 16, 15, 18, 17, 12, 13, 17, 16, 15, 19, 17, 10, 21, 15, 14, 17, 18, 12, 20, 14, 16, 15, 16, 20, 22, 14, 25, 19, 23, 15, 19, 18, 23, 22, 16, 16, 19, 13, 18, 24, 24, 26, 13, 18, 17, 15, 24, 15, 17, 14, 18, 17, 21, 16, 21, 25, 19, 20, 27, 16, 17, 16, 21],
  mileage: [29.8, 30.1, 30.3, 30.4, 30.4, 30.5, 30.6, 30.6, 30.6, 30.8, 30.8, 30.9, 31.0, 31.0, 31.1, 31.2, 31.3, 31.3, 31.4, 31.4, 31.4, 31.5, 31.5, 31.5, 31.6, 31.6, 31.7, 31.7, 31.7, 31.8, 31.8, 31.9, 32.0, 32.0, 32.0, 32.1, 32.1, 32.2, 32.2, 32.3, 32.4, 32.4, 32.5, 32.5, 32.6, 32.7, 32.8, 32.8, 33.3],
  drinks: { labels: ['Orange juice', 'Apple juice', 'Coca Cola', 'Pepsi', 'Coconut juice'], counts: [7, 8, 17, 7, 11] },
  dvd: [1, 3, 5, 5, 7, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 10, 10, 10, 10],
  salaries: [7524, 11070, 18211, 26817, 36551, 41286, 49312, 57283, 72814, 90416, 135540, 190250],
  radios: { x: [0, 1, 2, 3, 4, 5], p: [0.03, 0.20, 0.50, 0.20, 0.05, 0.02] },
  unemployment: { x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], y: [6.8, 7.5, 6.9, 6.1, 5.6, 5.4, 4.9, 4.5, 4.2, 4.0] },
  house: { x: [1400, 1600, 1700, 1875, 1100, 1550, 2350, 2450, 1425, 1700], y: [245, 312, 279, 308, 199, 219, 405, 324, 319, 255] },
  fuel: { x: [28.0, 28.0, 32.5, 39.0, 45.9, 57.8, 58.1, 62.5], y: [12.4, 11.7, 12.4, 10.8, 9.4, 9.5, 8.0, 7.5] }
};
// DATA.mileage = the 49 mileages reconstructed from the slide stem-and-leaf display (mean 31.5531)
