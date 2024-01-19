import React, { useContext, useEffect, useLayoutEffect, useState } from 'react';
import PropTypes from 'prop-types';
// import 'dayjs/locale/mn';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'utils/config/themeSettings';
import { Toaster } from 'sonner';

// const { darkAlgorithm, defaultAlgorithm } = theme;
// import mnMN from 'antd/lib/locale/mn_MN';
// import { showInsetEffect } from './ThemeHandle';
// import { ConfigProvider, theme } from 'antd';
// compactAlgorithm // bugdiin jijig bolgono

const getCustomThemeContext = React.createContext();

export const useLoad = () => {
   return useContext(getCustomThemeContext);
};

export const useThemeCtx = () => {
   return useContext(getCustomThemeContext);
};

export const CustomThemeContextProvider = (props) => {
   const [lTh, setLTh] = useState({ dark: false });
   const [loading, setLoading] = React.useState(false);
   const toastSettings = getToastSettings();

   const mainLoadH = (cond, infinite) => {
      setLoading(cond);
      if (infinite === true || cond === false) return;
      setTimeout(() => {
         setLoading(false);
      }, 5000);
   };

   useLayoutEffect(() => {
      const dark = localStorage.getItem('dark');
      if (dark) {
         setLTh({ dark: dark === 'true' });
      }
   }, []);

   const setDarkMode = (condition) => {
      localStorage.setItem('dark', condition);
      setLTh({ dark: condition });
   };

   useEffect(() => {
      localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(lTh.dark)));
   }, [lTh.dark]);

   return (
      <getCustomThemeContext.Provider
         value={{ theme: getThemeSettings(lTh.dark), setDarkMode, darkMode: lTh.dark, loading: loading, useLoading: mainLoadH }}
      >
         <ThemeProvider theme={getThemeSettings(lTh.dark)}>
            <GlobalStyles />
            {props.children}
            <Toaster
               {...toastSettings}
               toastOptions={{
                  style: { background: `${lTh.dark ? `${getThemeSettings(lTh.dark).boxBackground}` : `#fff`}` },
               }}
               theme={lTh.dark ? `dark` : `light`}
               closeButton
            />
         </ThemeProvider>
      </getCustomThemeContext.Provider>
   );
};

export default getCustomThemeContext;

CustomThemeContextProvider.propTypes = {
   children: PropTypes.any,
};

// Prepare effect holder
