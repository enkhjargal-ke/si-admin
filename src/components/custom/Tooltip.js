import React from 'react';
import { AiOutlineQuestionCircle } from 'react-icons/ai';
import Popover from './Popover';
import styled from 'styled-components';

const Tooltip = ({ title, children }) => {
   return (
      <Popover content={title ?? ''}>
         <StyledTooltip>{children ?? <AiOutlineQuestionCircle />}</StyledTooltip>
      </Popover>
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
