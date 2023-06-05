import PrivateRoute from 'components/PrivateRoute';
import AppWrapper from 'containers/AppWrapper';
import { CustomThemeContextProvider as ThemeProvider } from 'contexts/theme';
import { ProvideAuth } from 'hooks/useAuth';
import HomePage from 'pages/HomePage';
import LandingPage from 'pages/LandingPage';
import ProfilePage from 'pages/ProfilePage';
import SigninPage from 'pages/SigninPage';
import WebSpaces from 'pages/_WebSpaces';
import WebSpace from 'pages/_WebSpaces/WebSpace';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ProvideAuth>
        <BrowserRouter>
            <ThemeProvider>
                <Routes>
                    <Route path="/" element={<PrivateRoute />}>
                        <Route path="/" element={<AppWrapper />}>
                            <Route path="" index element={<LandingPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/webspaces" element={<WebSpaces />} />
                            <Route path="/webspaces/:id" element={<WebSpace />}>
                                <Route path="" element={<HomePage />} />
                            </Route>
                        </Route>
                    </Route>
                    <Route path="/signin" element={<SigninPage />} />
                    {/* <Route path="/change-password" element={<ChangePasswordPage />} /> */}
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    </ProvideAuth>
);
