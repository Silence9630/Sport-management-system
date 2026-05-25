const Player = require('../models/Player');
const Attendance = require('../models/Attendance');
const Performance = require('../models/Performance');
const Match = require('../models/Match');

exports.getProfile = async (req, res) => {
  try {
    const player = await Player.findOne({ userId: req.user.referenceId });
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyAttendance = async (req, res) => {
  try {
    const player = await Player.findOne({ userId: req.user.referenceId });
    const attendance = await Attendance.find({ playerId: player._id })
      .sort({ trainingDate: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyPerformance = async (req, res) => {
  try {
    const player = await Player.findOne({ userId: req.user.referenceId });
    const performances = await Performance.find({ playerId: player._id })
      .populate('matchId', 'opponent matchDate')
      .sort({ date: -1 });
    res.json(performances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMatches = async (req, res) => {
  try {
    const matches = await Match.find().sort({ matchDate: -1 });
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};