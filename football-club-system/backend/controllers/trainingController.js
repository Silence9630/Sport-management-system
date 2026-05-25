const TrainingSession = require('../models/TrainingSession');

exports.createTraining = async (req, res) => {
  try {
    const training = new TrainingSession(req.body);
    await training.save();
    res.status(201).json(training);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllTrainings = async (req, res) => {
  try {
    const trainings = await TrainingSession.find()
      .populate('coachId', 'coachName')
      .sort({ date: -1 });
    res.json(trainings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTraining = async (req, res) => {
  try {
    const training = await TrainingSession.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(training);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTraining = async (req, res) => {
  try {
    await TrainingSession.findByIdAndDelete(req.params.id);
    res.json({ message: 'Training session deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};