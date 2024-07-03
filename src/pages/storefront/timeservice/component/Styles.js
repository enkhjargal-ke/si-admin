import styled from "styled-components";

export const StyledTrigger = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => (props.witherror ? props.theme.dangerColor : props.theme.borderColor)};
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   padding: 10px 14px;
   .svgs {
      display: flex;
      svg {
         font-size: 17px;
      }
   }
   svg {
      color: ${(props) => props.theme.mainColor};
      font-size: 9px;
   }
   .text {
      margin-right: auto;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => (props.witherror ? props.theme.dangerColor : props.theme.textColor)};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .holder {
      color: ${(props) => (props.witherror ? props.theme.dangerColor : props.theme.lightTextColor)};
      opacity: 0.7;
   }
`;

export const StyledSelect = styled.div`
   width: ${(props) => props.width}px;
   max-height: 300px;
   overflow-y: auto;
   .header_route {
      padding: 15px 25px;
      background-color: ${(props) => props.theme.inputBackground};
      font-weight: ${(props) => props.theme.fontBold};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      position: sticky;
      top: 0;
      z-index: 2;
   }
   .items {
      padding: 12px 0px;
      .item_parent {
         display: grid;
         grid-template-columns: 1fr 30px;
         align-items: center;
         gap: 20px;
         padding: 0px 15px;
         .item_cat {
            width: 100%;
            font-size: ${(props) => props.theme.fs2};
            padding: 12px;
            margin: 4px 0px;
            cursor: pointer;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            color: ${(props) => props.theme.lightTextColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
            &:hover {
               background-color: ${(props) => props.theme.bgHover};
               color: ${(props) => props.theme.textColor};
            }
         }
         .active_item {
            background-color: ${(props) => props.theme.lightMainColor};
            color: ${(props) => props.theme.textColor};
            &:hover {
               background-color: ${(props) => props.theme.lightMainColor};
            }
         }
         .arrow {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            background-color: ${(props) => props.theme.bgHover};
            display: grid;
            place-items: center;
            position:relative;
            .count{
               position:absolute;
               z-index:1;
               bottom:0px;
               right:-6px;
               background-color: ${(props) => props.theme.bgHover};
               width:18px;
               height:18px;
               display:grid;
               place-items:center;
               border-radius:50%;
               font-size:11px;
               font-weight: ${(props) => props.theme.fontSemiBold};
               color: ${(props) => props.theme.lightTextColor};
            }
            svg {
               font-size: 18px;
               color: ${(props) => props.theme.lightTextColor};
            }
            &:hover {
               background-color: ${(props) => props.theme.inputBackground};
               svg {
                  color: ${(props) => props.theme.mainColor};
               }
            }
         }
      }
   }
`;

export const StyledAction = styled.div`
   .actions {
      position: relative;
      overflow: hidden;
      border-radius: 500px;
      width: 25px;
      height: 25px;
      padding: 0px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.boxBackground};
      color: ${(props) => props.theme.mainColor};
      svg {
         font-size: 16px;
      }
      &:hover {
         opacity: 0.8;
      }
   }
   .v2 {
      background-color: ${(props) => props.theme.lightMainColor};
      &:disabled {
         cursor: not-allowed;
         background-color: ${(props) => props.theme.inputBackground};
         color: ${(props) => props.theme.lightTextColor};
      }
   }
`;