const express = require("express");

const protectAdmin = require("../../middlewares/admin.middleware");
const authMiddleware = require("../../middlewares/auth.middleware");
const userController = require("./user.controller");

const router = express.Router();

router.post("/send-otp", userController.sendOtp);
router.post("/verify-otp", userController.verifyOtp);
router.post("/set-password", userController.setPassword);
router.post("/forgot-password", (req, res, next) => {
  req.body.purpose = "forgot-password";
  next();
}, userController.sendOtp);
router.post("/reset-password", (req, res, next) => {
  req.body.purpose = "forgot-password";
  next();
}, userController.setPassword);
router.post("/login", userController.login);
router.get("/me", authMiddleware, userController.me);
router.get("/admin/users", authMiddleware, protectAdmin, userController.adminUsers);
router.get("/admin/users/:userId", authMiddleware, protectAdmin, userController.adminUserDetails);
router.get("/admin/resumes/:resumeId/file", authMiddleware, protectAdmin, userController.adminResumeFile);

module.exports = router;
