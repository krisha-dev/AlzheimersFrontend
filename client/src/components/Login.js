import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthCard, Input, Button } from './UIComponents';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { email, password } = formData;
    const navigate = useNavigate();

    const onChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const onSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post('/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            // --- THIS IS THE FIX ---
            // We force a full page reload to ensure the App component
            // re-checks the user's admin status.
            window.location.href = '/dashboard';
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthCard title="Sign In" subtitle="Welcome back to the research project.">
            <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                <div className="space-y-4">
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={onChange}
                        required
                    />
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={onChange}
                        required
                    />
                </div>

                {error && <p className="text-sm text-center text-red-600">{error}</p>}

                <Button type="submit" disabled={loading}>
                    {loading ? 'Signing In...' : 'Sign In'}
                </Button>
            </form>
            <p className="text-sm text-center text-gray-600">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
                    Sign Up
                </Link>
            </p>
        </AuthCard>
    );
};

export default Login;

