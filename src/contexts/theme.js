import React, { useContext, useEffect, useLayoutEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { showInsetEffect } from './ThemeHandle';
import { ConfigProvider, theme } from 'antd';
// import { HappyProvider } from '@ant-design/happy-work-theme'; // uninstall
import 'dayjs/locale/mn';
import mnMN from 'antd/lib/locale/mn_MN';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'sonner'
import styled from 'styled-components';

const { darkAlgorithm, defaultAlgorithm, getDesignToken  } = theme;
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
   const [ loading, setLoading ] = React.useState(false);
   const toastSettings = getToastSettings();

   const mainLoadH = (cond, infinite) => {
      setLoading(cond);
      if (infinite === true || cond === false) return;
      setTimeout(() => {
         setLoading(false);
      }, 5000);
   };

   useLayoutEffect(() => {
      const dark = localStorage.getItem('dark')
      if (dark) {
         setLTh({ dark: dark === 'true' });
      }
   }, []);

   const setDarkMode = (condition) => {
      localStorage.setItem('dark', condition);
      setLTh({ dark:condition });
   };

   useEffect(() => {
      localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(lTh.dark)));
   }, [lTh.dark]);

   const config = getDesignToken({
      algorithm: lTh.dark ? [darkAlgorithm] : [defaultAlgorithm],
      token: {
         colorPrimary: getThemeSettings(lTh.dark).mainColor,
         colorBgContainer: getThemeSettings(lTh.dark).boxBackground,
         colorBgElevated: getThemeSettings(lTh.dark).boxBackground,
         colorBgMask: getThemeSettings(lTh.dark).maskBackground,
         colorTextBase: getThemeSettings(lTh.dark).textColor,
         fontSize:13,
         fontFamily:getThemeSettings(lTh.dark).fontFamily,
         borderRadius: getThemeSettings(lTh.dark).halfBorderRadius,
         // motion:false
      },
   })

   return (
      <getCustomThemeContext.Provider value={{ theme: getThemeSettings(lTh.dark), setDarkMode, darkMode:lTh.dark, loading: loading, useLoading: mainLoadH }}>
         <ConfigProvider
            locale={mnMN}
            theme={{
               algorithm: lTh.dark ? [darkAlgorithm] : [defaultAlgorithm],
               token: {
                  colorPrimary: getThemeSettings(lTh.dark).mainColor,
                  colorBgContainer: getThemeSettings(lTh.dark).boxBackground,
                  colorBgElevated: getThemeSettings(lTh.dark).boxBackground,
                  colorBgMask: getThemeSettings(lTh.dark).maskBackground,
                  colorTextBase: getThemeSettings(lTh.dark).textColor,
                  fontSize:13,
                  fontFamily:"'Manrope', sans-serif",
                  fontFamilyCode:"'Manrope', sans-serif",
                  borderRadius: getThemeSettings(lTh.dark).halfBorderRadius,
                  // motion:false
               },
            }}
            wave={{ showEffect: showInsetEffect }}
         >
               <ThemeProvider theme={getThemeSettings(lTh.dark)}>
                  <GlobalStyles />
                  <Body>{props.children}</Body>
                  <Toaster 
                    {...toastSettings}
                     toastOptions={{
                        style: { background: `${lTh.dark ?`${getThemeSettings(lTh.dark).boxBackground}`:`#fff`}` },
                     }}
                     theme={lTh.dark?`dark`:`light`}
                  />
                  {/* <ThemeFloatButtons state={lTh} setState={setLTh} /> */}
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

// Prepare effect holder
