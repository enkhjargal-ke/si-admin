import React from 'react'
import styled from 'styled-components'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { MdOutlineDesktopMac, MdOutlineTabletMac, MdPhoneIphone } from 'react-icons/md'
import { WrapperBox } from 'utils/elements/Styles'
import { CommaPrice } from 'utils/CellRenders'
import { formatISO, startOfDay, endOfDay, subDays } from 'date-fns'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import { CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts' //AreaChart, Area,
import DahsboardHeader from './DahsboardHeader'
import { useParams } from 'react-router-dom'
// import { Table } from 'components/custom'
// const agg_types = 'dashboard' | 'referrer' | 'device' | 'os' | 'browser' | 'country' | 'city' | 'events'

export const getDefault = () => {
   const startDay = formatISO(subDays(startOfDay(new Date()), 7), "yyyy-MM-dd'T'HH:mm:ss'Z'")
   const defualtDate = { start: startDay, end: formatISO(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm:ss'Z'"), preset: 'last7', month: startDay }
   return defualtDate
}

const IconsOfDevices = {
   desktop: MdOutlineDesktopMac,
   mobile: MdPhoneIphone,
   tablet: MdOutlineTabletMac,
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

   const { data } = useQuery({
      ...getDefaultReq('dashboard'),
      queryFn: () => request(getDefaultBody('dashboard')),
   })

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

   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapbox wrapper_v2">
            <div className="lg_info">
               <div className="items">
                  <div className="title">Нийт хандалт</div>
                  <div className="count">{CommaPrice(data?.result?.total_views)}</div>
               </div>
               <div className="items">
                  <div className="title">Хандсан хэрэглэгч</div>
                  <div className="count">{data?.result?.total_user_visitors ?? 0}</div>
               </div>
               <div className="items">
                  <div className="title">Bounce rate</div>
                  <div className="count">{data?.result?.bounced_sessions?.toString()?.slice(0, 5) ?? 0}%</div>
               </div>
               <div className="items">
                  <div className="title">Давхцаагүй тоо</div>
                  <div className="count">{CommaPrice(data?.result?.total_unique_visits)}</div>
               </div>
            </div>
            <DahsboardHeader />
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle>Вебсайтын хандалт - Browsers</CardTitle>
            <ResponsiveContainer width="100%" aspect={4}>
               <BarChart width={730} height={260} data={browserData?.result}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="key" />
                  <YAxis dataKey="doc_count" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="doc_count" fill="#8884d8" />
                  <Legend
                     content={
                        <div style={{ color: '#8884d8', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                           <div style={{ backgroundColor: '#8884d8', width: '25px', height: '10px', borderRadius: '2px' }}></div> - Хандсан хэрэглэгчдийн тоо
                        </div>
                     }
                  />
               </BarChart>
            </ResponsiveContainer>
         </WrapperBox>
         <div className="section_row">
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Төхөөрөмжийн төрөл</CardTitle>
               <div className="info_section">
                  {Device?.result?.map((item, index) => {
                     const Icon = IconsOfDevices[item.key]
                     return (
                        <div key={index} className="info_item">
                           <div className="field">
                              <Icon /> <span className="labels">{item.key}</span>
                           </div>
                           <span className="value">{CommaPrice(item.doc_count)}</span>
                        </div>
                     )
                  })}
               </div>
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Төхөөрөмж - OS</CardTitle>
               <div className="info_section">
                  {OsData?.result?.map((item, index) => {
                     return (
                        <div key={index} className="info_item">
                           <div className="field">
                              <MdOutlineDesktopMac /> <span>{item.key}</span>
                           </div>
                           <span className="value">{CommaPrice(item.doc_count)}</span>
                        </div>
                     )
                  })}
               </div>
            </WrapperBox>
         </div>
         {/* <WrapperBox padding="0" className="wrapbox">
            <CardTitle>Вебсайт-аар зочилсон хүний тоо</CardTitle>
            <ResponsiveContainer width="100%" aspect={4}>
               <AreaChart data={dataDashboard} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                  <defs>
                     <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                     </linearGradient>
                     <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                     </linearGradient>
                  </defs>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip />
                  <Area type="monotone" dataKey="pv" stroke="#82ca9d" fillOpacity={1} fill="url(#colorPv)" />
                  <Legend content={<div style={{ color: '#82ca9d', fontWeight: 500 }}>- Нийт тоо</div>} />
               </AreaChart>
            </ResponsiveContainer>
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle style={{ marginBottom: 0 }}>Вебсайтын хандалт</CardTitle>
            <Table
               hideHead
               hidePagination
               data={[
                  { pagename: 'siro.smartcenter.mn', pageviews: '295', avg_time_on_page: '12мин 27сек', users: '4' },
                  { pagename: 'siro.loccitane.mn', pageviews: '524', avg_time_on_page: '35мин 27сек', users: '2' },
                  { pagename: 'siro.monbeef.mn', pageviews: '124', avg_time_on_page: '22мин 27сек', users: '10' },
                  { pagename: 'siro.xerox.mn', pageviews: '50', avg_time_on_page: '5мин 27сек', users: '1' },
               ]}
               columns={[
                  {
                     header: 'Хуудасны нэр',
                     accessorKey: 'pagename',
                     size: 400,
                  },
                  {
                     header: 'Нийт хандсан',
                     accessorKey: 'pageviews',
                  },
                  {
                     header: 'Дундаж хугацаа',
                     accessorKey: 'avg_time_on_page',
                  },
                  {
                     header: 'Хэрэглэгчид',
                     accessorKey: 'users',
                  },
               ]}
            />
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle style={{ marginBottom: 0 }}>Хандалт - хуудас бүрээр</CardTitle>
            <Table
               hideHead
               hidePagination
               data={generateRandomData(5)}
               columns={[
                  {
                     header: 'Хуудасны нэр',
                     accessorKey: 'pagename',
                     size: 400,
                  },
                  {
                     header: 'Хандсан',
                     accessorKey: 'pageviews',
                  },
                  {
                     header: 'Давхцаагүй',
                     accessorKey: 'unique_pageviews',
                  },
                  {
                     header: 'Хугацаа',
                     accessorKey: 'avg_time_on_page',
                  },
                  {
                     header: 'Гарсан дундаж',
                     accessorKey: 'exit_rate',
                  },
               ]}
            />
         </WrapperBox> */}
      </Container>
   )
}

export default Dashboard

const Container = styled.div`
   padding-bottom: 30px;
   .lg_info {
      display: flex;
      align-items: center;
      gap: 15px;
      .items {
         width: 160px;
         color: ${(props) => props.theme.textColor};
         .title {
            font-weight: ${(props) => props.theme.fontSemiBold};
            font-size: ${(props) => props.theme.fs3};
            margin-bottom: 10px;
         }
         .count {
            font-size: ${(props) => props.theme.xl};
            font-weight: 700;
         }
      }
   }
   .section_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      .info_section {
         padding: 20px;
         padding-top: 0px;
         display: flex;
         flex-direction: column;
         gap: 18px;
         .info_item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: ${(props) => props.theme.fs3};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.textColor};
            .field {
               display: flex;
               align-items: center;
               gap: 14px;
               .labels {
                  text-transform: capitalize;
               }
               svg {
                  font-size: 18px;
               }
            }
         }
      }
   }
   .wrapbox {
      margin-bottom: 25px;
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
   margin-bottom: 20px;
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

const CustomTooltip = ({ active, payload, label }) => {
   if (active && payload && payload.length) {
      return (
         <StyledToolTip>
            <p className="label">{label}</p>
            <p className="intro">Нийт: {payload[0].value}</p>
         </StyledToolTip>
      )
   }
   return null
}

const StyledToolTip = styled.div`
   border-radius: ${(props) => props.theme.halfBorderRadius};
   background-color: ${(props) => props.theme.boxBackground};
   box-shadow: hsl(206 22% 7% / 35%) 0px 10px 20px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px;
   padding: 15px;
   border: 1px solid ${(props) => props.theme.borderColor};
   font-size: ${(props) => props.theme.fs3};
   font-weight: ${(props) => props.theme.fontSemiBold};
   .label {
      margin-bottom: 12px;
   }
   .intro {
      font-weight: ${(props) => props.theme.fontBold};
      color: ${(props) => props.theme.mainColor};
   }
`
