# The Discovery Room

A personality discovery game for the first lesson of the SAT Club. Students scan a QR code, answer six questions, get a personal portrait card and submit it. The teacher watches portraits arrive live and reveals them to the class.

- **Student page:** `index.html` (https://umidjonabdullayev.github.io/discovery-room/)
- **Teacher dashboard:** `teacher/` (https://umidjonabdullayev.github.io/discovery-room/teacher/)

## How it works

- Plain HTML, CSS and JavaScript. There is no build step, and GitHub Pages serves the files as they are.
- Data is stored in Supabase (project "Internal system"), in the tables `dr_submissions`, `dr_settings` and `dr_teachers`.
- Row Level Security:
  - Anyone can **insert** a submission. Nobody can read, change or delete one without an account.
  - Only signed-in users whose email is in `dr_teachers` can read, update or delete submissions.
- Results are calculated in `js/discovery.js`. Each answer gives 2 points to one trait and 1 point to another, and every trait appears equally often. Ties are broken in a fixed order, so the same answers always give the same result.

## Teacher account

1. Supabase → Authentication → Users → **Add user** (email + password, tick "Auto confirm").
2. Supabase → SQL editor:
   ```sql
   insert into public.dr_teachers (email) values ('your-email@example.com');
   ```
3. Sign in at `/teacher/`.

## Changing the public URL

Edit `publicUrl` in `js/config.js`. The dashboard's QR code uses it.
