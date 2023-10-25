import React from 'react';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from 'components/layouts/PrivateRoute';
import Signin from 'pages/_auth/Signin';
const ChildWrap = React.lazy(() => import('pages/storefront/components/ChildWrap'));
const LandingPage = React.lazy(() => import('pages/general/landing'));
const ProfilePage = React.lazy(() => import('pages/general/profile'));
const Plan = React.lazy(() => import('pages/general/plan/index'));
const Signup = React.lazy(() => import('pages/_auth/Signup'));
const ChangePasswordPage = React.lazy(() => import('pages/_auth/ChangePassword'));
const Wrapper = React.lazy(() => import('components/layouts/Wrapper'));
import routesGeneral from 'utils/routes/routesGeneral';
import RoutesStore from 'utils/routes/routesStore';
import NotFound from 'components/custom/404';

const StoreRoute = ({ path, main }) => {
   return (
      <Route path={path} element={<Wrapper data={RoutesStore} main={main} />}>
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
            <Route path="/" element={<Wrapper data={routesGeneral} />}>
               <Route index element={<LandingPage />} />
               <Route path="/plan" element={<Plan />} />
               <Route path="/profile" element={<ProfilePage />} />
            </Route>
         </Route>

         <Route path="/" element={<PrivateRoute />}>
            <Route path="/signin" element={<Signin />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/changepassword" element={<ChangePasswordPage />} />
         </Route>
         {StoreRoute({ path: '/webspaces/:storeid', main: true })}
         {StoreRoute({ path: '/store/:storeid' })}
         {/* <StoreRoute path="/webspaces/:storeid" /> */}
         {/* <StoreRoute path="/webss/:storeid" /> */}

         <Route path="*" element={<NotFound />} />
      </Routes>
   );
};

export default MainRoutes;
