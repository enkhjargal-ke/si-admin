import { createGlobalStyle } from 'styled-components';


export const getThemeSettings = (darkMode) => {
    const config_main = { mainColor: darkMode ? '#7b79ff' : '#4945ff' }
    const config = {
        // background: darkMode ? '#212134' : '#fcfcfc',
        status: darkMode ? 'dark' : "light",
        bodyBackground: darkMode ? '#303a45' : '#f0f2f5',
        boxBackground: darkMode ? "#192430" : "#fff",
        maskBackground: darkMode ? "rgba(255, 255, 255, 0.18)" : "rgba(0, 0, 0, 0.45)",
        // textColor: darkMode ? '#E4E4E5' : "#4A5360",
        textColor: darkMode ? '#FFFFFF' : "#32324d",
        lightTextColor: darkMode ? 'rgba(252, 252, 252, 0.7)' : '#666687',
        // mainColor: darkMode ? '#4DB9AA' : '#4DB9AA',
        // lightMainColor: darkMode ? '#4DB9AA1A' : '#4DB9AA1A',
        lightMainColor: darkMode ? `color-mix(in srgb, ${config_main.mainColor} 18%, black)` : `color-mix(in srgb, ${config_main.mainColor} 10%, white)`,
        leftMenuWidth: 228,
        LayoutGap: 13,
        mainPadding: 56,
        borderRadius: "16px",
        halfBorderRadius: '8px',
        inputBackground: darkMode ? "rgba(233, 236, 239, 0.05)" : "#E9ECEFA6",
        sectionBorderColor: darkMode
            ? 'rgba(112, 112, 112, 0.3)'
            : '#dcdce4',
    }

    return {
        ...config,
        ...config_main,
        fs: '12px',
        fs2: '13px',
        fs3: '16px',
        fs4: '18px',
        fs5: '20px',
        fs6: '24px',
        xl: '30px',
        oneLineText:"",
    };
};

// rgba(255, 255, 255, 0.12)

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
    html, body {
        font-size: ${props => props.theme.fs};
        font-family: 'Manrope', sans-serif;
    }
    // .ant-select-dropdown{
    //     z-index:999;
    //  }
    .ant-input, .ant-input-number{
        padding: 8px 20px;
        &:focus{
            background: none;
        }
    }
    .ant-modal-header {
        position: relative;
        padding-bottom:10px;
    }
    .one_line{
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
        max-width:100%;
        width:100%;
    }
    .ant-input-affix-wrapper{
        padding: 10px 20px;
    }
    .styled_select{
        height: 40px !important;
        .ant-select-selector{
            // border:1px solid ${props=>props.theme.sectionBorderColor} !important;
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
    .ant-modal .ant-modal-content{
        border-radius: ${props => props.theme.halfBorderRadius};
        padding: 30px;
        button.ant-modal-close{
            top: 15px;
            inset-inline-end: 15px;
        }
    }
    .styled_select:not(.ant-select-customize-input) .ant-select-selector{
        border-radius: ${props => props.theme.borderRadius};
        background: ${props => props.theme.inputBackground};
    }
    @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
    }
`;
