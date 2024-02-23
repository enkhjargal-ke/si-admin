import React from 'react';
import styled from 'styled-components';
import moment from 'moment';

moment.locale('mn');
const Event = ({ event }) => {
   return (
      <StyledEvent className={`${event?.blocked_slot > 0 ? 'blocked' : ''}`}>
         {/* <div className="title">{event?.service_data?.name}</div>
         <div className="time">
            {moment(event.start).format('HH:mm')} - {moment(event.end).format('HH:mm')}{' '}
         </div> */}
         {/* <div className="item total">
            <div className="label">Нийт :</div>
            <div className="value">{event?.total_slot}</div>
         </div> */}
         <div className="item booked">
            <div className="label">Захиалсан :</div>
            {/* <div className="label"></div> */}
            <div className="value">{event?.booked_slot}</div>
         </div>
         <div className="item available">
            <div className="label">Үлдсэн :</div>
            <div className="value">{event?.available_slot}</div>
         </div>
      </StyledEvent>
   );
};

export default Event;
const StyledEvent = styled.div`
   display: flex;
   flex-direction: column;
   width: 100%;
   height: 100%;
   padding: 5px;
   cursor: pointer;
   gap: 10px;
   overflow: scroll;
   justify-content: center;
   transition: 0.4s;
   :hover {
      background: #0f62e6;
      * {
         color: #fff;
      }
   }
   &.blocked {
      // background: #cccccc;
      background: ${(props) => props.theme.bodyBackground};
      .item {
         background: ${(props) => props.theme.bodyBackground};
         color: #fff;
      }
   }

   .item {
      display: flex;
      gap: 5px;
      font-size: 11px;
      padding: 8px;
      font-weight: 600;
      .label {
         text-overflow: ellipsis;
         flex-basics: 100px;
         white-space: nowrap;
      }
   }
   .total {
      // background: rgb(15, 98, 230);
      border-radius: 5px;
   }
   .booked {
      border-radius: 5px;
      color: rgb(0, 186, 52);
      background: rgb(0, 186, 52, 0.1);
   }
   .available {
      background: rgba(255, 159, 45, 0.1);
      border-radius: 5px;
      color: rgb(255, 159, 45);
   }
`;
export const eventColor = {
   unlock: '#fff',
   blocked: '#cccccc',
};
