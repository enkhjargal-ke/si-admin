import React from 'react';
import { ConfigProvider, theme } from 'antd';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ReactDOM from 'react-dom/client';
import PrivateRoute from 'components/PrivateRoute';
import AppWrapper from 'pages/general/components/Wrapper';
import { CustomThemeContextProvider as ThemeProvider } from 'contexts/theme';
import { ProvideAuth } from 'hooks/useAuth';
import Loading from 'miscs/Loading';
import Dashboard from 'pages/storefront/Dashboard';
import LandingPage from 'pages/general/LandingPage';
import ProfilePage from 'pages/general/ProfilePage';
import SigninPage from 'pages/_auth/signPage/index';
import Wrapper from 'pages/storefront/components/Wrapper';
import Pages from "pages/storefront/pages/Index";
import Websettings from "pages/storefront/websettings/Index";
import configJson from './config.json'
window.urls = {...configJson}

export const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // staleTime: 5000,
        // cacheTime: 5000,
        refetchOnWindowFocus: false,
      },
    },
})

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <QueryClientProvider client={queryClient}>
        <ProvideAuth>
            <ConfigProvider 
                theme={{
                    colorPrimary: '#4945ff',
                    token: {
                        colorPrimary: '#4945ff',
                        // algorithm: theme.darkAlgorithm,
                    },
                }}
              >
                <BrowserRouter>
                    <ThemeProvider>
                        <Loading />
                        <Routes>
                            <Route path="/" element={<PrivateRoute />}>
                                <Route path="/" element={<AppWrapper />}>
                                    <Route path="" index element={<LandingPage />} />
                                    <Route path="/profile" element={<ProfilePage />} />
                                </Route>
                                <Route path="/webspaces/:storeid" element={<Wrapper />}>
                                    <Route path="" element={<Dashboard />} />
                                    <Route path="pages" element={<Pages />} />
                                    <Route path="websettings" element={<Websettings />} />
                                </Route>
                            </Route>
                            <Route path="/signin" element={<SigninPage />} />
                            {/* <Route path="/change-password" element={<ChangePasswordPage />} /> */}
                        </Routes>
                    </ThemeProvider>
                </BrowserRouter>
            </ConfigProvider>
        </ProvideAuth>
        <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
    
);
