import React, { useEffect } from 'react';
// import 'dayjs/locale/mn';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'utils/config/themeSettings';
import { Toaster } from 'sonner';
import { useTheme } from 'utils/hooks/useZustand';

const Theme = (props) => {
   const { darkMode, setDarkMode } = useTheme();
   useEffect(() => {
      const dark = localStorage.getItem('dark');
      setDarkMode({ darkMode: JSON.parse(dark) === null ? true : dark === 'true' });
   }, []);

   return (
      <ThemeProvider theme={getThemeSettings(darkMode)}>
         <GlobalStyles />
         <Toaster
            {...getToastSettings()}
            toastOptions={{
               style: { background: `${darkMode ? `${getThemeSettings(darkMode).boxBackground}` : `#fff`}` },
            }}
            theme={darkMode ? `dark` : `light`}
            closeButton
         />
         {props.children}
      </ThemeProvider>
   );
};

export default Theme;
