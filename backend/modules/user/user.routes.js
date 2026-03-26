const express = require ("express");
const router = express.Router();
const userController = require ("./user.controller");

router.post("/register",userController.register);
router.post("/login",userController.login);

const authMiddleware = require("../../middlewares/auth.middleware");

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route working",
    user: req.user
  });
});

module.exports = router;