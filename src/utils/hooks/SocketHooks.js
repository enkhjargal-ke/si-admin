import React, { useEffect } from 'react'
import { getJwt, getWebId } from 'utils/request'
import { io } from 'socket.io-client'
import { useOrderNotify } from './useZustand'
import { useParams } from 'react-router-dom'

const socket = io(process.env.REACT_APP_URL_SOCKET_ORDER, {
   extraHeaders: {
      webid: getWebId(),
      authorization: getJwt(),
   },

   // autoConnect: false, 
   reconnectionAttempts: 3,
   reconnectionDelay: 3000,
})

export const useOrderSocket = () => {
   const { storeid } = useParams()
   const { setOrder } = useOrderNotify()

   useEffect(() => {
      setOrder({ isConnected: socket.connected })
   }, [socket.connected])

   React.useEffect(() => {

      function onOrder(value) {
         setOrder({ orderInfo: value, oneTimeSignal: true })
      }

      function user_count(value) {

         setOrder({ activeUserCount: value })
      }

      socket.on('order', onOrder)
      socket.on('user_count', user_count)

      return () => {
         socket.off('order', onOrder)
         socket.off('user_count', user_count)
      }
   }, [storeid])


   return
}