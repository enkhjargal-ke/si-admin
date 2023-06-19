import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';
import { useAuth } from 'hooks/useAuth';

const PrivateRoute = ({ toSign }) => {
    const { isAuthenticated, isLoading } = useAuth();
    // FIX LOADER
    if(toSign){
        return (!isLoading ? (isAuthenticated ? <Outlet /> : <Navigate to="/signin" />): "loading")
    }else{
        return (!isLoading ? (isAuthenticated ? <Navigate to="/" />: <Outlet /> ): "loading")
    }
};

export default PrivateRoute;
