import React, { memo } from 'react';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';

const StatusList = () => { // localpaths, publicpaths 
   // const onDragStart = (event, nodeType) => {
   //    // console.log(nodeType, "nodeType") // end utaguudaa nemj yvuuli
   //    event.dataTransfer.setData('application/reactflow', nodeType);
   //    event.dataTransfer.effectAllowed = 'move';
   // };

   return (
      <StyledStatus>
         {/* {localpaths?.map((item, index) => {
            return (
               <div key={index} onDragStart={(event) => onDragStart(event, item.status_key)} draggable className="list_item">
                  {item.status_name}
               </div>
            );
         })}

         <div className="space">nemelt</div>

         {publicpaths?.map((item, index) => {
               return (
                  <div key={index} onDragStart={(event) => onDragStart(event, item.status_key)} draggable className="list_item">
                     {item.status_name}
                  </div>
               );
            })} */}

         {/* <h1 onDragStart={(event) => onDragStart(event, 'default2')} draggable>status list</h1> */}
      </StyledStatus>
   );
};

export default memo(StatusList);

const StyledStatus = styled(WrapperBox)`
   padding:0px;
`;
