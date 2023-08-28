import React, { useContext, useEffect, useLayoutEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ThemeFloatButtons, showInsetEffect } from './ThemeHandle';
import { ConfigProvider, theme } from 'antd';
import { HappyProvider } from '@ant-design/happy-work-theme';
import 'dayjs/locale/mn';
import mnMN from 'antd/lib/locale/mn_MN';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'react-hot-toast';
import styled from 'styled-components';

const { darkAlgorithm, defaultAlgorithm, compactAlgorithm } = theme;
// compactAlgorithm // bugdiin jijig bolgono
const getCustomThemeContext = React.createContext();

export const useLoad = () => {
   return useContext(getCustomThemeContext);
};

export const CustomThemeContextProvider = (props) => {
   const [lTh, setLTh] = useState({ dark: false, happy: true, compact: false });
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
      if (!localStorage.getItem('happy')) {
         localStorage.setItem('happy', 'happy');
         setLTh((prev) => ({ ...prev, happy: true }));
      }
   }, []);

   useEffect(() => {
      initialHandle(['dark', 'compact', 'happy']);
   }, []);

   useEffect(() => {
      localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(lTh.dark)));
   }, [lTh.dark]);

   const HappyWorkTheme = ({ enable, children }) => {
      return enable ? <HappyProvider>{children}</HappyProvider> : children;
   };

   const initialHandle = (types) => {
      types.forEach((type) => {
         setLTh((prev) => ({ ...prev, [type]: localStorage.getItem(type) === type }));
      });
   };

   return (
      <getCustomThemeContext.Provider value={{ theme: getThemeSettings(lTh.dark), loading: loading, useLoading: mainLoadH }}>
         <ConfigProvider
            locale={mnMN}
            theme={{
               algorithm: lTh.dark
                  ? [darkAlgorithm, lTh.compact ? compactAlgorithm : darkAlgorithm]
                  : [defaultAlgorithm, lTh.compact ? compactAlgorithm : defaultAlgorithm],
               token: {
                  colorPrimary: getThemeSettings(lTh.dark).mainColor,
                  colorBgContainer: getThemeSettings(lTh.dark).boxBackground,
                  colorBgElevated: getThemeSettings(lTh.dark).boxBackground,
                  colorBgMask: getThemeSettings(lTh.dark).maskBackground,
                  colorTextBase: getThemeSettings(lTh.dark).textColor,
                  // fontSize:13
                  // motion:false
               },
            }}
            wave={{ showEffect: showInsetEffect }}
         >
            <HappyWorkTheme enable={lTh.happy}>
               <ThemeProvider theme={getThemeSettings(lTh.dark)}>
                  <GlobalStyles />
                  <Body>{props.children}</Body>
                  <Toaster {...toastSettings} />
                  {/* <Toaster {...toastSettings} /> */}
                  <ThemeFloatButtons state={lTh} setState={setLTh} />
               </ThemeProvider>
            </HappyWorkTheme>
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
