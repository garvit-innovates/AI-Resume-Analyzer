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
