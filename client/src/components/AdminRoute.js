    import React from 'react';
    import { Navigate } from 'react-router-dom';

    // This component assumes you fetch and store user info (including is_admin) upon login.
    // For simplicity here, we'll pass it as a prop. In a real app, you'd use context or Redux.
    const AdminRoute = ({ children, isAdmin }) => {
        const isAuthenticated = !!localStorage.getItem('token');

        if (!isAuthenticated) {
            return <Navigate to="/login" />;
        }

        if (!isAdmin) {
            // If user is logged in but not an admin, send them to their dashboard.
            return <Navigate to="/dashboard" />;
        }

        return children;
    };

    export default AdminRoute;
    
