import { useQuery } from '@tanstack/react-query'
import Header from 'components/layouts/Header'
import React from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import { WrapperBox } from 'utils/elements/Styles'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
import { getDefault } from '.'
import DahsboardHeader from './DahsboardHeader'
import DashboardStats from './DashboardStats'
import RenderData from './RenderData'
import UserFlow from './UserFlow'
const viewSideItems = [
   { label: 'Page', key: 'path' },
   { label: 'Referrer', key: 'referrer' },
   { label: 'Country', key: 'country' },
   { label: 'Browsers', key: 'browser' },
   { label: 'OS', key: 'os' },
   { label: 'Device', key: 'device' },
   { label: 'UserFlow', key: 'userflow' },
]
const Analytics = (props) => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()
   const [searchParams, setSearchParams] = useSearchParams()
   const navigate = useNavigate()

   const view = searchParams.get('view') ?? 'path'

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
      ...getDefaultReq(view),
      ...(view === 'userflow' && { enabled: false }),
      queryFn: () => request(getDefaultBody(view)),
   })
   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapbox wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <WrapperBox padding="16px 25px" className="section_row">
            <div className="view_wrap">
               <div className="back arg_item" onClick={() => navigate(`/webspaces/${storeid}/dashboard`)}>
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
            </div>
            <div className="wrapbox view_wrap">{view === 'userflow' ? <UserFlow /> : <RenderData name={view} data={data?.result ?? data} hideMore />}</div>
         </WrapperBox>
      </Container>
   )
}

export default Analytics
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
   }
   .wrapper_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
   .section_row {
      margin-top: 30px;
      display: grid;
      grid-template-columns: 1fr 5fr !important;
   }
   .view_wrap {
      overflow-x: auto;
      .info_section {
         padding: 0px !important;
      }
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
            white-space: unset !important;
         }
      }
   }
`
