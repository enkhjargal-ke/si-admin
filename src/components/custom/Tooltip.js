import React from 'react';
import { AiOutlineQuestionCircle } from 'react-icons/ai';
import PopoverComponent from './Popover';
import styled from 'styled-components';

const Tooltip = ({ title, children }) => {
   return (
      <PopoverComponent content={title ?? ''}>
         <StyledTooltip>{children ?? <AiOutlineQuestionCircle />}</StyledTooltip>
      </PopoverComponent>
   );
};

export default Tooltip;

const StyledTooltip = styled.div`
   position: relative;
   cursor:pointer;
   svg {
      font-size: 17px;
      color: ${(props) => props.theme.lightTextColor};
   }
`;
