const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  createMatch,
  getAllMatches,
  getMatchById,
  updateMatch,
  deleteMatch,
  recordResult
} = require('../controllers/matchController');

const router = express.Router();

router.get('/', getAllMatches);
router.get('/:id', getMatchById);

// Admin only routes
router.post('/', verifyToken, checkRole(['admin']), createMatch);
router.put('/:id', verifyToken, checkRole(['admin']), updateMatch);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteMatch);
router.patch('/:id/result', verifyToken, checkRole(['admin']), recordResult);

module.exports = router;