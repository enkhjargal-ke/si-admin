import React from 'react';
import styled from 'styled-components';

const UseVersions = () => {
   return <StyledUseVersion>1.6</StyledUseVersion>;
};

export default UseVersions;

const StyledUseVersion = styled.div`
   position: absolute;
   top: -2px;
   right: -29px;
   font-weight: 700;
   color: ${(props) => props.theme.lightTextColor};
   z-index: 2;
   width:30px;
   height: 18px;
   font-size: 10px;
   letter-spacing: 0.4px;
`;
