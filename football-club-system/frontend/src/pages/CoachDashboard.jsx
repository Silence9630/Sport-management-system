import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Users, Calendar, Activity, ClipboardList, Plus } from 'lucide-react';

const CoachDashboard = () => {
  const [players, setPlayers] = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [performances, setPerformances] = useState([]);
  const [activeTab, setActiveTab] = useState('players');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'players') {
        const res = await axios.get('/coach/players');
        setPlayers(res.data);
      } else if (activeTab === 'trainings') {
        const res = await axios.get('/training');
        setTrainings(res.data);
      } else if (activeTab === 'attendance') {
        const res = await axios.get('/attendance');
        setAttendance(res.data);
      } else if (activeTab === 'performances') {
        const res = await axios.get('/performance');
        setPerformances(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === 'trainings') {
        await axios.post('/training', formData);
      } else if (activeTab === 'attendance') {
        await axios.post('/attendance', formData);
      } else if (activeTab === 'performances') {
        await axios.post('/performance', formData);
      }
      setShowForm(false);
      setFormData({});
      fetchData();
    } catch (error) {
      console.error('Error saving:', error);
      alert(error.response?.data?.message || 'Error saving data');
    }
  };

  const renderForm = () => {
    if (activeTab === 'trainings') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Title" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="date" value={formData.date?.split('T')[0] || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="time" placeholder="Start Time" value={formData.startTime || ''} onChange={e => setFormData({...formData, startTime: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="time" placeholder="End Time" value={formData.endTime || ''} onChange={e => setFormData({...formData, endTime: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Location" value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-2 border rounded" required />
          <textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded" rows="3"></textarea>
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Create Training Session</button>
        </form>
      );
    } else if (activeTab === 'attendance') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <select value={formData.playerId || ''} onChange={e => setFormData({...formData, playerId: e.target.value})} className="w-full p-2 border rounded" required>
            <option value="">Select Player</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.playerName} (#{p.jerseyNumber})</option>)}
          </select>
          <input type="date" value={formData.trainingDate?.split('T')[0] || ''} onChange={e => setFormData({...formData, trainingDate: e.target.value})} className="w-full p-2 border rounded" required />
          <select value={formData.status || ''} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded" required>
            <option value="">Select Status</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="late">Late</option>
          </select>
          <input type="text" placeholder="Remarks" value={formData.remarks || ''} onChange={e => setFormData({...formData, remarks: e.target.value})} className="w-full p-2 border rounded" />
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Record Attendance</button>
        </form>
      );
    } else if (activeTab === 'performances') {
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          <select value={formData.playerId || ''} onChange={e => setFormData({...formData, playerId: e.target.value})} className="w-full p-2 border rounded" required>
            <option value="">Select Player</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.playerName}</option>)}
          </select>
          <input type="number" step="0.1" min="1" max="10" placeholder="Rating (1-10)" value={formData.rating || ''} onChange={e => setFormData({...formData, rating: e.target.value})} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Goals" value={formData.goals || ''} onChange={e => setFormData({...formData, goals: e.target.value})} className="w-full p-2 border rounded" />
          <input type="number" placeholder="Assists" value={formData.assists || ''} onChange={e => setFormData({...formData, assists: e.target.value})} className="w-full p-2 border rounded" />
          <textarea placeholder="Comments" value={formData.comments || ''} onChange={e => setFormData({...formData, comments: e.target.value})} className="w-full p-2 border rounded" rows="3"></textarea>
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Record Performance</button>
        </form>
      );
    }
  };

  return (
    <div>
      <Navbar title="Coach Dashboard" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex space-x-4 mb-8 border-b">
          {['players', 'trainings', 'attendance', 'performances'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setShowForm(false); }}
              className={`px-6 py-3 font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600 hover:text-gray-800'}`}
            >
              {tab === 'players' && <Users className="inline w-4 h-4 mr-2" />}
              {tab === 'trainings' && <Calendar className="inline w-4 h-4 mr-2" />}
              {tab === 'attendance' && <ClipboardList className="inline w-4 h-4 mr-2" />}
              {tab === 'performances' && <Activity className="inline w-4 h-4 mr-2" />}
              {tab}
            </button>
          ))}
        </div>

        {activeTab !== 'players' && (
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
          {activeTab === 'players' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
              {players.map(player => (
                <div key={player._id} className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg shadow">
                  <h3 className="font-bold text-lg">{player.playerName}</h3>
                  <p className="text-gray-600">#{player.jerseyNumber} - {player.position}</p>
                  <p className="text-gray-500">Age: {player.age} | {player.nationality}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'trainings' && (
            <div className="p-6">
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr><th className="p-3">Title</th><th>Date</th><th>Time</th><th>Location</th></tr>
                </thead>
                <tbody>
                  {trainings.map(t => (
                    <tr key={t._id} className="border-b">
                      <td className="p-3">{t.title}</td>
                      <td className="p-3">{new Date(t.date).toLocaleDateString()}</td>
                      <td className="p-3">{t.startTime} - {t.endTime}</td>
                      <td className="p-3">{t.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'attendance' && (
            <div className="p-6">
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr><th className="p-3">Player</th><th>Date</th><th>Status</th><th>Remarks</th></tr>
                </thead>
                <tbody>
                  {attendance.map(a => (
                    <tr key={a._id} className="border-b">
                      <td className="p-3">{a.playerId?.playerName}</td>
                      <td className="p-3">{new Date(a.trainingDate).toLocaleDateString()}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${a.status === 'present' ? 'bg-green-200 text-green-800' : a.status === 'absent' ? 'bg-red-200 text-red-800' : 'bg-yellow-200 text-yellow-800'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="p-3">{a.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'performances' && (
            <div className="p-6">
              <table className="w-full">
                <thead className="bg-gray-800 text-white">
                  <tr><th className="p-3">Player</th><th>Rating</th><th>Goals</th><th>Assists</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {performances.map(p => (
                    <tr key={p._id} className="border-b">
                      <td className="p-3">{p.playerId?.playerName}</td>
                      <td className="p-3">{p.rating}/10</td>
                      <td className="p-3">{p.goals}</td>
                      <td className="p-3">{p.assists}</td>
                      <td className="p-3">{new Date(p.date).toLocaleDateString()}</td>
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

export default CoachDashboard;