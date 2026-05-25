import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { DollarSign, TrendingUp, Plus, Edit2, CheckCircle } from 'lucide-react';

const AccountantDashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [players, setPlayers] = useState([]);
  const [financialReport, setFinancialReport] = useState(null);
  const [activeTab, setActiveTab] = useState('expenses');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'expenses') {
        const res = await axios.get('/finance/expenses');
        setExpenses(res.data);
      } else if (activeTab === 'salaries') {
        const res = await axios.get('/finance/salaries');
        setSalaries(res.data);
        const playersRes = await axios.get('/admin/players');
        setPlayers(playersRes.data);
      } else if (activeTab === 'reports') {
        const res = await axios.get('/finance/report');
        setFinancialReport(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === 'expenses') {
        if (editingId) {
          await axios.put(`/finance/expenses/${editingId}`, formData);
        } else {
          await axios.post('/finance/expenses', formData);
        }
      } else if (activeTab === 'salaries') {
        await axios.post('/finance/salaries', formData);
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({});
      fetchData();
    } catch (error) {
      console.error('Error saving:', error);
      alert(error.response?.data?.message || 'Error saving data');
    }
  };

  const handlePaySalary = async (id) => {
    if (window.confirm('Mark this salary as paid?')) {
      try {
        await axios.patch(`/finance/salaries/${id}`, { status: 'paid', paymentDate: new Date() });
        fetchData();
      } catch (error) {
        console.error('Error updating salary:', error);
      }
    }
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setFormData(expense);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this expense?')) {
      try {
        await axios.delete(`/finance/expenses/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting:', error);
      }
    }
  };

  const renderForm = () => {
    if (activeTab === 'expenses') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Expense Name" value={formData.expenseName || ''} onChange={e => setFormData({...formData, expenseName: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Amount" value={formData.amount || ''} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="date" value={formData.date?.split('T')[0] || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded" />
          <textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded" rows="3"></textarea>
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">{editingId ? 'Update' : 'Add'} Expense</button>
        </form>
      );
    } else if (activeTab === 'salaries') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <select value={formData.playerId || ''} onChange={e => setFormData({...formData, playerId: e.target.value})} className="w-full p-2 border rounded" required>
            <option value="">Select Player</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.playerName} (#{p.jerseyNumber})</option>)}
          </select>
          <input type="number" placeholder="Salary Amount" value={formData.amount || ''} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Month (e.g., January 2024)" value={formData.month || ''} onChange={e => setFormData({...formData, month: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Year" value={formData.year || ''} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full p-2 border rounded" required />
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Add Salary Record</button>
        </form>
      );
    }
  };

  return (
    <div>
      <Navbar title="Accountant Dashboard" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex space-x-4 mb-8 border-b">
          {['expenses', 'salaries', 'reports'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setShowForm(false); setEditingId(null); }}
              className={`px-6 py-3 font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600 hover:text-gray-800'}`}
            >
              {tab === 'expenses' && <DollarSign className="inline w-4 h-4 mr-2" />}
              {tab === 'salaries' && <TrendingUp className="inline w-4 h-4 mr-2" />}
              {tab === 'reports' && <DollarSign className="inline w-4 h-4 mr-2" />}
              {tab}
            </button>
          ))}
        </div>

        {activeTab !== 'reports' && (
          <button onClick={() => setShowForm(!showForm)} className="mb-6 bg-green-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add New {activeTab.slice(0, -1)}</span>
          </button>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h3 className="text-xl font-bold mb-4">Add {activeTab.slice(0, -1)}</h3>
            {renderForm()}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {activeTab === 'expenses' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Expense Name</th><th>Amount</th><th>Date</th><th>Description</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {expenses.map(exp => (
                  <tr key={exp._id} className="border-b">
                    <td className="p-3">{exp.expenseName}</td>
                    <td className="p-3">${exp.amount}</td>
                    <td className="p-3">{new Date(exp.date).toLocaleDateString()}</td>
                    <td className="p-3">{exp.description}</td>
                    <td className="p-3">
                      <button onClick={() => handleEdit(exp)} className="text-blue-500 mr-3"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(exp._id)} className="text-red-500"><Edit2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'salaries' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Player</th><th>Amount</th><th>Month/Year</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {salaries.map(sal => (
                  <tr key={sal._id} className="border-b">
                    <td className="p-3">{sal.playerId?.playerName}</td>
                    <td className="p-3">${sal.amount}</td>
                    <td className="p-3">{sal.month} {sal.year}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${sal.status === 'paid' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        {sal.status}
                      </span>
                    </td>
                    <td className="p-3">
                      {sal.status === 'unpaid' && (
                        <button onClick={() => handlePaySalary(sal._id)} className="bg-green-500 text-white px-3 py-1 rounded flex items-center space-x-1">
                          <CheckCircle className="w-4 h-4" />
                          <span>Pay</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'reports' && financialReport && (
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-6">Financial Summary Report</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-red-100 p-6 rounded-lg text-center">
                  <DollarSign className="w-12 h-12 text-red-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-red-600">${financialReport.totalExpenses}</p>
                  <p className="text-gray-600">Total Expenses</p>
                </div>
                <div className="bg-blue-100 p-6 rounded-lg text-center">
                  <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-blue-600">${financialReport.totalSalaries}</p>
                  <p className="text-gray-600">Total Salaries Paid</p>
                </div>
                <div className="bg-purple-100 p-6 rounded-lg text-center">
                  <DollarSign className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-purple-600">${financialReport.totalOutgoing}</p>
                  <p className="text-gray-600">Total Outgoing</p>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-4">Monthly Expenses Breakdown</h4>
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr><th className="p-3">Month</th><th>Total Expenses</th></tr>
                </thead>
                <tbody>
                  {financialReport.monthlyExpenses.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="p-3">Month {item._id}</td>
                      <td className="p-3">${item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountantDashboard;