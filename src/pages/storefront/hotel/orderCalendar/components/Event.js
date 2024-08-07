import React from 'react'
import styled from 'styled-components'

const Event = ({ data }) => {
   const isParent = data?.event?.extendedProps?.level === 0
   const isCanceled = data?.event?.extendedProps?.order?.status === 'canceled'
   return (
      <StyledC background={isParent ? 'none' : isCanceled ? 'grey' : 'rgb(15, 98, 230)'}>
         <div className="wrapper">
            <div className={`title ${isParent ? 'parent_title' : ''}`}>{data?.event?.title}</div>
            {isParent && (
               <div className="box">
                  {data?.event?.extendedProps?.bookedCount > 0 && data?.event?.extendedProps?.roomCount > 0 && (
                     <div className="booked" style={{ width: `${(data?.event?.extendedProps?.bookedCount / data?.event?.extendedProps?.roomCount) * 100}%` }}></div>
                  )}
               </div>
            )}
         </div>
      </StyledC>
   )
}
const StyledC = styled.div`
   width: 100%;
   display: flex;
   flex-direction: column;
   gap: 10px;
   background: ${(props) => props.background};
   border-radius: 8px;
   .wrapper {
      padding: 5px 10px;
   }
   .box {
      width: 100%;
      position: relative;
      background: rgba(0, 6, 36, 0.1);
      height: 3px;
      margin-top: 5px;
      .booked {
         background: #65bc57;
         height: 3px;
      }
   }
   .title {
   }
   .parent_title {
      text-align: center;
   }
`

export default Event
