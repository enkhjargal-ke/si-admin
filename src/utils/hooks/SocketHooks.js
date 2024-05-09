import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// import { getJwt, getWebId } from 'utils/request'
// import { io } from 'socket.io-client'
import { useOrderNotify } from './useZustand'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
// import { Shipping } from 'components/svgs/menu'
import styled from 'styled-components'
import { IoIosArrowRoundForward } from 'react-icons/io'

// import { Button } from 'components/custom'

// const socket = io(process.env.REACT_APP_URL_SOCKET_ORDER, {
//    extraHeaders: {
//       webid: getWebId(),
//       authorization: getJwt(),
//    },

//    // autoConnect: false,
//    reconnectionAttempts: 3,
//    reconnectionDelay: 3000,
// })
const socket = null

export const useOrderSocket = () => {
   const navigate = useNavigate()
   const { storeid } = useParams()
   const { setOrder, setOrderList } = useOrderNotify()

   useEffect(() => {
      setOrder({ isConnected: socket?.connected })
   }, [socket?.connected])

   const orderNotify = (value) => {
      setOrderList({ ...value, _seen: false, _title: value.event === 'new' ? 'Шинэ хүргэлтийн захиалга орж ирлээ' : 'Захиалгын төлөв шинэчилэгдлээ' })
      // realTimeAlert('Шинэ хүргэлтийн захиалга орж ирлээ', 'success')
      toast.info(value.event === 'new' ? 'Шинэ хүргэлтийн захиалга орж ирлээ' : 'Захиалгын төлөв шинэчилэгдлээ', {
         style: { display: `flex`, flexDirection: 'column', gap: '12px' },
         icon: false,
         duration: 6000,
         position: 'top-right',
         action: {
            label: (
               <StyledAction>
                  Захиалгын дэлгэрэнгүй <IoIosArrowRoundForward />
               </StyledAction>
            ),
            onClick: () => navigate(`/webspaces/${storeid}/order/${value.dataId}`),
         },
      })
   }

   React.useEffect(() => {
      function onOrder(value) {
         orderNotify(value)
      }

      function user_count(value) {
         setOrder({ activeUserCount: value })
      }

      socket?.on('order', onOrder)
      socket?.on('user_count', user_count)

      return () => {
         socket?.off('order', onOrder)
         socket?.off('user_count', user_count)
      }
   }, [storeid])

   return
}

const StyledAction = styled.div`
   display: flex;
   align-items: center;
   gap: 25px;
   svg {
      // color:#FFF;
      // fill:#FFF;
      font-size: 23px;
   }
`
