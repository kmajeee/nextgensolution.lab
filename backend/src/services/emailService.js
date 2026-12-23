import nodemailer from 'nodemailer';

function createTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendAdminNotificationEmail(enquiry) {
  const adminEmail = process.env.ADMIN_NOTIFY_EMAIL?.trim();
  const transporter = createTransporter();

  if (!transporter || !adminEmail) {
    console.info('[MAIL] SMTP or ADMIN_NOTIFY_EMAIL not configured; skipping email notification.');
    return { sent: false, reason: 'not_configured' };
  }

  const fromAddress = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER?.trim();

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#DBDAD7; color:#222222; padding:24px;">
      <div style="max-width:600px; margin:0 auto; background:#222222; color:#DBDAD7; padding:28px; border-radius:12px;">
        <p style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#A3A29E; margin:0 0 8px;">
          New Website Enquiry · ${escapeHtml(enquiry.referenceId)}
        </p>
        <h2 style="margin:0 0 20px; font-size:22px; color:#F4F3F0;">${escapeHtml(enquiry.service)}</h2>
        <table style="width:100%; border-collapse:collapse; font-size:14px;">
          <tr><td style="padding:6px 0; color:#A3A29E; width:140px;">Full Name</td><td style="padding:6px 0;">${escapeHtml(enquiry.fullName)}</td></tr>
          <tr><td style="padding:6px 0; color:#A3A29E;">Email</td><td style="padding:6px 0;">${escapeHtml(enquiry.email)}</td></tr>
          <tr><td style="padding:6px 0; color:#A3A29E;">Phone</td><td style="padding:6px 0;">${escapeHtml(enquiry.phone)}</td></tr>
          <tr><td style="padding:6px 0; color:#A3A29E;">Organization</td><td style="padding:6px 0;">${escapeHtml(enquiry.organization || '—')}</td></tr>
          <tr><td style="padding:6px 0; color:#A3A29E;">Budget</td><td style="padding:6px 0;">${escapeHtml(enquiry.budget || 'Prefer to discuss')}</td></tr>
        </table>
        <div style="margin-top:20px; padding-top:16px; border-top:1px solid rgba(219,218,215,0.2);">
          <p style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#A3A29E; margin:0 0 8px;">Project Description</p>
          <p style="margin:0; line-height:1.6; white-space:pre-wrap;">${escapeHtml(enquiry.description)}</p>
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: adminEmail,
      replyTo: enquiry.email,
      subject: `[NS Lab] New Enquiry — ${enquiry.service} (${enquiry.fullName})`,
      html,
      text: `New NS Lab Enquiry (${enquiry.referenceId})\nService: ${enquiry.service}\nName: ${enquiry.fullName}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone}\nOrganization: ${enquiry.organization || '-'}\nBudget: ${enquiry.budget || 'Prefer to discuss'}\n\n${enquiry.description}`,
    });
    return { sent: true };
  } catch (error) {
    console.error('[MAIL] Failed to send notification email:', error.message);
    return { sent: false, reason: 'send_failed' };
  }
}

export async function sendAdminOtpEmail(toEmail, otp, expiresInMinutes = 5) {
  const transporter = createTransporter();
  if (!transporter) {
    console.error('[MAIL] SMTP is not configured; cannot deliver admin OTP email.');
    return { sent: false, reason: 'not_configured' };
  }

  const fromAddress =
    process.env.SMTP_FROM?.trim() || `"NS Lab Admin" <${process.env.SMTP_USER?.trim()}>`;

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#DBDAD7; color:#222222; padding:32px 16px;">
      <div style="max-width:520px; margin:0 auto; background:#222222; color:#DBDAD7; padding:36px 32px; border-radius:16px;">
        <p style="font-size:11px; letter-spacing:3px; text-transform:uppercase; color:#A3A29E; margin:0 0 10px;">
          NS Lab · Admin Verification
        </p>
        <h2 style="margin:0 0 12px; font-size:24px; color:#F4F3F0; font-weight:700;">
          Your One-Time Login Code
        </h2>
        <p style="margin:0 0 24px; font-size:14px; line-height:1.6; color:#DBDAD7;">
          Use the 6-digit verification code below to sign in to the NS Lab Admin Panel.
          This code expires in <strong>${expiresInMinutes} minutes</strong> and can only be used once.
        </p>
        <div style="background:#161616; border:1px solid rgba(219,218,215,0.25); border-radius:12px; padding:22px; text-align:center; margin:0 0 24px;">
          <span style="font-family: 'Space Grotesk', Courier, monospace; font-size:36px; font-weight:700; letter-spacing:10px; color:#F4F3F0;">
            ${escapeHtml(otp)}
          </span>
        </div>
        <p style="margin:0; font-size:12px; line-height:1.5; color:#A3A29E;">
          If you did not request this sign-in code, you can safely ignore this email.
        </p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: toEmail,
      subject: `[NS Lab] ${otp} is your Admin Panel OTP`,
      html,
      text: `Your NS Lab Admin Panel OTP code is: ${otp}\n\nThis code expires in ${expiresInMinutes} minutes and can only be used once.`,
    });
    return { sent: true };
  } catch (error) {
    console.error('[MAIL] Failed to send admin OTP email:', error.message);
    return { sent: false, reason: 'send_failed', error: error.message };
  }
}
