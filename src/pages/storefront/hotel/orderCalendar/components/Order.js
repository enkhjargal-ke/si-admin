import React from 'react'
import styled from 'styled-components'
import { CiCalendar } from 'react-icons/ci'
import { CommaPrice } from 'utils/CellRenders'
import { statusTranslate } from '../../order/Action'
import { TagActive } from 'components/custom'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
const Order = ({ selected }) => {
   const { data = {}, isLoading } = useQuery({
      queryKey: [`${qKey.reservation}/${selected?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}/${selected?.id}`,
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
                  <div className="status">{statusTranslate[data?.status] ?? data?.status}</div>
               </div>
               <div className="order_header">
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
                  <div className="title">Захиалсан өрөө</div>
                  <div className="order_wrapper">
                     {data?.reservation_items?.map((item, index) => (
                        <OrderBox key={index} item={item} />
                     ))}
                  </div>
               </div>
               <div className="border"></div>
               {data?.reservation_services?.length > 0 && (
                  <div className="section">
                     <div className="title">Үйлчилгээ</div>
                     <div className="order_wrapper">
                        {data?.reservation_services?.map((item, index) => (
                           <StyledOrder key={index}>
                              <div className="box">
                                 <div className="label">Үйлчилгээ :</div>
                                 <div className="value">{item?.service_name}</div>
                              </div>
                              <div className="box">
                                 <div className="label">Тоо / ширхэг :</div>
                                 <div className="value">{item?.quantity}</div>
                              </div>
                              <div className="box">
                                 <div className="label">Үнэ :</div>
                                 <div className="value">₮{CommaPrice(item?.pmnt_total)}</div>
                              </div>
                           </StyledOrder>
                        ))}
                     </div>
                  </div>
               )}
            </>
         )}
      </StyledC>
   )
}

export default Order
const OrderBox = ({ item }) => {
   return (
      <StyledOrder>
         <div className="box">
            <div className="label">Өрөөний төрөл :</div>
            <div className="value">{item?.room_type_name}</div>
         </div>
         <div className="box">
            <div className="label">Давхар :</div>
            <div className="value">{item?.room_floor}</div>
         </div>
         <div className="box">
            <div className="label">Өрөөний дугаар :</div>
            <div className="value">{item?.room_number}</div>
         </div>
         <div className="box">
            <div className="label">Үнэ :</div>
            <div className="value">₮{CommaPrice(item?.pmnt_total)}</div>
         </div>
         <div className="row">
            <CiCalendar size={25} />
            <div className="flex_column">
               <div className="box_title">Эхлэх огноо</div>
               <div className="box_title">{item?.checkin_date?.substring(0, 10)}</div>
            </div>
         </div>
         <div className="row">
            <CiCalendar size={25} />
            <div className="flex_column">
               <div className="box_title">Дуусах огноо</div>
               <div className="box_title">{item?.checkout_date?.substring(0, 10)}</div>
            </div>
         </div>
      </StyledOrder>
   )
}

const StyledOrder = styled.div`
   display: grid;
   grid-template-columns: 1fr 1fr;
   grid-gap: 15px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   padding: 24px;
   border-radius: 8px;
`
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
   .order_header {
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
