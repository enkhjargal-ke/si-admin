import React from 'react'
import styled from 'styled-components'
import { PiUserListLight } from 'react-icons/pi'
import OrderIndex from '../orders'

const HistoryOfOrder = ({ select }) => {
   return (
      <Container>
         <div className="user_info">
            <PiUserListLight />
            <h2>{select?.data?.firstName}</h2>
         </div>
         <OrderIndex user_id={select?.data?.id} />
      </Container>
   )
}

export default HistoryOfOrder

const Container = styled.div`
   .user_info {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      svg {
         font-size: 24px;
      }
   }
`
