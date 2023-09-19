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
import { ProvideAuth } from 'hooks/useAuth';
import Loading from 'miscs/Loading';
import StoreRoute from './StoreRoute';
import configJson from './config.json';

window.urls = { ...configJson };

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
            <BrowserRouter future={{ v7_startTransition: true }}>
               <ThemeProvider>
                  <Loading />
                  <Suspense fallback={<Loading load={true} />}>
                     <StoreRoute />
                  </Suspense>
               </ThemeProvider>
            </BrowserRouter>
            <ReactQueryDevtools initialIsOpen={false} />
         </QueryClientProvider>
      </CookiesProvider>
   </ProvideAuth>
);
