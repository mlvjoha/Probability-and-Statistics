# StatPrep — Probability & Statistics exam preparation

Interactive study platform built from the MATH1004E lecture slides in the parent folder
(Course Introduction, Chapters 1–8 and Chapter 13; textbook: Bowerman et al., *Essentials of Business Statistics*).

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
| Interactive widgets | frequency-distribution builder, descriptive statistics calculator, normal probability explorer, binomial explorer, Bayes calculator, CLT simulator, confidence-interval simulator, regression lab |
| Quizzes | 166 questions (MCQ, true/false, numerical, fill-in, chart interpretation), explained answers, results with topics to revise |
| Practice | 100 exercises in 4 difficulty levels with hints and full solutions + unlimited generated calculation problems (34 generators) |
| Mock Examination | 90-minute timed exam, 30 questions, versions A/B/C + random; navigation panel, mark for review, auto-submit, results by chapter and type, revision plan |
| Formula Sheet | 82 formulas with symbols, when-to-use and examples; search, chapter filter, copy LaTeX; z and t tables |
| Flashcards | 139 cards with flip, shuffle, learned/difficult marking |
| My Progress | completion, quiz/mock history, topic accuracy, personalized recommendations |

## Notes on the source materials

* The course topic list includes **Hypothesis Testing**, but no slides for it (textbook Ch 9) were provided.
  The basics needed for regression (H₀/Hₐ, t statistic, α, p-value, Type I/II errors) are covered in Chapter 13.
* The official exam format is not in the slides — the mock exam is a clearly labelled *practice format*.
* Several slide figures/tables were images. Where their numbers could not be read, examples are labelled
  "illustrative". All other numbers (payment times, car mileages, regression cases, etc.) come from the slides
  and were re-computed to verify them.
