import React from 'react'
import styled from 'styled-components'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { WrapperBox } from 'utils/elements/Styles'
import { formatISO, startOfDay, endOfDay, subDays } from 'date-fns'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import DahsboardHeader from './DahsboardHeader'
import { useParams } from 'react-router-dom'
import VisitChart from './VisitChart'
import Country from './Country'
import DashboardStats from './DashboardStats'
import RenderData from './RenderData'
import * as icons from './dashboard_icons'
import { SocialIcon } from 'react-social-icons'
import ReactCountryFlag from 'react-country-flag'
import { TooltipWithTrigger } from 'components/custom'
// import { Table } from 'components/custom'
// const agg_types = 'dashboard' | 'referrer' | 'device' | 'os' | 'browser' | 'country' | 'city' | 'events'

export const getDefault = () => {
   const startDay = formatISO(subDays(startOfDay(new Date()), 6), "yyyy-MM-dd'T'HH:mm:ss'Z'")
   const defualtDate = { start: startDay, end: formatISO(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm:ss'Z'"), preset: 'last7', month: startDay }
   return defualtDate
}

// const CountUp = (toNumber) => {
//    console.log(toNumber, "-------->toNumber")
//    const initial = 0
//    for (let i = 0; i < toNumber; i++) {
//       console.log("hello")
//       initial + 1
//       // return
//    }
// }

const Dashboard = (props) => {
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

   const getDefaultBody = (agg_type) => {
      return {
         url: `analytic/dashboard`,
         method: 'post',
         successAlert: false,
         mainUrl: window.urls.collector,
         body: {
            start: dates.start,
            end: dates.end,
            // unit:'monthly',
            agg_type: agg_type,
         },
      }
   }

   const { data: Device } = useQuery({
      ...getDefaultReq('device'),
      queryFn: () => request(getDefaultBody('device')),
   })

   const { data: OsData } = useQuery({
      ...getDefaultReq('os'),
      queryFn: () => request(getDefaultBody('os')),
   })
   const { data: browserData } = useQuery({
      ...getDefaultReq('browser'),
      queryFn: () => request(getDefaultBody('browser')),
   })
   const { data: visits } = useQuery({
      ...getDefaultReq('visits'),
      queryFn: () => request(getDefaultBody('visits')),
   })
   const { data: countries } = useQuery({
      ...getDefaultReq('country'),
      queryFn: () => request(getDefaultBody('country')),
   })
   const { data: referrers } = useQuery({
      ...getDefaultReq('referrer'),
      queryFn: () => request(getDefaultBody('referrer')),
   })
   const { data: paths, isFetching: isFetchingPages } = useQuery({
      ...getDefaultReq('path'),
      queryFn: () => request(getDefaultBody('path')),
   })

   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapbox wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle>Хандалт</CardTitle>
            <VisitChart data={visits} />
         </WrapperBox>
         <div className="section_row section_row2">
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Хуудсууд
                  <TooltipWithTrigger content="Pages - Хамгийн их үзэлттэй хуудсууд" />
               </CardTitle>
               <RenderData
                  isFetching={isFetchingPages}
                  data={paths?.map((item) => ({
                     ...item,
                     count: item?.uniq_doc_count_by_session,
                  }))}
               />
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Илгээгч
                  <TooltipWithTrigger content="Referrers - Сайт руу чиглэсэн урсгалын эх үүсвэр" />
               </CardTitle>
               <RenderData
                  data={referrers?.result?.map((item) => ({
                     ...item,
                     count: item?.doc_count,
                     icon: <SocialIcon style={{ width: 16, height: 16, flexShrink: 0 }} url={item?.key} />,
                  }))}
               />
            </WrapperBox>
         </div>
         <div className="section_row">
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Хөтөч
                  <TooltipWithTrigger content="Browsers" />
               </CardTitle>
               <RenderData
                  data={browserData?.result?.map((item) => ({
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
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Төхөөрөмжийн төрөл
                  <TooltipWithTrigger content="Device Type" />
               </CardTitle>
               <RenderData
                  data={Device?.result?.map((item) => ({
                     ...item,
                     icon: <img className="icon" src={icons[item?.key] ?? icons['defaultIcon']} />,
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Үйлдлийн систем
                  <TooltipWithTrigger content="OS" />
               </CardTitle>
               <RenderData
                  data={OsData?.result?.map((item) => ({
                     ...item,
                     icon: <img className="icon" src={item?.key?.includes('Mac') ? icons['MacOs'] : icons[item?.key] ?? icons['defaultIcon']} />,
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
         </div>
         <div className="section_row section_row2_1">
            <Country data={countries?.result} />
            <WrapperBox padding="0" className="wrapbox2">
               <CardTitle>
                  Улс орон
                  <TooltipWithTrigger content="Country" />
               </CardTitle>
               <RenderData
                  name="country"
                  data={countries?.result?.map((item) => ({
                     ...item,
                     icon: (
                        <ReactCountryFlag
                           countryCode={item.code}
                           svg
                           style={{
                              width: '20px',
                              height: '13px',
                           }}
                        />
                     ),
                     count: item?.uniq?.value,
                  }))}
               />
            </WrapperBox>
         </div>
      </Container>
   )
}

export default Dashboard

const Container = styled.div`
   padding-bottom: 30px;
   .section_row1_5 {
      grid-template-columns: 1fr 5fr !important;
   }
   .section_row2_1 {
      grid-template-columns: 2fr 1fr !important;
   }
   .section_row2 {
      grid-template-columns: 1fr 1fr !important;
   }
   .section_row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 30px;
   }
   .wrapbox {
      margin-bottom: 25px;
      .legend {
         display: flex;
         gap: 16px;
         justify-content: center;
         margin-top: 10px;
         margin-bottom: 10px;
      }
   }
   .wrapbox2 {
      margin-bottom: 25px;
      display: flex;
      flex-direction: column;
   }
   .wrapper_v2 {
      position: sticky;
      top: 0;
      left: 0;
      z-index: 3;
      display: flex;
      justify-content: space-between;
      gap: 10px;
   }
   .wrapper_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
`

// const dataDashboard = [
//    {
//       name: '07 / 19',
//       uv: 4000,
//       pv: 2400,
//       amt: 2400,
//    },
//    {
//       name: '07 / 20',
//       uv: 3000,
//       pv: 1398,
//       amt: 2210,
//    },
//    {
//       name: '07 / 21',
//       uv: 2000,
//       pv: 9800,
//       amt: 2290,
//    },
//    {
//       name: '07 / 22',
//       uv: 2780,
//       pv: 3908,
//       amt: 2000,
//    },
//    {
//       name: '07 / 23',
//       uv: 1890,
//       pv: 4800,
//       amt: 2181,
//    },
//    {
//       name: '07 / 24',
//       uv: 2390,
//       pv: 3800,
//       amt: 2500,
//    },
//    {
//       name: '07 / 25',
//       uv: 3490,
//       pv: 4300,
//       amt: 2100,
//    },
// ]

export const CardTitle = styled.div`
   padding: 15px 18px;
   display: flex;
   align-items: center;
   gap: 10px;
   font-size: ${(props) => props.theme.fs3};
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   color: ${(props) => props.theme.textColor};
`

// function getRandomInt(min, max) {
//    return Math.floor(Math.random() * (max - min + 1)) + min
// }

// function getRandomTime() {
//    let minutes = getRandomInt(0, 59).toString().padStart(2, '0')
//    let seconds = getRandomInt(0, 59).toString().padStart(2, '0')
//    return `00:${minutes}:${seconds}`
// }

// function getRandomPercentage() {
//    return `${getRandomInt(50, 100)}%`
// }

// function generateRandomData(numEntries) {
//    let data = []
//    for (let i = 0; i < numEntries; i++) {
//       data.push({
//          pagename: `/product/${i + 1}`,
//          pageviews: getRandomInt(1000, 10000).toLocaleString(),
//          unique_pageviews: getRandomInt(500, 5000).toLocaleString(),
//          avg_time_on_page: getRandomTime(),
//          exit_rate: getRandomPercentage(),
//       })
//    }
//    return data
// }

// console.log(generateRandomData(5));
