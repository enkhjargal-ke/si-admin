import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';
import { useAuth } from 'contexts/useAuth';
import Loading from 'components/custom/Loading';

const PrivateRoute = ({ toSign }) => {
    const { isAuthenticated, isLoading } = useAuth();
    
    if (isLoading) return <Loading load={isLoading} inside />

    if(toSign){
        return isAuthenticated ? <Outlet /> : <Navigate to="/signin" />
    }else{
        return isAuthenticated ? <Navigate to="/" /> : <Outlet /> 
    }
};

export default PrivateRoute;
