import React from 'react';
import { saveTypeAsset, booleanType } from 'utils/config/enums';
import styled from 'styled-components';

const rtype = {
   boolean:booleanType,
   status:saveTypeAsset
}

const Status = ({ status, className, rendertype}) => {
   if(rendertype === "boolean"){
      status = status??false
   }
   // if(!status) return
   return (
      <StyleStatus
         font={rtype[rendertype][status].fontColor}
         border={rtype[rendertype][status].border}
         color={rtype[rendertype][status].color}
         className={className}
      >
         {rtype[rendertype][status].statusText}
      </StyleStatus>
   );
};

export default Status;

export const StyleStatus = styled.span`
   background-color: ${(props) => props.theme.status==="dark"?"#181826":props.color};
   padding: 5px 8px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.border};
   color: ${(props) => props.font};
   font-size: 10px;
   font-weight:  ${props=>props.theme.fontSemiBold};
`;