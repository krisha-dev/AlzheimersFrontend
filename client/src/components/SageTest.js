import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const SageTest = () => {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuestions = async () => {
            const token = localStorage.getItem('token');
            try {
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get('/api/sage/questions', config);
                setQuestions(res.data);
            } catch (err) {
                setError('Failed to load the questionnaire. Please try again later.');
                console.error("Error fetching SAGE questions:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, []);

    const handleAnswerChange = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (Object.keys(answers).length !== questions.length) {
            alert('Please answer all questions before submitting.');
            return;
        }
        try {
            const config = { headers: { 'x-auth-token': token } };
            await axios.post('/api/sage/submit', { answers }, config);
            alert('Your test has been submitted successfully!');
            navigate('/dashboard');
        } catch (err) {
            alert('There was an error submitting your test. Please try again.');
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
                <div className="text-xl font-semibold text-pink-400">Loading test...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
                <div className="text-center">
                    <div className="text-xl font-semibold text-red-500 mb-4">{error}</div>
                    <Link 
                        to="/dashboard" 
                        className="inline-flex items-center px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-300 to-pink-400 rounded-lg hover:from-pink-400 hover:to-pink-500 transition-all shadow-md"
                    >
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50 py-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-pink-100">
                    <div className="mb-8">
                        <Link 
                            to="/dashboard" 
                            className="inline-flex items-center text-sm font-medium text-pink-400 hover:text-pink-500 transition-colors mb-4"
                        >
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent mb-2">
                            SAGE Questionnaire
                        </h1>
                        <p className="text-gray-600">Please answer each question to the best of your ability.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {questions.map((q, index) => (
                            <div key={q.question_id} className="p-6 bg-gradient-to-br from-pink-50 to-orange-50 rounded-xl border border-pink-100">
                                <label className="block text-lg font-semibold text-gray-800 mb-2">
                                    Question {index + 1}: {q.question_text}
                                </label>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-700 border border-pink-200 mb-3">
                                    {q.question_type}
                                </span>
                                
                                {q.question_type === 'drawing' ? (
                                    <div className="mt-3 border-2 border-dashed border-pink-200 rounded-lg p-6 text-center bg-white/50">
                                        <p className="text-gray-600 mb-3">
                                            Please complete this drawing on a piece of paper. You will be asked to show it to the researcher later.
                                        </p>
                                        <textarea
                                            className="w-full mt-2 p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all bg-white/80"
                                            placeholder="You can make notes here if you wish..."
                                            rows="3"
                                            onChange={(e) => handleAnswerChange(q.question_id, e.target.value)}
                                        />
                                    </div>
                                ) : (
                                    <textarea
                                        rows="4"
                                        required
                                        className="w-full mt-3 p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all bg-white/80"
                                        placeholder="Your answer here..."
                                        onChange={(e) => handleAnswerChange(q.question_id, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}

                        <div className="flex gap-4 pt-6">
                            <Link 
                                to="/dashboard" 
                                className="flex-1 text-center px-6 py-3 text-lg font-medium text-pink-400 bg-white border-2 border-pink-300 rounded-xl hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 transition-all"
                            >
                                Cancel
                            </Link>
                            <button 
                                type="submit" 
                                className="flex-1 px-6 py-3 text-lg font-medium text-white bg-gradient-to-r from-pink-300 to-pink-400 rounded-xl shadow-lg hover:from-pink-400 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 transition-all duration-200 hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Submit Test
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SageTest;