const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  recordPerformance,
  getPerformances,
  getPlayerPerformance
} = require('../controllers/performanceController');

const router = express.Router();

router.use(verifyToken);

router.post('/', checkRole(['coach', 'admin']), recordPerformance);
router.get('/', checkRole(['coach', 'admin', 'player']), getPerformances);
router.get('/player/:playerId', checkRole(['coach', 'admin', 'player']), getPlayerPerformance);

module.exports = router;