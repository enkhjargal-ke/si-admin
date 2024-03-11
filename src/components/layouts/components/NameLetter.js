import React from 'react';
import styled from 'styled-components';

const NameLetter = ({ data, sm }) => {
   return (
      <NameLetterStyle sm={sm ? sm?.toString() : ``} className="profile">
         <div className="letter">{data?.firstName?.slice(0, 1)?.toUpperCase()}</div>
      </NameLetterStyle>
   );
};
export default NameLetter;

const NameLetterStyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   .letter {
      background-color: ${(props) => props.theme.mainColor};
      width: ${(props) => (props.sm ? `29px` : `38px`)};
      height: ${(props) => (props.sm ? `29px` : `38px`)};
      font-size: ${(props) => (props.sm ? `14px` : `18px`)};
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: white;
      // font-weight: ${(props) => props.theme.fontSemiBold};
   }
`;
