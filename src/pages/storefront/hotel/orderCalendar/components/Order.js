import React from 'react'
import styled from 'styled-components'
import { CiCalendar } from 'react-icons/ci'
import { CommaPrice } from 'utils/CellRenders'
import { statusTranslate } from '../../order/Action'
import { TagActive } from 'components/custom'
const Order = ({ selected }) => {
   const data = selected?.data
   return (
      <StyledC>
         <div className="top">
            <div className="name">{data?.reservation_id?.user_name}</div>
            <div className="status">{statusTranslate[data?.reservation_id?.status] ?? data?.reservation_id?.status}</div>
            <div className="box">
               <div className="label">Захиалгын дугаар :</div>
               <div className="value">{data?.order_number}</div>
            </div>
            <div className="box">
               <div className="label">Төлбөрийн төлөв :</div>
               <TagActive isActive={true}>{data?.reservation_id?.is_paid ?? '-'}</TagActive>
            </div>
            <div className="box">
               <div className="label">Утасны дугаар :</div>
               <div className="value">{data?.reservation_id?.user_phone}</div>
            </div>
            <div className="box">
               <div className="label">Суваг :</div>
               <div className="value">{data?.reservation_id?.pmnt_method}</div>
            </div>
            <div className="box">
               <div className="label">Нийт үнэ :</div>
               <div className="value">₮{CommaPrice(data?.pmnt_total)}</div>
            </div>
            {/* {data?.item ? <OrderBox item={data?.item} /> : data?.reservation_id_items?.map((item, index) => )} */}
            <OrderBox item={data} />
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
         {/* <div className="box">
            <div className="label">Үнэ :</div>
            <div className="value">₮{CommaPrice(item?.pmnt_total)}</div>
         </div> */}
         <div className="dates">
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
      gap: 15px;
      .name {
         font-size: ${(props) => props.theme.fs4};
         font-weight: 500;
      }
      .box {
         display: flex;
         gap: 10px;
         font-size: ${(props) => props.theme.fs2};
         .value {
            font-weight: 600;
         }
         .label {
            flex-basis: 130px;
         }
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
`
