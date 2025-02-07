import { useQuery } from '@tanstack/react-query'
import { TooltipWithTrigger } from 'components/custom'
import Header from 'components/layouts/Header'
import React from 'react'
import { useParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
import { getDefault } from '../../dashboard'
import DahsboardHeader from '../../dashboard/DahsboardHeader'
import DashboardStats from '../../dashboard/DashboardStats'

const index = (props) => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()

   const { data } = useQuery({
      enabled: !!dates.start && !!dates.end,
      queryKey: ['visit-time', [storeid, dates.start, dates.end]],
      queryFn: () =>
         request({
            url: `analytic/visit-time`,
            method: 'post',
            successAlert: false,
            mainUrl: window.urls.collector,
            body: {
               start: dates.start,
               end: dates.end,
            },
         }),
      onError: () => {
         setDates(getDefault())
      },
   })
   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <div className="wrapper">
            <WrapperBox padding="16px 25px">
               <div className="title">
                  Орон нутгийн цагаар
                  <TooltipWithTrigger content="Local timezone - Тухайн хэрэглэгчийн хандсан цагийн бүсээр" />
               </div>
               <Chart data={data?.visit_by_local_time} />
            </WrapperBox>
            <WrapperBox padding="16px 25px">
               <div className="title">
                  Гринвичийн цагаар
                  <TooltipWithTrigger content="UTC+00:00 timezone" />
               </div>
               <Chart data={data?.visit_by_web_time} />
            </WrapperBox>
         </div>
      </Container>
   )
}

export default index
const Chart = ({ data }) => {
   return (
      <>
         <ResponsiveContainer width="100%" height="100%" aspect={4}>
            <BarChart data={data ?? []}>
               <CartesianGrid strokeDasharray="3 3" />
               <XAxis dataKey="time" />
               <YAxis />
               <Tooltip content={<CustomTooltip />} />
               <Bar name="Uniq" dataKey="uniq" fill="rgb(15, 98, 230)" />
               <Bar name="Count" dataKey="count" fill="rgb(15, 98, 230, 0.6)" />
               <Legend content={renderLegend} />
            </BarChart>
         </ResponsiveContainer>
      </>
   )
}
const CustomTooltip = ({ active, payload, label }) => {
   if (active && payload && payload.length) {
      return (
         <StyledToolTip>
            <p className="label">{label}: цаг</p>
            {payload.map((item, index) => (
               <div key={index}>
                  <p className="intro">
                     {item?.name} : {item?.value} {item?.name === 'Uniq' && ` (${item?.payload?.uniq_percentage}%)`}
                  </p>
               </div>
            ))}
         </StyledToolTip>
      )
   }
   return null
}
const renderLegend = () => {
   return (
      <div className="legend">
         <div
            style={{
               color: 'rgb(15, 98, 230)',
               cursor: 'pointer',
               fontWeight: 500,
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               gap: '5px',
            }}
         >
            <div style={{ backgroundColor: 'rgb(15, 98, 230)', width: '25px', height: '10px', borderRadius: '2px' }}></div> - Зочлолт
         </div>
         <div
            style={{
               color: 'rgb(15, 98, 230, 0.6)',
               cursor: 'pointer',
               fontWeight: 500,
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               gap: '5px',
            }}
         >
            <div style={{ backgroundColor: 'rgb(15, 98, 230, 0.6)', width: '25px', height: '10px', borderRadius: '2px' }} /> - Хуудас үзэлт
         </div>
      </div>
   )
}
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
   .wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
      .legend {
         margin-top: 10px;
         display: flex;
         gap: 24px;
         justify-content: center;
      }
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
         margin-bottom: 24px;
         display: flex;
         gap: 6px;
      }
   }
`
const StyledToolTip = styled.div`
   display: flex;
   flex-direction: column;
   gap: 12px;
   border-radius: ${(props) => props.theme.halfBorderRadius};
   background-color: ${(props) => props.theme.boxBackground};
   box-shadow: hsl(206 22% 7% / 35%) 0px 10px 20px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   padding: 15px;
   border: 1px solid ${(props) => props.theme.borderColor};
   font-size: ${(props) => props.theme.fs3};
   font-weight: ${(props) => props.theme.fontSemiBold};
   .label {
      //   margin-bottom: 8px;
   }
   .intro {
      font-weight: ${(props) => props.theme.fontBold};
      color: ${(props) => props.theme.mainColor};
   }
`
