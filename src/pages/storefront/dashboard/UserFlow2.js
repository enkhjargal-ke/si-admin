import React from 'react'
import { Sankey } from 'recharts'

const CustomSankey = () => {
   const data = {
      nodes: [
         { name: 'Interaction 1' },
         { name: 'Interaction 2' },
         { name: 'Interaction 2.2' },
         { name: 'Interaction 3' },
         { name: 'Interaction 4' },
      ],
      links: [
         { source: 0, target: 1, value: 3796 },
         { source: 0, target: 2, value: 700 },
         { source: 1, target: 3, value: 2489 },
         { source: 2, target: 3, value: 0 },
         // { source: 1, target: 4, value: 700 },
      ],
   }

   // Define custom depths for each node (manually set based on your requirement)
   const customDepths = [0, 1, 2, 3] // Depth for each node

   return (
      <Sankey
         width={800}
         height={400}
         data={data}
         iterations={0}
         node={(props) => {
            const { x, y, width, height, payload } = props
            console.log(props)

            // Calculate the custom x-position based on the custom depth
            const customX = 50 + customDepths[payload.depth1] * 200 // Adjust scaling (150px between depths)
            const customY = 50 + customDepths[payload.depth1] // Adjust scaling (150px between depths)
            return (
               <g>
                  {/* Render Node Rectangle */}
                  <rect x={x} y={y} width={width} height={height} fill="#007bff" stroke="#000" />
                  {/* Add Node Label */}
                  <text x={x + width / 2} y={y + height / 2} textAnchor="middle" fill="#000">
                     {payload.name}
                  </text>
               </g>
            )
         }}
         // link={(linkProps) => {
         //    const { sourceX, sourceY, targetX, targetY, payload, value } = linkProps
         //    console.log(payload)

         //    return (
         //       <path
         //          d={`M${sourceX},${sourceY} C${(sourceX + targetX) / 2},${sourceY} ${(sourceX + targetX) / 2},${targetY} ${targetX},${targetY}`}
         //          fill="none"
         //          stroke="blue"
         //          strokeWidth={Math.sqrt(value)} // Dynamic link width based on value
         //          opacity={0.5}
         //       />
         //    )
         // }}
      />
   )
}

export default CustomSankey
