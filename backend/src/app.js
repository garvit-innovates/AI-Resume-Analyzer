const express = require("express");
const cors = require("cors");

const userRoutes = require("./modules/user/user.routes");
const resumeRoutes = require("./modules/resume/resume.routes");
const analysisRoutes = require("./modules/analysis/analysis.routes");

const app = express();

function normalizeOrigin(origin) {
  return String(origin || "").trim().replace(/\/$/, "");
}

function parseOriginList(value) {
  return String(value || "")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);
}

function isAllowedVercelOrigin(origin) {
  return /^https:\/\/ai-resume-analyzer(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(origin);
}

const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://ai-resume-analyzer-rho-orpin.vercel.app",
  ...parseOriginList(process.env.CLIENT_URL),
  ...parseOriginList(process.env.CLIENT_URLS),
]);

app.use(
  cors({
    origin: function (origin, callback) {
      const normalizedOrigin = normalizeOrigin(origin);

      if (!normalizedOrigin || allowedOrigins.has(normalizedOrigin) || isAllowedVercelOrigin(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(new Error(`Not allowed by CORS: ${normalizedOrigin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));

app.use("/api/auth", userRoutes);
app.use("/api/upload", resumeRoutes);
app.use("/api/analysis", analysisRoutes);

app.get("/", (req, res) => {
  res.json({
    name: "ResumeX.ai API",
    status: "ok",
    endpoints: [
      "POST /api/auth/send-otp",
      "POST /api/auth/verify-otp",
      "POST /api/auth/set-password",
      "POST /api/auth/forgot-password",
      "POST /api/auth/reset-password",
      "POST /api/auth/login",
      "GET /api/auth/me",
      "GET /api/auth/admin/users",
      "POST /api/upload/analyze",
      "GET /api/analysis/dashboard",
      "GET /api/analysis/history",
      "GET /api/analysis/:id",
      "DELETE /api/analysis/:id",
    ],
  });
});

app.use((error, req, res, next) => {
  if (error?.message === "Only PDF, DOCX, and TXT files are allowed.") {
    return res.status(400).json({ message: error.message });
  }

  if (error?.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "Resume file is too large. Use a file under 5 MB." });
  }

  if (error?.message?.startsWith("Not allowed by CORS")) {
    console.error("Unhandled API error:", error.message);
    return res.status(403).json({ message: error.message });
  }

  if (error) {
    console.error("Unhandled API error:", error.message);
    return res.status(500).json({ message: error.message || "Something went wrong." });
  }

  return next();
});

module.exports = app;
