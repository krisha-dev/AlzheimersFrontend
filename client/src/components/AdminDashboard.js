import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSubmissions = async () => {
            const token = localStorage.getItem('token');
            try {
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get('/api/admin/submissions', config);
                setSubmissions(res.data);
            } catch (err) {
                setError('Failed to load submissions.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchSubmissions();
    }, []);

    const handleScoreSubmit = async (e, submissionId) => {
        e.preventDefault();
        const score = e.target.score.value;
        const admin_notes = e.target.notes.value;
        const token = localStorage.getItem('token');

        try {
            const config = { headers: { 'x-auth-token': token } };
            await axios.post('/api/admin/score', { submission_id: submissionId, score, admin_notes }, config);

            // Refresh the submission list to show the update
            setSubmissions(subs => subs.map(s =>
                s.submission_id === submissionId ? { ...s, score, is_scored: true } : s
            ));

        } catch (err) {
            alert('Failed to update score.');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
                <div className="text-xl font-semibold text-pink-400">Loading submissions...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
                <div className="text-xl font-semibold text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
            <header className="bg-white/70 backdrop-blur-md shadow-sm border-b border-pink-100">
                <div className="max-w-7xl mx-auto py-5 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent">
                        Admin Dashboard
                    </h1>
                    <Link 
                        to="/dashboard" 
                        className="inline-flex items-center px-5 py-2 text-sm font-medium rounded-lg text-pink-400 hover:text-pink-500 hover:bg-pink-50 transition-all"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>
            </header>

            <main className="py-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6">
                        {submissions.length > 0 ? submissions.map(sub => (
                            <div key={sub.submission_id} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-pink-100">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-800">
                                            {sub.first_name} {sub.last_name}
                                        </h2>
                                        <p className="text-sm text-gray-500">{sub.email}</p>
                                    </div>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-700 border border-pink-200">
                                        {new Date(sub.submitted_at).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="mt-4 mb-4">
                                    <h3 className="font-semibold text-gray-700 mb-2">Answers:</h3>
                                    <div className="bg-gradient-to-br from-pink-50 to-orange-50 p-4 rounded-xl border border-pink-100">
                                        <pre className="text-sm text-gray-700 whitespace-pre-wrap overflow-x-auto">
                                            {JSON.stringify(sub.answers, null, 2)}
                                        </pre>
                                    </div>
                                </div>

                                <div className="mt-4 pt-4 border-t border-pink-100">
                                    {sub.is_scored ? (
                                        <div className="flex items-center gap-2">
                                            <span className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-green-100 to-green-50 text-green-700 border border-green-200">
                                                ✓ Scored: {sub.score}
                                            </span>
                                        </div>
                                    ) : (
                                        <form onSubmit={(e) => handleScoreSubmit(e, sub.submission_id)} className="space-y-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Score</label>
                                                <input 
                                                    type="number" 
                                                    name="score" 
                                                    placeholder="Enter score" 
                                                    required 
                                                    className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Admin Notes (optional)</label>
                                                <textarea 
                                                    name="notes" 
                                                    placeholder="Add any notes about this submission..." 
                                                    rows="3"
                                                    className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                                                ></textarea>
                                            </div>
                                            <button 
                                                type="submit" 
                                                className="w-full px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-300 to-pink-400 rounded-lg hover:from-pink-400 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 shadow-md hover:shadow-lg transition-all duration-200"
                                            >
                                                Submit Score
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-pink-100 text-center">
                                <p className="text-gray-600">No submissions yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;