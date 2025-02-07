import { useQuery } from '@tanstack/react-query'
import { TooltipWithTrigger } from 'components/custom'
import Header from 'components/layouts/Header'
import RenderData from 'pages/storefront/dashboard/RenderData'
import React from 'react'
import { useParams } from 'react-router-dom'
import { SocialIcon } from 'react-social-icons'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
import { CardTitle, getDefault } from '../../dashboard'
import DahsboardHeader from '../../dashboard/DahsboardHeader'
import DashboardStats from '../../dashboard/DashboardStats'
import * as icons from '../../dashboard/dashboard_icons'

const index = (props) => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()

   const getDefaultReq = (qkey) => {
      return {
         retry: false,
         enabled: !!dates.start && !!dates.end,
         queryKey: [qkey, [storeid, dates.start, dates.end]],
         onError: () => {
            setDates(getDefault())
         },
      }
   }

   const getDefaultBody = (url, agg_type) => {
      return {
         url: `analytic/${url}`,
         method: 'post',
         successAlert: false,
         mainUrl: window.urls.collector,
         body: {
            start: dates.start,
            end: dates.end,
            ...(agg_type ? { agg_type } : {}),
            top_hits: 1000,
         },
      }
   }

   const { data: browsers } = useQuery({
      ...getDefaultReq('browser'),
      queryFn: () => request(getDefaultBody('detailed/browser')),
   })
   const { data: referrers } = useQuery({
      ...getDefaultReq('referrer'),
      queryFn: () => request(getDefaultBody('detailed/referrer')),
   })
   const { data: dimentions } = useQuery({
      ...getDefaultReq('dimension'),
      queryFn: () => request({ ...getDefaultBody('dimension'), fullResponse: true }),
   })

   const { data: os } = useQuery({
      ...getDefaultReq('os'),
      queryFn: () => request(getDefaultBody('dashboard', 'os')),
   })
   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <div className="wrapper-body">
            <WrapperBox padding="0px" className="wrapper">
               <CardTitle>
                  Хөтөч
                  <TooltipWithTrigger content="Browsers" />
               </CardTitle>
               <RenderData
                  isDetail
                  data={browsers?.result?.map((item) => ({
                     ...item,
                     icon: (
                        <img
                           className="icon"
                           src={item?.key?.includes('Safari') ? icons['Safari'] : item?.key?.includes('Samsung') ? icons['Samsung'] : icons[item?.key] ?? icons['defaultIcon']}
                        />
                     ),
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
            <WrapperBox padding="0px" className="wrapper">
               <CardTitle>
                  Илгээгч
                  <TooltipWithTrigger content="Referrers - Сайт руу чиглэсэн урсгалын эх үүсвэр" />
               </CardTitle>
               <RenderData
                  isDetail
                  data={referrers?.result?.map((item) => ({
                     ...item,
                     count: item?.doc_count,
                     icon: <SocialIcon style={{ width: 16, height: 16, flexShrink: 0 }} url={item?.key} />,
                  }))}
               />
            </WrapperBox>
            <WrapperBox padding="0px" className="wrapper">
               <CardTitle>
                  Үйлдлийн систем
                  <TooltipWithTrigger content="OS" />
               </CardTitle>
               <RenderData
                  isDetail
                  data={os?.result?.map((item) => ({
                     ...item,
                     icon: <img className="icon" src={icons[item?.key] ?? icons['defaultIcon']} />,
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
            <WrapperBox padding="0px" className="wrapper">
               <CardTitle>
                  Дэлгэцийн хэмжээ
                  <TooltipWithTrigger content="Screen Resolution" />
               </CardTitle>
               <RenderData
                  isDetail
                  data={dimentions?.dimension_combination?.buckets?.map((item) => ({
                     ...item,
                     percentage: item?.percentage_ratio_uniq?.value,
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
         </div>
      </Container>
   )
}

export default index
const Container = styled.div`
   padding-bottom: 30px;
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
   .wrapper-body {
      display: grid;
      grid-template-columns: 1fr 1fr !important;
      column-gap: 30px;
   }
   .wrapper {
      margin-bottom: 25px;
      display: flex;
      flex-direction: column;
      .per {
         color: #999999;
      }
   }
   .footer_parent {
      padding: 10px 24px;
   }
`
