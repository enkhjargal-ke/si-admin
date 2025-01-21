import React from 'react'
import { BrowserRouter } from 'react-router-dom'
// import { unstable_HistoryRouter as Router } from 'react-router-dom';
// import history from './history'; if you want changes listener
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CookiesProvider } from 'react-cookie'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ReactDOM from 'react-dom/client'
import ThemeProvider from 'contexts/theme'
import { Loading } from 'components/custom'
import { InitialWrapper } from 'contexts/InitialWrapper'
import StoreRoute from './utils/routes/components/MainRoutes'

window.urls = {
   builder: process.env.REACT_APP_URL_BUILDER,
   web: process.env.REACT_APP_URL_CONFIG,
   auth: process.env.REACT_APP_URL_AUTH,
   mainservice: process.env.REACT_APP_URL_CONTENT,
   product: process.env.REACT_APP_URL_PRODUCT,
   userservice: process.env.REACT_APP_URL_USERSERVICE,
   order: process.env.REACT_APP_URL_ORDER,
   payment: process.env.REACT_APP_URL_PAYMENT,
   notification: process.env.REACT_APP_URL_NOTIFICATION,
   collector: process.env.REACT_APP_URL_COLLECTOR,
}

export const queryClient = new QueryClient({
   defaultOptions: {
      queries: {
         // staleTime: 12 * 60 * 60 * 1000, // 12h
         // cacheTime: 5000,
         staleTime: 0,
         cacheTime: 0,
         refetchOnWindowFocus: false,
      },
   },
})

const root = ReactDOM.createRoot(document.getElementById('root'))

// ckeditor5-custom-build
root.render(
   <CookiesProvider>
      <InitialWrapper>
         <QueryClientProvider client={queryClient}>
            <BrowserRouter>
               <ThemeProvider>
                  <Loading />
                  <StoreRoute />
               </ThemeProvider>
            </BrowserRouter>
            {/* <ReactQueryDevtools position="bottom-right" initialIsOpen={false} /> */}
         </QueryClientProvider>
      </InitialWrapper>
   </CookiesProvider>
)
