import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import axios from 'axios';

// Components
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import SageTest from './components/SageTest';
import AdminDashboard from './components/AdminDashboard';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  // We need to know if the logged-in user is an admin
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoaded, setAuthLoaded] = useState(false);

  useEffect(() => {
    const checkUserStatus = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const config = { headers: { 'x-auth-token': token } };
          const res = await axios.get('/api/dashboard/user', config);
          setIsAdmin(res.data.is_admin);
        } catch (err) {
          localStorage.removeItem('token');
          setIsAdmin(false);
        }
      }
      setAuthLoaded(true);
    };
    checkUserStatus();
  }, []);

  if (!authLoaded) return <div>Loading Application...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/sage-test" element={<PrivateRoute><SageTest /></PrivateRoute>} />

        {/* Admin Route */}
        <Route
          path="/admin"
          element={<AdminRoute isAdmin={isAdmin}><AdminDashboard /></AdminRoute>}
        />
      </Routes>
    </Router>
  );
}

export default App;

