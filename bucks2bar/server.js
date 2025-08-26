const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json({ limit: '10mb' })); // To handle large Base64 images
app.use(cors());
// Email sending endpoint
app.post('/send-email', async (req, res) => {
  const { email, subject, body, chartImage } = req.body;

  if (!email || !chartImage) {
    return res.status(400).json({ error: 'Email and chart image are required.' });
  }

  try {
    // Configure Nodemailer
    const transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 587,
      secure: false,
      auth: {
        user: 'resend',
        pass: process.env.RESEND_KEY,
      },
    });

    // Email options
    const mailOptions = {
      from: 'onboarding@resend.dev',
      to: email,
      subject: subject || 'Your Chart',
      text: body || 'Please find the chart attached.',
      attachments: [
        {
          filename: 'chart.png',
          content: chartImage.split('base64,')[1],
          encoding: 'base64',
        },
      ],
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to send email.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});