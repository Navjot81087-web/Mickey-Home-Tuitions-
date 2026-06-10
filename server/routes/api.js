const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const ParentRequest = require('../models/ParentRequest');
const TutorSignup = require('../models/TutorSignup');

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
            return res.status(201).json({ success: true, data: savedRequest, message: "Request received!" });
        }

        // Fallback: save to local JSON file
        const fallback = Object.assign({}, req.body, { createdAt: new Date().toISOString(), _id: `local_${Date.now()}` });
        appendToLocalFile('local_requests.json', fallback);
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
            return res.status(201).json({ success: true, data: savedTutor, message: "Tutor profile created!" });
        }

        const fallback = Object.assign({}, req.body, { createdAt: new Date().toISOString(), _id: `local_${Date.now()}` });
        appendToLocalFile('local_tutors.json', fallback);
        return res.status(201).json({ success: true, data: fallback, message: "Tutor profile saved locally (no DB)" });
    } catch (error) {
        console.error("Error saving tutor signup:", error);
        res.status(500).json({ success: false, message: "Error saving tutor signup" });
    }
});

module.exports = router;
