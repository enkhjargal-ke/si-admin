import React from 'react'
import styled from 'styled-components'
import { CiCalendar } from 'react-icons/ci'
import { CommaPrice } from 'utils/CellRenders'
const Order = ({ selected }) => {
   const data = selected?.data
   return (
      <StyledC>
         <div className="top">
            <div className="name">{data?.user_name}</div>
            <div className="number">
               <div className="">Захиалгын дугаар :</div>
               <div className="">{data?.item?.order_number}</div>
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
               <div className="">Өрөөний төрөл :</div>
               <div className="">{data?.item?.room_type_name}</div>
            </div>
            <div className="number">
               <div className="">Давхар :</div>
               <div className="">{data?.item?.room_floor}</div>
            </div>
            <div className="number">
               <div className="">Өрөөний дугаар :</div>
               <div className="">{data?.item?.room_number}</div>
            </div>
            <div className="number">
               <div className="">Нийт үнэ :</div>
               <div className="">₮{CommaPrice(data?.item?.pmnt_total)}</div>
            </div>
         </div>
         <div className="border"></div>
         <div className="order_content">
            <div className="dates">
               <div className="box">
                  <CiCalendar size={25} />
                  <div className="flex_column">
                     <div className="box_title">Эхлэх огноо</div>
                     <div className="box_title">{data?.item?.checkin_date?.substring(0, 10)}</div>
                  </div>
               </div>
               <div className="box">
                  <CiCalendar size={25} />
                  <div className="flex_column">
                     <div className="box_title">Дуусах огноо</div>
                     <div className="box_title">{data?.item?.checkout_date?.substring(0, 10)}</div>
                  </div>
               </div>
            </div>
         </div>
      </StyledC>
   )
}

export default Order
const StyledC = styled.div`
   display: flex;
   flex-direction: column;
   gap: 15px;
   .border {
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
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
   .order_content {
      .dates {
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
   }
`
