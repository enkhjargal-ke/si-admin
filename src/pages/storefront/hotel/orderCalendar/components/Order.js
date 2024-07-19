import React from 'react'
import styled from 'styled-components'
import { CiCalendar } from 'react-icons/ci'
import { CommaPrice } from 'utils/CellRenders'
import { statusTranslate } from '../../order/Action'
const Order = ({ selected }) => {
   const data = selected?.data
   return (
      <StyledC>
         <div className="top">
            <div className="name">{data?.user_name}</div>
            <div className="status">{statusTranslate[data?.status]}</div>
            <div className="number">
               <div className="">Захиалгын дугаар :</div>
               <div className="">{data?.order_number}</div>
            </div>
            <div className="number">
               <div className="">Утасны дугаар :</div>
               <div className="">{data?.user_phone}</div>
            </div>
            <div className="number">
               <div className="">Суваг :</div>
               <div className="">{data?.pmnt_method}</div>
            </div>
            <div className="number">
               <div className="">Нийт үнэ :</div>
               <div className="">₮{data?.item ? CommaPrice(data?.item?.pmnt_total) : CommaPrice(data?.pmnt_full_amount)}</div>
            </div>
            {data?.item ? <OrderBox item={data?.item} /> : data?.reservation_items?.map((item, index) => <OrderBox key={index} item={item} />)}
         </div>
         <div className="border"></div>
      </StyledC>
   )
}

export default Order
const OrderBox = ({ item }) => {
   return (
      <>
         <div className="border"></div>
         <div className="number">
            <div className="">Өрөөний төрөл :</div>
            <div className="">{item?.room_type_name}</div>
         </div>
         <div className="number">
            <div className="">Давхар :</div>
            <div className="">{item?.room_floor}</div>
         </div>
         <div className="number">
            <div className="">Өрөөний дугаар :</div>
            <div className="">{item?.room_number}</div>
         </div>
         <div className="number">
            <div className="">Үнэ :</div>
            <div className="">₮{CommaPrice(item?.pmnt_total)}</div>
         </div>
         <div className="dates">
            <div className="box">
               <CiCalendar size={25} />
               <div className="flex_column">
                  <div className="box_title">Эхлэх огноо</div>
                  <div className="box_title">{item?.checkin_date?.substring(0, 10)}</div>
               </div>
            </div>
            <div className="box">
               <CiCalendar size={25} />
               <div className="flex_column">
                  <div className="box_title">Дуусах огноо</div>
                  <div className="box_title">{item?.checkout_date?.substring(0, 10)}</div>
               </div>
            </div>
         </div>
      </>
   )
}
// "Y11EyZABP8e4ge_TdHc7"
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
      gap: 10px;
      .name {
         font-size: ${(props) => props.theme.fs4};
         font-weight: 500;
      }
      .number {
         display: flex;
         gap: 10px;
         font-size: ${(props) => props.theme.fs2};
      }
   }
   .dates {
      margin-top: 10px;
      display: flex;
      gap: 25px;
      font-size: ${(props) => props.theme.fs2};
   }
   .box {
      display: flex;
      gap: 10px;
   }
   .flex_column {
      display: flex;
      flex-direction: column;
      gap: 5px;
   }
`
