import React from 'react'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'
import { TagActive } from 'components/custom'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import moment from 'moment'

const Show = ({ selected }) => {
   const { data = {}, isLoading } = useQuery({
      queryKey: [`${qKey.trip}-booking/${selected?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.trip}-booking/${selected?.id}`,
            method: 'get',
         }),
   })

   return (
      <StyledC>
         {isLoading ? (
            <div className="loader" />
         ) : (
            <>
               <div className="top">
                  <div className="name">{data?.user_name}</div>
                  <div className="status">{data?.status}</div>
               </div>
               <div className="half_row">
                  <div className="box">
                     <div className="label">Захиалгын дугаар :</div>
                     <div className="value">{data?.order_number}</div>
                  </div>
                  <div className="box">
                     <div className="label">Утасны дугаар :</div>
                     <div className="value">{data?.user_phone}</div>
                  </div>
                  <div className="box">
                     <div className="label">Төлбөрийн төлөв :</div>
                     <TagActive isActive={data?.is_paid ? true : false}>{data?.is_paid ? 'Төлбөр төлөгдсөн' : 'Хүлээгдэж буй'}</TagActive>
                  </div>
                  <div className="box">
                     <div className="label">Суваг :</div>
                     <div className="value">{data?.channel ?? 'admin'}</div>
                  </div>
                  <div className="box">
                     <div className="label">Нийт үнэ :</div>
                     <div className="value">₮{CommaPrice(data?.pmnt_total)}</div>
                  </div>
               </div>
               <div className="border"></div>
               <div className="section">
                  <div className="title">{data?.trip_name}</div>
                  <div className="half_row">
                     <div className="box">
                        <div className="label">Эхлэх өдөр</div>
                        <div className="value">{moment(data?.start_date).format('YYYY-MM-DD')}</div>
                     </div>
                     <div className="box">
                        <div className="label">Дуусах өдөр</div>
                        <div className="value">{moment(data?.end_date).format('YYYY-MM-DD')}</div>
                     </div>
                  </div>
               </div>
            </>
         )}
      </StyledC>
   )
}

export default Show

const StyledC = styled.div`
   display: flex;
   flex-direction: column;
   gap: 15px;
   .border {
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
   .status {
      background: #4eb7f5;
      padding: 10px 10px;
      color: #fff;
      border-radius: 8px;
      width: max-content;
   }
   .top {
      display: flex;
      flex-direction: column;
      gap: 15px;
      .name {
         font-size: ${(props) => props.theme.fs4};
         font-weight: 500;
      }
   }
   .half_row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 15px;
   }
   .section {
      .title {
         font-size: ${(props) => props.theme.fs3};
         font-weight: 600;
         margin-bottom: 12px;
      }
      .order_wrapper {
         display: flex;
         flex-direction: column;
         gap: 15px;
      }
   }
   .box {
      display: flex;
      gap: 10px;
      font-size: ${(props) => props.theme.fs2};
      align-items: center;
      .value {
         font-weight: 600;
      }
   }
   .dates {
      margin-top: 10px;
      display: flex;
      gap: 25px;
      font-size: ${(props) => props.theme.fs2};
   }
   .row {
      display: flex;
      gap: 10px;
   }
   .flex_column {
      display: flex;
      flex-direction: column;
      gap: 5px;
   }
   .loader {
      align-self: center;
      width: 50px;
      padding: 6px;
      aspect-ratio: 1;
      border-radius: 50%;
      background: rgb(15, 98, 230);
      --_m: conic-gradient(#0000 10%, #000), linear-gradient(#000 0 0) content-box;
      -webkit-mask: var(--_m);
      mask: var(--_m);
      -webkit-mask-composite: source-out;
      mask-composite: subtract;
      animation: l3 1s infinite linear;
   }
   @keyframes l3 {
      to {
         transform: rotate(1turn);
      }
   }
`
