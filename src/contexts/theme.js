import React from 'react';
import PropTypes from 'prop-types';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'react-hot-toast';
import { notification } from 'antd';

const getCustomThemeContext = React.createContext();

export const CustomThemeContextProvider = (props) => {
    const [darkMode, setDarkMode] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const toastSettings = getToastSettings()
    const [, contextHolder] = notification.useNotification()

    const mainLoadH = (cond, infinite) => {
        setLoading(cond);
        if (infinite === true || cond === false) return
        setTimeout(() => {
            setLoading(false)
        }, 5000)
    }

    return (
        <getCustomThemeContext.Provider
            value={{ darkMode, setDarkMode, theme: getThemeSettings(darkMode), loading:loading, useLoading:mainLoadH }}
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

export default getCustomThemeContext

CustomThemeContextProvider.propTypes = {
    children: PropTypes.any,
};
