import styled from "styled-components";

export const StyledTrigger = styled.button`
   width: 100%;
   background-color: ${(props) => props.theme.boxBackground};
   border: 1px solid ${(props) => (props.withError ? props.theme.dangerColor : props.theme.borderColor)};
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
      color: ${(props) => (props.withError ? props.theme.dangerColor : props.theme.textColor)};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .holder {
      color: ${(props) => (props.withError ? props.theme.dangerColor : props.theme.lightTextColor)};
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
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            background-color: ${(props) => props.theme.bgHover};
            display: grid;
            place-items: center;
            svg {
               font-size: 20px;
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