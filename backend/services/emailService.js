let nodemailer = null;

try {
  nodemailer = require("nodemailer");
} catch {
  nodemailer = null;
}

async function getTransporter() {
  if (!nodemailer) return null;
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

async function sendEmail(to, subject, htmlContent) {
  const transporter = await getTransporter();

  if (!transporter) {
    console.log(`EMAIL_FALLBACK to=${to} subject=${subject}`);
    return { mocked: true };
  }

  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html: htmlContent,
  });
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
