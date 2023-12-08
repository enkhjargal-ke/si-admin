import React from 'react';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { IoAddOutline } from 'react-icons/io5';

const EmptyState = ({ icon, title, actionTitle, margin, action, className, padding }) => {
   return (
      <WrapperBox className={className??``} margin={margin}>
         <StyledEmpty padding={padding}>
            {icon}
            {title ? <div className="title">{title}</div> : null}
            <div onClick={action} className="message">
               {actionTitle && <IoAddOutline />}
               {actionTitle}
            </div>
         </StyledEmpty>
      </WrapperBox>
   );
};

export default EmptyState;

const StyledEmpty = styled.div`
   padding: ${props=>props.padding?``:`30px 0px`};
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 18px;
   .title {
      font-size: ${(props) => props.theme.fs5};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .message {
      display: flex;
      align-items: center;
      cursor: pointer;
      color: ${(props) => props.theme.mainColor};
      font-size: ${(props) => props.theme.fs4};
      // font-weight: ${(props) => props.theme.fontSemiBold};
      gap: 10px;
      &:hover {
         opacity: 0.8;
      }
      svg {
         font-size: 20px;
      }
   }
`;
