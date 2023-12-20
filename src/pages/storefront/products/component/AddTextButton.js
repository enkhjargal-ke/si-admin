import React from 'react';
import styled from 'styled-components';
import { IoAddOutline } from 'react-icons/io5';

const AddTextButton = ({ text, onClick }) => {
   return (
      <StyledAddBtn onClick={onClick}>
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
   cursor: pointer;
   padding: 8px 0px;
   &:hover {
      opacity: 0.8;
   }
   svg {
      font-size: 17px;
   }
`;