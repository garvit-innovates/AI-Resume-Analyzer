let nodemailer = null;
let Resend = null;
const axios = require("axios");

try {
  nodemailer = require("nodemailer");
} catch {
  nodemailer = null;
}

try {
  ({ Resend } = require("resend"));
} catch {
  Resend = null;
}

function parseBoolean(value) {
  return String(value || "").trim().toLowerCase() === "true";
}

function normalizeValue(value) {
  return String(value || "").trim();
}

function normalizeSecret(value) {
  return String(value || "").replace(/\s+/g, "");
}

function isProduction() {
  return normalizeValue(process.env.NODE_ENV).toLowerCase() === "production";
}

function withTimeout(promise, timeoutMs, label) {
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`${label} timed out after ${timeoutMs / 1000} seconds.`));
    }, timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
  });
}

function hasResendConfig() {
  return Boolean(normalizeValue(process.env.RESEND_API_KEY));
}

function hasSmtpConfig() {
  return Boolean(
    normalizeValue(process.env.SMTP_HOST) ||
    (normalizeValue(process.env.EMAIL_USER) && normalizeValue(process.env.EMAIL_PASS)) ||
    (normalizeValue(process.env.SMTP_USER) && normalizeValue(process.env.SMTP_PASS))
  );
}

function hasAppsScriptConfig() {
  return Boolean(normalizeValue(process.env.APPS_SCRIPT_WEBHOOK_URL));
}

function getEmailProvider() {
  const configuredProvider = normalizeValue(process.env.EMAIL_PROVIDER).toLowerCase();

  if (configuredProvider === "resend" || configuredProvider === "smtp" || configuredProvider === "apps_script") {
    return configuredProvider;
  }

  if (hasAppsScriptConfig()) {
    return "apps_script";
  }

  if (hasResendConfig()) {
    return "resend";
  }

  if (hasSmtpConfig()) {
    return "smtp";
  }

  throw new Error(
    "Email delivery is not configured. Set EMAIL_PROVIDER=apps_script with APPS_SCRIPT_WEBHOOK_URL, EMAIL_PROVIDER=resend with RESEND_API_KEY and RESEND_FROM, or EMAIL_PROVIDER=smtp with SMTP/EMAIL credentials."
  );
}

function getAppsScriptSettings() {
  const webhookUrl = normalizeValue(process.env.APPS_SCRIPT_WEBHOOK_URL);
  const secret = normalizeValue(process.env.APPS_SCRIPT_SECRET);
  const fromName = normalizeValue(process.env.EMAIL_FROM_NAME || "ResumeX.ai");

  if (!webhookUrl) {
    throw new Error("APPS_SCRIPT_WEBHOOK_URL is required when EMAIL_PROVIDER=apps_script.");
  }

  return {
    webhookUrl,
    secret,
    fromName,
  };
}

function getResendFromAddress() {
  const resendFrom = normalizeValue(process.env.RESEND_FROM);

  if (resendFrom) {
    return resendFrom;
  }

  if (!isProduction()) {
    return "onboarding@resend.dev";
  }

  throw new Error("RESEND_FROM must be set to a verified sender email in production.");
}

function getSmtpSettings() {
  const smtpHost = normalizeValue(process.env.SMTP_HOST);
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = parseBoolean(process.env.SMTP_SECURE);
  const smtpUser = normalizeValue(process.env.SMTP_USER || process.env.EMAIL_USER);
  const smtpPass = normalizeSecret(process.env.SMTP_PASS || process.env.EMAIL_PASS);

  if (smtpHost) {
    if (!smtpUser || !smtpPass) {
      throw new Error("SMTP email delivery requires SMTP_USER/SMTP_PASS or EMAIL_USER/EMAIL_PASS when SMTP_HOST is configured.");
    }

    return {
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      fromAddress: normalizeValue(process.env.EMAIL_FROM || smtpUser),
    };
  }

  if (!normalizeValue(process.env.EMAIL_USER) || !normalizeValue(process.env.EMAIL_PASS)) {
    throw new Error("SMTP email delivery requires EMAIL_USER and EMAIL_PASS, or SMTP_HOST with SMTP_USER/SMTP_PASS.");
  }

  return {
    service: "gmail",
    auth: {
      user: normalizeValue(process.env.EMAIL_USER),
      pass: smtpPass,
    },
    fromAddress: normalizeValue(process.env.EMAIL_FROM || process.env.EMAIL_USER),
  };
}

function validateEmailConfig() {
  const provider = getEmailProvider();

  if (provider === "apps_script") {
    const appsScriptSettings = getAppsScriptSettings();

    return {
      provider,
      fromAddress: appsScriptSettings.fromName,
    };
  }

  if (provider === "resend") {
    if (!Resend) {
      throw new Error("Resend dependency is not available on the server.");
    }

    if (!hasResendConfig()) {
      throw new Error("RESEND_API_KEY is required when EMAIL_PROVIDER=resend.");
    }

    return {
      provider,
      fromAddress: getResendFromAddress(),
    };
  }

  if (!nodemailer) {
    throw new Error("Nodemailer dependency is not available on the server.");
  }

  const smtpSettings = getSmtpSettings();

  return {
    provider,
    fromAddress: smtpSettings.fromAddress,
  };
}

function getResendClient() {
  const resendApiKey = normalizeValue(process.env.RESEND_API_KEY);

  if (!Resend || !resendApiKey) {
    throw new Error("Resend is not configured.");
  }

  return new Resend(resendApiKey);
}

async function getTransporter() {
  if (!nodemailer) {
    throw new Error("Email dependency is not available on the server.");
  }

  const smtpSettings = getSmtpSettings();
  const { fromAddress, ...transportOptions } = smtpSettings;

  return {
    transporter: nodemailer.createTransport(transportOptions),
    fromAddress,
  };
}

async function sendWithNodemailer(to, subject, htmlContent) {
  const { transporter, fromAddress } = await getTransporter();
  const info = await withTimeout(
    transporter.sendMail({
      from: fromAddress,
      to,
      subject,
      html: htmlContent,
    }),
    15000,
    "SMTP email delivery"
  );

  console.log("Email sent via SMTP:", info.messageId || "ok");
  return info;
}

async function sendWithResend(to, subject, htmlContent) {
  const resend = getResendClient();
  const response = await withTimeout(
    resend.emails.send({
      from: getResendFromAddress(),
      to,
      subject,
      html: htmlContent,
    }),
    15000,
    "Resend email delivery"
  );

  if (response?.error) {
    throw new Error(response.error.message || "Resend failed to send the email.");
  }

  console.log("Email sent via Resend:", response?.data?.id || "ok");
  return response;
}

async function sendWithAppsScript(to, subject, htmlContent) {
  const { webhookUrl, secret, fromName } = getAppsScriptSettings();
  const response = await withTimeout(
    axios.post(
      webhookUrl,
      {
        secret,
        to,
        subject,
        html: htmlContent,
        fromName,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 15000,
      }
    ),
    15000,
    "Google Apps Script email delivery"
  );

  if (!response?.data?.ok) {
    throw new Error(response?.data?.message || "Google Apps Script failed to send the email.");
  }

  console.log("Email sent via Google Apps Script");
  return response.data;
}

async function sendEmail(to, subject, htmlContent) {
  const provider = getEmailProvider();

  if (provider === "apps_script") {
    return sendWithAppsScript(to, subject, htmlContent);
  }

  if (provider === "resend") {
    return sendWithResend(to, subject, htmlContent);
  }

  return sendWithNodemailer(to, subject, htmlContent);
}

async function sendOTPEmail(email, otp) {
  return sendEmail(
    email,
    "Your ResumeX.ai verification code",
    `
      <div style="background:#050505;padding:32px;font-family:Inter,Arial,sans-serif;color:#ffffff">
        <div style="max-width:520px;margin:0 auto;background:#111111;border:1px solid rgba(255,255,255,0.08);border-radius:24px;padding:32px">
          <p style="letter-spacing:0.35em;text-transform:uppercase;color:#D4AF37;font-size:12px;margin:0 0 12px">ResumeX.ai</p>
          <h1 style="font-size:28px;margin:0 0 12px">Your verification code</h1>
          <p style="color:#a1a1a1;line-height:1.7;margin:0 0 20px">Use the code below to continue your secure authentication flow. It expires in 5 minutes.</p>
          <div style="display:inline-block;padding:16px 22px;border-radius:18px;border:1px solid rgba(212,175,55,0.35);background:#1a1609;color:#D4AF37;font-size:30px;font-weight:700;letter-spacing:0.2em">
            ${otp}
          </div>
        </div>
      </div>
    `
  );
}

module.exports = {
  getEmailProvider,
  sendEmail,
  sendOTPEmail,
  validateEmailConfig,
};
