import React, { useRef, useCallback, useEffect } from 'react';
import ReactFlow, {
   Controls,
   Background,
   useNodesState,
   useEdgesState,
   // addEdge,
   ConnectionMode,
   // getOutgoers,
   // getIncomers,
   // getConnectedEdges,
   applyNodeChanges,
   useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import styled from 'styled-components';
import CustomNode from './CustomNode';
import { useMutation, useQuery } from '@tanstack/react-query';
import request from 'utils/request';
// import StatusList from './StatusLists';
// import CustomEdge from './CustomEdge';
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

function ActionIndex({ combination }) {
   const { setViewport } = useReactFlow();
   const FlowRef = useRef(null);
   // const edgeUpdateSuccessful = useRef(true);
   const [nodes, setNodes] = useNodesState([]); // setNodes
   const [edges, setEdges, onEdgesChange] = useEdgesState([]); // onEdgesChange
   // const [reactFlowInstance, setReactFlowInstance] = useState(null);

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
   }, [combination]);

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

   // const onDrop = useCallback(
   //    (event) => {
   //       event.preventDefault();
   //       const type = event.dataTransfer.getData('application/reactflow');

   //       // check if the dropped element is valid
   //       if (typeof type === 'undefined' || !type) {
   //          return;
   //       }

   //       // reactFlowInstance.project was renamed to reactFlowInstance.screenToFlowPosition
   //       // and you don't need to subtract the reactFlowBounds.left/top anymore
   //       // details: https://reactflow.dev/whats-new/2023-11-10

   //       const position = reactFlowInstance.screenToFlowPosition({
   //          x: event.clientX,
   //          y: event.clientY,
   //       });
   //       const newNode = {
   //          id: getId(),
   //          type,
   //          position,
   //          data: { label: `${type} node` },
   //       };

   //       setNodes((nds) => nds.concat(newNode));
   //    },
   //    [reactFlowInstance]
   // );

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

   const { refetch } = useQuery({
      queryKey: ['local-status-path'],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'local-status-path' }),
      onSuccess: (resdata) => {
         setEdges(resdata.map((item) => ({ id: item.id, source: item.from_status_key, target: item.to_status_key, animated: true })));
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
      onSuccess: () => refetch(),
   });

   const onConnect = useCallback(
      (params) => {
         mutate({
            method: 'post',
            data: {
               from_status_key: params.source,
               to_status_key: params.target,
               note: 'note1',
               permitted_roles: ['1c222b80-a0dd-4194-a0d3-2d1b37e02371'],
            },
         });
         // setEdges((eds) =>
         //    addEdge(
         //       params,
         //       eds.map((item) => ({ ...item, animated: true }))
         //    )
         // );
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
         {/* <h1 onClick={()=>setNodes(prev=>[...prev,  { id: '4', position: { x: 0, y: 300 }, data: { label: '101010s' } },])}>add</h1> */}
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
            panOnScrollMode="vertical"
            panOnDrag={false}
            onMove={(_, data) => {
               if (data.x !== 0 || data.y !== 0) {
                  setViewport({ x: 0, y: 0, zoom: 1 });
               }
            }}
            //use when edges change
            onConnect={onConnect}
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
            // onInit={setReactFlowInstance}
            // onDrop={onDrop}
            // onDragOver={onDragOver}
            attributionPosition="bottom-left"
         >
            <ControlsStyled
               showZoom={false}
               showFitView={false}
               position="bottom-right"
               // onInteractiveChange={(event) => {
               //    console.log(event, 'event ----------->');
               // }}
            />
            <Background
               // variant='cross'
               variant="lines"
            />
         </ReactFlowStyled>
      </StyledStatusPath>
   );
}

export default ActionIndex;

const StyledStatusPath = styled.div`
   .react-flow__edge{
      .react-flow__edge-path{
         stroke:${(props) => props.theme.mainColor} !important;
         stroke-width: 2 !important;
      }
   }
   .selected{
      .react-flow__edge-path{
         stroke:${(props) => props.theme.lightTextColor} !important;
         opacity:0.7;
      }
   }
`;

const ReactFlowStyled = styled(ReactFlow)`
   background-color: ${(props) => props.theme.boxBackground};
`;

const ControlsStyled = styled(Controls)`
   box-shadow: none;
   button {
      background-color: ${(props) => props.theme.controlsBg};
      color: ${(props) => props.theme.controlsColor};
      border: 1px solid ${(props) => props.theme.controlsBorder};
      // margin-bottom: 10px;
      height: 25px;
      width: 25px;
      svg {
         max-width: 16px;
         max-height: 16px;
      }
      &:hover {
         background-color: ${(props) => props.theme.controlsBgHover};
      }

      path {
         fill: currentColor;
      }
   }
`;
