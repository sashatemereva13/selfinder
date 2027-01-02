import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "Selfinder <noreply@selfinder.online>";

export async function sendPasswordResetEmail(to, code) {
  const { error } = await resend.emails.send({
    from: FROM,
    to,
    subject: "Your Selfinder password reset code",
    text: `Your password reset code is ${code}.\n\nIt expires in 15 minutes. If you didn't request this, you can safely ignore this email.`,
  });
  // Resend returns a refusal instead of throwing it (an unverified domain, a
  // used-up quota), so without this a code that was never sent looks sent.
  if (error) throw Object.assign(new Error("Resend refused the email"), { code: error.name, status: error.statusCode });
}
