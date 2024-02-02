import { Button } from 'components/custom';
import React, { useEffect, useState } from 'react';
import { styled } from 'styled-components';

const CollapseBox = ({ title, text, isCollapsed, isError, children, clearErrors, padding }) => {
   const [collapsed, setCollapsed] = useState(isCollapsed ?? false);
   useEffect(() => {
      if (isError) setCollapsed(isError);
   }, [isError]);
   return (
      <CollapseContainer>
         <div className="header">
            <div className="header-left">
               {title && <span className="title">{title}</span>}
               {!collapsed && text && <span className="text">{text}</span>}
            </div>
            <Button className="collapse-button" onClick={() => (setCollapsed((prev) => !prev), clearErrors?.())}>
               <span>
                  {!collapsed && (
                     <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.14644661,10.1464466 C8.34170876,9.95118446 8.65829124,9.95118446 8.85355339,10.1464466 L12.4989857,13.7981758 L16.1502401,10.1464466 C16.3455022,9.95118446 16.6620847,9.95118446 16.8573469,10.1464466 C17.052609,10.3417088 17.052609,10.6582912 16.8573469,10.8535534 L12.4989857,15.2123894 L8.14644661,10.8535534 C7.95118446,10.6582912 7.95118446,10.3417088 8.14644661,10.1464466 Z"></path>
                     </svg>
                  )}
                  {collapsed && (
                     <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8.14644661,14.858836 C7.95118446,14.6635739 7.95118446,14.3469914 8.14644661,14.1517292 L12.4989857,9.79289322 L16.8573469,14.1517292 C17.052609,14.3469914 17.052609,14.6635739 16.8573469,14.858836 C16.6620847,15.0540981 16.3455022,15.0540981 16.1502401,14.858836 L12.4989857,11.2071068 L8.85355339,14.858836 C8.65829124,15.0540981 8.34170876,15.0540981 8.14644661,14.858836 Z"></path>
                     </svg>
                  )}
               </span>
            </Button>
         </div>
         <Parent className="body" height={`${collapsed ? '100%' : '0px'}`}>
            <div className="collapse-hr" />
            {children}
         </Parent>
      </CollapseContainer>
   );
};

export default CollapseBox;
const CollapseContainer = styled.div`
   background: #fff;
   border-radius: 8px;
   .header {
      display: flex;
      padding: 24px 24px;
      justify-content: space-between;
      align-items: center;
      .header-left {
         display: flex;
         flex-direction: column;
         gap: 10px;
         .title {
            font-size: ${(props) => props.theme.fs3};
            font-weight: 600;
         }
      }
      .collapse-button {
         background: #fff;
         border: solid 1px #daeffe;
         color: #3899ec;
         padding: 0;
         border-radius: 100%;
         span {
            align-items: center;
            display: flex;
            height: 100%;
            justify-content: center;
            line-height: 0;
            width: 100%;
            svg {
               fill: #0f62e6;
               width: 30px;
               height: 30px;
            }
         }
         &:hover {
            background: #308ddd;
            color: #fff;
            svg {
               fill: #fff;
               width: 30px;
               height: 30px;
            }
         }
      }
   }
   .body {
   }
   .collapse-hr {
      background-color: #dfe5f4;
      max-height: 1px;
      width: 100%;
      height: 1px;
      padding: 0;
      margin: 0;
   }
`;
const Parent = styled.div`
   transition: linear 0.5s;
   height: ${(props) => props.height ?? '100%'};
   overflow: hidden;
   padding: ${(props) => props.padding ?? '0px'};
`;

//    ${(props) =>
//       props.collapsed !== 'true'
//          ? `
//    height:0;
//    overflow: hidden;
// `
//          : `
//    height:${props.height ?? '100%'};
//    overflow: unset;
//    padding: ${props.padding ?? '0px'}
//          `}
