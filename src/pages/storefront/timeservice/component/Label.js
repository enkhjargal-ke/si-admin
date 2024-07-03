import React from 'react';
import styled from 'styled-components';

const Label = ({  className = '', title, required, action }) => {
   return (
      <StyledLabel className={className}>
         <span>{title ?? ''} {required ? <span className="red">*</span> : ''}</span>

         <div className='actions'>{action}</div>
      </StyledLabel>
   );
};

export default Label;
const StyledLabel = styled.div`
   font-size: ${(props) => props.theme.fs2};
   padding-bottom: 14px;
   display:flex;
   align-items:center;
   font-weight: ${(props) => props.theme.fontSemiBold};
   .red {
      color: ${(props) => props.theme.dangerColor};
   }
   .actions{
      margin-left:auto;
   }
`;
