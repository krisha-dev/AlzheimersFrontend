import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const config = { headers: { 'x-auth-token': token } };
        const [userRes, submissionsRes] = await Promise.all([
          axios.get('/api/dashboard/user', config),
          axios.get('/api/dashboard/submissions', config)
        ]);
        setUser(userRes.data);
        setSubmissions(submissionsRes.data);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  if (loading) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
            <div className="text-xl font-semibold text-pink-400">Loading Dashboard...</div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
      <header className="bg-white/70 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto py-5 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent">
            Welcome, {user?.first_name || 'User'}
          </h1>
          <div className="flex items-center gap-3">
            {user?.is_admin && (
              <Link to="/admin" className="text-sm font-medium px-4 py-2 rounded-lg text-pink-400 hover:text-pink-500 hover:bg-pink-50 transition-all">
                Admin Panel
              </Link>
            )}
            <button
              onClick={logout}
              className="inline-flex items-center px-5 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-pink-300 to-pink-400 hover:from-pink-400 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 shadow-md hover:shadow-lg transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white/80 backdrop-blur-sm overflow-hidden shadow-xl rounded-2xl p-8 border border-pink-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Start New SAGE Test</h2>
            <p className="text-gray-600 mb-6">
              This test helps assess cognitive abilities. Please find a quiet place to complete it. Click the button below to begin when you are ready.
            </p>
            <Link
              to="/sage-test"
              className="inline-block w-full text-center px-6 py-3 text-lg font-medium text-white bg-gradient-to-r from-pink-300 to-pink-400 rounded-xl shadow-lg hover:from-pink-400 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 transition-all duration-200 hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Start SAGE Test
            </Link>
          </div>

          <div className="bg-white/80 backdrop-blur-sm overflow-hidden shadow-xl rounded-2xl p-8 border border-pink-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Past Submissions</h2>
            {submissions.length > 0 ? (
              <ul className="space-y-4">
                {submissions.map(sub => (
                  <li key={sub.submission_id} className="border-b border-pink-100 pb-4 last:border-0">
                    <div className="flex justify-between items-center">
                        <p className="text-gray-700">
                            Test taken on: <span className="font-medium text-pink-400">{new Date(sub.submitted_at).toLocaleDateString()}</span>
                        </p>
                        <div>
                            {sub.is_scored ? (
                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-green-100 to-green-50 text-green-700 border border-green-200">
                                    Scored: {sub.score}
                                </span>
                            ) : (
                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-yellow-100 to-yellow-50 text-yellow-700 border border-yellow-200">
                                    Pending Review
                                </span>
                            )}
                        </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">You have not submitted any tests yet.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;