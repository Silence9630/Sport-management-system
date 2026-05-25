import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import CoachDashboard from './pages/CoachDashboard';
import PlayerDashboard from './pages/PlayerDashboard';
import AccountantDashboard from './pages/AccountantDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/admin/*" element={<PrivateRoute allowedRoles={['admin']}><AdminDashboard /></PrivateRoute>} />
            <Route path="/coach/*" element={<PrivateRoute allowedRoles={['coach']}><CoachDashboard /></PrivateRoute>} />
            <Route path="/player/*" element={<PrivateRoute allowedRoles={['player']}><PlayerDashboard /></PrivateRoute>} />
            <Route path="/accountant/*" element={<PrivateRoute allowedRoles={['accountant']}><AccountantDashboard /></PrivateRoute>} />
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;