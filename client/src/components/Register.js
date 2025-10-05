import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthCard, Input, Button } from './UIComponents';

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        dateOfBirth: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { firstName, lastName, email, password, dateOfBirth } = formData;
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
            await axios.post('/api/auth/register', formData);
            alert('Registration successful! Please sign in.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthCard title="Create an Account" subtitle="Join the research project.">
            <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                <div className="space-y-4 rounded-md">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input name="firstName" type="text" required placeholder="First Name" value={firstName} onChange={onChange} />
                        <Input name="lastName" type="text" required placeholder="Last Name" value={lastName} onChange={onChange} />
                    </div>
                    <Input name="email" type="email" required placeholder="Email address" value={email} onChange={onChange} />
                    <Input name="password" type="password" required placeholder="Password" value={password} onChange={onChange} />
                    <Input name="dateOfBirth" type="date" required placeholder="Date of Birth" value={dateOfBirth} onChange={onChange} />
                </div>

                {error && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                        <p className="text-sm text-center text-red-600">{error}</p>
                    </div>
                )}

                <Button type="submit" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
            </form>
            <p className="text-sm text-center text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-pink-400 hover:text-pink-500 transition-colors">
                    Sign In
                </Link>
            </p>
        </AuthCard>
    );
};

export default Register;