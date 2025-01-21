import React, { useState } from 'react'
import styled from 'styled-components'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { WrapperBox } from 'utils/elements/Styles'
import { CommaPrice } from 'utils/CellRenders'
import { formatISO, startOfDay, endOfDay, subDays } from 'date-fns'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import DahsboardHeader from './DahsboardHeader'
import { useParams, useSearchParams } from 'react-router-dom'
import * as icons from './dashboard_icons'
import VisitChart from './VisitChart'
import Country from './Country'
import ReactCountryFlag from 'react-country-flag'
// import { SocialIcon } from 'react-social-icons'
import { FaArrowDownLong, FaArrowUpLong, FaArrowRightLong, FaArrowLeftLong } from 'react-icons/fa6'
import { IoSearchOutline } from 'react-icons/io5'
import { TextInput } from 'components/custom'
// import { Table } from 'components/custom'
// const agg_types = 'dashboard' | 'referrer' | 'device' | 'os' | 'browser' | 'country' | 'city' | 'events'

export const getDefault = () => {
   const startDay = formatISO(subDays(startOfDay(new Date()), 7), "yyyy-MM-dd'T'HH:mm:ss'Z'")
   const defualtDate = { start: startDay, end: formatISO(endOfDay(new Date()), "yyyy-MM-dd'T'HH:mm:ss'Z'"), preset: 'last7', month: startDay }
   return defualtDate
}

const IconsOfDevices = {
   desktop: icons.Desktop,
   mobile: icons.Mobile,
   tablet: icons.Tablet,
   Chrome: icons.Chrome,
   Facebook: icons.Facebook,
   Safari: icons.Safari,
   Instagram: icons.Instagram,
   'Mobile Safari': icons.Safari,
   Edge: icons.EdgeChromium,
   EdgeChromium: icons.EdgeChromium,
   Opera: icons.Opera,
   Firefox: icons.Firefox,
   iOS: icons.Ios,
   Android: icons.AndroidOS,
   Samsung: icons.Samsung,
   'Samsung Internet': icons.Samsung,
   Yandex: icons.YandexBrowser,
   'Mac OS': icons.MacOs,
   Windows: icons.Windows,
   Linux: icons.Linux,
}
const viewSideItems = [
   { label: 'Page', key: 'path' },
   { label: 'Referrer', key: 'referrer' },
   { label: 'Country', key: 'country' },
   { label: 'Browsers', key: 'browser' },
   { label: 'OS', key: 'os' },
   { label: 'Device', key: 'device' },
]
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
   const [searchParams, setSearchParams] = useSearchParams()
   const view = searchParams.get('view')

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
   const { data: paths } = useQuery({
      ...getDefaultReq('path'),
      queryFn: () => request(getDefaultBody('path')),
   })

   const ListData = ({ data, name, hideMore = false }) => {
      const [search, setSearch] = useState('')

      // console.log(data, '----->hehe')

      return (
         <div className="info_wrap">
            {hideMore && (
               <TextInput
                  width="250px"
                  addonBefore={<IoSearchOutline />}
                  className="search_inp"
                  radiusfull
                  onlyInp
                  value={search}
                  onChange={(_, value) => setSearch(value)}
                  placeholder="Хайх..."
               />
            )}
            <div className="info_section">
               {data
                  ?.filter((it) => it.key.includes(search))
                  ?.map((item, index) => (
                     <div key={index} className="info_item">
                        {name === 'browser' || name === 'os' || name === 'device' ? (
                           <div className="field">
                              <img src={IconsOfDevices[item.key] ?? icons.defaultIcon} /> <span className="labels">{item.key}</span>
                           </div>
                        ) : name === 'referrer' ? (
                           <div className="field">
                              {/* <SocialIcon style={{ width: 16, height: 16, flexShrink: 0 }} url={item?.key} /> */}
                              <span className="label">{item.key}</span>
                           </div>
                        ) : name === 'country' ? (
                           <div className="field">
                              <ReactCountryFlag
                                 countryCode={item.code}
                                 svg
                                 style={{
                                    width: '20px',
                                    height: '13px',
                                 }}
                              />
                              {item.key}
                           </div>
                        ) : (
                           <div className="field">
                              <span className="label">{item.key}</span>
                           </div>
                        )}
                        <div className="stats">
                           <span className="value">{item?.uniq?.value ? CommaPrice(item?.uniq?.value) : CommaPrice(item?.doc_count)}</span>
                           <div className="divider"></div>
                           <span className="per">{CommaPrice(item?.percentage)}%</span>
                        </div>
                     </div>
                  ))}
            </div>
            {!hideMore && (
               <div className="more" onClick={() => setSearchParams({ view: name })}>
                  Дэлгэрэнгүй
                  <FaArrowRightLong />
               </div>
            )}
         </div>
      )
   }

   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapbox wrapper_v2">
            <div className="lg_info">
               <div className="items">
                  <div className="title">Нийт хандалт</div>
                  <div className="count">{CommaPrice(data?.result?.total_views)}</div>
                  <MetricCard percentage={data?.result?.total_views_change_percentile} />
               </div>
               <div className="items">
                  <div className="title">Давхцаагүй тоо</div>
                  <div className="count">{CommaPrice(data?.result?.total_unique_visits)}</div>
                  <MetricCard percentage={data?.result?.total_unique_visits_change_percentile} />
               </div>
               <div className="items">
                  <div className="title">Хандсан хэрэглэгч</div>
                  <div className="count">{data?.result?.total_user_visitors ?? 0}</div>
                  <MetricCard percentage={data?.result?.total_user_visitors_change_percentile} />
               </div>
               <div className="items">
                  <div className="title">Bounce rate</div>
                  <div className="count">{data?.result?.bounced_sessions?.toString()?.slice(0, 5) ?? 0}%</div>
                  <MetricCard percentage={data?.result?.bounced_sessions_change_percentile} />
               </div>
            </div>
            <DahsboardHeader />
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle>Хандалт</CardTitle>
            <VisitChart data={visits} />
         </WrapperBox>
         {view ? (
            <div className="section_row section_row1_5">
               <WrapperBox padding="0" className="view_wrap">
                  <div className="back arg_item" onClick={() => setSearchParams({ view: '' })}>
                     <FaArrowLeftLong />
                     Буцах
                  </div>
                  <div className="arg_list">
                     {viewSideItems.map((item, index) => (
                        <div onClick={() => setSearchParams({ view: item?.key })} key={index} className={`arg_item ${item.key === view ? 'active' : ''}`}>
                           {item?.label}
                        </div>
                     ))}
                  </div>
               </WrapperBox>
               <WrapperBox padding="0" className="wrapbox view_wrap">
                  {view === 'path' && <ListData name={view} data={paths} hideMore />}
                  {view === 'browser' && <ListData name={view} data={browserData?.result} hideMore />}
                  {view === 'device' && <ListData name={view} data={Device?.result} hideMore />}
                  {view === 'country' && <ListData name={view} data={countries?.result} hideMore />}
                  {view === 'referrer' && <ListData name={view} data={referrers?.result} hideMore />}
                  {view === 'os' && <ListData name={view} data={OsData?.result} hideMore />}
               </WrapperBox>
            </div>
         ) : (
            <>
               <div className="section_row section_row2">
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Хуудсууд</CardTitle>
                     <ListData name="path" data={paths?.slice([0], [10])} />
                  </WrapperBox>
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Referrers</CardTitle>
                     <ListData name="referrer" data={referrers?.result?.slice([0], [10])} />
                  </WrapperBox>
               </div>
               <div className="section_row">
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Вебсайтын хандалт - Browsers</CardTitle>
                     <ListData name="browser" data={browserData?.result?.slice([0], [10])} />
                  </WrapperBox>
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Төхөөрөмжийн төрөл</CardTitle>
                     <ListData name="device" data={Device?.result?.slice([0], [10])} />
                  </WrapperBox>
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Төхөөрөмж - OS</CardTitle>
                     <ListData name="os" data={OsData?.result?.slice([0], [10])} />
                  </WrapperBox>
               </div>
               <div className="section_row section_row2_1">
                  <Country data={countries?.result} />
                  <WrapperBox padding="0" className="wrapbox2">
                     <CardTitle>Улс орон</CardTitle>
                     <ListData name="country" data={countries?.result?.slice([0], [10])} />
                  </WrapperBox>
               </div>
            </>
         )}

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
const MetricCard = ({ percentage }) => {
   return (
      <div className={`metric_item ${percentage > 0 ? 'inc' : 'dec'}`}>
         {percentage > 0 ? <FaArrowUpLong fill="#15a46e" /> : <FaArrowDownLong fill="#f75c46" />}
         <span>{percentage} %</span>
      </div>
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
   }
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
      .info_section {
         padding: 0 20px 20px 20px;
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
               .label {
                  text-overflow: ellipsis;
                  width: 280px;
                  white-space: nowrap;
                  overflow: hidden;
               }
               img {
                  width: 16px;
                  height: 16px;
                  // font-size: 18px;
               }
            }
            .stats {
               display: flex;
               gap: 4px;
               .divider {
                  border-left: 1px solid #6e6e6e;
               }
               .per {
                  color: #6e6e6e;
               }
            }
         }
      }
   }
   .view_wrap {
      padding: 20px;
      margin-bottom: 25px;
      .back {
         justify-content: center;
         margin-bottom: 10px;
      }
      .arg_list {
         display: flex;
         flex-direction: column;
         gap: 4px;
      }
      .info_section {
         padding: 0 !important;
      }
      .arg_item {
         font-size: ${(props) => props.theme.fs3};
         gap: 8px;
         display: flex;
         cursor: pointer;
         border-radius: 6px;
         padding: 10px;
         :hover {
            background: #fafafa;
         }
      }
      .active {
         font-weight: 700;
      }
      .search_inp {
         margin-bottom: 16px;
      }
      .field {
         overflow-x: scroll;
         overflow-y: hidden;
         .label {
            width: auto !important;
            white-space: unset !important;
            // width: 280px;
            // white-space: nowrap;
            // overflow: hidden;
         }
      }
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
      .info_wrap {
         display: flex;
         flex-direction: column;
         height: 100%;
         justify-content: space-between;
         .more {
            margin-bottom: 25px;
            display: flex;
            gap: 8px;
            cursor: pointer;
            width: max-content;
            align-self: center;
            padding: 10px 20px;
            :hover {
               background: #f5f5f5;
               border-radius: 8px;
            }
         }
      }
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
