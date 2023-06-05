import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';
import { useAuth } from 'hooks/useAuth';

const PrivateRoute = () => {
    const { isAuthenticated, isLoading } = useAuth();
    // FIX LOADER
    return !isLoading ? (
        isAuthenticated ? <Outlet /> : <Navigate to="/signin" />)
        : "loading"
};

export default PrivateRoute;
