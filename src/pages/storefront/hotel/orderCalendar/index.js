// MyCalendar.js
import React from 'react'
import FullCalendar from '@fullcalendar/react'
import resourceTimelinePlugin from '@fullcalendar/resource-timeline'
import styled from 'styled-components'
// const monthNamesMn = ['1-р сар', '2-р сар', '3-р сар', '4-р сар', '5-р сар', '6-р сар', '7-р сар', '8-р сар', '9-р сар', '10-р сар', '11-р сар', '12-р сар']

const MyCalendar = () => {
   const resources = [
      {
         id: 'groupA',
         title: 'Group A',
         children: [
            { id: 'resource1', title: 'Resource 1' },
            { id: 'resource2', title: 'Resource 2' },
         ],
      },
      {
         id: 'groupB',
         title: 'Group B',
         children: [
            { id: 'resource3', title: 'Resource 3' },
            { id: 'resource4', title: 'Resource 4' },
         ],
      },
   ]

   // Define your events
   const events = [
      { title: 'Event 1', start: '2024-07-01', end: '2024-07-02', resourceId: 'resource1' },
      { title: 'Event 2', start: '2024-07-03', end: '2024-07-04', resourceId: 'resource2' },
      { title: 'Event 3', start: '2024-07-05', end: '2024-07-06', resourceId: 'resource3' },
      { title: 'Event 4', start: '2024-07-07', end: '2024-07-08', resourceId: 'resource4' },
      { title: 'Event AAAAA', start: '2024-07-07', end: '2024-07-08', resourceId: 'groupA' },
   ]
   const renderEventContent = () => {
      return <>item</>
   }
   const handleEventClick = (info) => {
      alert(info)
      // console.log(info.jsEvent, info.event)
      // console.log('Event: ' + info.event.title)
      // console.log('Coordinates: ' + info.jsEvent.pageX + ',' + info.jsEvent.pageY)
      // console.log('View: ' + info.view.type)
   }
   return (
      <StyledC>
         <FullCalendar
            schedulerLicenseKey="CC-Attribution-NonCommercial-NoDerivatives"
            eventContent={renderEventContent}
            resources={resources}
            plugins={[resourceTimelinePlugin]}
            initialView="resourceTimelineMonth"
            events={events}
            eventClick={handleEventClick}
            resourceAreaHeaderContent="Classrooms"
            contentHeight={'auto'}
            headerToolbar={{
               left: '',
               center: 'title',
               right: 'prev,next today',
            }}
            titleFormat={{ year: 'numeric', month: 'long', day: 'numeric' }}
            slotLabelFormat={{
               month: 'long',
               day: 'numeric',
            }}
            slotDuration={{ days: 1 }}
            slotLabelClassNames="fc-day-header"
            buttonText={{
               today: 'Today',
               week: 'Weekly',
               listWeek: 'List',
               day: 'Day',
               prev: 'Prev',
               next: 'Next',
               resourceTimelineDay: 'Daily',
            }}
         />
      </StyledC>
   )
}

const StyledC = styled.div`
   margin-top: 20px;
`
export default MyCalendar
