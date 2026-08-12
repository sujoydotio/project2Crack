const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});


// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Beyonder Team" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
    const subject = 'Welcome to Beyonder';
    const text = `Hi ${name},

Welcome to Beyonder! 🎉

Your account has been successfully created. We're excited to have you as part of our community.

You can now log in and start exploring all the features available on Beyonder.

If you have any questions or need assistance, feel free to reach out to us.

Best regards,
The Beyonder Team`;

const html = `<p>Hi <strong>${name}</strong>,</p>
<p>Welcome to <strong>Beyonder</strong>! 🎉</p>

<p>Your account has been <strong>successfully created</strong>. We're excited to have you as part of our community.</p>
<p>You can now log in and start exploring all the features available on Beyonder.</p>
<p>If you have any questions or need assistance, feel free to reach out to us.</p>
<p>Best regards,<br><strong>The Beyonder Team</strong></p>`;

    await sendEmail(userEmail, subject, text, html);
}

module.exports = {sendEmail,sendRegistrationEmail};