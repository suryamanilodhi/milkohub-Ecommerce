import { loadBackendEnv } from "../lib/env";
import { buildMailHtml, sendMail } from "../lib/mail";

loadBackendEnv();

async function main() {
  const to = process.argv[2] || process.env.ADMIN_EMAIL;

  if (!to) {
    throw new Error("Pass a recipient email: npm run mail:test -- you@example.com");
  }

  await sendMail({
    to,
    subject: "Lactora SMTP test",
    text: "This is a test email from Lactora backend SMTP configuration.",
    html: buildMailHtml({
      title: "SMTP test",
      intro: "Your Lactora backend can send email.",
      body: ["This test confirms the configured SMTP provider accepted the message."],
    }),
  });

  console.log(`Test mail processed for ${to}`);
}

main().catch((error) => {
  console.error("Test mail failed", error);
  process.exit(1);
});
