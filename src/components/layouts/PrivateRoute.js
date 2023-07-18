import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';
import { useAuth } from 'hooks/useAuth';
import Loading from 'miscs/Loading';

const PrivateRoute = ({ toSign }) => {
    const { isAuthenticated, isLoading } = useAuth();
    // FIX LOADER
    if (isLoading) return <Loading load={isLoading} inside />

    if(toSign){
        return isAuthenticated ? <Outlet /> : <Navigate to="/signin" />
    }else{
        return isAuthenticated ? <Navigate to="/" /> : <Outlet /> 
    }
};

export default PrivateRoute;
