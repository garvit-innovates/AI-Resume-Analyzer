# AI Resume Analyzer SaaS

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

# Optional OpenAI-compatible suggestions
OPENAI_API_KEY=
OPENAI_API_URL=https://api.openai.com/v1/chat/completions
OPENAI_MODEL=gpt-4o-mini
```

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
