import { useQuery } from '@tanstack/react-query'
import Header from 'components/layouts/Header'
import DahsboardHeader from 'pages/storefront/dashboard/DahsboardHeader'
import DashboardStats from 'pages/storefront/dashboard/DashboardStats'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Layer, Rectangle, Sankey, Tooltip } from 'recharts'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
const defaultWidth = 400
const index = (props) => {
   const { storeid } = useParams()
   const { dates } = useDateForDashboard()
   const [datas, setDatas] = useState([])
   const [clickItem, setClickItem] = useState({ index: -1, path: '', prev_path: [] })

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
      return {
         url: `analytic/${url}`,
         method: 'post',
         successAlert: false,
         mainUrl: window.urls.collector,
         body: {
            start: dates.start,
            end: dates.end,
            ...(clickItem.index !== -1 && { path: clickItem.path, prev_path: clickItem.prev_path.join('') }),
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
      if (!startFlowData || startFlowData?.path?.length === 0) return
      setDatas([{ ...startFlowData, parentIndex: 0 }])
   }, [startFlowData])

   useEffect(() => {
      if (!addStepData || addStepData?.path?.length === 0) return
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
               if (index !== datas.length - 1) {
                  obj.links.push({ source: count + 1, target: (index + 1) * item.path.length + 1, value: 0 })
               }
            })
         })

         setTimeout(() => {
            if (document.getElementById('sankey-container')) {
               document.getElementById('sankey-container').scrollLeft += defaultWidth
            }
         }, '100')
         return obj
      } else {
         return {
            nodes: [{ name: 'View' }],
            links: [],
         }
      }
   }

   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <div id="sankey-container">
            <Sankey
               className="sankey"
               width={defaultWidth * (datas.length + 1)}
               height={550}
               nodeWidth={10}
               nodePadding={20}
               linkCurvature={0.5}
               iterations={0}
               link={<Link />}
               data={renderDatas()}
               node={<Node containerWidth={400} />}
               onClick={(ev) => {
                  const depth = ev?.payload?.target?.depth ?? ev.payload?.depth
                  const path = ev.payload?.path ?? ev.payload?.target?.path
                  setClickItem({
                     index: ev?.payload?.target?.index ?? ev?.payload?.index,
                     path,
                     depth,
                     prev_path: [...clickItem.prev_path.slice(0, depth - 1), path],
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
               <Tooltip content={<CustomTooltip />} />
            </Sankey>
         </div>
      </Container>
   )
}

export default index

const CustomTooltip = ({ active, payload }) => {
   if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
         <TooltipC>
            <p className="path">{data?.payload?.target?.name ?? data?.payload?.name}</p>
            <p>
               Visits :{' '}
               <span className="visit">
                  {data?.payload?.target?.count ?? data?.payload?.count} ({data?.payload?.target?.percentage ?? data?.payload?.percentage}%)
               </span>
            </p>
            <p>
               Exits : <span className="exits">{data?.payload?.target?.exits ?? data?.payload?.exits}</span>
            </p>
         </TooltipC>
      )
   }

   return null
}

const Node = ({ x, y, width = 10, height, index, payload, containerWidth }) => {
   x = isNaN(x) ? 10 : x
   y = isNaN(y) ? 0 : y
   height = isNaN(height) ? 0 : height
   const isOut = x + width + 6 > containerWidth
   const exit = payload.exits / payload.count
   return (
      <Layer key={`CustomNode${index}`}>
         <Rectangle x={x} y={y} width={width} height={height} fill="#5192ca" fillOpacity="1" />
         {!isNaN(exit) && <Rectangle x={x} y={y + height * exit} width={width} height={height - height * exit} fill="rgb(236, 85, 64)" fillOpacity="1" />}
         <text textAnchor={isOut ? 'end' : 'start'} x={isOut ? x - 6 : x + width + 6} y={y + height / 2} fontSize="12">
            {payload.name}
         </text>
         <text textAnchor={isOut ? 'end' : 'start'} x={isOut ? x - 6 : x + width + 6} y={y + height / 2 + 14} stroke="#000" fontSize="10" strokeOpacity="0.5">
            {payload.count}
         </text>
      </Layer>
   )
}

const Link = ({ sourceX, targetX, sourceY, targetY, sourceControlX, targetControlX, linkWidth, index }) => {
   const [fill, setFill] = useState('url(#linkGradient)')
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
   margin-bottom: 30px;
   .wrapper_v2 {
      position: sticky;
      top: 0;
      left: 0;
      z-index: 3;
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 30px;
   }
   .sankey-container {
      width: 100%;
      overflow-x: scroll;
      scroll-behavior: smooth;
   }
`
const TooltipC = styled.div`
   background: rgba(0, 0, 0, 0.8);
   padding: 10px 15px;
   border-radius: 6px;
   color: #fff;
   display: flex;
   flex-direction: column;
   gap: 6px;
   font-size: ${(props) => props.theme.fs2};
   .visit {
      color: #88e788;
   }
   .exits {
      color: red;
   }
`
