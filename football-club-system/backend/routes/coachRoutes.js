const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const Player = require('../models/Player');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['coach']));

router.get('/players', async (req, res) => {
  try {
    const players = await Player.find().select('playerName age position jerseyNumber nationality');
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;