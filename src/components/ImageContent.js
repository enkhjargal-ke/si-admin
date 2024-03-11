import styled from 'styled-components';
import React from 'react';

export default function ContentImage({ value }) {
   return (
      <STyledImage className="image">
         <img src={value} alt="image" />
      </STyledImage>
   );
}

const STyledImage = styled.div`
   max-width: 100%;
   height: 300px;
   overflow: hidden;
   border-radius: 50%;
   img {
      width: 100%;
      height: 100%;
      object-fit: cover;
   }
`;
