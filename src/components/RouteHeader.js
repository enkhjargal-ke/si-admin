import React from 'react';
import styled from 'styled-components';
import { SlArrowRight } from 'react-icons/sl';

const RouteHeader = ({ data = [], height, className = '' }) => {
   if (data?.length === 0) {
      return null;
   }

   return (
      <StyledHeader height={height} className={className}>
         {data?.map((item, ind) => {
            return (
               <React.Fragment key={ind}>
                  <span data-state={!!item.isActive} onClick={item?.onClick} className="item">
                     {item?.title}
                  </span>
                  {data.length !== ind + 1 ? (
                     <span className="line">
                        <SlArrowRight />
                     </span>
                  ) : null}
               </React.Fragment>
            );
         })}
      </StyledHeader>
   );
};

export default RouteHeader;

export const StyledHeader = styled.div`
   // padding-top: 24px;
   // padding-bottom: 20px;
   // width:calc(100% + ${(props) => props.theme.routeHeader}px);
   height: ${(props) => props.height ?? `${props.theme.routeHeader}px`};
   display: flex;
   align-items: center;
   gap: 12px;
   color: ${(props) => props.theme.lightTextColor};
   opacity:0.8;
   .item {
      user-select: none;
      cursor: pointer;
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
      &:hover {
         color: ${(props) => props.theme.textColor};
      }
      &[data-state='true'] {
         opacity:1;
         color: ${(props) => props.theme.textColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
   }
   .line {
      display:flex;
      align-items:center;
      svg {
         font-size: 11px;
      }
   }
`;
