import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Users, UserPlus, Calendar, FileText, Edit2, Trash2, Plus, RefreshCw } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('players');
  const [players, setPlayers] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [matches, setMatches] = useState([]);
  const [report, setReport] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'players') {
        const res = await axios.get('/admin/players');
        setPlayers(res.data);
      } else if (activeTab === 'coaches') {
        const res = await axios.get('/admin/coaches');
        setCoaches(res.data);
      } else if (activeTab === 'matches') {
        const res = await axios.get('/matches');
        setMatches(res.data);
      } else if (activeTab === 'reports') {
        const res = await axios.get('/admin/report');
        setReport(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === 'players') {
        if (editingId) {
          await axios.put(`/admin/players/${editingId}`, formData);
        } else {
          await axios.post('/admin/register-player', formData);
        }
      } else if (activeTab === 'coaches') {
        if (editingId) {
          await axios.put(`/admin/coaches/${editingId}`, formData);
        } else {
          await axios.post('/admin/register-coach', formData);
        }
      } else if (activeTab === 'matches') {
        if (editingId) {
          await axios.put(`/matches/${editingId}`, formData);
        } else {
          await axios.post('/matches', formData);
        }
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

  const handleDelete = async (id, type) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        if (type === 'player') {
          await axios.delete(`/admin/players/${id}`);
        } else if (type === 'coach') {
          await axios.delete(`/admin/coaches/${id}`);
        } else if (type === 'match') {
          await axios.delete(`/matches/${id}`);
        }
        fetchData();
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Error deleting item');
      }
    }
  };

  const handleEdit = (item, type) => {
    setEditingId(item._id);
    setFormData(item);
    setShowForm(true);
  };

  const renderForm = () => {
    if (activeTab === 'players') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Player Name" value={formData.playerName || ''} onChange={e => setFormData({...formData, playerName: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Age" value={formData.age || ''} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Position" value={formData.position || ''} onChange={e => setFormData({...formData, position: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Jersey Number" value={formData.jerseyNumber || ''} onChange={e => setFormData({...formData, jerseyNumber: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Nationality" value={formData.nationality || ''} onChange={e => setFormData({...formData, nationality: e.target.value})} className="w-full p-2 border rounded" required />
          {!editingId && (
            <>
              <input type="email" placeholder="Email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded" required />
              <input type="password" placeholder="Password" value={formData.password || ''} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-2 border rounded" required />
            </>
          )}
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">{editingId ? 'Update' : 'Create'} Player</button>
        </form>
      );
    } else if (activeTab === 'coaches') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Coach Name" value={formData.coachName || ''} onChange={e => setFormData({...formData, coachName: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Role" value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="tel" placeholder="Phone" value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2 border rounded" required />
          {!editingId && (
            <>
              <input type="email" placeholder="Email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded" required />
              <input type="password" placeholder="Password" value={formData.password || ''} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full p-2 border rounded" required />
            </>
          )}
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">{editingId ? 'Update' : 'Create'} Coach</button>
        </form>
      );
    } else if (activeTab === 'matches') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Opponent" value={formData.opponent || ''} onChange={e => setFormData({...formData, opponent: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="datetime-local" value={formData.matchDate ? new Date(formData.matchDate).toISOString().slice(0, 16) : ''} onChange={e => setFormData({...formData, matchDate: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Stadium" value={formData.stadium || ''} onChange={e => setFormData({...formData, stadium: e.target.value})} className="w-full p-2 border rounded" required />
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">{editingId ? 'Update' : 'Create'} Match</button>
        </form>
      );
    }
  };

  return (
    <div>
      <Navbar title="Admin Dashboard" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex space-x-4 mb-8 border-b">
          {['players', 'coaches', 'matches', 'reports'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setShowForm(false); setEditingId(null); }}
              className={`px-6 py-3 font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600 hover:text-gray-800'}`}
            >
              {tab === 'players' && <Users className="inline w-4 h-4 mr-2" />}
              {tab === 'coaches' && <UserPlus className="inline w-4 h-4 mr-2" />}
              {tab === 'matches' && <Calendar className="inline w-4 h-4 mr-2" />}
              {tab === 'reports' && <FileText className="inline w-4 h-4 mr-2" />}
              {tab}
            </button>
          ))}
        </div>

        {activeTab !== 'reports' && (
          <button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({}); }} className="mb-6 bg-green-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add New {activeTab.slice(0, -1)}</span>
          </button>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} {activeTab.slice(0, -1)}</h3>
            {renderForm()}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {activeTab === 'players' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="p-3 text-left">Name</th><th>Age</th><th>Position</th><th>Jersey</th><th>Nationality</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {players.map(player => (
                  <tr key={player._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{player.playerName}</td>
                    <td className="p-3">{player.age}</td>
                    <td className="p-3">{player.position}</td>
                    <td className="p-3">{player.jerseyNumber}</td>
                    <td className="p-3">{player.nationality}</td>
                    <td className="p-3">
                      <button onClick={() => handleEdit(player, 'player')} className="text-blue-500 mr-3"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(player._id, 'player')} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'coaches' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Name</th><th>Role</th><th>Phone</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {coaches.map(coach => (
                  <tr key={coach._id} className="border-b">
                    <td className="p-3">{coach.coachName}</td>
                    <td className="p-3">{coach.role}</td>
                    <td className="p-3">{coach.phone}</td>
                    <td className="p-3">
                      <button onClick={() => handleEdit(coach, 'coach')} className="text-blue-500 mr-3"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(coach._id, 'coach')} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'matches' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th>Opponent</th><th>Date</th><th>Stadium</th><th>Result</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {matches.map(match => (
                  <tr key={match._id} className="border-b">
                    <td className="p-3">{match.opponent}</td>
                    <td className="p-3">{new Date(match.matchDate).toLocaleDateString()}</td>
                    <td className="p-3">{match.stadium}</td>
                    <td className="p-3">{match.result}</td>
                    <td className="p-3">
                      <button onClick={() => handleEdit(match, 'match')} className="text-blue-500 mr-3"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(match._id, 'match')} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'reports' && report && (
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-4">System Report</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-100 p-6 rounded-lg text-center">
                  <Users className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold">{report.totalPlayers}</p>
                  <p className="text-gray-600">Total Players</p>
                </div>
                <div className="bg-green-100 p-6 rounded-lg text-center">
                  <UserPlus className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold">{report.totalCoaches}</p>
                  <p className="text-gray-600">Total Coaches</p>
                </div>
                <div className="bg-purple-100 p-6 rounded-lg text-center">
                  <Calendar className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold">{report.totalMatches}</p>
                  <p className="text-gray-600">Total Matches</p>
                </div>
              </div>
              <h4 className="text-xl font-bold mb-3">Recent Matches</h4>
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr><th className="p-2">Opponent</th><th>Date</th><th>Result</th></tr>
                </thead>
                <tbody>
                  {report.recentMatches.map(match => (
                    <tr key={match._id} className="border-b">
                      <td className="p-2">{match.opponent}</td>
                      <td className="p-2">{new Date(match.matchDate).toLocaleDateString()}</td>
                      <td className="p-2">{match.result}</td>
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

export default AdminDashboard;