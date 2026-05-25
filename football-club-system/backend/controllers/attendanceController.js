const Attendance = require('../models/Attendance');
const Player = require('../models/Player');

exports.recordAttendance = async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const { playerId, trainingDate } = req.query;
    let query = {};
    if (playerId) query.playerId = playerId;
    if (trainingDate) query.trainingDate = new Date(trainingDate);
    
    const attendance = await Attendance.find(query).populate('playerId', 'playerName jerseyNumber');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPlayerAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ playerId: req.params.playerId })
      .populate('playerId', 'playerName')
      .sort({ trainingDate: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};