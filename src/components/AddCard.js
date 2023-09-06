import React from 'react';
import styled from 'styled-components';
import { VscAdd } from 'react-icons/vsc';

const AddCard = ({ action, loading, text, width, height }) => {
   return (
      <StyledAddCard width={width} height={height} onClick={action}>
         {loading ? (
            ``
         ) : (
            <>
               <VscAdd />
               <span className="text">{text ?? `Шинээр үүсгэх`}</span>
            </>
         )}
      </StyledAddCard>
   );
};

export default AddCard;

const StyledAddCard = styled.div`
   border-radius: ${(props) => props.theme.borderRadius};
   border: 1px solid ${(props) => props.theme.mainColor};
   background-color: ${(props) => props.theme.boxBackground};
   width: ${(props) => props.width ?? `100%`};
   height: ${(props) => props.height ?? `100%`};
   display: flex;
   gap: 8px;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   cursor:pointer;
   transition:all 0.2s ease;
   color: ${(props) => props.theme.textColor};
   svg {
      font-size: 24px;
      color: ${(props) => props.theme.mainColor};
   }
   .text {
      font-size: 14px;
      color: ${(props) => props.theme.mainColor};
   }
   &:hover {
      transform: scale(1.01);
      box-shadow: 0px 0px 20px -13px black;
   }
`;
