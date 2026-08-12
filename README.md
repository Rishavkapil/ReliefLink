# ReliefLink

A humanitarian crisis support site: React + Tailwind frontend, FastAPI + PostgreSQL backend.

## What was fixed on the frontend

- `App.jsx` referenced `pages/Landing`, `pages/Login`, `pages/Signup` that didn't exist — all three (plus a `Donate` page) are now included.
- Hero's "Take action" button pointed to `/donate`, which had no route — added the route and switched the button from a plain `<a>` to a router `Link` so it doesn't force a full page reload.
- `index.css` used `var(--font-heading)` / `var(--font-body)` throughout, but those CSS variables were never defined — headings were silently falling back to the browser default font. Defined them in `:root`.
- `tailwind.config.js` was missing entirely, so `bg-primary`, `text-accent-yellow`, `font-heading`, etc. had no definitions. Added it with colors matching your existing dark/red/yellow palette.
- Contact form only did `console.log` + `alert()` — now actually POSTs to the backend, with loading/error/success states instead of a blocking `alert()`.
- Added `AuthContext` so login/signup persist (JWT in `localStorage`) and `Navbar`/other pages can check who's logged in.

**Note:** `src/assets/HomePage.jpg` is referenced by `Hero.jsx` and `AuthLayout.jsx` but wasn't part of what you sent — drop your existing image into `frontend/src/assets/HomePage.jpg`.

## Project structure

```
relieflink/
├── frontend/          # React + Vite + Tailwind
└── backend/           # FastAPI + PostgreSQL
```

## Backend setup

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE relieflink;
   CREATE USER relieflink_user WITH PASSWORD 'relieflink_pass';
   GRANT ALL PRIVILEGES ON DATABASE relieflink TO relieflink_user;
   ```

2. Install dependencies:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. Copy the env file and fill in your real values:
   ```bash
   cp .env.example .env
   ```

4. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   Tables are created automatically on first run. API docs at `http://localhost:8000/docs`.

### Endpoints

| Method | Path              | Auth | Description                    |
|--------|-------------------|------|---------------------------------|
| POST   | `/api/auth/signup`| No   | Create an account, returns JWT |
| POST   | `/api/auth/login` | No   | Log in, returns JWT            |
| GET    | `/api/auth/me`    | Yes  | Get the current user           |
| POST   | `/api/contact`    | No   | Store a contact form message   |

Email notifications for contact messages are optional — set `SMTP_HOST` etc. in `.env` to enable them. Without SMTP configured, messages are still saved to the database.

## Frontend setup

```bash
cd frontend
npm install
cp .env.example .env   # points VITE_API_BASE_URL at the backend
npm run dev
```

Runs at `http://localhost:5173` by default — matches the backend's default CORS allow-list.
