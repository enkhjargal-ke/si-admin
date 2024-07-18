import { Button, TextInput } from 'components/custom'
import React from 'react'
import { GoArrowLeft } from 'react-icons/go'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'

const OrderView = ({ select, setSelect }) => {
   return (
      <StyledView>
         <div className="wrapper">
            <div className="half_row">
               <TextInput name="order_number" label="Захиалгын дугаар" value={select?.data?.order_number} readonly />
               <TextInput name="user_email" label="Хэрэглэгчийн нэр" value={select?.data?.user_name} readonly />
            </div>
            <div className="half_row">
               <TextInput name="user_email" label="И-мэйл" value={select?.data?.user_email} readonly />
               <TextInput name="user_phone" label="Утасны дугаар" value={select?.data?.user_phone} readonly />
            </div>
            <div className="three_row">
               <TextInput name="status" label="Төлөв" value={select?.data?.status} readonly />
               <TextInput name="pmnt_full_amount" label="Дүн" value={`₮${CommaPrice(select?.data?.pmnt_full_amount)}`} readonly />
               <TextInput name="pmnt_method" label="Суваг" value={select?.data?.pmnt_method} readonly />
            </div>
            <div className="action">
               <Button icon={<GoArrowLeft />} onClick={() => setSelect({ isOpen: false })} variant="secondary">
                  Хаах
               </Button>
            </div>
         </div>
      </StyledView>
   )
}

export default OrderView
const StyledView = styled.div`
   .wrapper {
      .half_row {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 15px;
      }
      .three_row {
         display: grid;
         grid-template-columns: 1fr 1fr 1fr;
         grid-gap: 15px;
      }
      .action {
         display: flex;
         justify-content: end;
         gap: 24px;
         margin-top: 24px;
      }
   }
`
