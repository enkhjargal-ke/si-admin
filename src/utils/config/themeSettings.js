import { createGlobalStyle, keyframes } from 'styled-components';

export const getThemeSettings = (darkMode) => {
   const config_main = { mainColor: darkMode ? '#0496ff' : '#0f62e6' }; //#4945ff  #0496ff
   // const config_main = { mainColor: darkMode ? '#0496ff' : '#4945ff' } //#4945ff  #0496ff
   const config = {
      // background: darkMode ? '#212134' : '#fcfcfc',
      status: darkMode ? 'dark' : 'light',
      bodyBackground: darkMode ? 'radial-gradient( circle at 64% 42%,  #17262f 0, #18171c 57%, #141414 100%)' : '#eceff3', //#f6fafe
      boxBackground: darkMode ? 'rgba(34,35,37,1)' : '#fff',
      maskBackground: darkMode ? 'rgba(255, 255, 255, 0.18)' : '#162d3d7a',
      // textColor: darkMode ? '#E4E4E5' : "#4A5360",
      textColor: darkMode ? '#FFFFFF' : '#162d3d',
      lightTextColor: darkMode ? 'rgba(252, 252, 252, 0.7)' : '#577083', //344b80
      // lightMainColor: darkMode ? '#4DB9AA1A' : '#4DB9AA1A',
      // lightMainColor: darkMode ? `color-mix(in srgb, ${config_main.mainColor} 18%, black)` : `color-mix(in srgb, ${config_main.mainColor} 10%, white)`,
      lightMainColor: darkMode ? `rgba(255,255,255,0.067)` : `#e8f1ff`,
      // borderColor: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#b6c9e8', // '#c1e4fe',
      borderColor: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#c1e4fe', // '#c1e4fe',
      sectionBorderColor: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#dfe5eb',
      inputBackground: darkMode ? '#343541' : '#E9ECEFA6',
      dangerColor: darkMode ? '#dc3c1e' : '#ee5951',
      bgHover: darkMode ? '#343541' : '#f4f7ff', //#e3e7ed - left menu bg
      // bgHover: darkMode ? "#3a3b3c" : "#f2f4f8", //#e3e7ed - left menu bg #f4f7ff
      isDark: darkMode,
      leftMenuWidth: 280,
      topNavHeight: 42,
      routeHeader: 60,
      LayoutGap: 13,
      cardsGap: 30,
      containerPadding: 20,
      mainPadding: 56,
      borderRadius: '16px',
      halfBorderRadius: '8px',
      fontFamily: "'Manrope', sans-serif",
      fontLight: '400',
      fontNormal: '500',
      fontSemiBold: '500',
      fontBold: '600',

      heightMd: 36,
      heightSm: 29,
      heightLg: 40,
   };
   return {
      ...config,
      ...config_main,
      fs: '12px',
      fs2: '13px',
      fs3: '14px',
      fs4: '16px',
      fs5: '20px',
      fs6: '24px',
      xl: '30px',
      oneLineText: '',
   };
};

// rgba(255, 255, 255, 0.12)

const animate = keyframes`
    0% { transform:scale(1.06); opacity:1; }
    100% { transform:scale(1); opacity:1;  }
`;

export const getToastSettings = () => {
   return {
      duration: 4000,
      richColors: true,
      offset: 28,
      visibleToasts: 3,
      style: { '--width': '300px' },
      position: 'bottom-right',
   };
};

export const GlobalStyles = createGlobalStyle`
    *,
    *::before,
    *::after {
        box-sizing: border-box;
        scroll-behavior: smooth;
    }
    html, body {
        font-size: ${(props) => props.theme.fs};
        font-family: ${(props) => props.theme.fontFamily};
        font-weight:${(props) => props.theme.fontLight};
        color:${(props) => props.theme.textColor};
        background: ${(props) => props.theme.bodyBackground};
        letter-spaceing:0.3px;
        .custom_select__menu {
            border-radius: ${(props) => props.theme.halfBorderRadius};
            background-color: ${(props) => props.theme.boxBackground} !important;
            .custom_select__option--is-focused{
                background-color: ${(props) => props.theme.lightMainColor};
            }
            .custom_select__option--is-selected{
                background-color: ${(props) => props.theme.mainColor};
                &:hover{
                    background-color: ${(props) => props.theme.mainColor};
                }
             }
        }
    }
    .top-open-anim{
        animation:${animate} .6s ease;
    }

    .top-close-anim{
        animation:${animate} .6s ease;
    }

    .ant-input, .ant-input-number{
        padding: 8px 20px;
        &:focus{
            background: none;
        }
    }
    .padding_wrapper{
        padding:0px 25px;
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
        line-height: normal;
    }
    .ant-input-affix-wrapper{
        padding: 10px 20px;
    }
    div[class*="-MenuPortal"] {
        z-index: 9999 !important;
    }
    .styled_select{
        height: 40px !important;
        .ant-select-selector{
            border:1px solid ${(props) => props.theme.borderColor} !important;
            padding: 5px 15px !important;
        }
    }
    .normal_header{
        z-index:1;
    }
    .inscroll_header {
        background-color: ${(props) => props.theme.boxBackground};
        box-shadow: 0 1px 5px 0 rgba(41, 85, 115, 0.21);
        z-index:3;
        margin:0px -${(props) => props.theme.mainPadding}px;
        padding: 0px ${(props) => props.theme.mainPadding}px;
        .header_v2 {
           padding-top: 12px;
           padding-bottom: 12px;
           .text {
              transition: all 0.3s ease;
           }
        }
     }
    body {
        pointer-events: auto !important;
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

    .container{
        // padding-left: 15px;
        // padding-right: 15px;
        max-width:1200px;
        width:100%;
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
   
    // .ant-table-content{
    //     .ant-table-thead{
    //         th{
    //             font-weight:800 !important;
    //         }
    //     }
    // }
    // .ant-select{
    //     width:100%;
    // }
    .styled_select:not(.ant-select-customize-input) .ant-select-selector{
        border-radius: ${(props) => props.theme.halfBorderRadius};
        background-color:${(props) => props.theme.boxBackground};
    }
    @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
    }
`;
