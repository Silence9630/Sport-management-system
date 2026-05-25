const Performance = require('../models/Performance');

exports.recordPerformance = async (req, res) => {
  try {
    const performance = new Performance(req.body);
    await performance.save();
    res.status(201).json(performance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPerformances = async (req, res) => {
  try {
    const { playerId } = req.query;
    let query = {};
    if (playerId) query.playerId = playerId;
    
    const performances = await Performance.find(query)
      .populate('playerId', 'playerName jerseyNumber')
      .populate('matchId', 'opponent matchDate')
      .sort({ date: -1 });
    res.json(performances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPlayerPerformance = async (req, res) => {
  try {
    const performances = await Performance.find({ playerId: req.params.playerId })
      .populate('matchId', 'opponent matchDate')
      .sort({ date: -1 });
    res.json(performances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};