import React from 'react';
import { ConfigProvider, theme } from 'antd';
import mnMN from 'antd/lib/locale/mn_MN';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ReactDOM from 'react-dom/client';
import PrivateRoute from 'components/layouts/PrivateRoute';
// import AppWrapper from 'pages/general/components/Wrapper'; delete hii
import { CustomThemeContextProvider as ThemeProvider } from 'contexts/theme';
import { ProvideAuth } from 'hooks/useAuth';
import Loading from 'miscs/Loading';
import LandingPage from 'pages/general/LandingPage';
import ProfilePage from 'pages/general/ProfilePage';
import Plan from "pages/general/PlanPage/index"
import Signin from 'pages/_auth/Signin';
import Signup from "pages/_auth/Signup";
import Wrapper from 'components/layouts/Wrapper';
import RoutesStore from 'miscs/routesStore';
import routesGeneral from 'miscs/routesGeneral';
import ChildWrap from 'pages/storefront/components/ChildWrap';
import configJson from './config.json'
// import Report from 'pages/storefront/Report';
import CollectionType from 'pages/storefront/CollectionType';
import NotFound from '404';

window.urls = { ...configJson }

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // staleTime: 5000,
            // cacheTime: 5000,
            refetchOnWindowFocus: false,
        },
    },
})
const { defaultAlgorithm, darkAlgorithm, compactAlgorithm } = theme;

console.log(theme, "themem ");

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <QueryClientProvider client={queryClient}>
        <ProvideAuth>
            <ConfigProvider
                locale={mnMN}
                // direction="rtl"
                theme={{
                    algorithm: [darkAlgorithm, compactAlgorithm],
                    colorPrimary: '#4945ff',
                    token: {
                        colorPrimary: 'rgb(77, 185, 170)',
                        // lineHeight:1.5714285714285714,
                        // lineHeight:2.5,
                        // motion:false
                    },
                }}
            >
                <BrowserRouter>
                    <ThemeProvider>
                        <Loading />
                        <Routes>
                            <Route path="/" element={<PrivateRoute toSign={true} />}>
                                <Route path="/" element={<Wrapper data={routesGeneral} />}>
                                    <Route path="/"  element={<LandingPage />} />
                                    <Route path="/plan" element={<Plan />} />
                                    <Route path="/profile" element={<ProfilePage />} />
                                </Route>
                                <Route path="/webspaces/:storeid" element={<Wrapper store={true} data={RoutesStore} child={true}/>}>
                                    {RoutesStore.map((El,ind)=>{
                                        return(
                                            El.subMenu
                                            ?<Route key={ind} path={El.path} element={<ChildWrap data={El} child={true} sub={true} />}>
                                                {El.subMenu?.map((Item,ind)=> <Route path={Item.path} key={ind} element={<Item.Component />} /> )}
                                            </Route>
                                            :<Route key={ind} path="" element={<ChildWrap />}>
                                                <Route path={El.path} key={ind} element={El.Component?<El.Component />:null} />
                                            </Route> 
                                        )
                                    })}
                                    <Route path="collectiontype" element={<CollectionType />} />
                                </Route>
                                    
                            </Route>
                            <Route path="/" element={<PrivateRoute />}>
                                <Route path="/signin" element={<Signin />} />
                                <Route path="/Signup" element={<Signup />} />
                                {/* <Route path="/change-password" element={<ChangePasswordPage />} /> */}
                            </Route>
                            <Route path='*' element={<NotFound />}/>
                        </Routes>
                    </ThemeProvider>
                </BrowserRouter>
            </ConfigProvider>
        </ProvideAuth>
        <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
);
