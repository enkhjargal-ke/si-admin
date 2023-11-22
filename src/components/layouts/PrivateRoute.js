import { Navigate, Outlet, useParams } from 'react-router-dom';
import React, { Suspense } from 'react';
import { useAuth } from 'contexts/useAuth';
import { LoadWithSkeleton } from 'components/custom';

const PrivateRoute = ({ toSign }) => {
   const { storeid } = useParams();
   const { isAuthenticated, isLoading } = useAuth();

   if (isLoading) return <LoadWithSkeleton type={storeid ? 'withlefttmenu' : 'withtoptmenu'} load={true} />

   return (
      <Suspense
         fallback={<LoadWithSkeleton type={toSign ? (storeid ? 'withlefttmenu' : 'withtoptmenu') : 'middlecard'} load={true} />}
      >
         {toSign ? isAuthenticated ? <Outlet /> : <Navigate to="/signin" /> : isAuthenticated ? <Navigate to="/" /> : <Outlet />}
      </Suspense>
   );
   // if (toSign) {
   //    return isAuthenticated ? <Outlet /> : <Navigate to="/signin" />;
   // } else {
   //    return isAuthenticated ? <Navigate to="/" /> : <Outlet />;
   // }
};

export default PrivateRoute;
