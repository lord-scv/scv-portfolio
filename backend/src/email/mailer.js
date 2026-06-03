const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST || 'smtp.gmail.com',
  port:   Number(process.env.SMTP_PORT) || 587,
  secure: false, // STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Send a contact form notification to the portfolio owner.
 * @param {{ name: string, email: string, message: string }} data
 */
async function sendContactEmail({ name, email, message }) {
  await transporter.sendMail({
    from:    `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to:      process.env.CONTACT_EMAIL_TO || process.env.SMTP_USER,
    replyTo: email,
    subject: `New message from ${name} — Portfolio`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #BFEF5A; background: #08090A; padding: 24px; margin: 0;">
          New Portfolio Message
        </h2>
        <div style="padding: 24px; background: #111214; color: #EDEAE4;">
          <p><strong>From:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}" style="color:#BFEF5A;">${email}</a></p>
          <hr style="border-color: rgba(255,255,255,0.07); margin: 16px 0;">
          <p style="white-space: pre-wrap; color: #9B9893;">${message}</p>
        </div>
      </div>
    `,
  });
}

/**
 * Send an auto-reply to the person who filled out the form.
 * @param {{ name: string, email: string }} data
 */
async function sendAutoReply({ name, email }) {
  await transporter.sendMail({
    from:    `"Portfolio" <${process.env.SMTP_USER}>`,
    to:      email,
    subject: `Thanks for reaching out, ${name}!`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #BFEF5A; background: #08090A; padding: 24px; margin: 0;">
          Message Received!
        </h2>
        <div style="padding: 24px; background: #111214; color: #EDEAE4;">
          <p>Hi ${name},</p>
          <p>Thanks for getting in touch! I've received your message and will get back to you as soon as possible — usually within 24 hours.</p>
          <p style="color: #9B9893;">— Portfolio Owner</p>
        </div>
      </div>
    `,
  });
}

module.exports = { sendContactEmail, sendAutoReply };
