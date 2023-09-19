import React from 'react';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from 'components/layouts/PrivateRoute';
import ChildWrap from 'pages/storefront/components/ChildWrap';
// const ChildWrap = React.lazy(() => import('pages/storefront/components/ChildWrap'));
const LandingPage = React.lazy(() => import('pages/general/LandingPage'));
const ProfilePage = React.lazy(() => import('pages/general/ProfilePage'));
const Plan = React.lazy(() => import('pages/general/PlanPage/index'));
import Signin from 'pages/_auth/Signin';
const Signup = React.lazy(() => import('pages/_auth/Signup'));
const ChangePasswordPage = React.lazy(() => import('pages/_auth/ChangePassword'));
import CollectionTabHeader from 'pages/storefront/CollectionType/components/CollectionTabHeader';
import Wrapper from 'components/layouts/Wrapper';
import routesGeneral from 'miscs/routesGeneral';
import RoutesStore from 'miscs/routesStore';
import NotFound from '404';

const StoreRoute = () => {
   return (
      <Routes>
         <Route path="/" element={<PrivateRoute toSign={true} />}>
            <Route path="/" element={<Wrapper data={routesGeneral} />}>
               <Route index element={<LandingPage />} />
               <Route path="/plan" element={<Plan />} />
               <Route path="/profile" element={<ProfilePage />} />
            </Route>
            <Route path="/webspaces/:storeid" element={<Wrapper store={true} data={RoutesStore} child={true} />}>
               {RoutesStore.map((El, ind) => {
                  return El.subMenu ? (
                     <Route key={ind} path={El.path} element={<ChildWrap data={El} child={true} sub={true} />}>
                        {El.subMenu?.map((Item, ind) => {
                           if(Item.push) return
                           // return(
                           //    <Route path={Item.path} key={ind} element={<Item.Component {...Item} />} />
                           // )
                           return(
                              El.dynamicmenu ? (
                                 <Route key={ind} path="" element={<CollectionTabHeader data={El} />}>
                                    <Route path={Item.path} key={ind} element={<Item.Component {...Item} />} />
                                 </Route>
                              ) : (
                                 <Route path={Item.path} key={ind} element={<Item.Component {...Item} />} />
                              )
                           )
                        })}
                     </Route>
                  ) : (
                     <Route key={ind} path="" element={<ChildWrap />}>
                        <Route path={El.path} key={ind} element={El.Component ? <El.Component {...El} /> : null} />
                     </Route>
                  );
               })}

               <Route path="profile" element={<ProfilePage />} />
            </Route>
         </Route>

         <Route path="/" element={<PrivateRoute />}>
            <Route path="/signin" element={<Signin />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/changepassword" element={<ChangePasswordPage />} />
         </Route>

         <Route path="*" element={<NotFound />} />
      </Routes>
   );
};

export default StoreRoute;
