import React from 'react'
import styled from 'styled-components'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { Popover, Button, Checkbox, Table, TextInput } from 'components/custom'
import { DateContent } from 'components/custom/DatePicker'
import { Date as DateSvg } from 'components/custom/assets/svgs'
import { MdOutlineDesktopMac, MdOutlineTabletMac, MdPhoneIphone } from 'react-icons/md'
import { WrapperBox } from 'utils/elements/Styles'
import { CartesianGrid, XAxis, YAxis, Tooltip, Legend, AreaChart, Area, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Dashboard = () => {
   const { data } = useQuery({
      queryKey: ['dashboard'],
      queryFn: () =>
         request({
            url: `analytic/dashboard`,
            method: 'post',
            successAlert: false,
            mainUrl: window.urls.collector,
            body: {
               start: '2024-07-05T08:02:28.789Z',
               end: '2024-08-08T08:02:28.791Z',
               // unit:'monthly',
               agg_type: 'dashboard',
            },
         }),
   })

   return (
      <Container>
         <div className="header">
            <div className="text">Хянах самбар</div>
            <div className="right_sector">
               <TextInput onlyInp placeholder="Хайх..." />
               {/* <DatePicker onlyInp /> */}
            </div>
         </div>
         <WrapperBox padding="16px 25px" className="wrapbox wrapper_v2">
            {/* <CardTitle>Вебсайт-аар зочилсон хүний тоо</CardTitle> */}
            <div className="main_header">
               <div className="lg_info">
                  <div className="items">
                     <div className="title">Нийт хандалт</div>
                     <div className="count">{data?.result?.total_views ?? 0}</div>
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
                     <div className="count">{data?.result?.total_unique_visits ?? 0}</div>
                  </div>
               </div>

               <Popover
                  align="start"
                  side="left"
                  sideOffset={10}
                  content={
                     <StyledDatePick>
                        <div className="main_sector">
                           <div className="custom_picker">
                              <DateContent value={new Date()?.toISOString()?.slice(0, 10)} />
                           </div>
                           <div className="period">
                              <div>
                                 <div className="title">Тогтмол</div>
                                 <div className="select_list">
                                    <Checkbox checked={true} label="Өдөр" />
                                    <Checkbox label="7-хоног" />
                                    <Checkbox label="Сар" />
                                    <Checkbox label="Жил" />
                                 </div>
                              </div>

                              <Button className="select_button">Сонгох</Button>
                           </div>
                        </div>
                     </StyledDatePick>
                  }
               >
                  <div className="date_select">
                     {new Date()?.toISOString()?.slice(0, 10)}
                     <DateSvg />
                  </div>
               </Popover>
            </div>
         </WrapperBox>
         <WrapperBox padding="0" className="wrapbox">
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
                  {/* <Area type="monotone" dataKey="uv" stroke="#8884d8" fillOpacity={1} fill="url(#colorUv)" /> */}
                  <Area type="monotone" dataKey="pv" stroke="#82ca9d" fillOpacity={1} fill="url(#colorPv)" />
                  <Legend content={<div style={{ color: '#82ca9d', fontWeight: 500 }}>- Нийт тоо</div>} />
                  {/* <Legend displayName="Нийт тоо" fontSize="20px" /> */}
               </AreaChart>
            </ResponsiveContainer>
         </WrapperBox>
         <div className="section_row">
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Төхөөрөмжийн төрөл</CardTitle>
               <div className="info_section">
                  <div className="info_item">
                     <div className="field">
                        <MdOutlineDesktopMac /> <span>Desktop</span>
                     </div>
                     <span className="value">5,280</span>
                  </div>
                  <div className="info_item">
                     <div className="field">
                        <MdPhoneIphone /> <span>Smartphone</span>
                     </div>
                     <span className="value">2,991</span>
                  </div>
                  <div className="info_item">
                     <div className="field">
                        <MdOutlineTabletMac /> <span>Tablet</span>
                     </div>
                     <span className="value">582</span>
                  </div>
               </div>
            </WrapperBox>
            <WrapperBox padding="0" className="wrapbox">
               <CardTitle>Дэлгэцний хэмжээ</CardTitle>
               <div className="info_section">
                  <div className="info_item">
                     <div className="field">
                        <MdPhoneIphone /> <span> 360x640</span>
                     </div>
                     <span className="value">2,991</span>
                  </div>
                  <div className="info_item">
                     <div className="field">
                        <MdOutlineDesktopMac /> <span>1920x1080</span>
                     </div>
                     <span className="value">5,280</span>
                  </div>
                  <div className="info_item">
                     <div className="field">
                        <MdOutlineTabletMac /> <span>1440x900</span>
                     </div>
                     <span className="value">582</span>
                  </div>

                  <div className="info_item">
                     <div className="field">
                        <MdOutlineDesktopMac /> <span>1366x768</span>
                     </div>
                     <span className="value">17</span>
                  </div>
               </div>
            </WrapperBox>
         </div>
         <WrapperBox padding="0" className="wrapbox">
            <CardTitle>Вебсайтын хандалт - цагаар</CardTitle>
            <ResponsiveContainer width="100%" aspect={4}>
               {/* <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend content={<div>Нийт тоо</div>} />
                  <Line type="monotone" dataKey="pv" stroke="#8884d8" />
                  <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
               </LineChart> */}

               <BarChart width={730} height={250} data={dataDashboard}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="pv" fill="#8884d8" />
                  <Legend content={<div style={{ color: '#8884d8', fontWeight: 500 }}>- Нийт тоо</div>} />
                  {/* <Bar dataKey="uv" fill="#82ca9d" /> */}
               </BarChart>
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
         </WrapperBox>
      </Container>
   )
}

export default Dashboard

const Container = styled.div`
   padding-bottom: 30px;
   .main_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .date_select {
         width: 180px;
         height: 40px;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         cursor: pointer;
         padding: 8px 15px;
         display: flex;
         justify-content: space-between;
         border: 1px solid ${(props) => props.theme.borderColor};
         align-items: center;
         gap: 12px;
         font-size: ${(props) => props.theme.fs2};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
         background-color: ${(props) => props.theme.boxBackground};
         &:hover {
            background-color: ${(props) => props.theme.inputBackground};
         }
         svg {
            color: ${(props) => props.theme.lightTextColor};
            font-size: 18px;
         }
      }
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
   }
   .wrapper_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
   .header {
      padding: 20px 0px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .text {
         font-size: 1.8rem;
         color: ${(props) => props.theme.textColor};
         font-weight: ${(props) => props.theme.fontBold};
      }
      .right_sector {
         display: flex;
         align-items: center;
         justify-content: space-between;
         gap: 18px;
      }
   }
`

const StyledDatePick = styled.div`
   padding: 15px;

   .main_sector {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 25px;
      .custom_picker {
         border: 1px solid ${(props) => props.theme.borderColor};
         border-radius: ${(props) => props.theme.halfBorderRadius};
      }
      .period {
         width: 150px;
         display: flex;
         flex-direction: column;
         align-items: space-between;
         justify-content: space-between;
         height: 100%;
         .title {
            font-size: 1.2rem;
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 18px;
         }
         .select_list {
            display: flex;
            flex-direction: column;
            gap: 10px;
         }
      }
   }
   .select_button {
      margin-left: auto;
   }
`

const dataDashboard = [
   {
      name: '07 / 19',
      uv: 4000,
      pv: 2400,
      amt: 2400,
   },
   {
      name: '07 / 20',
      uv: 3000,
      pv: 1398,
      amt: 2210,
   },
   {
      name: '07 / 21',
      uv: 2000,
      pv: 9800,
      amt: 2290,
   },
   {
      name: '07 / 22',
      uv: 2780,
      pv: 3908,
      amt: 2000,
   },
   {
      name: '07 / 23',
      uv: 1890,
      pv: 4800,
      amt: 2181,
   },
   {
      name: '07 / 24',
      uv: 2390,
      pv: 3800,
      amt: 2500,
   },
   {
      name: '07 / 25',
      uv: 3490,
      pv: 4300,
      amt: 2100,
   },
]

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

function getRandomInt(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomTime() {
   let minutes = getRandomInt(0, 59).toString().padStart(2, '0')
   let seconds = getRandomInt(0, 59).toString().padStart(2, '0')
   return `00:${minutes}:${seconds}`
}

function getRandomPercentage() {
   return `${getRandomInt(50, 100)}%`
}

function generateRandomData(numEntries) {
   let data = []
   for (let i = 0; i < numEntries; i++) {
      data.push({
         pagename: `/product/${i + 1}`,
         pageviews: getRandomInt(1000, 10000).toLocaleString(),
         unique_pageviews: getRandomInt(500, 5000).toLocaleString(),
         avg_time_on_page: getRandomTime(),
         exit_rate: getRandomPercentage(),
      })
   }
   return data
}

// console.log(generateRandomData(5));
