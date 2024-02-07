import React from 'react';
import styled from 'styled-components';

const Label = ({  className = '', title, required }) => {
   return (
      <StyledLabel className={className}>
         {title ?? ''} {required ? <span className="red">*</span> : ''}
      </StyledLabel>
   );
};

export default Label;
const StyledLabel = styled.div`
   font-size: ${(props) => props.theme.fs2};
   margin-bottom: 12px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   .red {
      color: ${(props) => props.theme.dangerColor};
   }
`;
