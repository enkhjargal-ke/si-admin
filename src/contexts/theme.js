import React from 'react';
import PropTypes from 'prop-types';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'react-hot-toast';
import { notification } from 'antd';

export const getCustomThemeContext = React.createContext();

export const CustomThemeContextProvider = (props) => {
    const [darkMode, setDarkMode] = React.useState(false);
    const toastSettings = getToastSettings()
    const [, contextHolder] = notification.useNotification()
    return (
        <getCustomThemeContext.Provider
            value={{ darkMode, setDarkMode, theme: getThemeSettings(darkMode) }}
        >
            <ThemeProvider theme={getThemeSettings(darkMode)}>
                {contextHolder}
                <GlobalStyles />
                {props.children}
                <Toaster {...toastSettings} />
            </ThemeProvider>
        </getCustomThemeContext.Provider>
    );
};

CustomThemeContextProvider.propTypes = {
    children: PropTypes.any,
};
