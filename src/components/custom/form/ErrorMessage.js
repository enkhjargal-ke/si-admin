import React from 'react';
import styled from 'styled-components';

const ErrorMessage = ({ error }) => {
   if (!error) return;
   return <StyledErrorMessage>{error?.message}</StyledErrorMessage>;
};

export default ErrorMessage;

const StyledErrorMessage = styled.div`
   position: absolute;
   top: 110%;
   right: 0;
   font-size: 11px;
   color: ${(props) => props.theme.dangerColor};
   text-align: right;
`;
