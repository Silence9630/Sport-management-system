const Expense = require('../models/Expense');
const Salary = require('../models/Salary');
const Player = require('../models/Player');

// Expense Management
exports.addExpense = async (req, res) => {
  try {
    const expense = new Expense(req.body);
    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Salary Management
exports.addSalary = async (req, res) => {
  try {
    const salary = new Salary(req.body);
    await salary.save();
    res.status(201).json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find().populate('playerId', 'playerName jerseyNumber');
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateSalaryStatus = async (req, res) => {
  try {
    const { status, paymentDate } = req.body;
    const salary = await Salary.findByIdAndUpdate(
      req.params.id,
      { status, paymentDate: paymentDate || Date.now() },
      { new: true }
    );
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.generateFinancialReport = async (req, res) => {
  try {
    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);
    
    const totalSalaries = await Salary.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);
    
    const monthlyExpenses = await Expense.aggregate([
      { $group: { _id: { $month: "$date" }, total: { $sum: "$amount" } } }
    ]);
    
    res.json({
      totalExpenses: totalExpenses[0]?.total || 0,
      totalSalaries: totalSalaries[0]?.total || 0,
      totalOutgoing: (totalExpenses[0]?.total || 0) + (totalSalaries[0]?.total || 0),
      monthlyExpenses
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};