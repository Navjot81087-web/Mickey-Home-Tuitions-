const nodemailer = require('nodemailer');

function createTransporter() {
  if (!process.env.SMTP_HOST) {
    throw new Error('SMTP_HOST is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in Netlify Environment variables.');
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (error) {
    return { statusCode: 400, body: 'Invalid JSON body' };
  }

  const { fullName, tutorEmail, subjects, expectedRate, whatsappNumber } = payload;

  if (!fullName || !tutorEmail || !subjects || !expectedRate || !whatsappNumber) {
    return { statusCode: 400, body: 'Missing required tutor signup fields' };
  }

  const html = `<h3>New Tutor Signup</h3>
    <p><strong>Name:</strong> ${fullName}</p>
    <p><strong>Email:</strong> ${tutorEmail}</p>
    <p><strong>Subjects:</strong> ${subjects}</p>
    <p><strong>Expected Rate:</strong> ${expectedRate}</p>
    <p><strong>WhatsApp:</strong> ${whatsappNumber}</p>`;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject: 'New Tutor Signup',
      html,
    });
    return { statusCode: 200, body: JSON.stringify({ success: true, message: 'Tutor signup submitted.' }) };
  } catch (error) {
    console.error('Netlify tutor mail error:', error);
    return { statusCode: 500, body: 'Failed to send notification email.' };
  }
};