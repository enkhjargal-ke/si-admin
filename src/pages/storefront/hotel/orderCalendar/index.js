import React from 'react'
import Timeline, { DateHeader, TimelineHeaders } from 'react-calendar-timeline'
import moment from 'moment'
import 'react-calendar-timeline/lib/Timeline.css'

const ReservationCalendar = () => {
   // Sample data for reservations
   const reservations = [
      { id: 1, group: 1, title: 'John Doe', start_time: moment('2023-07-01'), end_time: moment('2023-07-05') },
      { id: 2, group: 2, title: 'Jane Smith', start_time: moment('2023-07-05'), end_time: moment('2023-07-10') },
      { id: 3, group: 3, title: 'Sam Johnson', start_time: moment('2023-07-10'), end_time: moment('2023-07-15') },
      // Add more reservations as needed
   ]

   // Groups represent the rooms
   const groups = [
      { id: 1, title: 'Room 101' },
      { id: 2, title: 'Room 102' },
      { id: 3, title: 'Room 103' },
      // Add more rooms as needed
   ]

   return (
      <div>
         <h3>Hotel Reservation Calendar</h3>
         {/* <Timeline groups={groups} items={reservations} defaultTimeStart={moment().startOf('day')} defaultTimeEnd={moment().add(1, 'month').startOf('day')}> */}
         <Timeline
            groups={groups}
            items={reservations}
            defaultTimeStart={moment().startOf('day')}
            defaultTimeEnd={moment().add(1, 'month').startOf('day')}
            headerLabelGroupHeight={50} // Adjust header height here
            headerLabelHeight={50} // Adjust header label height here
            sidebarWidth={150} // Adjust sidebar width here if needed
         >
            <TimelineHeaders className="custom-header">
               <DateHeader unit="primaryHeader" />
               {/* <DateHeader
                  unit="day"
                  labelFormat="MMM DD"
                  intervalRenderer={({ getIntervalProps, intervalContext }) => {
                     const { interval } = intervalContext
                     const { startTime, endTime } = interval
                     return (
                        <div {...getIntervalProps()} style={{ padding: '10px', backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}>
                           {startTime.format('MMM DD')}
                        </div>
                     )
                  }}
               /> */}
            </TimelineHeaders>
         </Timeline>
      </div>
   )
}

export default ReservationCalendar
