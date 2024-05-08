import React from 'react';
import styled from 'styled-components';
const ColorDescription = ({ item, ...props }) => {
   return (
      <StyledDesc className={`${item?.key} ${props.className}`}>
         <div className="label"></div>
         <div className="value">{item?.value}</div>
      </StyledDesc>
   );
};

export default ColorDescription;
const StyledDesc = styled.div`
   display: flex;
   gap: 5px;
   font-size: 11px;
   font-weight: 500;
   width: 100%;
   background: none;
   align-items: center;
   .label {
      width: 6px;
      height: 6px;
      border-radius: 100%;
      flex-shrink: 0;
   }
   .value {
      flex-basis: 15px;
      display: flex;
      justify-content: center;
   }

   &.blue {
      .value {
         color: #02a0fc;
      }
      .label {
         background: #02a0fc;
      }
   }
   &.green {
      .value {
         color: #34b53a;
      }
      .label {
         background: #34b53a;
      }
   }
   &.yellow {
      .value {
         color: #ffb200;
      }
      .label {
         background: #ffb200;
      }
   }
   &.purple {
      .value {
         color: #4339f2;
      }
      .label {
         background: #4339f2;
      }
   }
`;
