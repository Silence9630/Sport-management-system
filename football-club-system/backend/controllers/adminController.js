const User = require('../models/User');
const Player = require('../models/Player');
const Coach = require('../models/Coach');
const Match = require('../models/Match');

exports.registerPlayer = async (req, res) => {
  try {
    const { playerName, age, position, jerseyNumber, nationality, email, password } = req.body;
    
    const player = new Player({ playerName, age, position, jerseyNumber, nationality });
    await player.save();
    
    const user = new User({
      name: playerName,
      email,
      password,
      role: 'player',
      referenceId: player._id
    });
    await user.save();
    
    player.userId = user._id;
    await player.save();
    
    res.status(201).json({ message: 'Player registered successfully', player, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.registerCoach = async (req, res) => {
  try {
    const { coachName, role, phone, email, password } = req.body;
    
    const coach = new Coach({ coachName, role, phone });
    await coach.save();
    
    const user = new User({
      name: coachName,
      email,
      password,
      role: 'coach',
      referenceId: coach._id
    });
    await user.save();
    
    coach.userId = user._id;
    await coach.save();
    
    res.status(201).json({ message: 'Coach registered successfully', coach, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPlayers = async (req, res) => {
  try {
    const players = await Player.find().populate('userId', 'email');
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePlayer = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    await User.findByIdAndDelete(player.userId);
    await Player.findByIdAndDelete(req.params.id);
    res.json({ message: 'Player deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllCoaches = async (req, res) => {
  try {
    const coaches = await Coach.find().populate('userId', 'email');
    res.json(coaches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(coach);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCoach = async (req, res) => {
  try {
    const coach = await Coach.findById(req.params.id);
    await User.findByIdAndDelete(coach.userId);
    await Coach.findByIdAndDelete(req.params.id);
    res.json({ message: 'Coach deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.generateReport = async (req, res) => {
  try {
    const totalPlayers = await Player.countDocuments();
    const totalCoaches = await Coach.countDocuments();
    const totalMatches = await Match.countDocuments();
    const recentMatches = await Match.find().sort({ matchDate: -1 }).limit(5);
    
    res.json({
      totalPlayers,
      totalCoaches,
      totalMatches,
      recentMatches
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};