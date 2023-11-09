import React, { Suspense } from 'react';
// import { ConfigProvider, theme } from 'antd';
// import mnMN from 'antd/lib/locale/mn_MN';
import {  BrowserRouter } from 'react-router-dom';
// import { unstable_HistoryRouter as Router } from 'react-router-dom';
// import history from './history'; if you want changes listener
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CookiesProvider } from 'react-cookie';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ReactDOM from 'react-dom/client';
import { CustomThemeContextProvider as ThemeProvider } from 'contexts/theme';
import { ProvideAuth } from 'contexts/useAuth';
import { Loading } from 'components/custom';
import StoreRoute from './utils/routes/components/MainRoutes';
// import configJson from './utils/config/urlsConfig.json';

window.urls = { 
   builder: process.env.REACT_APP_URL_BUILDER,
   web: process.env.REACT_APP_URL_CONFIG,
   auth: process.env.REACT_APP_URL_AUTH,
   notification:process.env.REACT_APP_URL_NOTIFICATION,
   mainservice:process.env.REACT_APP_URL_CONTENT,
};

export const queryClient = new QueryClient({
   defaultOptions: {
      queries: {
         // staleTime: 12 * 60 * 60 * 1000, // 12h
         // cacheTime: 5000,
         // networkMode: 'always',
         staleTime: 0,
         cacheTime: 0,
         refetchOnWindowFocus: false,
      },
   },
});

// const { defaultAlgorithm, darkAlgorithm, compactAlgorithm } = theme;
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
   <ProvideAuth>
      <CookiesProvider>
         <QueryClientProvider client={queryClient}>
            <BrowserRouter>
               <ThemeProvider>
                  <Loading />
                  <Suspense fallback={<Loading load={true} />}>
                     <StoreRoute />
                  </Suspense>
               </ThemeProvider>
            </BrowserRouter>
            <ReactQueryDevtools position="bottom-right" initialIsOpen={false} />
         </QueryClientProvider>
      </CookiesProvider>
   </ProvideAuth>
);
