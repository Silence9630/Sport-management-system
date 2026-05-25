const mongoose = require('mongoose');

const performanceSchema = new mongoose.Schema({
  playerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  matchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Match' },
  date: { type: Date, default: Date.now },
  rating: { type: Number, min: 1, max: 10, required: true },
  goals: { type: Number, default: 0 },
  assists: { type: Number, default: 0 },
  comments: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Performance', performanceSchema);