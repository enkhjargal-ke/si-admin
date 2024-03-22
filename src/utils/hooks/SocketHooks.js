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
   // reconnectionAttempts: 3,
   // reconnectionDelay: 3000,
})

// socket.io.on('error', (error) => {
//    console.log(error, '------------>error')
// })

export const useOrderSocket = () => {
   const { storeid } = useParams()
   const { setOrder } = useOrderNotify()
   // const [fooEvents, setFooEvents] = React.useState([])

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
         // socket.off('disconnect', onDisconnect)
         socket.off('order', onOrder)
         socket.off('user_count', user_count)
      }
   }, [storeid])


   return
}

// export function ConnectionState({ isConnected }) {
//    return <h4>State: {'' + isConnected}</h4>
// }

// export function ConnectionManager() {
//    function connect() {
//       socket.connect()
//    }

//    function disconnect() {
//       socket.disconnect()
//    }

//    return (
//       <>
//          <button onClick={connect}>Connect</button>
//          <button onClick={disconnect}>Disconnect</button>
//       </>
//    )
// }

// export function MyForm() {
//    const [value, setValue] = React.useState('')
//    const [isLoading, setIsLoading] = React.useState(false)

//    function onSubmit(event) {
//       event.preventDefault()
//       setIsLoading(true)

//       socket.timeout(5000).emit('create-something', value, () => {
//          setIsLoading(false)
//       })
//    }

//    return (
//       <form onSubmit={onSubmit}>
//          <input onChange={(e) => setValue(e.target.value)} />

//          <button type="submit" disabled={isLoading}>
//             Submit
//          </button>
//       </form>
//    )
// }
