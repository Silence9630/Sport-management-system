const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  createTraining,
  getAllTrainings,
  updateTraining,
  deleteTraining
} = require('../controllers/trainingController');

const router = express.Router();

router.use(verifyToken);

router.get('/', getAllTrainings);
router.post('/', checkRole(['coach', 'admin']), createTraining);
router.put('/:id', checkRole(['coach', 'admin']), updateTraining);
router.delete('/:id', checkRole(['coach', 'admin']), deleteTraining);

module.exports = router;