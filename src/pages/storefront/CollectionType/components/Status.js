import React from 'react';
import { saveTypeAsset } from 'miscs/enums';
import styled from 'styled-components';

const Status = ({ status, className}) => {
   if(!status) return
   return (
      <StyleStatus
         font={saveTypeAsset[status].fontColor}
         border={saveTypeAsset[status].border}
         color={saveTypeAsset[status].color}
         className={className}
      >
         {saveTypeAsset[status].statusText}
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
