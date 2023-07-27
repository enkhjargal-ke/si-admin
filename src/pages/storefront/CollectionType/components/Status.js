import React from 'react';
import { saveType } from 'miscs/enums';
import styled from 'styled-components';

const Status = (item) => {
   return (
      <StyleStatus
         font={item === saveType.published ? `#328048` : `#0c75af`}
         border={item === saveType.published ? `#c6f0c2` : `#b8e1ff`}
         color={item === saveType.published ? `#eafbe8` : `#eaf5ff`}
      >
         {item===saveType.published?`Нээлттэй`:`Хаалттай`}
      </StyleStatus>
   );
};

export default Status;

const StyleStatus = styled.span`
   background-color: ${(props) => props.color};
   padding: 6px 10px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.border};
   color: ${(props) => props.font};
   font-size: 12px;
   font-weight: 500;
`;
