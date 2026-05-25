import nodemailer from "nodemailer";

type MailInput = {
  to: string;
  cc?: string[];
  subject: string;
  text: string;
  html?: string;
};

export async function sendMail({ to, cc, subject, text, html }: MailInput) {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const missing = [
    ["SMTP_HOST", smtpHost],
    ["SMTP_USER", smtpUser],
    ["SMTP_PASS", smtpPass],
  ]
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    console.warn(
      [
        "SMTP is not configured. Mail was not sent; logging mail event instead.",
        "Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and SMTP_FROM in backend/.env to send real email.",
      ].join(" "),
      {
        missing,
        to,
        cc,
        subject,
        text,
      }
    );

    return;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER || "Lactora <no-reply@lactora.local>",
    to,
    cc,
    subject,
    text,
    html,
  });
}

export function buildMailHtml({
  title,
  intro,
  body,
  action,
}: {
  title: string;
  intro: string;
  body: string[];
  action?: { label: string; href: string };
}) {
  const paragraphs = body
    .map(
      (line) =>
        `<p style="margin:0 0 14px;color:#3f3f46;font-size:15px;line-height:1.7">${line}</p>`
    )
    .join("");
  const actionHtml = action
    ? `<a href="${action.href}" style="display:inline-block;margin-top:10px;border-radius:999px;background:#22c55e;color:#052e16;padding:12px 20px;text-decoration:none;font-weight:700">${action.label}</a>`
    : "";

  return [
    '<div style="margin:0;background:#f7fee7;padding:32px 16px;font-family:Arial,Helvetica,sans-serif">',
    '<div style="margin:0 auto;max-width:620px;border-radius:18px;background:#ffffff;overflow:hidden;border:1px solid #dcfce7">',
    '<div style="background:#052e16;padding:26px 30px;color:#ffffff">',
    '<div style="color:#86efac;font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase">Lactora</div>',
    `<h1 style="margin:10px 0 0;font-size:28px;line-height:1.25">${title}</h1>`,
    "</div>",
    '<div style="padding:30px">',
    `<p style="margin:0 0 18px;color:#18181b;font-size:17px;line-height:1.6;font-weight:700">${intro}</p>`,
    paragraphs,
    actionHtml,
    '<p style="margin:26px 0 0;color:#71717a;font-size:13px;line-height:1.6">Fresh regards,<br/>The Lactora Team</p>',
    "</div>",
    "</div>",
    "</div>",
  ].join("");
}
