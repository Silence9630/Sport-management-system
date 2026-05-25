const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  opponent: { type: String, required: true },
  matchDate: { type: Date, required: true },
  stadium: { type: String, required: true },
  result: { type: String, default: 'Pending' },
  homeScore: { type: Number },
  awayScore: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);