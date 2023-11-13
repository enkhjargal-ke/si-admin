import React from 'react';
import styled, { keyframes } from 'styled-components';

export const placeholder = (length) => {
   let arr = [];
   for (let i = 0; i < length ?? 1; i++) {
      arr.push(i);
   }
   return arr;
};

const Skeleton = ({ range, width, height, styles }) => {
   if (range) {
      return placeholder(range).map((item) => <StyledSkeleton key={item} styles={styles} width={width} height={height} />);
   }
   return <StyledSkeleton styles={styles} width={width} height={height} />;
};

export default Skeleton;

const loading = keyframes`
    to {
      background-position-x: -400%;
    }
`;

const StyledSkeleton = styled.div`
   border-radius: 8px;
   background: ${(props) =>
      props.theme.isDark
         ? `linear-gradient(90deg, rgba(180, 180, 180, 0.06) 25%, rgba(180, 180, 180, 0.15) 37%, rgba(100, 100, 100, 0.06) 63%)`
         : `linear-gradient(90deg, rgba(50, 50, 77, 0.06) 25%, rgba(50, 50, 77, 0.15) 37%, rgba(50, 50, 77, 0.06) 63%)`};
   background-size: 400% 100%;
   animation: 2.5s ${loading} ease-in-out infinite;
   width: ${(props) => props.width ?? `100%`};
   height: ${(props) => props.height ?? `24px`};
   ${props=>props.styles??``}
`;
