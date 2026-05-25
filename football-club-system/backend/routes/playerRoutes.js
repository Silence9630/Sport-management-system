const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  getProfile,
  getMyAttendance,
  getMyPerformance,
  getMatches
} = require('../controllers/playerViewController');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['player']));

router.get('/profile', getProfile);
router.get('/my-attendance', getMyAttendance);
router.get('/my-performance', getMyPerformance);
router.get('/matches', getMatches);

module.exports = router;