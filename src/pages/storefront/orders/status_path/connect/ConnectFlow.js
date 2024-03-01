import React, { useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, useNodesState, useEdgesState, ConnectionMode, applyNodeChanges } from 'reactflow'; // setViewport
import 'reactflow/dist/style.css';
import styled from 'styled-components';
import CustomNode from '../statusUtils/CustomNode';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { useAuth } from 'utils/hooks/useZustand';
// import { Editor } from 'novel-lightweight'; / daraa sudlaj nemj oruul

// const initialNodes = [
//    { id: '1', position: { x: 0, y: 0 }, data: { label: '1' }, type: 'custom' },
//    { id: '2', position: { x: 0, y: 100 }, data: { label: '2', fixedY: 100 } },
//    { id: '3', position: { x: 0, y: 200 }, data: { label: '3' } },
// ];

// const initialEdges = [{ id: '1-2', source: '1', target: '2', animated: true }];

const nodeTypes = {
   custom: CustomNode,
};

// let id = 0;
// const getId = () => `dndnode_${id++}`;

function ConnectFlow({ combination }) {
   const { user } = useAuth();
   // const { setViewport } = useReactFlow();
   const FlowRef = useRef(null);
   const [nodes, setNodes] = useNodesState([]); // setNodes
   const [edges, setEdges, onEdgesChange] = useEdgesState([]); // onEdgesChange

   useEffect(() => {
      const grouped = Object.groupBy(combination, (item) => item.status_level);

      const temp = [];
      Object.keys(grouped ?? {})?.forEach((item) => {
         const brandnew = grouped[item]?.map((element, index) => {
            let positionX = 0;
            if (grouped[item].length === 1) {
               positionX = (FlowRef.current.offsetWidth - 190) / 2;
            } else {
               let totalwidth = (index + 1) * 30 + 190 * (index + 1);
               positionX = totalwidth - (190 + 30) + (FlowRef.current.offsetWidth - (190 + 30) * grouped[item].length + 30) / 2;
            }

            const positionY = +item === 0 ? 9 * 84 - 60 : +item * 84 - 60;

            return {
               id: element.status_key,
               position: { x: positionX, y: positionY },
               data: {
                  label: element.status_name,
                  edgeType: item === '0' ? 'onlyTop' : item === '1' ? 'onlyBottom' : 'both',
               },
               type: 'custom',
               deletable: false,
               // draggable:false,
            };
         });
         temp.push(...brandnew);
      });

      setNodes(temp);
   }, [combination, FlowRef.current]);

   // const onNodesDelete = useCallback(
   //    (deleted) => {
   //       setEdges(
   //          deleted.reduce((acc, node) => {
   //             const incomers = getIncomers(node, nodes, edges);
   //             const outgoers = getOutgoers(node, nodes, edges);
   //             const connectedEdges = getConnectedEdges([node], edges);

   //             const remainingEdges = acc.filter((edge) => !connectedEdges.includes(edge));

   //             const createdEdges = incomers.flatMap(({ id: source }) =>
   //                outgoers.map(({ id: target }) => ({ id: `${source}->${target}`, source, target }))
   //             );

   //             return [...remainingEdges, ...createdEdges];
   //          }, edges)
   //       );
   //    },
   //    [nodes, edges]
   // );

   // const onDragOver = useCallback((event) => {
   //    event.preventDefault();
   //    event.dataTransfer.dropEffect = 'move';
   // }, []);

   const onNodesChange = useCallback((changes) => {
      setNodes((nds) => {
         const parsedChanges = changes.map((change) => {
            if (change.type === 'position' && change.position && change.positionAbsolute) {
               const foundNode = nds.find((node) => change.id === node.id);
               //zowhon 1 chigleld drag hiihiig husvel
               // https://codesandbox.io/p/sandbox/peaceful-darkness-t9351t?file=%2Fsrc%2FFlow.tsx

               if (change.positionAbsolute.y < 0) {
                  change.position = { x: change.position.x, y: 0 };
                  change.positionAbsolute = {
                     x: change.positionAbsolute.x,
                     y: 0,
                  };
               }

               if (change.positionAbsolute.x < 0) {
                  change.position = { y: change.position.y, x: 0 };
                  change.positionAbsolute = {
                     y: change.positionAbsolute.y,
                     x: 0,
                  };
               }
               if (change.positionAbsolute.x > FlowRef.current?.offsetWidth - foundNode.width) {
                  change.position = { y: change.position.y, x: FlowRef.current?.offsetWidth - foundNode.width };
                  change.positionAbsolute = {
                     y: change.positionAbsolute.y,
                     x: FlowRef.current?.offsetWidth - foundNode.width,
                  };
               }

               if (change.positionAbsolute.y > FlowRef.current?.offsetHeight - foundNode.height) {
                  change.position = { x: change.position.x, y: FlowRef.current?.offsetHeight - foundNode.height };
                  change.positionAbsolute = {
                     x: change.positionAbsolute.x,
                     y: FlowRef.current?.offsetHeight - foundNode.height,
                  };
               }
            }

            return change;
         });

         return applyNodeChanges(parsedChanges, nds);
      });
   }, []);

   useQuery({
      queryKey: [qKey.localStatusPath, 'list'],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'local-status-path' }),
      onSuccess: (resdata) => {
         setEdges(resdata.map((item) => ({ source: item.from_status_key, target: item.to_status_key, ...item, animated: true })));
      },
   });

   const { mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: body.method,
            url: `local-status-path${body.method !== 'post' ? `/${body.data.id}` : ``}`,
            body: body.data,
         }),
      onSuccess: (resdata, request) => {
         useReFetch(qKey.localStatusPath, 'list');
         if (request.method === 'post') {
            useReFetch(qKey.orderstatus);
            setEdges((prev) => [...prev, { source: resdata.from_status_key, target: resdata.to_status_key, ...resdata, animated: true }]);
            return;
         }
         if (request.method === 'delete') {
            setEdges((prev) => prev.filter((item) => item.id !== request.data.id));
            return;
         }
      },
   });

   const onConnect = useCallback(
      (params) => {
         mutate({
            method: 'post',
            data: {
               from_status_key: params.source,
               to_status_key: params.target,
               note: 'note1',
               // permitted_roles: ['1c222b80-a0dd-4194-a0d3-2d1b37e02371'],
               permitted_roles: user?.roles?.map((item) => item.id) ?? [],
            },
         });
      },
      [setEdges]
   );

   const onEdgesDelete = (edges) => {
      edges?.forEach((item) => {
         mutate({
            method: 'delete',
            data: item,
         });
      });
   };

   const onEdgeUpdate = useCallback((oldEdge, newConnection) => {
      mutate(
         {
            method: 'delete',
            data: { id: oldEdge.id },
         },
         {
            onSuccess: () => {
               mutate({
                  method: 'post',
                  data: {
                     from_status_key: newConnection.source,
                     to_status_key: newConnection.target,
                     note: 'note1',
                     permitted_roles: ['1c222b80-a0dd-4194-a0d3-2d1b37e02371'],
                  },
               });
            },
         }
      );

      // // end holboltiin req yvana
      // edgeUpdateSuccessful.current = true;
      // setEdges((els) => updateEdge(oldEdge, newConnection, els));
   }, []);

   return (
      <StyledStatusPath>
         <ReactFlowStyled
            nodes={nodes}
            ref={FlowRef}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            // onNodesDelete={onNodesDelete}
            nodeTypes={nodeTypes}
            autoPanOnNodeDrag={false}
            selectionOnDrag={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            zoomOnScroll={false}
            zoomOnPinch={false}
            panOnScroll={false}
            nodesFocusable={false}
            edgesFocusable={false}
            panOnDrag={false}
            // panOnScrollMode="vertical"
            // onMove={(_, data) => {
            //    if (data.x !== 0 || data.y !== 0) {
            //       setViewport({ x: 0, y: 0, zoom: 1 });
            //    }
            // }}
            //use when edges change
            onConnect={onConnect}
            onlyRenderVisibleElements={true}
            // isValidConnection={isValidConnection}
            onEdgesDelete={onEdgesDelete}
            onEdgeUpdate={onEdgeUpdate}
            // fitView
            // style={{width: '1600px', height: '800px', border: '5px solid #000', left: '50px'}}
            connectionMode={ConnectionMode.Strict}
            fitViewOptions={{
               minZoom: 1,
               maxZoom: 1,
            }}
            fitView={true}
            // onInit={setReactFlowInstance}
            // onDrop={onDrop}
            // onDragOver={onDragOver}
            attributionPosition="bottom-left"
         >
            <ControlsStyled position="top-left" />
            <Background
               // variant='cross'
               // variant="lines"
               // color="red"
               // gap={100}
            />
         </ReactFlowStyled>
      </StyledStatusPath>
   );
}

export default ConnectFlow;

const StyledStatusPath = styled.div`
   width: 100%;
   height: 100%;
   
   .react-flow {
      border-radius: ${(props) => props.theme.halfBorderRadius};
   }
   .react-flow__edge {
      .react-flow__edge-path {
         stroke: ${(props) => props.theme.mainColor} !important;
         stroke-width: 2 !important;
      }
   }
   .selected {
      .react-flow__edge-path {
         stroke: ${(props) => props.theme.lightTextColor} !important;
         opacity: 0.7;
      }
   }
`;

const ReactFlowStyled = styled(ReactFlow)`
   background-color: ${(props) => props.theme.boxBackground};
   .react-flow__controls {
      box-shadow:none;
  }
`;

const ControlsStyled = styled(Controls)`
   box-shadow: none;
   button {
      background-color: ${(props) => props.theme.controlsBg};
      color: ${(props) => props.theme.controlsColor};
      border: 1px solid ${(props) => props.theme.controlsBorder};
      margin-bottom: 10px;
      height: 18px;
      width: 18px;
      svg {
         max-width: 12px;
         max-height: 12px;
      }
      &:hover {
         background-color: ${(props) => props.theme.controlsBgHover};
      }

      path {
         fill: currentColor;
      }
   }
`;
