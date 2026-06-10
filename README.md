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

Start the server locally:

```bash
node server/server.js
```

## Netlify Deployment

This project is ready to deploy as a static site with Netlify Functions for form handling.

1. Push the repo to GitHub.
2. In Netlify, create a new site from GitHub and connect this repository.
3. Set these environment variables in the Netlify dashboard under Site settings → Build & deploy → Environment:

```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@example.com
SMTP_PASS=yourpassword
FROM_EMAIL=you@example.com
NOTIFY_EMAIL=nav.design08@gmail.com
```

4. Deploy the site. Netlify will build from the root and use `netlify/functions` for the form endpoints.

## Notes
- The backend folder is used for local Node/Express development only. Netlify uses `netlify/functions/requests.js` and `netlify/functions/tutors.js` to handle form submissions.
- If `SMTP_HOST` is not configured, the form functions will fail to send email notifications.
- For testing SMTP, services like Mailtrap or Ethereal are recommended.
 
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
