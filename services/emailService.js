import nodemailer from 'nodemailer';

const { MAIL_USER, MAIL_PASS } = process.env;

const transporter = nodemailer.createTransport({
  host: 'smtp.ukr.net',
  port: 465,
  secure: true,
  auth: {
    user: MAIL_USER,
    pass: MAIL_PASS,
  },
});

export async function sendVerificationEmail(email, verificationToken) {
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  const verificationUrl = `${baseUrl}/auth/verify/${verificationToken}`;

  await transporter.sendMail({
    from: MAIL_USER,
    to: email,
    subject: 'Verify your email',
    html: `<p>Please verify your email by clicking the link: <a href="${verificationUrl}">${verificationUrl}</a></p>`,
    text: `Please verify your email by visiting: ${verificationUrl}`,
  });
}
