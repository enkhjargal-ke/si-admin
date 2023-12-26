import React from 'react';
import styled from 'styled-components';
import { IoAddOutline } from 'react-icons/io5';

const AddTextButton = ({ padding, text, onClick }) => {
   return (
      <StyledAddBtn padding={padding} onClick={onClick}>
         <IoAddOutline /> {text ?? `Нэмэх`}
      </StyledAddBtn>
   );
};

export default AddTextButton;

const StyledAddBtn = styled.div`
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs2};
   color: ${(props) => props.theme.mainColor};
   // font-weight:${(props) => props.theme.fontSemiBold};
   cursor: pointer;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding: ${props=>props.padding??`8px 0px`};
   // width: 100%;
   &:hover {
      opacity: 0.8;
      background-color: ${(props) => props.theme.bgHover};
   }
   svg {
      font-size: 18px;
   }
`;