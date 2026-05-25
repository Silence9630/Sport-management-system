const express = require('express');
const { verifyToken, checkRole } = require('../middleware/auth');
const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  addSalary,
  getSalaries,
  updateSalaryStatus,
  generateFinancialReport
} = require('../controllers/financeController');

const router = express.Router();

router.use(verifyToken);
router.use(checkRole(['accountant', 'admin']));

router.post('/expenses', addExpense);
router.get('/expenses', getExpenses);
router.put('/expenses/:id', updateExpense);
router.delete('/expenses/:id', deleteExpense);

router.post('/salaries', addSalary);
router.get('/salaries', getSalaries);
router.patch('/salaries/:id', updateSalaryStatus);

router.get('/report', generateFinancialReport);

module.exports = router;