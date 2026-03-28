let nodemailer = null;
let Resend = null;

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

function normalizeSecret(value) {
  return String(value || "").replace(/\s+/g, "");
}

function hasNodemailerConfig() {
  return Boolean(process.env.SMTP_HOST || (process.env.EMAIL_USER && process.env.EMAIL_PASS));
}

function getResendClient() {
  const resendApiKey = String(process.env.RESEND_API_KEY || "").trim();

  if (!Resend || !resendApiKey) {
    return null;
  }

  return new Resend(resendApiKey);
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

async function getTransporter() {
  if (!nodemailer) {
    throw new Error("Email dependency is not available on the server.");
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = parseBoolean(process.env.SMTP_SECURE);
  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
  const smtpPass = normalizeSecret(process.env.SMTP_PASS || process.env.EMAIL_PASS);

  if (smtpHost) {
    if (!smtpUser || !smtpPass) {
      throw new Error("SMTP is configured without SMTP_USER/SMTP_PASS credentials.");
    }

    return nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Email delivery is not configured. Set EMAIL_USER and EMAIL_PASS, or SMTP_HOST/SMTP_USER/SMTP_PASS.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: normalizeSecret(process.env.EMAIL_PASS),
    },
  });
}

async function sendWithNodemailer(to, subject, htmlContent) {
  const transporter = await getTransporter();
  const fromAddress = process.env.EMAIL_FROM || process.env.SMTP_USER || process.env.EMAIL_USER;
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

  if (!resend) {
    throw new Error("Resend is not configured.");
  }

  const response = await withTimeout(
    resend.emails.send({
      from: process.env.RESEND_FROM || "onboarding@resend.dev",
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

async function sendEmail(to, subject, htmlContent) {
  try {
    return await sendWithResend(to, subject, htmlContent);
  } catch (resendError) {
    console.log("Resend error:", resendError.message);

    if (!hasNodemailerConfig()) {
      throw new Error(`Failed to send email: ${resendError.message}`);
    }

    try {
      return await sendWithNodemailer(to, subject, htmlContent);
    } catch (smtpError) {
      throw new Error(`Failed to send email: ${smtpError.message}`);
    }
  }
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
  sendEmail,
  sendOTPEmail,
};
