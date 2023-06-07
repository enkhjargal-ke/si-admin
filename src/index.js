import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import PrivateRoute from 'components/PrivateRoute';
import AppWrapper from 'pages/general/components/Wrapper';
import { CustomThemeContextProvider as ThemeProvider } from 'contexts/theme';
import { ProvideAuth } from 'hooks/useAuth';
import Dashboard from 'pages/storefront/Dashboard';
import LandingPage from 'pages/general/LandingPage';
import ProfilePage from 'pages/general/ProfilePage';
import SigninPage from 'pages/_auth/signPage/index';
import Wrapper from 'pages/storefront/components/Wrapper';
import Pages from "pages/storefront/pages/Index"

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <ProvideAuth>
        <BrowserRouter>
            <ThemeProvider>
                <Routes>
                    <Route path="/" element={<PrivateRoute />}>
                        <Route path="/" element={<AppWrapper />}>
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="" index element={<LandingPage />} />
                        </Route>
                        <Route path="/webspaces/:storeid" element={<Wrapper />}>
                            <Route path="" element={<Dashboard />} />
                            <Route path="pages" element={<Pages />} />
                        </Route>
                    </Route>
                    <Route path="/signin" element={<SigninPage />} />
                    {/* <Route path="/change-password" element={<ChangePasswordPage />} /> */}
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    </ProvideAuth>
);
