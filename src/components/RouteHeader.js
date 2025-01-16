import React from 'react'
import styled from 'styled-components'
import { SlArrowRight } from 'react-icons/sl'

const RouteHeader = ({ data = [], height, className = '', rightAction }) => {
   if (data?.length === 0) {
      return null
   }

   return (
      <StyledHeader height={height} className={className}>
         <div className="route_header_item">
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
               )
            })}
         </div>
         {rightAction ? <div className="action">{rightAction}</div> : <div />}
      </StyledHeader>
   )
}

export default RouteHeader

export const StyledHeader = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
   justify-content: space-between;
   .action {
      display: flex;
      align-items: center;
      gap: 12px;
   }
   .route_header_item {
      height: ${(props) => props.height ?? `${props.theme.routeHeader}px`};
      display: flex;
      align-items: center;
      justify-content: start;
      gap: 12px;
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
      .item {
         user-select: none;
         cursor: pointer;
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         &:hover {
            color: ${(props) => props.theme.textColor};
         }
         &[data-state='true'] {
            opacity: 1;
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontBold};
         }
      }
      .line {
         display: flex;
         align-items: center;
         svg {
            font-size: 11px;
         }
      }
   }
`
