const express = require("express");
const cors = require("cors");

const userRoutes = require("./modules/user/user.routes");
const uploadRoutes = require("./routes/uploadRoutes");
const analysisRoutes = require("./routes/analysisRoutes");

const app = express();

// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     credentials: true,
//   })
// );

const allowedOrigins = [
  "http://localhost:5173",
  "https://ai-resume-analyzer-rho-orpin.vercel.app",
  "https://ai-resume-analyzer-9jzfriinx-garvit-innovates-projects.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));

app.use("/api/auth", userRoutes);
app.use("/api/upload", uploadRoutes);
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

  if (error) {
    console.error("Unhandled API error:", error.message);
    return res.status(500).json({ message: error.message || "Something went wrong." });
  }

  return next();
});

module.exports = app;
