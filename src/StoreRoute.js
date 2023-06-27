import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from 'components/layouts/PrivateRoute';
import ChildWrap from "pages/storefront/components/ChildWrap"
import LandingPage from 'pages/general/LandingPage';
import ProfilePage from 'pages/general/ProfilePage';
import Plan from "pages/general/PlanPage/index"
import Signin from 'pages/_auth/Signin';
import Signup from "pages/_auth/Signup";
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
                        return (
                            El.subMenu
                                ? <Route key={ind} path={El.path} element={<ChildWrap data={El} child={true} sub={true} />}>
                                    {El.subMenu?.map((Item, ind) => Item.push ? null : <Route path={Item.path} key={ind} element={<Item.Component />} />)}
                                </Route>
                                : <Route key={ind} path="" element={<ChildWrap />}>
                                    <Route path={El.path} key={ind} element={El.Component ? <El.Component /> : null} />
                                </Route>
                        )
                    })}
                    <Route path="profile" element={<ProfilePage />} />
                </Route>
                
            </Route>

            <Route path="/" element={<PrivateRoute />}>
                <Route path="/signin" element={<Signin />} />
                <Route path="/Signup" element={<Signup />} />
                {/* <Route path="/change-password" element={<ChangePasswordPage />} /> */}
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default StoreRoute
