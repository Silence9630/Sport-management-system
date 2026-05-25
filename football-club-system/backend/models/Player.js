const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  age: { type: Number, required: true },
  position: { type: String, required: true },
  jerseyNumber: { type: Number, required: true, unique: true },
  nationality: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Player', playerSchema);