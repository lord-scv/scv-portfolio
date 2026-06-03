# Alex Chen — Personal Portfolio

A production-ready full-stack portfolio website built with React + Vite (frontend), Node.js/Express (backend), and PostgreSQL via Prisma (database).

**Live URL**: https://alexchen.dev  
**API Base**: https://api.alexchen.dev/api

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, TypeScript, Tailwind CSS v4, Framer Motion |
| Backend | Node.js, Express, Prisma ORM, Zod, JWT, Nodemailer |
| Database | PostgreSQL (Supabase / Render) |
| Hosting | Vercel (frontend) · Render (backend) |
| CI/CD | GitHub Actions |

---

## Project Structure

```
portfoilo/
├── frontend/          # React + Vite SPA
│   ├── src/
│   │   ├── components/    # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
│   │   ├── hooks/         # usePortfolioData.ts (React Query)
│   │   ├── lib/           # api.ts (Axios instance)
│   │   └── pages/         # Home.tsx
│   └── vercel.json
├── backend/           # Express REST API
│   ├── src/
│   │   ├── routes/        # projects, skills, experience, contact, auth
│   │   ├── middleware/    # auth (JWT), validate (Zod)
│   │   └── email/         # mailer (Nodemailer)
│   └── prisma/
│       ├── schema.prisma
│       └── seed.js
└── .github/workflows/ci.yml
```

---

## Getting Started

### Prerequisites
- Node.js v20+
- PostgreSQL database (Supabase free tier recommended)

### 1. Clone and install

```bash
git clone https://github.com/yourname/portfolio.git
cd portfolio

# Install frontend deps
cd frontend && npm install

# Install backend deps
cd ../backend && npm install
```

### 2. Configure backend environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
DATABASE_URL="postgresql://USER:PASS@HOST:5432/portfolio?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
FRONTEND_URL="http://localhost:5173"
SMTP_USER="your-gmail@gmail.com"
SMTP_PASS="your-gmail-app-password"
CONTACT_EMAIL_TO="your-gmail@gmail.com"
ADMIN_EMAIL="admin@portfolio.com"
ADMIN_PASSWORD="ChangeMe123!"
```

### 3. Set up database

```bash
cd backend

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed with sample data
npm run seed
```

### 4. Start development servers

**Backend** (port 3001):
```bash
cd backend
npm run dev
```

**Frontend** (port 5173):
```bash
cd frontend
npm run dev
```

The frontend proxies `/api/*` requests to `http://localhost:3001` via Vite's built-in proxy.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `PORT` | Server port (default: 3001) |
| `NODE_ENV` | `development` or `production` |
| `FRONTEND_URL` | Allowed CORS origin |
| `JWT_SECRET` | Secret for signing JWTs |
| `JWT_EXPIRES_IN` | Token expiry (default: `7d`) |
| `SMTP_HOST` | SMTP host (default: `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (default: `587`) |
| `SMTP_USER` | Gmail address |
| `SMTP_PASS` | Gmail app password |
| `CONTACT_EMAIL_TO` | Where contact emails are delivered |
| `ADMIN_EMAIL` | Admin seed email |
| `ADMIN_PASSWORD` | Admin seed password (change after first deploy) |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL (production) |

---

## API Reference

Base URL: `https://api.alexchen.dev/api`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/projects` | — | All projects (featured first) |
| GET | `/projects/:id` | — | Single project |
| POST | `/projects` | JWT | Create project |
| PUT | `/projects/:id` | JWT | Update project |
| DELETE | `/projects/:id` | JWT | Delete project |
| GET | `/skills` | — | Skills grouped by category |
| GET | `/experience` | — | Experience (newest first) |
| POST | `/contact` | — | Submit contact form |
| POST | `/auth/login` | — | Admin login → JWT |
| POST | `/auth/logout` | — | Logout |
| GET | `/contact/admin` | JWT | List all messages |
| PATCH | `/contact/admin/:id` | JWT | Mark message as read |

---

## Deployment

### Frontend → Vercel

1. Connect GitHub repo to Vercel
2. Set **Root Directory** to `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add env var: `VITE_API_URL=https://api.alexchen.dev/api`

### Backend → Render

1. Create a **Web Service** on Render, connect GitHub repo
2. Set **Root Directory** to `backend`
3. Build command: `npm install && npx prisma generate`
4. Start command: `npx prisma migrate deploy && node src/server.js`
5. Add all environment variables from `backend/.env.example`

### CI/CD Secrets (GitHub)

Add these to your repo's Settings → Secrets → Actions:

| Secret | Description |
|--------|-------------|
| `VITE_API_URL` | Production backend URL |
| `VERCEL_TOKEN` | Vercel API token |
| `VERCEL_ORG_ID` | Vercel org ID |
| `VERCEL_PROJECT_ID` | Vercel project ID |
| `RENDER_DEPLOY_HOOK_URL` | Render deploy hook URL |

---

## Gmail SMTP Setup

1. Enable 2-Step Verification on your Google account
2. Go to **Google Account → Security → App passwords**
3. Generate an app password for "Mail"
4. Use that as `SMTP_PASS` in your `.env`

---

## Customizing Your Portfolio

All personal data is stored in the database and seeded via `backend/prisma/seed.js`. To update:

1. Edit `backend/prisma/seed.js` with your real projects, skills, and experience
2. Run `npm run seed` to refresh the database
3. Update name/social links in `frontend/src/components/Hero.tsx`, `Contact.tsx`, `Footer.tsx`
4. Replace the profile photo URL in `frontend/src/components/About.tsx`
5. Add your actual `resume.pdf` to `frontend/public/`

---

## License

MIT
