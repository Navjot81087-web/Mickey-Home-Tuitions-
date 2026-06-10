const mongoose = require('mongoose');

const tutorSignupSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    subjects: { type: String, required: true },
    expectedRate: { type: Number, required: true },
    whatsappNumber: { type: String, required: true },
    status: { type: String, default: 'Pending Verification' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TutorSignup', tutorSignupSchema);
