import React, { useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { ConfigProvider, theme, FloatButton } from 'antd';
import { HappyProvider } from '@ant-design/happy-work-theme';
import{ PiMagicWand } from "react-icons/pi"
import{ SlSizeActual, SlSizeFullscreen } from "react-icons/sl"
import{ FaRegFaceSmileBeam } from "react-icons/fa6"
import{ TbMoon } from "react-icons/tb"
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
   const [ darkMode, setDarkMode ] = React.useState(false);
   const [ happpyWork, setHappyWork ] = useState(true);
   const [ compact, setCompact ] = useState(false);
   const [loading, setLoading] = React.useState(false);
   const toastSettings = getToastSettings();

   // end baigaa 3 state iig 1 bolgood tsegtsel daraa
   useEffect(() => {
      const happy = localStorage.getItem('happy')
      const darkmode = localStorage.getItem('theme')
      if(!happy){
         localStorage.setItem('happy', 'happy')
         setHappyWork(true)
      }else{
         setHappyWork(localStorage.getItem('happy') === 'happy');
      }

      if(!darkmode){
         localStorage.setItem('theme', 'dark')
         setDarkMode(true)
      }else{
         setDarkMode(localStorage.getItem('theme') === 'dark');
      }

      setCompact(localStorage.getItem('compact') === 'compact');
   }, []);

   const setHandle = (prop) => {
      localStorage.setItem('theme', prop ? 'dark' : 'light');
      setDarkMode(prop);
   };   

   const setHandleHappy = (prop) => {
      localStorage.setItem('happy', prop ? 'happy' : 'false');
      setHappyWork(prop);
   };   

   const setHandleCompact = (prop) => {
      localStorage.setItem('compact', prop ? 'compact' : 'false');
      setCompact(prop);
   };   

   const mainLoadH = (cond, infinite) => {
      setLoading(cond);
      if (infinite === true || cond === false) return;
      setTimeout(() => {
         setLoading(false);
      }, 5000);
   };

   useEffect(() => {
      localStorage.setItem('theme_asset', JSON.stringify(getThemeSettings(darkMode)));
   }, [darkMode]);

   const HappyWorkTheme = ({ enable, children }) =>{
      return (
         enable?<HappyProvider >{children}</HappyProvider>:children
      )
   }

   const FloatButtons = () =>{
      return(
         <FloatButton.Group
            trigger="click"
            style={{ right: 24 }}
            icon={<PiMagicWand />}
         >
            <FloatButton tooltip="Шөнийн горим" type={darkMode?`primary`:`default`} onClick={() => setHandle(!darkMode)} icon={<TbMoon />} />
            <FloatButton tooltip="Жаргалтай горим"  type={happpyWork?`primary`:`default`} onClick={() => setHandleHappy(!happpyWork)}  icon={<FaRegFaceSmileBeam />} />
            <FloatButton tooltip="Жижиг горим" type={compact?`primary`:`default`} onClick={()=>setHandleCompact(!compact)} icon={compact?<SlSizeFullscreen />:<SlSizeActual />} />
         </FloatButton.Group>
      )
   }

   return (
      <getCustomThemeContext.Provider
         value={{ darkMode, setDarkMode: setHandle, theme: getThemeSettings(darkMode), loading: loading, useLoading: mainLoadH }}
      >
         <ConfigProvider
            locale={mnMN}
            theme={{
               algorithm: darkMode ? [darkAlgorithm, compact? compactAlgorithm: darkAlgorithm] : [defaultAlgorithm, compact? compactAlgorithm : defaultAlgorithm],
               token: {
                  colorPrimary: getThemeSettings(darkMode).mainColor,
                  colorBgContainer: getThemeSettings(darkMode).boxBackground,
                  colorBgElevated: getThemeSettings(darkMode).boxBackground,
                  colorBgMask: getThemeSettings(darkMode).maskBackground,
                  colorTextBase: getThemeSettings(darkMode).textColor,
                  // fontSize:13
                  // motion:false
               },
            }}
            wave={{ showEffect: showInsetEffect }}
         >
            <HappyWorkTheme enable={happpyWork}>
               <ThemeProvider theme={getThemeSettings(darkMode)}>
                  <GlobalStyles />
                  <Body>{props.children}</Body>
                  <Toaster {...toastSettings} />
                  {/* <Toaster {...toastSettings} /> */}
                  <FloatButtons />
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
const createHolder = (node) => {
   const { borderWidth } = getComputedStyle(node);
   const borderWidthNum = parseInt(borderWidth, 10);
   const div = document.createElement('div');
   div.style.position = 'absolute';
   div.style.inset = `-${borderWidthNum}px`;
   div.style.borderRadius = 'inherit';
   div.style.background = 'transparent';
   div.style.zIndex = '999';
   div.style.pointerEvents = 'none';
   div.style.overflow = 'hidden';
   node.appendChild(div);
   return div;
};
const createDot = (holder, color, left, top, size = 0) => {
   const dot = document.createElement('div');
   dot.style.position = 'absolute';
   dot.style.left = `${left}px`;
   dot.style.top = `${top}px`;
   dot.style.width = `${size}px`;
   dot.style.height = `${size}px`;
   dot.style.borderRadius = '50%';
   dot.style.background = color;
   dot.style.transform = 'translate(-50%, -50%)';
   dot.style.transition = `all 1s ease-out`;
   holder.appendChild(dot);
   return dot;
};

// Inset Effect
const showInsetEffect = (node, { event, component }) => {
   if (component !== 'Button') {
      return;
   }
   const holder = createHolder(node);
   const rect = holder.getBoundingClientRect();
   const left = event.clientX - rect.left;
   const top = event.clientY - rect.top;
   const dot = createDot(holder, 'rgba(255, 255, 255, 0.65)', left, top);

   // Motion
   requestAnimationFrame(() => {
      dot.ontransitionend = () => {
         holder.parentElement?.removeChild(holder);
      };
      dot.style.width = '200px';
      dot.style.height = '200px';
      dot.style.opacity = '0';
   });
};
