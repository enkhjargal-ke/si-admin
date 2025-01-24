import { useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Layer, Rectangle, Sankey, Tooltip } from 'recharts'
import styled from 'styled-components'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
const defaultWidth = 400
const UserFlow = () => {
   const { storeid } = useParams()
   const { dates } = useDateForDashboard()
   //    const [datas, setDatas] = useState([{ nodes: [{ name: 'Visit' }], links: [] }])
   const [datas, setDatas] = useState([])
   const [clickItem, setClickItem] = useState({ index: -1, path: '' })

   const getDefaultReq = (qkey) => {
      return {
         retry: false,
         enabled: !!dates.start && !!dates.end,
         queryKey: [qkey, [storeid, dates.start, dates.end]],
         //  onError: () => {
         //     setDates(getDefault())
         //  },
      }
   }

   const getDefaultBody = (url) => {
      // console.log(clickItem)
      return {
         url: `analytic/${url}`,
         method: 'post',
         successAlert: false,
         mainUrl: window.urls.collector,
         body: {
            start: dates.start,
            end: dates.end,
            ...(clickItem.index !== -1 && { path: clickItem.path }),
            // unit:'monthly',
            // agg_type: agg_type,
         },
      }
   }

   const { data: startFlowData } = useQuery({
      ...getDefaultReq('user-flow-start'),
      queryFn: () => request(getDefaultBody('user-flow-start')),
   })

   const { data: addStepData } = useQuery({
      retry: false,
      enabled: !!dates.start && !!dates.end && clickItem.index !== -1,
      queryKey: ['user-flow-start', [storeid, dates.start, dates.end, clickItem.index, clickItem.path]],
      queryFn: () => request(getDefaultBody('user-flow-add-step')),
   })

   useEffect(() => {
      if (!startFlowData) return
      setDatas([{ ...startFlowData, parentIndex: 0 }])
   }, [startFlowData])

   useEffect(() => {
      if (!addStepData) return
      setDatas([...datas.slice(0, clickItem?.depth), { ...addStepData, parentIndex: clickItem.index }])
   }, [addStepData])

   const renderDatas = () => {
      if (datas.length > 0) {
         let obj = {
            nodes: [{ name: 'View', value: datas[0]?.total ?? 0, count: datas[0]?.total ?? 0 }],
            links: [],
         }
         let count = -1
         datas.forEach((item, index) => {
            item.path.forEach((it) => {
               count++
               obj.nodes.push({ ...it, name: it.path, value: it?.count, index: count + 1 })
               obj.links.push({ source: item.parentIndex, target: count + 1, value: it.count })
               if (index !== datas.length - 1 && count + 1 !== clickItem.index) {
                  // console.log(clickItem.index)
                  obj.links.push({ source: count + 1, target: (index + 1) * item.path.length + 1, value: 0 })
               }
            })
         })
         // Scroll to the bottom of the page

         // window.scrollTo({
         //    right: document.getElementById("sankey-container").scrollWidth,
         //    behavior: 'smooth', // Optional: Add smooth scrolling effect
         // })
         setTimeout(() => {
            document.getElementById('sankey-container').scrollLeft += defaultWidth
         }, '100')
         return obj
      } else {
         return {
            nodes: [{ name: 'View' }],
            links: [],
         }
      }
   }
   // let renderedData = renderDatas(datas)

   return (
      <Container id="sankey-container">
         <Sankey
            width={defaultWidth * (datas.length + 1)}
            height={500}
            nodeWidth={10}
            nodePadding={20}
            linkCurvature={0.5}
            iterations={0}
            link={<Link />}
            data={renderDatas()}
            node={<Node containerWidth={400} />}
            sourceControlX={100}
            sourceX={100}
            onClick={(ev) => {
               setClickItem({
                  index: ev?.payload?.target?.index ?? ev?.payload?.index,
                  path: ev.payload?.path ?? ev.payload?.target?.path,
                  depth: ev?.payload?.target?.depth ?? ev?.payload?.depth,
               })
            }}
            margin={{ right: defaultWidth }}
         >
            <defs>
               <linearGradient id={'linkGradient'}>
                  <stop offset="0%" stopColor="rgba(0, 136, 254, 0.5)" />
                  <stop offset="100%" stopColor="rgba(0, 197, 159, 0.3)" />
               </linearGradient>
            </defs>
            <Tooltip />
         </Sankey>
      </Container>
   )
}

export default UserFlow
const Node = ({ x, y, width = 10, height, index, payload, containerWidth }) => {
   x = isNaN(x) ? 10 : x
   const isOut = x + width + 6 > containerWidth
   return (
      <Layer key={`CustomNode${index}`}>
         <Rectangle x={x} y={y} width={width} height={height} fill="#5192ca" fillOpacity="1" />
         <text textAnchor={isOut ? 'end' : 'start'} x={isOut ? x - 6 : x + width + 6} y={y + height / 2} fontSize="12">
            {payload.name}
         </text>
         <text textAnchor={isOut ? 'end' : 'start'} x={isOut ? x - 6 : x + width + 6} y={y + height / 2 + 13} stroke="#000" fontSize="10" strokeOpacity="0.5">
            {payload.count}
         </text>
      </Layer>
   )
}

const Link = ({ sourceX, targetX, sourceY, targetY, sourceControlX, targetControlX, linkWidth, index }) => {
   const [fill, setFill] = useState('url(#linkGradient)')
   // console.log(targetY)
   return (
      <Layer key={`CustomLink${index}`}>
         <path
            d={`
          M${sourceX},${sourceY + linkWidth / 2}
          C${sourceControlX},${sourceY + linkWidth / 2}
            ${targetControlX},${targetY + linkWidth / 2}
            ${targetX},${targetY + linkWidth / 2}
          L${targetX},${targetY - linkWidth / 2}
          C${targetControlX},${targetY - linkWidth / 2}
            ${sourceControlX},${sourceY - linkWidth / 2}
            ${sourceX},${sourceY - linkWidth / 2}
          Z
        `}
            fill={fill}
            strokeWidth="0"
            onMouseEnter={() => {
               setFill('rgba(0, 136, 254, 0.5)')
            }}
            onMouseLeave={() => {
               setFill('url(#linkGradient)')
            }}
         />
      </Layer>
   )
}

const Container = styled.div`
   width: 100%;
   overflow-x: scroll;
   scroll-behavior: smooth;
`
