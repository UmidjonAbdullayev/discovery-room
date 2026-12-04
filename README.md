# The Discovery Room

A personality discovery game for the first SAT lesson. Students scan a QR code, answer six questions, get a personal portrait card and submit it. The teacher watches portraits arrive live and reveals them to the class.

- **Student page:** `index.html` (https://umidjonabdullayev.github.io/discovery-room/)
- **Teacher dashboard:** `teacher/` (https://umidjonabdullayev.github.io/discovery-room/teacher/)

## How it works

- Plain HTML, CSS and JavaScript. There is no build step, and GitHub Pages serves the files as they are.
- Data is stored in Supabase (project "Internal system"), in the tables `dr_submissions`, `dr_settings` and `dr_teachers`.
- Row Level Security:
  - Anyone can **insert** a submission. Nobody can read, change or delete one without an account.
  - Only someone with the teacher passcode can read, update or delete submissions (through the `dr_teacher_*` functions).
- Results are calculated in `js/discovery.js`. Each answer gives 2 points to one trait and 1 point to another, and every trait appears equally often. Ties are broken in a fixed order, so the same answers always give the same result.

## Teacher access

The dashboard has no user accounts. It opens with one passcode, which the database checks (functions `dr_teacher_*`). The passcode is stored only as a bcrypt hash in `dr_settings.passcode_hash`. To change it, run this in the Supabase SQL editor:

```sql
update public.dr_settings set passcode_hash = extensions.crypt('NEW-PASSCODE', extensions.gen_salt('bf', 8)) where id = 1;
```

Without the passcode, nobody can read submissions: there is no select permission on `dr_submissions` for the public key. Each wrong passcode attempt is slowed down by one second.

## Changing the public URL

Edit `publicUrl` in `js/config.js`. The dashboard's QR code uses it.

## SAT Insider probability quiz

- **Quiz:** `sat-quiz/` (https://umidjonabdullayev.github.io/discovery-room/sat-quiz/)
- 34 questions from College Panda chapter 24, each with the formula it needs and a worked solution.
- Scores go to the Supabase table `sat_scores` (one row per finished exercise). The view `sat_leaderboard` shows each name's best Exercise 1 and Exercise 2 score.
- Row Level Security: anyone can read scores and add new ones; nobody can change or delete them with the public key. To remove a row, use the Supabase dashboard.
