/* Sections marked "(Optional)" in the lecture slides, mapped to this site's sections.
   used: course work (quizzes / assignments) that still asks about the material — so it is optional in the
   slides but NOT safe to skip. partial: only part of the site section is optional (topic not flagged). */
var OPTIONAL = {
  ch1: {
    's-scales': { slides: '1.3', note: 'The 1.3 section slide is titled “(Optional)”, but the chapter outline lists 1.3 without that mark.', used: ['Unit 1 Quiz, Question 2 (nominal or ordinal)', 'Assignment 1, Question 1(d) (correcting variable types)'] },
    's-designs': { slides: '1.4 and 1.5', used: ['Unit 1 Quiz, Question 1 (response variable, factors, experimental vs observational)'] }
  },
  ch2: {
    's-cont': { slides: '2.5' }
  },
  ch3: {
    's-corr': { slides: '3.4', used: ['Assignment 1, Question 3 (Age vs Quality of Life)', 'Assignment 2, Question 2(b) (covariance and correlation)'] },
    's-group': { slides: '3.5 and 3.6' }
  },
  ch5: {
    's-pois': { slides: '5.4', used: ['Assignment 3, Question 3 (customer requests per hour)'] }
  },
  ch6: {
    's-expo': { slides: '6.5' },
    's-npp': { slides: '6.6' }
  },
  ch13: {
    's-model': { partial: true, slides: '13.9 / 14.9 (Some Shortcut Formulas)', note: 'Only the shortcut formulas for SSxy, SSxx and SSyy come from the optional section 13.9 (14.9). The rest of this section is required.', used: ['Assignment 2, Question 2 (least squares line from the data)', 'Extra regression questions (computing b₀, b₁ from sums)'] },
    's-ftest': { partial: true, slides: '13.6 / 14.6 (testing ρ)', note: 'Only the test of the population correlation ρ (13.6 / 14.6) is optional. The F test (13.7 / 14.7) is not marked optional.' },
    's-resid': { slides: '13.8 / 14.8' }
  }
};
(function () {
  Object.keys(OPTIONAL).forEach(function (chId) {
    var ch = STAT.chapter(chId); if (!ch) return;
    ch.sections.forEach(function (s) { var o = OPTIONAL[chId][s.id]; if (o) s.optional = o; });
    ch.topics.forEach(function (t) { var o = OPTIONAL[chId][t.section]; if (o && !o.partial) { t.optional = o; STAT.topics[t.id].optional = o; } });
  });
})();
