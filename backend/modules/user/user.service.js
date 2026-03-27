const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const Analysis = require("../../models/Analysis");
const Resume = require("../../models/Resume");
const User = require("./user.model");
const Otp = require("./otp.model");
const { sendOTPEmail } = require("../../services/emailService");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function createOtp() {
  return `${Math.floor(100000 + Math.random() * 900000)}`;
}

function createToken(user) {
  return jwt.sign(
    {
      id: user.id || user._id,
      email: user.email,
      role: user.role || "user",
      name: user.name,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function sanitizeUser(user) {
  return {
    id: user.id || user._id,
    name: user.name,
    email: user.email,
    role: user.role || "user",
    isVerified: user.isVerified !== false,
  };
}

async function sendOtp({ email, purpose = "register" }) {
  const normalizedEmail = normalizeEmail(email);

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    throw new Error("Enter a valid email address.");
  }

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (purpose === "register" && existingUser) {
    throw new Error("User already exists");
  }

  if (purpose === "forgot-password" && !existingUser) {
    throw new Error("Email not registered");
  }

  const existingOtp = await Otp.findOne({ email: normalizedEmail, purpose }).sort({ createdAt: -1 });

  if (existingOtp?.resendAvailableAt && existingOtp.resendAvailableAt > new Date()) {
    throw new Error("Please wait 60 seconds before requesting another OTP.");
  }

  const otp = createOtp();

  await Otp.findOneAndUpdate(
    { email: normalizedEmail, purpose },
    {
      email: normalizedEmail,
      otp,
      purpose,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      isVerified: false,
      attempts: 0,
      resendAvailableAt: new Date(Date.now() + 60 * 1000),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  try {
    await sendOTPEmail(normalizedEmail, otp);
  } catch (error) {
    await Otp.deleteOne({ email: normalizedEmail, purpose });
    throw error;
  }

  return { message: "OTP sent successfully." };
}

async function verifyOtp({ email, otp, purpose = "register" }) {
  const normalizedEmail = normalizeEmail(email);
  const record = await Otp.findOne({ email: normalizedEmail, purpose });

  if (!record) {
    throw new Error("OTP session not found. Request a new OTP.");
  }

  if (record.expiresAt < new Date()) {
    await Otp.deleteOne({ _id: record._id });
    throw new Error("OTP expired. Request a new one.");
  }

  if (record.attempts >= 5) {
    throw new Error("Too many invalid OTP attempts. Request a new OTP.");
  }

  if (record.otp !== String(otp || "").trim()) {
    record.attempts += 1;
    await record.save();
    throw new Error("Invalid OTP.");
  }

  record.isVerified = true;
  await record.save();

  return { message: "OTP verified successfully." };
}

async function setPassword({ name, email, password, purpose = "register" }) {
  const normalizedEmail = normalizeEmail(email);
  const record = await Otp.findOne({ email: normalizedEmail, purpose });

  if (!record?.isVerified) {
    throw new Error("Verify OTP before setting password.");
  }

  if (!PASSWORD_REGEX.test(password || "")) {
    throw new Error("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  let user;

  if (purpose === "forgot-password") {
    user = await User.findOneAndUpdate(
      { email: normalizedEmail },
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      throw new Error("User not found.");
    }
  } else {
    user = await User.create({
      name: String(name || "").trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "user",
      isVerified: true,
    });
  }

  await Otp.deleteOne({ _id: record._id });

  return {
    token: createToken(user),
    user: sanitizeUser(user),
  };
}

async function loginUser({ email, password }) {
  const normalizedEmail = normalizeEmail(email);
  const configuredAdminEmail = normalizeEmail(process.env.ADMIN_EMAIL || "");
  const configuredAdminPassword = String(process.env.ADMIN_PASSWORD || "");

  if (configuredAdminEmail && normalizedEmail === configuredAdminEmail) {
    const providedPassword = String(password || "");
    const isAdminMatch =
      configuredAdminPassword.length > 0 &&
      configuredAdminPassword.length === providedPassword.length &&
      crypto.timingSafeEqual(Buffer.from(configuredAdminPassword), Buffer.from(providedPassword));

    if (!isAdminMatch) {
      throw new Error("Invalid credentials");
    }

    const adminUser = {
      id: "admin",
      name: "Admin",
      email: normalizedEmail,
      role: "admin",
      isVerified: true,
    };

    return {
      token: createToken(adminUser),
      user: sanitizeUser(adminUser),
    };
  }

  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password || "", user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  return {
    token: createToken(user),
    user: sanitizeUser(user),
  };
}

async function getAdminUsers() {
  const users = await User.find().sort({ createdAt: -1 }).lean();
  const userIds = users.map((user) => user._id);
  const analyses = await Analysis.find({ userId: { $in: userIds } }).sort({ createdAt: -1 }).lean();

  return users.map((user) => {
    const userAnalyses = analyses.filter((analysis) => String(analysis.userId) === String(user._id));
    const latest = userAnalyses[0];

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      totalAnalyses: userAnalyses.length,
      latestScore: latest?.overallScore ?? null,
      latestAnalysisDate: latest?.createdAt ?? null,
    };
  });
}

async function getAdminUserDetails(userId) {
  const user = await User.findById(userId).lean();

  if (!user) {
    throw new Error("User not found.");
  }

  const analyses = await Analysis.find({ userId }).sort({ createdAt: -1 }).lean();
  const resumeIds = analyses.map((analysis) => analysis.resumeId).filter(Boolean);
  const resumes = await Resume.find({ _id: { $in: resumeIds } })
    .select("+fileData fileName mimeType source createdAt")
    .lean();
  const resumeMap = new Map(resumes.map((resume) => [String(resume._id), resume]));
  const latest = analyses[0];

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    totalAnalyses: analyses.length,
    latestScore: latest?.overallScore ?? null,
    latestAnalysisDate: latest?.createdAt ?? null,
    scans: analyses.map((analysis) => {
      const resume = resumeMap.get(String(analysis.resumeId));

      return {
        _id: analysis._id,
        resumeId: analysis.resumeId,
        fileName: analysis.fileName,
        role: analysis.role,
        overallScore: analysis.overallScore,
        createdAt: analysis.createdAt,
        summary: analysis.summary,
        smartWarnings: analysis.smartWarnings || [],
        missingSkillsCount: analysis.extractedData?.missingSkills?.length || 0,
        mimeType: resume?.mimeType || null,
        source: resume?.source || null,
        canViewResume: Boolean(resume?.fileData?.length),
      };
    }),
  };
}

async function getAdminResumeFile(resumeId) {
  const resume = await Resume.findById(resumeId).select("+fileData fileName mimeType source");

  if (!resume) {
    throw new Error("Resume not found.");
  }

  if (!resume.fileData?.length) {
    throw new Error("Original resume file is not available for this scan.");
  }

  return resume;
}

module.exports = {
  sendOtp,
  verifyOtp,
  setPassword,
  loginUser,
  getAdminUsers,
  getAdminUserDetails,
  getAdminResumeFile,
  sanitizeUser,
};
