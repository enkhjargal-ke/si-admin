import { createGlobalStyle } from 'styled-components';

export const getThemeSettings = (darkMode) => {
    const config = {
        color: darkMode ? '#fff' : '#1F1F1F',
        color2: darkMode ? '#1F1F1F' : '#ffff',
        bg: darkMode ? '#1F1F1F' : 'white',
        bg2: darkMode ? '#2A2A2A' : '#f6f6f6',
        bg3: darkMode ? '#6D6D6D' : 'rgba(215,215,215,1)',
        mainColor: darkMode ? '#4DB9AA' : '#4DB9AA',
        lightMainColor: darkMode ? '#4DB9AA1A' : '#4DB9AA1A',

        textColor:"#4A5360",
        textColor2:"#32324d",
        leftMenuWidth: 230,
        LayoutGap:13,
        mainPadding:56,
        green: "#45C025",
        lightGreen: "#DFFAD6",
        yellow: "#FFCB00",
        red: "#D7415D",
        borderRadius: "16px",
        halfBorderRadius: '8px',
        inputBackground: "#E9ECEFA6",
        boxBackground: darkMode ? "#fff" : "#fff",
        sectionBorderColor: darkMode
            ? 'rgba(255,255,255,0.1)'
            : '#dcdce4',
    };
    return {
        ...config,
        fs: '12px',
        fs2: '14px',
        fs3: '16px',
        fs4: '18px',
        fs5: '20px',
        fs6: '24px',
        xl: '30px',
    };
};

export const getToastSettings = () => {
    const settings = {
        position: 'top-right',
        toastOptions: {
            duration: 5000,
            success: {
                iconTheme: {
                    primary: '#0A9D5B'
                }
            }
        }
    }
    return settings
}

export const GlobalStyles = createGlobalStyle`
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }
    html {
        font-size: ${props => props.theme.fs};
        font-family: 'Manrope', sans-serif;
    }
    .ant-input, .ant-input-number{
        padding: 10px 20px;
    }
    .ant-input-affix-wrapper{
        padding: 10px 20px;
    }
    .ant-select{
        .ant-select-selector{
            height: 40px !important;
            padding: 5px 15px !important;
        }
    }
    
    body {
        overflow-y:hidden;
        ::-webkit-scrollbar {
            display: none;
        }
    }
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    p,
    ul,
    figure,
    blockquote,
    dl,
    dd {
    padding: 0;
    margin: 0;
    }
    /* Chrome, Safari, Edge, Opera */
    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    /* Firefox */
    input[type=number] {
        -moz-appearance: textfield;
    }
    button {
        // background-color: transparent;
        font-family: inherit;
        cursor: pointer;
        color: inherit;
        border:none;
        position:relative;
        border-radius:8px;
    }
    img{
        max-width:100%;
        display:block;
    }
   
    input,
    button,
    textarea,
    select {
        font: inherit;
        padding: 10px 20px;
    }
    span.ripple{
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 600ms linear;
        background-color: rgba(255, 255, 255, 0.7);
    }
    [data-scrollable]{
        &::-webkit-scrollbar {
            width: 2px;
            background:transparent;
        }
           
        &::-webkit-scrollbar-track {
        }
           
        &::-webkit-scrollbar-thumb {
            background-color: rgba(0,0,0,0.6);
            outline: 1px solid slategrey;
        }
    }
    @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
    }
`;
