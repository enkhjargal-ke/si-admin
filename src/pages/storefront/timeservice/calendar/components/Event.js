import React, { useState } from 'react';
import { styled } from 'styled-components';
import moment from 'moment';

moment.locale('mn');
const Event = ({ event }) => {
   return (
      <StyledEvent eventcolor={event?.available_slot === 0 ? eventColor.blocked : eventColor.unlock}>
         <div className="title">{event?.service_data?.name}</div>
         <div className="time">
            {moment(event.start).format('HH:mm')} - {moment(event.end).format('HH:mm')}{' '}
         </div>
      </StyledEvent>
   );
};

export default Event;
const StyledEvent = styled.div`
   display: flex;
   flex-direction: column;
   gap: 5px;
   width: 100%;
   height: 100%;
   padding: 5px;
   background: ${(props) => props.eventcolor};
   .time {
      display: flex;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
   }
`;
export const eventColor = {
   unlock: '#0f62e6',
   blocked: '#cccccc',
};
