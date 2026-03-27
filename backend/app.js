const express = require("express");
const cors = require("cors");

const userRoutes = require("./modules/user/user.routes");
const uploadRoutes = require("./routes/uploadRoutes");
const analysisRoutes = require("./routes/analysisRoutes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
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

module.exports = app;
