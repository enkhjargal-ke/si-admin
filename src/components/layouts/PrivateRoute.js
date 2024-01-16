import { Navigate, Outlet, useParams, useLocation } from 'react-router-dom';
import React, { Suspense, useEffect } from 'react';
import { useAuth, useFrame } from 'utils/hooks/useZustand';
import { LoadWithSkeleton } from 'components/custom';
import useCustomSearchParams from 'utils/hooks/CustomSearchParams';

const PrivateRoute = ({ toSign }) => {
   const [param] = useCustomSearchParams();
   const loc = useLocation();
   const { setFrame } = useFrame();
   const { storeid } = useParams();
   const { isAuthenticated, isLoading } = useAuth();

   useEffect(() => {
      if (param.isFrame) {
         setFrame({ isFrame: true });
         return;
      }
   }, [loc.pathname]);


   if (isLoading) return <LoadWithSkeleton type={storeid ? 'withlefttmenu' : 'withtoptmenu'} load={true} />;

   return (
      <Suspense fallback={<LoadWithSkeleton type={toSign ? (storeid ? 'withlefttmenu' : 'withtoptmenu') : 'middlecard'} load={true} />}>
         {toSign ? isAuthenticated ? <Outlet /> : <Navigate to="/signin" /> : isAuthenticated ? <Navigate to="/" /> : <Outlet />}
         {/* {isAuthenticated ? <Navigate to="/" /> : <Navigate to="/signin" />} */}
      </Suspense>
   );
};

export default PrivateRoute;
