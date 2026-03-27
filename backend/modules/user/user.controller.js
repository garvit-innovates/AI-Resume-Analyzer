const userServices = require("./user.service");

exports.sendOtp = async (req, res) => {
  try {
    const data = await userServices.sendOtp(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const data = await userServices.verifyOtp(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.setPassword = async (req, res) => {
  try {
    const data = await userServices.setPassword(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const data = await userServices.loginUser(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};

exports.adminUsers = async (req, res) => {
  try {
    const users = await userServices.getAdminUsers();
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: "Failed to load admin users." });
  }
};

exports.adminUserDetails = async (req, res) => {
  try {
    const user = await userServices.getAdminUserDetails(req.params.userId);
    res.json({ user });
  } catch (error) {
    const status = error.message === "User not found." ? 404 : 500;
    res.status(status).json({ message: error.message || "Failed to load user details." });
  }
};

exports.adminResumeFile = async (req, res) => {
  try {
    const resume = await userServices.getAdminResumeFile(req.params.resumeId);
    res.setHeader("Content-Type", resume.mimeType || "application/octet-stream");
    res.setHeader("Content-Disposition", `inline; filename="${encodeURIComponent(resume.fileName || "resume")}"`);
    res.send(resume.fileData);
  } catch (error) {
    const status = error.message === "Resume not found." ? 404 : 400;
    res.status(status).json({ message: error.message || "Failed to load resume file." });
  }
};
