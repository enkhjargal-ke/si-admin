import React, { useCallback, useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/mn';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { DayPicker } from 'react-day-picker';
import { mn } from 'date-fns/locale';
import { CustomCaption } from 'components/custom/DatePicker';
import { styled } from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import CalendarToolbar from './components/CalendarToolbar';
import { MonthHeader, WeekHeader } from './components/Header';
import { qKey } from 'utils/config/queryKeys';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
moment.locale('mn', {
   week: {
      dow: 1,
      doy: 1,
   },
});
const localizer = momentLocalizer(moment);

const ReactBigCalendar = () => {
   const [eventsData, setEventsData] = useState([]);
   const [selectedDate, setSelectedDate] = React.useState(new Date());
   const [view, setView] = React.useState('week');
   const [selectedRange, setSelectedRangeDate] = React.useState();
   const formats = {
      timeGutterFormat: 'HH:mm',
   };
   useEffect(() => {
      setSelectedRangeDate({
         start: moment(selectedDate).startOf(view).format(),
         end: moment(selectedDate).endOf(view).format(),
      });
   }, [view]);
   const onNavigate = (date) => {
      setSelectedDate(date);
      setSelectedRangeDate({
         start: moment(date).startOf(view).format(),
         end: moment(date).endOf(view).format(),
      });
   };

   const { data: dataCalendar, isLoading: isLimitedLoading } = useQuery({
      queryKey: [`${qKey.calendar}/list`, selectedRange],
      enabled: selectedRange ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'calendar/list',
            method: 'post',
            body: {
               range: {
                  start: selectedRange?.start,
                  end: selectedRange?.end,
               },
            },
         }),
   });

   const handleSelect = ({ start, end }) => {
      const title = window.prompt('New Event name');
      if (title)
         setEventsData([
            ...eventsData,
            {
               start,
               end,
               title,
            },
         ]);
   };
   const setEvents = () => {
      const limited = dataCalendar?.limited_slot?.hits.map((item) => ({
         title: item?._source?.service_data?.name,
         start: new Date(item?._source?.date_with_time_zone),
         end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
      }));
      const unlimited = dataCalendar?.unlimited_slot?.hits.map((item) => ({
         title: item?._source?.service_data?.name,
         start: new Date(item?._source?.date_with_time_zone),
         end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
      }));
      return [...(limited ?? []), ...(unlimited ?? [])];
   };

   return (
      <StyledContainer>
         <div className="left-side">
            <WrapperBox padding="5px" className="wrapper-box">
               <DayPicker
                  mode="single"
                  locale={mn}
                  ISOWeek
                  components={{
                     Caption: CustomCaption,
                  }}
                  selected={selectedDate}
                  onSelect={onNavigate}
                  styles={dayStyles}

                  // footer={<FooterAction />}
               />
            </WrapperBox>
         </div>
         <div className="right-side">
            <WrapperBox padding="5px" className="wrapper-box">
               <Calendar
                  views={['day', 'week', 'month']}
                  view={view}
                  // selectable
                  localizer={localizer}
                  date={selectedDate}
                  events={setEvents()}
                  style={{ height: '100vh' }}
                  onSelectEvent={(event) => alert(event.title)}
                  onSelectSlot={handleSelect}
                  formats={formats}
                  step={15}
                  timeslots={4}
                  culture="fr"
                  onNavigate={onNavigate}
                  onView={() => {}}
                  min={new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 8)}
                  max={new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 17)}
                  components={{
                     toolbar: (props) => CalendarToolbar({ ...props, setView }),
                     week: {
                        header: WeekHeader,
                     },
                     month: {
                        header: MonthHeader,
                     },
                  }}
               />
            </WrapperBox>
         </div>
      </StyledContainer>
   );
};
export default ReactBigCalendar;
export const events = [
   {
      id: 0,
      title: 'All Day Event very long title',
      allDay: true,
      start: new Date(2024, 3, 0),
      end: new Date(2024, 3, 1),
   },
];
const StyledContainer = styled.div`
   display: grid;
   grid-template-columns: repeat(14, 1fr);
   .left-side {
      grid-column: span 4 / auto;
   }
   .right-side {
      grid-column: span 10 / auto;
   }
   .wrapper-box {
      border-radius: 0;
   }
   .rbc-time-view .rbc-row {
      height: 100%;
   }
`;
const dayStyles = {
   table: {
      maxWidth: '100%',
      maxHeight: '100%',
      width: '100%',
   },
   month: {
      width: '100%',
      height: '100%',
   },
   day: {
      margin: 'auto',
      width: '100%',
      // height: '100%',
   },
};
