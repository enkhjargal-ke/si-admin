import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { ConfigProvider, theme } from 'antd';
import 'dayjs/locale/mn';
import mnMN from 'antd/lib/locale/mn_MN';
import { ThemeProvider } from 'styled-components';
import { getThemeSettings, getToastSettings, GlobalStyles } from 'miscs/themeSettings';
import { Toaster } from 'react-hot-toast';
import styled from 'styled-components';

const { darkAlgorithm } = theme;

const getCustomThemeContext = React.createContext();

export const useLoad = () => {
    return useContext(getCustomThemeContext);
};

export const CustomThemeContextProvider = (props) => {
    const [darkMode, setDarkMode] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const toastSettings = getToastSettings()

    const mainLoadH = (cond, infinite) => {
        console.log(cond, "hehehe")
        setLoading(cond);
        if (infinite === true || cond === false) return
        setTimeout(() => {
            setLoading(false)
        }, 5000)
    }

    return (
        <getCustomThemeContext.Provider
            value={{ darkMode, setDarkMode, theme: getThemeSettings(darkMode), loading:loading, useLoading: mainLoadH }}
        >
            <ConfigProvider
                locale={mnMN}
                theme={{
                    algorithm: darkMode?[darkAlgorithm]:false,
                    token: {
                        colorPrimary: getThemeSettings(darkMode).mainColor,
                        // motion:false
                    },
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

export default getCustomThemeContext

const Body = styled.div`
    color:${props=>props.theme.lightTextColor};
    background-color: ${props => props.theme.bodyBackground};
`

CustomThemeContextProvider.propTypes = {
    children: PropTypes.any,
};
