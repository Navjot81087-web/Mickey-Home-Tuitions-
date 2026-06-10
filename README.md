# Tutor Bridge — Local Development

This project serves a small frontend SPA with a Node/Express backend.

## Install

Run inside the project root:

```bash
npm install
```

## Environment

Create a `.env` file in the project root with the following variables to enable email notifications and DB connection:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tutor-bridge

# Email (SMTP) settings — required for notification emails
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@example.com
SMTP_PASS=yourpassword
FROM_EMAIL=you@example.com
NOTIFY_EMAIL=nav.design08@gmail.com
```

If `SMTP_HOST` is not provided, email notifications are disabled.

## Run

Start the server:

```bash
node server/server.js
```

## Notes
- The backend supports local JSON fallback for records when MongoDB is unavailable; email notifications will still be attempted if SMTP is configured.
- After installation, set the SMTP environment variables to enable real email delivery. For quick testing you can use services like Mailtrap or Ethereal.
 
## Prepare for GitHub

Before pushing to GitHub this repo was cleaned of obvious temporary files. Recommended next steps:

- Initialize git (if not already):
```
git init
git add .
git commit -m "Initial commit — tutor-bridge cleaned"
```
- Create a repo on GitHub and add it as remote, then push:
```
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

Do NOT commit real `.env` files. Use the provided `server/.env.example` and set environment variables on your hosting provider (Render, Netlify, Vercel, etc.).
