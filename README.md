```md
# ResumeX.ai

AI Resume Analyzer SaaS built with the MERN stack.

ResumeX.ai analyzes resumes, generates ATS-style scoring, and presents structured insights through a premium dashboard experience.

## Features

- ATS score analysis
- AI-powered resume suggestions
- Section-wise breakdown for skills, experience, projects, education, keywords, and formatting
- Dashboard analytics and charts
- Resume upload support for PDF, DOCX, and TXT
- Resume history tracking
- Detailed report pages
- Authentication with OTP verification and password reset flow

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- pdf-parse
- Mammoth

## Project Structure

```text
final-project/
  backend/
    config/
    controllers/
    middlewares/
    models/
    routes/
    services/
    modules/
      user/
    app.js
    server.js
  frontend/
    public/
    src/
      api/
      components/
      context/
      pages/
      utils/
  README.md
```

## Core Pages

- `/` landing page
- `/upload` upload and analyze page
- `/dashboard` dashboard
- `/report/:id` report page
- `/suggestions`
- `/suggestions/:id`
- `/history` previous scans page
- `/login`
- `/register`
- `/forgot-password`

## API Endpoints

### Auth

- `POST /api/auth/send-otp`
- `POST /api/auth/verify-otp`
- `POST /api/auth/set-password`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/auth/admin/users`
- `GET /api/auth/admin/users/:userId`
- `GET /api/auth/admin/resumes/:resumeId/file`

### Analysis

- `POST /api/upload/analyze`
- `GET /api/analysis/dashboard`
- `GET /api/analysis/history`
- `GET /api/analysis/:id`
- `DELETE /api/analysis/:id`

## Installation

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Run Locally

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

## Analysis Output

Each report includes:

- Overall ATS score
- Contact details scoring
- Skills analysis
- Experience analysis
- Education analysis
- Projects analysis
- Keyword optimization analysis
- Formatting and presentation analysis
- Strengths, weaknesses, smart warnings, charts, and AI suggestions

## Notes

- PDF and TXT parsing work with the current code path.
- DOCX parsing requires `mammoth`.
- AI suggestions fall back to heuristic guidance when no API key is configured.
- Keep real secrets only in your existing `.env` files.
```