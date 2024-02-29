import React from 'react';
import styled from 'styled-components';
import moment from 'moment';
import ColorDescription from './ColorDescription';

moment.locale('mn');
const Event = ({ event }) => {
   return (
      <StyledEvent className={`${event?.blocked_slot > 0 ? 'blocked' : ''}`}>
         <ColorDescription className="item" item={{ key: 'blue', value: event?.total_slot }} />
         <ColorDescription className="item" item={{ key: 'green', value: event?.booked_slot }} />
         <ColorDescription className="item" item={{ key: 'yellow', value: event?.available_slot }} />
         <ColorDescription className="item" item={{ key: 'purple', value: event?.locked_slot }} />
         {/* <div className="item booked">
            <div className="label"></div>
            <div className="value">{event?.booked_slot}</div>
         </div>
         <div className="item locked">
            <div className="label"></div>
            <div className="value">{event?.locked_slot}</div>
         </div>
         <div className="item available">
            <div className="label"></div>
            <div className="value">{event?.available_slot}</div>
         </div> */}
      </StyledEvent>
   );
};

export default Event;
const StyledEvent = styled.div`
   display: flex;
   flex-direction: column;
   width: 100%;
   height: 100%;
   cursor: pointer;
   gap: 5px;
   padding: 10px;
   .row {
      display: grid;
      grid-template-columns: 50% 50%;
   }
   :hover {
      transition: 0.3s;
      background: ${(props) => props.theme.bgHover};
      * {
         color: #fff;
      }
   }
   &.blocked {
      background: ${(props) => props.theme.bodyBackground};
   }
`;
export const eventColor = {
   unlock: '#fff',
   blocked: '#cccccc',
};
