const mongoose = require('mongoose');

const coachSchema = new mongoose.Schema({
  coachName: { type: String, required: true },
  role: { type: String, required: true },
  phone: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Coach', coachSchema);