import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const FROM_EMAIL = process.env.EMAIL_FROM || "NIFTECH <onboarding@resend.dev>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "alhassankoroma@outlook.com";

interface EmailPayload {
  subject: string;
  html: string;
  replyTo?: string;
}

function brandedWrapper(bodyHtml: string, footerNote?: string): string {
  return `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;">
      <!-- Header -->
      <div style="background:linear-gradient(135deg,#0f172a,#1a2744);padding:24px 32px;border-radius:12px 12px 0 0;">
        <table style="width:100%"><tr>
          <td><span style="font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">NIFTECH</span>
          <span style="font-size:12px;color:#22d3ee;margin-left:8px;">Cyber Security Firm</span></td>
        </tr></table>
      </div>
      <!-- Body -->
      <div style="padding:28px 32px;border:1px solid #e2e8f0;border-top:none;border-bottom:none;">
        ${bodyHtml}
      </div>
      <!-- Footer -->
      <div style="background:#f8fafc;padding:20px 32px;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;">
        ${footerNote ? `<p style="color:#64748b;font-size:12px;margin:0 0 8px;">${footerNote}</p>` : ""}
        <p style="color:#94a3b8;font-size:11px;margin:0;line-height:1.5;">
          NIFTECH Cyber Security Firm &bull; Freetown, Sierra Leone<br>
          <a href="https://niftech-website.vercel.app" style="color:#0ea5e9;text-decoration:none;">niftech-website.vercel.app</a>
          &bull; <a href="mailto:alhassankoroma54@gmail.com" style="color:#0ea5e9;text-decoration:none;">alhassankoroma54@gmail.com</a>
          &bull; +232 76 646 665
        </p>
      </div>
    </div>
  `;
}

export async function sendAdminNotification({ subject, html, replyTo }: EmailPayload) {
  const resend = getResend();
  if (!resend) {
    return { success: false, reason: "No API key" };
  }

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject,
      html: brandedWrapper(html),
      replyTo: replyTo || undefined,
    });
    return { success: true, data };
  } catch (error) {
    console.error("[Email] Failed to send notification:", error);
    return { success: false, error };
  }
}

export function contactEmail(d: { name: string; email: string; phone?: string; company?: string; subject?: string; message: string }) {
  return sendAdminNotification({
    subject: `📩 New Contact: ${d.subject || "General Inquiry"} — ${d.name}`,
    replyTo: d.email,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <h2 style="color:#0f172a;">New Contact Form Submission</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;width:120px;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.name}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${d.email}">${d.email}</a></td></tr>
          ${d.phone ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Phone</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.phone}</td></tr>` : ""}
          ${d.company ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Company</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.company}</td></tr>` : ""}
          ${d.subject ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Subject</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.subject}</td></tr>` : ""}
        </table>
        <h3 style="color:#0f172a;margin-top:20px;">Message</h3>
        <p style="background:#f8fafc;padding:16px;border-radius:8px;line-height:1.6;">${d.message.replace(/\n/g, "<br>")}</p>
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Contact Form</p>
      </div>
    `,
  });
}

export function quoteEmail(d: { name: string; email: string; phone?: string; company?: string; service: string; message?: string }) {
  return sendAdminNotification({
    subject: `💼 New Quote Request: ${d.service} — ${d.name}`,
    replyTo: d.email,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <h2 style="color:#0f172a;">New Quote Request</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;width:120px;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.name}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${d.email}">${d.email}</a></td></tr>
          ${d.phone ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Phone</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.phone}</td></tr>` : ""}
          ${d.company ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Company</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.company}</td></tr>` : ""}
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Service</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>${d.service}</strong></td></tr>
        </table>
        ${d.message ? `<h3 style="color:#0f172a;margin-top:20px;">Additional Details</h3><p style="background:#f8fafc;padding:16px;border-radius:8px;line-height:1.6;">${d.message.replace(/\n/g, "<br>")}</p>` : ""}
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Quote Form</p>
      </div>
    `,
  });
}

export function consultationEmail(d: { name: string; email: string; phone?: string; company?: string; serviceInterest: string; message?: string; preferredDate?: string }) {
  return sendAdminNotification({
    subject: `📅 New Consultation Request: ${d.serviceInterest} — ${d.name}`,
    replyTo: d.email,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <h2 style="color:#0f172a;">New Consultation Request</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;width:140px;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.name}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${d.email}">${d.email}</a></td></tr>
          ${d.phone ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Phone</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.phone}</td></tr>` : ""}
          ${d.company ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Company</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.company}</td></tr>` : ""}
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Service Interest</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>${d.serviceInterest}</strong></td></tr>
          ${d.preferredDate ? `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Preferred Date</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.preferredDate}</td></tr>` : ""}
        </table>
        ${d.message ? `<h3 style="color:#0f172a;margin-top:20px;">Message</h3><p style="background:#f8fafc;padding:16px;border-radius:8px;line-height:1.6;">${d.message.replace(/\n/g, "<br>")}</p>` : ""}
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Consultation Form</p>
      </div>
    `,
  });
}

export function emergencyEmail(d: { name: string; email: string; phone: string; organization: string; category: string; description: string }) {
  return sendAdminNotification({
    subject: `🚨 EMERGENCY: ${d.category} — ${d.organization}`,
    replyTo: d.email,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <div style="background:#dc2626;color:white;padding:16px;border-radius:8px 8px 0 0;">
          <h2 style="margin:0;">🚨 Emergency Report</h2>
        </div>
        <div style="border:2px solid #dc2626;border-top:none;padding:20px;border-radius:0 0 8px 8px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;width:120px;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.name}</td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${d.email}">${d.email}</a></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Phone</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>${d.phone}</strong></td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Organization</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.organization}</td></tr>
            <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Category</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong style="color:#dc2626;">${d.category}</strong></td></tr>
          </table>
          <h3 style="color:#0f172a;margin-top:20px;">Description</h3>
          <p style="background:#fef2f2;padding:16px;border-radius:8px;line-height:1.6;border:1px solid #fecaca;">${d.description.replace(/\n/g, "<br>")}</p>
        </div>
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Emergency Form — RESPOND IMMEDIATELY</p>
      </div>
    `,
  });
}

export function careerEmail(d: { name: string; email: string; position: string; coverLetter?: string }) {
  return sendAdminNotification({
    subject: `👤 New Application: ${d.position} — ${d.name}`,
    replyTo: d.email,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <h2 style="color:#0f172a;">New Career Application</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;width:120px;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${d.name}</td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${d.email}">${d.email}</a></td></tr>
          <tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">Position</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;"><strong>${d.position}</strong></td></tr>
        </table>
        ${d.coverLetter ? `<h3 style="color:#0f172a;margin-top:20px;">Cover Letter</h3><p style="background:#f8fafc;padding:16px;border-radius:8px;line-height:1.6;">${d.coverLetter.replace(/\n/g, "<br>")}</p>` : ""}
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Careers Form</p>
      </div>
    `,
  });
}

export function newsletterEmail(email: string) {
  return sendAdminNotification({
    subject: `📧 New Newsletter Subscriber: ${email}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;">
        <h2 style="color:#0f172a;">New Newsletter Subscriber</h2>
        <p style="font-size:16px;">A new subscriber has joined your mailing list:</p>
        <p style="background:#f0fdf4;padding:16px;border-radius:8px;font-size:18px;font-weight:bold;color:#166534;">${email}</p>
        <p style="color:#94a3b8;font-size:12px;margin-top:20px;">Sent from NIFTECH Website Newsletter Form</p>
      </div>
    `,
  });
}
