# StatPrep — Probability & Statistics exam preparation

Interactive study platform built from the MATH1004E course materials in the parent folder:
slide decks (Course Introduction, Chapters 1–8, Chapters 13 and 14), the unit quizzes, Assignments 1–4 with their
Excel data sets, the probability practice sheet and the final-exam notice
(textbook: Bowerman et al., *Essentials of Business Statistics*).

## How to open it

**Option 1 — just double-click `index.html`.** Everything runs in the browser; no installation needed.
An internet connection is needed the first time so the formula renderer (KaTeX) and fonts load from a CDN.

**Option 2 — local server** (if your browser blocks something when opened as a file):

```powershell
pwsh -File serve.ps1
```

then open http://localhost:8080

Progress is saved in your browser's localStorage (no account). Using a different browser or clearing
site data starts fresh. "My Progress → Reset all progress" clears it on purpose.

## What is inside

| Section | Contents |
|---|---|
| Course Chapters | 10 chapters: introduction, theory sections, formulas, worked examples (step-by-step reveal), common mistakes, summary, "Mark Chapter as Completed" |
| Course Work | Your lecturer's 6 unit quizzes, 4 assignments and the probability practice sheet: 35 questions and 117 parts, plus 3 extra regression questions (11 parts) written for this site. Numerical parts are checked automatically, written parts have model answers you mark yourself, and every part has a full step-by-step solution. Charts come from the real assignment data. |
| Interactive widgets | frequency-distribution builder, descriptive statistics calculator, normal probability explorer, binomial explorer, Bayes calculator, CLT simulator, confidence-interval simulator, regression lab |
| Quizzes | 168 questions (MCQ, true/false, numerical, fill-in, chart interpretation), explained answers, results with topics to revise |
| Practice | 103 exercises in 4 difficulty levels with hints and full solutions + unlimited generated calculation problems (34 generators) |
| Mock Examination | **Written practice papers**: 2 hours, 8 long multi-part questions, written steps (papers 1–3 + random), auto-submit, auto-marked numbers + self-marked written parts, revision plan. **Quick-answer mock**: 90 minutes, 30 auto-marked questions (A/B/C + random) |
| Formula Sheet | 84 formulas with symbols, when-to-use and examples; search, chapter filter, copy LaTeX; z and t tables |
| Flashcards | 142 cards with flip, shuffle, learned/difficult marking |
| My Progress | completion, quiz/mock history, topic accuracy, personalized recommendations |

## Notes on the source materials

* **Final exam (from the exam notice):** closed book, 2 hours, written answers with full steps (marks for steps
  and results), simple calculator, black gel pen, name and student ID required. The number of questions and the
  marks are not given, so the written papers are a *practice format*.
* **Chapter 14** (`chapter14.pptx`) has the same slides and the same 87 images as `chapter13.pptx`; only the
  section numbers change (13.x → 14.x). The regression chapter is therefore shown once, labelled "Ch 13/14".
* **Optional sections:** every section the slides title "(Optional)" has an *Optional* badge (chapter cards,
  table of contents, section heading, topic names) and a note. The list is in `js/content/optional.js`:
  1.3, 1.4–1.5, 2.5, 3.4, 3.5–3.6, 5.4, 6.5, 6.6, 13.6/14.6, 13.8/14.8, 13.9/14.9. Four of them (1.3, 1.5, 3.4, 5.4) are still
  asked in the quizzes or assignments, so their badge says "in course work" and the note says not to skip them.
* **Counting rules** (permutations, choosing without replacement) are needed for Assignment 2 Q3 and the practice
  sheet Q4 but are not taught in the slides, so a short section 4.6 was added to Chapter 4.
* The course topic list includes **Hypothesis Testing**, but no slides for it (textbook Ch 9) were provided and no
  quiz or assignment asks about it. The basics needed for regression (H₀/Hₐ, t statistic, α, p-value) are covered
  in Chapter 13/14.
* Several slide figures/tables were images. Where their numbers could not be read, examples are labelled
  "illustrative". All other numbers (payment times, car mileages, regression cases, quiz and assignment answers)
  were re-computed to verify them.
