const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  recordAttendance,
  getAttendance,
  getPlayerAttendance
} = require('../controllers/attendanceController');

const router = express.Router();

router.use(verifyToken);

router.post('/', checkRole(['coach', 'admin']), recordAttendance);
router.get('/', checkRole(['coach', 'admin', 'accountant']), getAttendance);
router.get('/player/:playerId', checkRole(['coach', 'admin', 'player']), getPlayerAttendance);

module.exports = router;