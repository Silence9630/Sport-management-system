import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Calendar, Activity, ClipboardList, User } from 'lucide-react';

const PlayerDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [performances, setPerformances] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'profile') {
        const res = await axios.get('/players/profile');
        setProfile(res.data);
      } else if (activeTab === 'matches') {
        const res = await axios.get('/players/matches');
        setMatches(res.data);
      } else if (activeTab === 'attendance') {
        const res = await axios.get('/players/my-attendance');
        setAttendance(res.data);
      } else if (activeTab === 'performances') {
        const res = await axios.get('/players/my-performance');
        setPerformances(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div>
      <Navbar title="Player Dashboard" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex space-x-4 mb-8 border-b">
          {['profile', 'matches', 'attendance', 'performances'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600 hover:text-gray-800'}`}
            >
              {tab === 'profile' && <User className="inline w-4 h-4 mr-2" />}
              {tab === 'matches' && <Calendar className="inline w-4 h-4 mr-2" />}
              {tab === 'attendance' && <ClipboardList className="inline w-4 h-4 mr-2" />}
              {tab === 'performances' && <Activity className="inline w-4 h-4 mr-2" />}
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {activeTab === 'profile' && profile && (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold">{profile.playerName}</h2>
              <p className="text-gray-600">Jersey #{profile.jerseyNumber} | {profile.position}</p>
              <div className="grid grid-cols-2 gap-4 mt-6 max-w-md mx-auto">
                <div className="bg-gray-100 p-3 rounded"><strong>Age:</strong> {profile.age}</div>
                <div className="bg-gray-100 p-3 rounded"><strong>Nationality:</strong> {profile.nationality}</div>
              </div>
            </div>
          )}

          {activeTab === 'matches' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Opponent</th><th>Date</th><th>Stadium</th><th>Result</th></tr>
              </thead>
              <tbody>
                {matches.map(match => (
                  <tr key={match._id} className="border-b">
                    <td className="p-3">{match.opponent}</td>
                    <td className="p-3">{new Date(match.matchDate).toLocaleDateString()}</td>
                    <td className="p-3">{match.stadium}</td>
                    <td className="p-3">{match.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'attendance' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Date</th><th>Status</th><th>Remarks</th></tr>
              </thead>
              <tbody>
                {attendance.map(a => (
                  <tr key={a._id} className="border-b">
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
          )}

          {activeTab === 'performances' && (
            <table className="w-full">
              <thead className="bg-gray-800 text-white">
                <tr><th className="p-3">Match</th><th>Rating</th><th>Goals</th><th>Assists</th><th>Comments</th></tr>
              </thead>
              <tbody>
                {performances.map(p => (
                  <tr key={p._id} className="border-b">
                    <td className="p-3">{p.matchId?.opponent || 'Training'}</td>
                    <td className="p-3">{p.rating}/10</td>
                    <td className="p-3">{p.goals}</td>
                    <td className="p-3">{p.assists}</td>
                    <td className="p-3">{p.comments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;