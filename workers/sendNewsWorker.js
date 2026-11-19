const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

const transporter = nodemailer.createTransport({
  host: "smtp.office365.com", // your actual mail server
  port: 587, // try 587 for TLS, or 465 for SSL
  secure: false,
  auth: {
    user: process.env.GENERAL_EMAIL_USER, // hello@indelmoney.com
    pass: process.env.GENERAL_EMAIL_PASS,
  },
  tls: {
    ciphers: "SSLv3", // as per client team (but STARTTLS handles most cases)
  },
});

module.exports = async ({ emails, text, subject, html }) => {
  const mailOptions = {
    from: `"Indel Money" <${process.env.GENERAL_EMAIL_USER}>`,
    to: emails,
    text,
    subject,
    html,
  };

  const info = await transporter.sendMail(mailOptions);
  return {
    accepted: info.accepted,
    rejected: info.rejected,
    messageId: info.messageId,
  };
};
