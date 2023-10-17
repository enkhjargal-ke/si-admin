import styled from 'styled-components';

export const LineText = styled.div`
   overflow: hidden;
   display: -webkit-box;
   -webkit-box-orient: vertical;
   -webkit-line-clamp: ${(props) => (props.line ? `${props.line}` : `3`)};
   white-space: pre-wrap;
`;

export const ButtonStyle = styled.button`
   letter-spacing: 0.15px;
   width: ${(props) => (props.full ? `100%` : props.width ? `${props.width}px` : `fit-content`)};
   padding: 10px 20px;
   font-weight:  ${props=>props.theme.fontSemiBold};
   max-height: 100%;
   cursor: pointer;
   position: relative;
   transition: all 0.2s ease;
   text-transform: ${(props) => (props.uppercase ? 'uppercase' : '')};
   color: ${(props) => (props.secondary ? props.theme.mainColor : "#FFF")};
   border-radius: ${(props) => props.theme.borderRadius};
   border: 1px solid ${(props) => props.theme.mainColor};
   background: ${(props) => (props.secondary ? props.theme.boxBackground : props.theme.mainColor)};
   font-size: ${(props) => props.theme.fs2};
   svg {
      font-size: 20px;
   }
   &:hover {
      opacity: 0.8;
      background-color: ${(props) => (props.secondary ? props.theme.lightMainColor : props.theme.mainColor)};
   }
   &:after {
      content: '';
      display: block;
      position: absolute;
      border-radius: 8px;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: all 0.4s;
      box-shadow: 0 0 4px 10px ${(props) => props.theme.mainColor};
   }
   &:active:after {
      box-shadow: 0 0 0 0 ${(props) => props.theme.mainColor};
      position: absolute;
      border-radius: 8px;
      left: 0;
      top: 0;
      opacity: 0.5;
      transition: 0s;
   }
`;

export const HeadTitle = styled.div`
   display: flex;
   justify-content: space-between;
   align-items: center;
   gap:20px;
   padding: 34px 0px 40px 0px;
   .addition {
      display: flex;
      gap: 20px;
   }
  
   .ant-btn {
      display: flex;
      align-items: center;
      font-weight:  ${props=>props.theme.fontSemiBold};
      font-size: 13px;
      padding-left:18px;
      padding-right:18px;
      .ant-btn-icon {
         font-size: 16px;
         // color:#fff;
      }
   }

   .btn_text {
      display: flex;
      font-weight:  ${props=>props.theme.fontBold};
      svg {
         font-size: 20px;
      }
   }
   .text {
      position: relative;
      font-size: 2rem;
      font-size: 32px;
      line-height: 1.25;
      color: ${(props) => props.theme.textColor};
      font-weight:  ${props=>props.theme.fontBold};
   }
`;

// const HeadHeight = 50

export const AppWrapperStyle = styled.div`
   display: flex;
   justify-content: center;
   .container_main {
      width: 100%;
      max-height: 100%;
      height: 100vh;
      display: flex;
      flex-direction: column;
      .main_parent {
         display: flex;
         height: 100%;
         max-height: 100%;
         .main_sector {
            position: relative;
            padding: 0px ${(props) => (props.child ? `0` : props.theme.mainPadding)}px;
            width: calc(100% - ${(props) => props.theme.leftMenuWidth}px);
            max-height: 100%;
            overflow-y: scroll;
            // ::-webkit-scrollbar {
            //    display: none;
            // }
            #section2{
               scroll-margin-top: 150px;
            }
            #section1{
               scroll-margin-top: 100px;
            }
         }
      }
   }
`;

export const ContentParent = styled.div`
   max-height: 100%;
   overflow-y: scroll;
`;

export const WrapperBox = styled.div`
   padding: 5px 25px;
   ${(props) => (props.padding ? `padding:${props.padding};` : ``)};
   box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   background: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   // overflow: hidden;
   .ant-table-row {
      cursor: pointer;
   }
   .ant-table-column-sorter {
      ${props=>props.custom_icon?`display: none`:``};
   }
   tbody {
      .flex_center {
         text-align: center;
         padding: 10px !important;
      }
      .flex_right{
         text-align: right;
      }
   }
   .min_width_text {
      min-width: 200px;
   }
   .center {
      text-align center;
   }

   .ant-table-thead {
      .ant-table-cell {
         color: ${(props) => props.theme.lightTextColor};
         background-color: ${(props) => props.theme.boxBackground};
         font-size: 0.9rem;
         text-transform: uppercase;
         font-weight:  ${props=>props.theme.fontBold};
      }
   }
`;

export const InputStyle = styled.div`
   width: 100%;
   margin-bottom: 24px;
   .label {
      color: ${(props) => props.theme.lightTextColor};
      font-weight:  ${props=>props.theme.fontSemiBold};
      font-size:${(props) => props.theme.fs};
      margin-bottom: 8px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      .req {
         color: red;
      }
   }
   .ant-picker {
      border-radius: ${(props) => props.theme.borderRadius};
      background: ${(props) => props.theme.inputBackground};
      border: 1px solid ${(props) => props.theme.inputBackground};
      width: 100%;
      .ant-picker-input {
         padding: 5px 8px;
      }
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
   input,
   .ant-input-affix-wrapper,
   .ant-input-number {
      border-radius: ${(props) => props.theme.borderRadius};
      background: ${(props) => props.theme.inputBackground};
      border: 1px solid ${(props) => props.theme.inputBackground};
      &:focus {
         background: none;
      }
      input {
         background: none;
         &:focus {
            background: none;
         }
      }
   }
   .ant-select {
      width: 100%;
   }
   .ant-input-number {
      width: 100%;
      .ant-input-number-input-wrap {
         padding: 0;
         input {
            padding: 0;
            height: auto;
         }
      }
      .ant-input-number-handler-wrap {
         display: none;
      }
   }
   svg {
      margin-right: 4px;
      color: ${(props) => props.theme.textColor};
   }
   .err_message {
      font-size: 13px;
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      height: 12px;
   }
   .error_message {
      font-size: 13px;
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      height: 12px;
   }
   .err_active {
      display: block !important;
   }
   .err_style {
      border: 1px solid #dc3c1e !important;
      color: #dc3c1e;
      &:hover ~ .err_message {
         display: block !important;
      }
      svg {
         color: #dc3c1e;
      }
   }
   ${(props) => (props.custom ? props.custom : ``)}
`;
