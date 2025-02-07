import React from 'react'
import styled from 'styled-components'
import { FaArrowDownLong, FaArrowUpLong } from 'react-icons/fa6'
import { useQuery } from '@tanstack/react-query'
import { getDefault } from '.'
import request from 'utils/request'
import { CommaPrice } from 'utils/CellRenders'
import { useParams } from 'react-router-dom'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import { qKey } from 'utils/config/queryKeys'
import { TooltipWithTrigger } from 'components/custom'

const DashboardStats = () => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()
   const { data } = useQuery({
      retry: false,
      enabled: !!dates.start && !!dates.end,
      queryKey: [qKey, [storeid, dates.start, dates.end]],
      onError: () => {
         setDates(getDefault())
      },
      queryFn: () =>
         request({
            url: `analytic/dashboard`,
            method: 'post',
            successAlert: false,
            mainUrl: window.urls.collector,
            body: {
               start: dates.start,
               end: dates.end,
               agg_type: 'dashboard',
            },
         }),
   })

   return (
      <Container>
         <div className="items">
            <div className="title">
               Хуудас үзэлт
               <TooltipWithTrigger content="Page Views - Нийт хуудас үзэлтийн тоо" />
            </div>
            <div className="count">{CommaPrice(data?.result?.total_views)}</div>
            <MetricCard percentage={data?.result?.total_views_change_percentile} />
         </div>
         <div className="items">
            <div className="title">
               Зочлолт
               <TooltipWithTrigger content="Visits - Нийт зочлолт" />
            </div>
            <div className="count">{CommaPrice(data?.result?.total_unique_visits)}</div>
            <MetricCard percentage={data?.result?.total_unique_visits_change_percentile} />
         </div>
         <div className="items">
            <div className="title">
               Зочид
               <TooltipWithTrigger content="Visitors - Нийт зочид" />
            </div>
            <div className="count">{data?.result?.total_guest_visitors ?? 0}</div>
            <MetricCard percentage={data?.result?.total_guest_visitors_change_percentile} />
         </div>
         <div className="items">
            <div className="title">
               Хэрэглэгч
               <TooltipWithTrigger content="Users - Нийт бүртгэлтэй хэрэглэгчийн тоо" />
            </div>
            <div className="count">{data?.result?.total_user_visitors ?? 0}</div>
            <MetricCard percentage={data?.result?.total_user_visitors_change_percentile} />
         </div>
         <div className="items">
            <div className="title">
               Үсрэлтийн хувь
               <TooltipWithTrigger content="Bounce rate - Нэг хуудас үзээд гарсан хувь" />
            </div>
            <div className="count">{data?.result?.bounced_sessions?.toString()?.slice(0, 5) ?? 0}%</div>
            <MetricCard percentage={data?.result?.bounced_sessions_change_percentile} reverse />
         </div>
      </Container>
   )
}

export default DashboardStats
const MetricCard = ({ percentage }) => {
   return (
      <div className={`metric_item ${percentage > 0 ? 'inc' : 'dec'}`}>
         {percentage > 0 ? <FaArrowUpLong fill="#15a46e" /> : <FaArrowDownLong fill="#f75c46" />}
         <span>{percentage} %</span>
      </div>
   )
}
const Container = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   width: 100%;
   // justify-content: space-around;
   .items {
      width: 160px;
      color: ${(props) => props.theme.textColor};
      .title {
         font-weight: ${(props) => props.theme.fontSemiBold};
         font-size: ${(props) => props.theme.fs3};
         margin-bottom: 10px;
         display: flex;
         gap: 6px;
         align-items: center;
      }
      .count {
         font-size: ${(props) => props.theme.xl};
         font-weight: 700;
         margin-bottom: 10px;
      }
      .metric_item {
         width: max-content;
         padding: 6px;
         display: flex;
         gap: 6px;
         border-radius: 5px;
         span {
            font-weight: 700;
         }
      }
      .inc {
         background: #cef8e0;
         color: #15a46e;
      }
      .dec {
         background: #ffebe7;
         color: #f75c46;
      }
   }
`
