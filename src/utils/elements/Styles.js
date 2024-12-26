import styled, { keyframes } from 'styled-components';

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
   padding: 10px 17px;
   height: fit-content;
   font-weight: ${(props) => props.theme.fontSemiBold};
   max-height: 100%;
   cursor: pointer;
   position: relative;
   transition: all 0.2s ease;
   text-transform: ${(props) => (props.uppercase ? 'uppercase' : '')};
   color: ${(props) => (props.secondary ? props.theme.mainColor : '#FFF')};
   border-radius: ${(props) => props.theme.borderRadius};
   border-radius: 30px;
   border: 1px solid ${(props) => props.theme.mainColor};
   background: ${(props) => (props.secondary ? props.theme.boxBackground : props.theme.mainColor)};
   font-size: ${(props) => props.theme.fs2};
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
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
   gap: 20px;
   padding-top: ${props=>props.headerAsset?`12px`:`30px`};
   padding-bottom: 30px;
   transition: all 0.3s ease;
   .addition {
      display: flex;
      gap: 20px;
   }
   .btn_text {
      display: flex;
      font-weight: ${(props) => props.theme.fontSemiBold};
      svg {
         font-size: 20px;
      }
   }
   .text {
      position: relative;
      font-size: 1.8rem;
      // font-size: 26px;
      line-height: 1.25;
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontBold};
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 20px;
   }
   ${props=>props.customStyle}
`;

// const HeadHeight = 50

export const ContentParent = styled.div`
   max-height: 100%;
   overflow-y: auto;
`;

const contentShow = keyframes`
    0% { opacity: 0; transform: translateY(50px); }
    100% { opacity: 1; transform: translateY(0%); }
`;

export const CardTitle = styled.div`
   padding: 10px 25px;
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs3};
   font-weight: ${(props) => props.theme.fontBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
`

export const WrapperBox = styled.div`
   padding: 5px 25px;
   padding-bottom:20px;
   ${(props) => (props.padding ? `padding:${props.padding};` : ``)};
   box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   // animation: linear ${contentShow};
   // animation-timeline:view();
   // animation-range:entry 0% cover 20%;
   background: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   overflow: hidden;
   margin-bottom:20px;
   margin:${(props) => props.margin ?? `0px`};
   transition:all .3s ease;
   .no_padding{
      padding:10px !important;
   }
   // .center_item{
   //    dispaly:flex
   //    align-items:center;
   //    jsutify-content:center;
   // }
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
   .ant-pagination{
      gap:8px;
   }
   .ant-table-thead {
      .ant-table-cell {
         color: ${(props) => props.theme.lightTextColor};
         background-color: ${(props) => props.theme.boxBackground};
         font-size: 0.9rem;
         text-transform: uppercase;
         font-weight:  ${(props) => props.theme.fontBold};
      }
   }
`;

export const InputStyle = styled.div`
   width: ${(props) => props.width ?? `100%`};
   margin-bottom: ${(props) => (props.onlyinp ? `0px` : `24px`)};
   .label {
      color: ${(props) => props.theme.lightTextColor};
      // font-weight:  ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 2px;
      .req {
         color: red;
      }
   }
   .ant-picker {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      background: ${(props) => props.theme.boxBackground};
      border: 1px solid ${(props) => props.theme.borderColor};
      width: 100%;
      .ant-picker-input {
         padding: 5px 5px;
      }
      svg {
         color: ${(props) => props.theme.mainColor};
      }
   }
   input {
      width: 100%;
      border-radius: ${(props) => props.theme.borderRadius};
      background: ${(props) => props.theme.inputBackground};
      border: 1px solid ${(props) => props.theme.inputBackground};
      &:focus {
         background: none;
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

export const StyledContainer = styled.div`
   padding: 25px;
   max-height: 100%;
   overflow-y: auto;
   .content_wrapper {
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      border-top: 2px solid ${(props) => props.theme.mainColor};
      .title {
         font-size: ${(props) => props.theme.fs3};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         padding: 24px 16px;
      }
      .table_parent {
         table {
            font-size: ${(props) => props.theme.fs2};
            border-collapse: separate;
            table-layout: fixed;
            border-spacing: 0px;
            width: 100%;
            th {
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               text-align: start;
               padding: 1.2rem 0.75rem;
            }
            td {
               padding: 0.75rem;
               // text-overflow: ellipsis;
               // white-space: nowrap;
               // overflow: hidden;
               // max-width:100%;
               // width:100%;
               border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               &:last-child {
                  border-right: none;
               }
               .status {
                  width: fit-content;
                  font-size: 10px;
                  background-color: ${(props) => props.theme.inputBackground};
                  padding: 5px 10px;
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  opacity: 0.8;
                  border-radius: 3px;
                  color: ${(props) => props.theme.lightTextColor};
               }
               .active {
                  background-color: ${(props) => (props.theme.isDark ? props.theme.bgHover : `#c8e8d6`)};
                  color: ${(props) => (props.theme.isDark ? 'limegreen' : props.theme.lightTextColor)};
                  opacity: 1;
               }
            }
            // .first{
            //    display:flex;
            // }
            .with_content {
               overflow:hidden;
               padding: 0rem;
               .withicon {
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  svg {
                     font-size: 20px;
                  }
               }
               .custom_label {
                  display: none;
               }
               .custom_l {
                  position: absolute;
                  z-index: 2;
                  bottom: 0px;
                  right: 1px;
               }
               .custom_richtext {
                  .ck.ck-toolbar {
                     border: none;
                  }
                  .ck,
                  .ck-editor__main > .ck-editor__editable {
                     background: ${(props) => props.theme.boxBackground};
                  }
                  ck,
                  .ck-editor__editable_inline {
                     border: none;
                  }
                  .ck,
                  .ck-icon {
                     font-size: 0.962em;
                  }
                  .ck-blurred {
                     border: none;
                     border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
                  }
                  .ck-focused {
                     border: 1px solid ${(props) => props.theme.mainColor};
                  }
               }
            }
            .withpadding {
               padding: 0.75rem;
            }
            .content_disabled {
               position: relative;
               .disabled {
                  opacity: 0.5;
               }
               .ghost {
                  position: absolute;
                  z-index: 3;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  background-color: ${({ theme }) => (theme.isDark ? `rgba(255,255,255,0.07)` : `rgba(255,255,255,0.5)`)};
               }
            }
         }
      }
   }
   .none-top{
      border-top-left-radius: 0px;
      border-top-right-radius: 0px;
      border-top: none;
   }
   .none-bottom{
      border-bottom-left-radius: 0px;
      border-bottom-right-radius: 0px;
   }
   .header_v2 {
      padding-top: 0px;
   }
`;
