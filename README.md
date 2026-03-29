# AI Resume Analyzer SaaS
https://ai-resume-analyzer-rho-orpin.vercel.app/

A premium MERN resume analyzer with a dark glassmorphism UI, ATS scoring, charts, history, and detailed category-wise reports.

## Stack

- Frontend: React + Vite + Tailwind CSS + Framer Motion + Recharts + Axios
- Backend: Node.js + Express + MongoDB + Mongoose + Multer + PDF Parse + Mammoth
- Optional AI: OpenAI-compatible suggestions via `OPENAI_API_KEY`

## Folder Structure

```text
final-project/
  backend/
    config/
    controllers/
    middlewares/
    models/
    routes/
    services/
    modules/user/
    app.js
    server.js
  frontend/
    src/
      api/
      components/
      pages/
      utils/
```

## Core Pages

- `/` landing page
- `/upload` upload and analyze page
- `/dashboard` main SaaS dashboard
- `/report/:id` detailed report page
- `/suggestions/:id?` AI suggestions accordion page
- `/history` resume history page
- `/login` and `/register`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/upload/analyze`
- `GET /api/analysis/dashboard`
- `GET /api/analysis/history`
- `GET /api/analysis/:id`
- `DELETE /api/analysis/:id`

## Backend Environment

Create `backend/.env` with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
CLIENT_URLS=https://your-frontend.vercel.app

# Optional OpenAI-compatible suggestions
OPENAI_API_KEY=
OPENAI_API_URL=https://api.openai.com/v1/chat/completions
OPENAI_MODEL=gpt-4o-mini

# Email delivery (pick one provider and keep it consistent)
EMAIL_PROVIDER=apps_script

# Free option: Google Apps Script over HTTPS
APPS_SCRIPT_WEBHOOK_URL=
APPS_SCRIPT_SECRET=
EMAIL_FROM_NAME=ResumeX.ai

# Resend production setup
RESEND_API_KEY=
RESEND_FROM=no-reply@your-verified-domain.com

# OR SMTP/Gmail setup
EMAIL_FROM=ResumeX.ai <your-email@gmail.com>
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
EMAIL_USER=
EMAIL_PASS=
```

For a fully free setup on Render, prefer `EMAIL_PROVIDER=apps_script` with a deployed Google Apps Script web app URL. This avoids Render's free-plan SMTP block because the backend sends email through HTTPS instead of SMTP. The backend now validates email configuration at startup and exits early if the selected provider is incomplete, so broken deployments fail fast instead of hanging on OTP requests.

Google Apps Script setup:

1. Open [backend/examples/google-apps-script-mail.gs](/D:/final%20projects/resume_analyzer/backend/examples/google-apps-script-mail.gs)
2. Create a new Apps Script project and paste the file contents
3. In Apps Script `Project Settings`, add script property `APPS_SCRIPT_SECRET`
4. Deploy as a Web App
5. Set access to `Anyone`
6. Use the deployed URL as `APPS_SCRIPT_WEBHOOK_URL`

## Install

Because dependency installation was blocked in this sandboxed session, run these locally in the project folders:

```bash
cd backend
npm install

cd ../frontend
npm install
```

If your lockfiles are out of sync, also run:

```bash
cd backend
npm install mammoth

cd ../frontend
npm install framer-motion recharts
```

## Run

```bash
cd backend
npm run dev
```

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

- PDF and TXT parsing work with the included code path.
- DOCX parsing requires `mammoth` to be installed.
- Optional OpenAI suggestions fall back to heuristic guidance when no API key is set.
