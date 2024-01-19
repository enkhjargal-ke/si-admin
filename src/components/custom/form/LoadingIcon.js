import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Loading } from '../assets/svgs';

const LoadingIcon = () => {
   return (
      <StyledLoading>
         <Loading />
      </StyledLoading>
   );
};

export default LoadingIcon;

export const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const StyledLoading = styled.div`
   display: flex;
   height: 100%;
   width: 100%;
   position: relative;
   svg {
      position: absolute;
      top: -3px;
      left: -3px;
      font-size: 22px;
      width:28px;
      height:28px;
      animation: ${rotate} 0.7s linear infinite;
      fill: ${(props) => props.theme.mainColor} !important;
   }
`;
