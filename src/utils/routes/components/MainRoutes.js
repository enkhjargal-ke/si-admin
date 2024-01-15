import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from 'components/layouts/PrivateRoute';
import Wrapper from 'components/layouts/Wrapper';
const ChildWrap = React.lazy(() => import('pages/storefront/components/ChildWrap'));
const LandingPage = React.lazy(() => import('pages/general/landing'));
const ProfilePage = React.lazy(() => import('pages/general/profile'));
const Plan = React.lazy(() => import('pages/general/plan/index'));
const Signin = React.lazy(() => import('pages/_auth/Signin'));
const Signup = React.lazy(() => import('pages/_auth/Signup'));
const ChangePasswordPage = React.lazy(() => import('pages/_auth/ChangePassword'));
// const Wrapper = React.lazy(() => import('components/layouts/Wrapper'));
import routesGeneral from 'utils/routes/routesGeneral';
import RoutesStore from 'utils/routes/routesStore';
import NotFound from 'components/custom/404';
import { LoadWithSkeleton } from 'components/custom';

const StoreRoute = ({ path }) => {
   return (
      <Route path={`/${path}/:storeid`} element={<Wrapper data={RoutesStore} mainPath={path} />}>
         {RoutesStore.map((El, ind) => {
            return El.subMenu ? (
               <Route key={ind} path={El.path} element={<ChildWrap />}>
                  {El.subMenu?.map((Item, ind) => {
                     if (Item.push) return;
                     return <Route path={Item.path} key={ind} element={<Item.Component {...Item} />} />;
                  })}
               </Route>
            ) : (
               <Route path={El.path} key={ind} element={El.Component ? <El.Component {...El} /> : null} />
            );
         })}
         <Route path="profile" element={<ProfilePage />} />
      </Route>
   );
};

const MainRoutes = () => {
   return (
      <Routes>
         <Route path="/" element={<PrivateRoute toSign={true} />}>
            {StoreRoute({ path: 'webspaces' })}
            {StoreRoute({ path: 'frame' })}
            <Route path="/" element={<Wrapper data={routesGeneral} />}>
               <Route index element={<LandingPage />} />
               <Route path="/plan" element={<Plan />} />
               <Route path="/profile" element={<ProfilePage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
         </Route>

         <Route path="/" element={<PrivateRoute />}>
            <Route
               path="/signin"
               element={
                  <Suspense fallback={<LoadWithSkeleton type="middlecard" load={true} />}>
                     <Signin />
                  </Suspense>
               }
            />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/changepassword" element={<ChangePasswordPage />} />
            <Route path="*" element={<NotFound />} />
         </Route>
      </Routes>
   );
};

export default MainRoutes;
