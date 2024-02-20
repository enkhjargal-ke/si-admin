import React, { memo } from 'react';
import { Position } from 'reactflow';
import styled from 'styled-components';
import CustomHandle from './CustomHandle';

const Node = styled.div`
   padding: 8px 12px;
   border-radius: 5px;
   background: ${(props) => props.theme.nodeBg};
   color: ${(props) => props.theme.nodeColor};
   border: 1px solid ${(props) => (props.selected ? props.theme.primary : props.theme.nodeBorder)};
   width: 190px;
   font-weight: ${(props) => props.theme.fontSemiBold};
   text-align: center;
   .react-flow__handle {
      background: ${(props) => props.theme.lightTextColor};
      width: 10px;
      height: 10px;
      border-radius: 4px;
   }
`;

const CustomNode = memo(({ data, selected }) => {
   return (
      <Node selected={selected}>
         {data.edgeType !== 'onlyBottom' && (
            <CustomHandle
              //  type={data.type}
               type="target"
              //  id={`${data.type}-top`}
               position={Position.Top}
               isConnectable={data.edgeType === 'both' ? 2 : 1}
            />
         )}
         <div className="node_label one_line">{data.label}</div>
         {data.edgeType !== 'onlyTop' && (
            <CustomHandle
               type="source"
              //  id={`${data.type}-bottom`}
               position={Position.Bottom}
               isConnectable={data.edgeType === 'both' ? 2 : 1}
            />
         )}
         {/* <Handle type="source" position={Position.Right} /> */}
      </Node>
   );
});

CustomNode.displayName = 'CustomNode';
export default CustomNode;
