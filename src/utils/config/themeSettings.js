import { createGlobalStyle, keyframes } from 'styled-components';

export const getThemeSettings = (darkMode) => {
   const config_main = { mainColor: darkMode ? '#0f62e6' : '#0f62e6' }; //#4945ff  #0496ff
   // const config_main = { mainColor: darkMode ? '#0496ff' : '#4945ff' } //#4945ff  #0496ff
   const config = {
      // background: darkMode ? '#212134' : '#fcfcfc',
      status: darkMode ? 'dark' : 'light',
      bodyBackground: darkMode ? '#0f172a' : '#f4f5ff', //#f6fafe   lastone - #eceff3
      boxBackground: darkMode ? '#1e293b' : '#fff', //#1b1d1eb3 - only dark mode
      //   bodyBackground: darkMode ? 'radial-gradient( circle at 64% 42%,  #17262f 0, #18171c 57%, #141414 100%)' : '#eceff3', //#f6fafe
      //   boxBackground: darkMode ? 'rgba(34,35,37,1)' : '#fff',
      maskBackground: darkMode ? 'rgba(255, 255, 255, 0.18)' : '#162d3d7a',
      textColor: darkMode ? '#F1F5F9' : '#162d3d',
      lightTextColor: darkMode ? '#94a3b8' : '#577083', //344b80
      lightMainColor: darkMode ? `rgba(255,255,255,0.067)` : `#e8f1ff`,
      borderColor: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#c1e4fe', // '#c1e4fe',
      sectionBorderColor: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#dfe5eb',
      dangerColor: darkMode ? '#dc3c1e' : '#ee5951',
      warnColor: darkMode ? '#c68f01' : '#ffb700',

      inputBackground: darkMode ? '#343541' : '#E9ECEFA6',
      bgHover: darkMode ? '#334155' : '#f4f7ff', //#e3e7ed - left menu bg
      ghostBg:darkMode ? 'rgb(102 105 133 / 60%)' : 'rgb(95 118 152 / 50%)', //#e3e7ed - left menu bg
      // bgHover: darkMode ? "#3a3b3c" : "#f2f4f8", //#e3e7ed - left menu bg #f4f7ff
      isDark: darkMode,
      leftMenuWidth: 260,
      menuHideWidth: 73,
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
      heightSm: 30,
      heightLg: 40,
      ...StatusPathTheme(darkMode),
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
    ::-webkit-scrollbar {
        width: 1px;
        height:1px;

    }
    ::-webkit-scrollbar-track {
        background: #f1f1f1; 
    }
       
    ::-webkit-scrollbar-thumb {
    //  background: #888; 
     background:${(props) => props.theme.mainColor};
     border-radius:4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
     background: #555; 
    }

    html, body {
        font-size: ${(props) => props.theme.fs};
        font-family: ${(props) => props.theme.fontFamily};
        font-weight:${(props) => props.theme.fontLight};
        color:${(props) => props.theme.textColor};
        background: ${(props) => props.theme.bodyBackground};
        // letter-spacing:0.1px;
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
        padding-left: 15px;
        padding-right: 15px;
        max-width:1200px;
        width:100%;
    }
    .sticky_footer{
      position: sticky;
      bottom: 0;
      left: 0;
      z-index: 2;
      background-color: ${(props) => props.theme.boxBackground};
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding: 25px 0px;
    }
    .button_footer {
        display: flex;
        justify-content: flex-end;
        gap: 15px;
        padding-top: 6px;
        button {
           display: flex;
           align-items: center;
           svg {
              font-size: 17px;
           }
        }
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

export const StatusPathTheme = (darkMode) => {
   return {
      bg: darkMode ? '#343541' : '#E9ECEFA6',
      //   nodeBorder: darkMode ? 'rgba(112, 112, 112, 0.3)' : '#dfe5eb',
      nodeBorder: darkMode ? '#888' : '#222',
      //   nodeBg: darkMode ? '#334155' : '#f4f7ff',
      nodeBg: darkMode ? '#1e293b' : '#fff',

      primary: darkMode ? '#0f62e6' : '#0f62e6',
      nodeColor: darkMode ? '#F1F5F9' : '#162d3d',
      controlsBg: darkMode ? '#555' : '#fefefe',
      controlsBgHover: darkMode ? '#676768' : '#eee',
      controlsColor: darkMode ? '#dddddd' : '#222',
      controlsBorder: darkMode ? '#676768' : '#ddd',
   };
};

// export const lightTheme = {
//    bg: '#fff',
//    primary: '#ff0072',

//    nodeBg: '#f2f2f5',
//    nodeColor: '#222',
//    nodeBorder: '#222',

//    minimapMaskBg: '#f2f2f5',

//    controlsBg: '#fefefe',
//    controlsBgHover: '#eee',
//    controlsColor: '#222',
//    controlsBorder: '#ddd',
// };

// export const darkTheme = {
//    bg: '#000',
//    primary: '#ff0072',

//    nodeBg: '#343435',
//    nodeColor: '#f9f9f9',
//    nodeBorder: '#888',

//    minimapMaskBg: '#343435',

//    controlsBg: '#555',
//    controlsBgHover: '#676768',
//    controlsColor: '#dddddd',
//    controlsBorder: '#676768',
// };
