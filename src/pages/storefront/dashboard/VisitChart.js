import React, { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import styled from 'styled-components'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import { format, parseISO, differenceInHours } from 'date-fns'
const VisitChart = ({ data }) => {
   const { dates } = useDateForDashboard()
   const [activeKeys, setActiveKeys] = useState(['total_unique_visits', 'total_views']) // Initial active data keys

   const handleLegendClick = (str) => {
      setActiveKeys(
         (prevKeys) =>
            prevKeys.includes(str)
               ? prevKeys.filter((key) => key !== str) // Remove the str if already active
               : [...prevKeys, str] // Add the dataKey if inactive
      )
   }

   const renderLegend = () => {
      return (
         <div className="legend">
            <div
               onClick={() => handleLegendClick('total_views')}
               style={{
                  color: activeKeys.includes('total_views') ? 'rgb(15, 98, 230, 0.6)' : '#484848',
                  cursor: 'pointer',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
               }}
            >
               <div style={{ backgroundColor: 'rgb(15, 98, 230, 0.6)', width: '25px', height: '10px', borderRadius: '2px' }}></div> - Хуудас үзэлт
            </div>
            <div
               onClick={() => handleLegendClick('total_unique_visits')}
               style={{
                  color: activeKeys.includes('total_unique_visits') ? 'rgb(15, 98, 230)' : '#484848',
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
         </div>
      )
   }
   const isStacked = activeKeys.includes('total_unique_visits') && activeKeys.includes('total_views')
   //    const formatDate = checkDate(dates)
   const diffHours = differenceInHours(dates?.end, dates?.start)
   return (
      <ResponsiveContainer width="100%" aspect={4}>
         <BarChart
            width={730}
            height={360}
            data={data?.map((item) => ({
               ...item,
               date_time: dates.preset === 'today' || diffHours <= 24 ? format(parseISO(item.date_time), 'HH:mm') : format(parseISO(item.date_time), 'MMM dd'),
               totalReduce: item.total_views - item.total_unique_visits,
            }))}
         >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date_time" />
            <YAxis dataKey="total_views" />
            <Tooltip content={<CustomTooltip />} />
            {isStacked ? (
               <>
                  <Bar name="Зочлолт" dataKey="total_unique_visits" stackId="a" fill="rgb(15, 98, 230)" />
                  <Bar name="Хуудас үзэлт" dataKey="totalReduce" stackId="a" fill="rgb(15, 98, 230, 0.6)" />
               </>
            ) : (
               <>
                  {activeKeys.includes('total_unique_visits') && <Bar name="Зочлолт" dataKey="total_unique_visits" fill="rgb(15, 98, 230)" />}
                  {activeKeys.includes('total_views') && <Bar name="Хуудас үзэлт" dataKey="total_views" fill="rgb(15, 98, 230, 0.6)" />}
               </>
            )}
            <Legend onClick={handleLegendClick} content={renderLegend} />
         </BarChart>
      </ResponsiveContainer>
   )
}

export default VisitChart
const CustomTooltip = ({ active, payload, label }) => {
   if (active && payload && payload.length) {
      return (
         <StyledToolTip>
            {payload.map((item, index) => (
               <div key={index}>
                  <p className="label">{label}</p>
                  <p className="intro">
                     {item?.name} : {item?.dataKey === 'totalReduce' ? item?.payload?.total_views : item?.value}
                  </p>
               </div>
            ))}
         </StyledToolTip>
      )
   }
   return null
}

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
