const mongoose = require('mongoose');

const parentRequestSchema = new mongoose.Schema({
    parentName: { type: String, required: true },
    childClass: { type: String, required: true },
    subjects: { type: String, required: true },
    preferredTime: { type: String, required: true },
    budget: { type: Number, required: true },
    whatsappNumber: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ParentRequest', parentRequestSchema);
