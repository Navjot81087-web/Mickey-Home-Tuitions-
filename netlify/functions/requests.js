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

  const { parentName, parentEmail, childClass, subjects, preferredTime, budget, whatsappNumber } = payload;

  if (!parentName || !parentEmail || !childClass || !subjects || !preferredTime || !budget || !whatsappNumber) {
    return { statusCode: 400, body: 'Missing required request fields' };
  }

  const html = `<h3>New Parent Request</h3>
    <p><strong>Parent Name:</strong> ${parentName}</p>
    <p><strong>Parent Email:</strong> ${parentEmail}</p>
    <p><strong>Child Class:</strong> ${childClass}</p>
    <p><strong>Subjects:</strong> ${subjects}</p>
    <p><strong>Preferred Time:</strong> ${preferredTime}</p>
    <p><strong>Budget:</strong> ${budget}</p>
    <p><strong>WhatsApp:</strong> ${whatsappNumber}</p>`;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject: 'New Parent Request',
      html,
    });
    return { statusCode: 200, body: JSON.stringify({ success: true, message: 'Request submitted.' }) };
  } catch (error) {
    console.error('Netlify request mail error:', error);
    return { statusCode: 500, body: 'Failed to send notification email.' };
  }
};