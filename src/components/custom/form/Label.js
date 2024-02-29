import React from 'react';
import styled from 'styled-components';
import { TooltipWithTrigger } from 'components/custom';

const Label = (props) => {
   if (!props.label) return;
   return (
      <StyledLabel htmlFor={props.id} className="label">
         {props.label}
         {props.required ? <span className="req">*</span> : ``}
         {props.tooltip && <TooltipWithTrigger contentstyle={props.tooltipStyle} insideInp content={props.tooltip} className="toooltipv2" />}
      </StyledLabel>
   );
};

export default Label;

const StyledLabel = styled.label`
   font-size: ${(props) => props.theme.fs};
   color: ${(props) => props.theme.lightTextColor};
   margin-bottom: 10px;
   display: flex;
   gap:2px;
   .toooltipv2 {
      margin-left: auto;
   }
   .req {
      color: ${(props) => props.theme.dangerColor};
   }
`;
