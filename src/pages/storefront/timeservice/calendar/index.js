import React from 'react';
// import { formatDate } from '@fullcalendar/core';
// import FullCalendar from '@fullcalendar/react';
// import dayGridPlugin from '@fullcalendar/daygrid';
// import interactionPlugin from '@fullcalendar/interaction';
// import timeGridPlugin from '@fullcalendar/timegrid'
const index = () => {
   const handleDateClick = (ev) => {
      console.log(ev);
   };
   const events = [{ title: 'Meeting', start: new Date() }];
   //   <FullCalendar
   //      plugins={[dayGridPlugin]}
   //      editable={true}
   //      selectable={true}
   //      initialView="dayGridMonth"
   //      headerToolbar={{
   //         left: 'prev,next today',
   //         center: 'title',
   //         right: 'dayGridMonth,timeGridWeek,timeGridDay',
   //      }}
   //      //  weekends={false}
   //      events={[
   //         { title: 'event 1', date: '2019-04-01' },
   //         { title: 'event 2', date: '2019-04-02' },
   //      ]}
   //      dateClick={handleDateClick}
   //   />
   //   <FullCalendar
   //      plugins={[dayGridPlugin,interactionPlugin]}
   //      initialView="dayGridMonth"
   //      events={[
   //         { title: 'event 1', date: '2019-04-01' },
   //         { title: 'event 2', date: '2019-04-02' },
   //      ]}
   //      editable={true}
   //      selectable={true}
   //      eventContent={renderEventContent}
   //   />
   return <div></div>;
};

function renderEventContent(eventInfo) {
   return (
      <>
         <b>{eventInfo.timeText}</b>
         <i>{eventInfo.event.title}</i>
      </>
   );
}

export default index;
