# JobSphere

JobSphere is a full-stack job search and recruitment platform. Candidates can discover opportunities, apply, and track their applications. Recruiters can manage job posts and review candidates.

## Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion
- **Backend:** Django, Django REST Framework, Simple JWT
- **Database:** PostgreSQL

## Project layout

```text
backend/     Django API, PostgreSQL integration, and Django admin
frontend/
  src/App.jsx       React Router route definitions
  src/pages/        Home, jobs, job details, login, and registration pages
  src/component/    Shared layout, job, search, and authentication components
.env.example Local backend configuration template
```

## Run locally (Windows PowerShell)

1. Install Python 3.12+, Node.js 20+, and PostgreSQL.
2. From the repository root, copy `.env.example` to `.env`. Update the database name, user, and password for your PostgreSQL installation. Create the configured database (the example uses `jobsphere`).
3. Install backend dependencies and migrate the database:

   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r backend\requirements.txt
   Set-Location backend
   python manage.py migrate
   python manage.py runserver
   ```

4. In a second terminal, install and start the frontend:

   ```powershell
   Set-Location frontend
   npm install
   npm run dev
   ```

5. Open the Vite URL shown in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to Django at `http://127.0.0.1:8000`.

The browsable API is available at `http://127.0.0.1:8000/api/docs/`. The React app fetches the published jobs API; sign in or create an account to apply. Registration supports candidate and recruiter accounts. Admin accounts must be created through Django's administration tools. Django serves the API and admin only; the user-facing interface lives in `frontend/`.

## API overview

- `POST /api/auth/register/` — candidate/recruiter registration
- `POST /api/token/` — obtain JWT access and refresh tokens
- `POST /api/token/refresh/` — refresh an access token
- `GET /api/jobs/` — list published jobs (supports `search`, `location`, `job_type`, `experience_level`, and salary filters)
- `GET /api/jobs/<id>/` — view a published job
- `POST /api/applications/` — submit an application as a candidate

Use the Django admin at `/admin/` for administrative tasks.

To populate a local database with clearly labeled sample companies and jobs, run `python manage.py seed_demo_jobs` from the `backend/` directory. The command is safe to rerun and does not create an account that can sign in.
