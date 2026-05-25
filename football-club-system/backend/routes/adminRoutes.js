const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  registerPlayer,
  registerCoach,
  getAllPlayers,
  updatePlayer,
  deletePlayer,
  getAllCoaches,
  updateCoach,
  deleteCoach,
  generateReport
} = require('../controllers/adminController');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['admin']));

router.post('/register-player', registerPlayer);
router.post('/register-coach', registerCoach);
router.get('/players', getAllPlayers);
router.put('/players/:id', updatePlayer);
router.delete('/players/:id', deletePlayer);
router.get('/coaches', getAllCoaches);
router.put('/coaches/:id', updateCoach);
router.delete('/coaches/:id', deleteCoach);
router.get('/report', generateReport);

module.exports = router;