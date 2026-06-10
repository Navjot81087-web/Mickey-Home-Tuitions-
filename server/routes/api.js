const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const ParentRequest = require('../models/ParentRequest');
const TutorSignup = require('../models/TutorSignup');
const nodemailer = require('nodemailer');

// Setup mail transporter if SMTP settings provided in env
let mailTransporter = null;
if (process.env.SMTP_HOST) {
    mailTransporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
} else {
    console.warn('SMTP_HOST not set — email notifications disabled. Set SMTP_HOST and related env vars to enable.');
}

function sendNotificationEmail(subject, htmlBody) {
    if (!mailTransporter) return Promise.resolve();
    const toAddress = process.env.NOTIFY_EMAIL || process.env.SMTP_USER || 'nav.design08@gmail.com';
    const fromAddress = process.env.FROM_EMAIL || (process.env.SMTP_USER ? process.env.SMTP_USER : `no-reply@${process.env.HOSTNAME || 'tutor-bridge.local'}`);
    const msg = {
        from: fromAddress,
        to: toAddress,
        subject,
        html: htmlBody,
    };
    return mailTransporter.sendMail(msg);
}

// Helper to append to local JSON file when DB is unavailable
function appendToLocalFile(filename, obj) {
    const fullPath = path.join(__dirname, '..', 'data', filename);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    let arr = [];
    if (fs.existsSync(fullPath)) {
        try { arr = JSON.parse(fs.readFileSync(fullPath, 'utf8')) || []; } catch (e) { arr = []; }
    }
    arr.push(obj);
    fs.writeFileSync(fullPath, JSON.stringify(arr, null, 2), 'utf8');
}

// @route POST /api/requests
// @desc Submit a new parent request
router.post('/requests', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const newRequest = new ParentRequest(req.body);
            const savedRequest = await newRequest.save();
            // send email notification (best-effort)
            const body = req.body || {};
            const html = `<h3>New Parent Request</h3>
                <p><strong>Parent Name:</strong> ${body.parentName || ''}</p>
                <p><strong>Parent Email:</strong> ${body.parentEmail || ''}</p>
                <p><strong>Child Class:</strong> ${body.childClass || ''}</p>
                <p><strong>Subjects:</strong> ${body.subjects || ''}</p>
                <p><strong>Preferred Time:</strong> ${body.preferredTime || ''}</p>
                <p><strong>Budget:</strong> ${body.budget || ''}</p>
                <p><strong>WhatsApp:</strong> ${body.whatsappNumber || ''}</p>`;
            sendNotificationEmail('New Parent Request', html).catch(e => console.error('Email send error:', e));
            return res.status(201).json({ success: true, data: savedRequest, message: "Request received!" });
        }

        // Fallback: save to local JSON file
        const fallback = Object.assign({}, req.body, { createdAt: new Date().toISOString(), _id: `local_${Date.now()}` });
        appendToLocalFile('local_requests.json', fallback);
        // send email notification for fallback as well
        const html = `<h3>New Parent Request (local)</h3>
            <p><strong>Parent Name:</strong> ${fallback.parentName || ''}</p>
            <p><strong>Parent Email:</strong> ${fallback.parentEmail || ''}</p>
            <p><strong>Child Class:</strong> ${fallback.childClass || ''}</p>
            <p><strong>Subjects:</strong> ${fallback.subjects || ''}</p>
            <p><strong>Preferred Time:</strong> ${fallback.preferredTime || ''}</p>
            <p><strong>Budget:</strong> ${fallback.budget || ''}</p>
            <p><strong>WhatsApp:</strong> ${fallback.whatsappNumber || ''}</p>`;
        sendNotificationEmail('New Parent Request (local)', html).catch(e => console.error('Email send error:', e));
        return res.status(201).json({ success: true, data: fallback, message: "Request saved locally (no DB)" });
    } catch (error) {
        console.error("Error saving parent request:", error);
        res.status(500).json({ success: false, message: "Error saving request" });
    }
});

// @route POST /api/tutors
// @desc Submit a new tutor signup
router.post('/tutors', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const newTutor = new TutorSignup(req.body);
            const savedTutor = await newTutor.save();
            // notify admin about new tutor signup
            const tbody = req.body || {};
            const html = `<h3>New Tutor Signup</h3>
                <p><strong>Name:</strong> ${tbody.fullName || ''}</p>
                <p><strong>Email:</strong> ${tbody.tutorEmail || ''}</p>
                <p><strong>Subjects:</strong> ${tbody.subjects || ''}</p>
                <p><strong>Expected Rate:</strong> ${tbody.expectedRate || ''}</p>
                <p><strong>WhatsApp:</strong> ${tbody.whatsappNumber || ''}</p>`;
            sendNotificationEmail('New Tutor Signup', html).catch(e => console.error('Email send error:', e));
            return res.status(201).json({ success: true, data: savedTutor, message: "Tutor profile created!" });
        }

        const fallback = Object.assign({}, req.body, { createdAt: new Date().toISOString(), _id: `local_${Date.now()}` });
        appendToLocalFile('local_tutors.json', fallback);
        const html = `<h3>New Tutor Signup (local)</h3>
            <p><strong>Name:</strong> ${fallback.fullName || ''}</p>
            <p><strong>Email:</strong> ${fallback.tutorEmail || ''}</p>
            <p><strong>Subjects:</strong> ${fallback.subjects || ''}</p>
            <p><strong>Expected Rate:</strong> ${fallback.expectedRate || ''}</p>
            <p><strong>WhatsApp:</strong> ${fallback.whatsappNumber || ''}</p>`;
        sendNotificationEmail('New Tutor Signup (local)', html).catch(e => console.error('Email send error:', e));
        return res.status(201).json({ success: true, data: fallback, message: "Tutor profile saved locally (no DB)" });
    } catch (error) {
        console.error("Error saving tutor signup:", error);
        res.status(500).json({ success: false, message: "Error saving tutor signup" });
    }
});

module.exports = router;
