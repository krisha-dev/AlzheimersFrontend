import React from 'react';
import { Link } from 'react-router-dom';

// A styled container for pages like Login and Register
export const AuthCard = ({ title, subtitle, children }) => (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-orange-50">
        <div className="w-full max-w-md p-8 space-y-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-pink-100">
            <div className="text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent">{title}</h2>
                <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
            </div>
            {children}
        </div>
    </div>
);

// A styled button to be used across the application
export const Button = ({ type = 'button', onClick, disabled, children }) => (
    <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="relative flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-pink-300 to-pink-400 border border-transparent rounded-lg group hover:from-pink-400 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-300 disabled:from-pink-200 disabled:to-pink-300 transition-all duration-200 shadow-md hover:shadow-lg"
    >
        {children}
    </button>
);

// A styled input field
export const Input = ({ id, name, type, value, onChange, placeholder, required = false }) => (
    <div>
        <label htmlFor={id} className="sr-only">{placeholder}</label>
        <input
            id={id}
            name={name}
            type={type}
            required={required}
            className="relative block w-full px-4 py-3 text-gray-900 placeholder-gray-400 border border-pink-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
    </div>
);