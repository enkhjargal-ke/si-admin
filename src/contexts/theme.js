import React, { useContext, useEffect } from 'react';
import PropTypes from 'prop-types';
import { ConfigProvider, theme } from 'antd';
import 'dayjs/locale/mn';
import mnMN from 'antd/lib/locale/mn_MN';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'react-hot-toast';
import styled from 'styled-components';

const { darkAlgorithm, defaultAlgorithm } = theme;
// compactAlgorithm // bugdiin jijig bolgono
const getCustomThemeContext = React.createContext();

export const useLoad = () => {
   return useContext(getCustomThemeContext);
};

export const CustomThemeContextProvider = (props) => {
   const [darkMode, setDarkMode] = React.useState(false);
   const [loading, setLoading] = React.useState(false);

   const toastSettings = getToastSettings();

   useEffect(() => {
      setDarkMode(localStorage.getItem('theme') === 'dark');
   }, []);

   const setHandle = (prop) => {
      localStorage.setItem('theme', prop ? 'dark' : 'light');
      setDarkMode(prop);
   };

   const mainLoadH = (cond, infinite) => {
      setLoading(cond);
      if (infinite === true || cond === false) return;
      setTimeout(() => {
         setLoading(false);
      }, 5000);
   };

   useEffect(() =>{
      localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(darkMode)))
   },[darkMode])

   return (
      <getCustomThemeContext.Provider
         value={{ darkMode, setDarkMode: setHandle, theme: getThemeSettings(darkMode), loading: loading, useLoading: mainLoadH }}
      >
         <ConfigProvider
            locale={mnMN}
            theme={{
               algorithm: darkMode ? [darkAlgorithm] : [defaultAlgorithm],
               token: {
                  colorPrimary: getThemeSettings(darkMode).mainColor,
                  // motion:false
               }
            }}
         >
            <ThemeProvider theme={getThemeSettings(darkMode)}>
               <GlobalStyles />
               <Body>{props.children}</Body>
               <Toaster {...toastSettings} />
               {/* <Toaster {...toastSettings} /> */}
            </ThemeProvider>
         </ConfigProvider>
      </getCustomThemeContext.Provider>
   );
};

export default getCustomThemeContext;

const Body = styled.div`
   color: ${(props) => props.theme.lightTextColor};
   background-color: ${(props) => props.theme.bodyBackground};
`;

CustomThemeContextProvider.propTypes = {
   children: PropTypes.any,
};
