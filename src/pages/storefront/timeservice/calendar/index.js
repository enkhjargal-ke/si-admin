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
import './css/index.css';
import Event from './components/Event';
import SelectSlot from './components/SelectSlot';
import Accordning from 'components/custom/Accordning';
import Services from './components/Services';
import { Dialog } from 'components/custom';
const initalModal = { isOpen: false, type: 'view', data: {} };

moment.locale('mn', {
   week: {
      dow: 1,
      doy: 1,
   },
});
const localizer = momentLocalizer(moment);

const ReactBigCalendar = () => {
   const [selectedDate, setSelectedDate] = useState(new Date());
   const [view, setView] = useState('week');
   const [selectedEvent, setSelectedEvent] = useState(initalModal);
   const [filter, setFilter] = useState({});
   const formats = {
      timeGutterFormat: 'HH:mm',
   };

   const handle = (isOpen, type, data) => {
      setSelectedEvent({ isOpen: isOpen, type: type ?? 'view', data: data ?? {} });
   };

   useEffect(() => {
      setFilter((prev) => ({
         ...prev,
         range: {
            start: moment(selectedDate).startOf(view).format(),
            end: moment(selectedDate).endOf(view).format(),
         },
      }));
   }, [view]);
   const handleFilter = (name, data) => {
      setFilter((prev) => ({
         ...prev,
         [name]: data,
      }));
   };

   const onNavigate = (date) => {
      setSelectedDate(date);
      setFilter((prev) => ({
         ...prev,
         range: {
            start: moment(date).startOf(view).format(),
            end: moment(date).endOf(view).format(),
         },
      }));
   };

   const {
      data: dataCalendar,
      isLoading: isLimitedLoading,
      refetch,
   } = useQuery({
      queryKey: [`${qKey.calendar}/list`, filter],
      enabled: Object.keys(filter).length !== 0 ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'calendar/list',
            method: 'post',
            body: filter,
         }),
   });
   const getSlots = () => {
      const limited = dataCalendar?.limited_slot?.hits.map((item) => ({
         ...item?._source,
         id: item?._id,
         title: item?._source?.service_data?.name,
         start: new Date(item?._source?.date_with_time_zone),
         end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
      }));
      const unlimited = dataCalendar?.unlimited_slot?.hits.map((item) => ({
         ...item?._source,
         id: item?._id,
         title: item?._source?.service_data?.name,
         start: new Date(item?._source?.date_with_time_zone),
         end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
      }));
      return [...(limited ?? []), ...(unlimited ?? [])];
   };

   return (
      <StyledContainer>
         <div className="left-side">
            <WrapperBox padding="5px" className="">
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
               />
            </WrapperBox>
            <Services onChange={(data) => handleFilter('service_id', data)} serviceIds={filter?.service_id} isMulti />
         </div>
         <div className="right-side">
            <WrapperBox padding="5px" className="wrapper-box">
               <Calendar
                  views={['day', 'week', 'month']}
                  view={view}
                  // selectable
                  localizer={localizer}
                  date={selectedDate}
                  events={getSlots()}
                  style={{ height: '100vh' }}
                  onSelectEvent={(data) => handle(true, 'view', data)}
                  formats={formats}
                  step={10}
                  timeslots={6}
                  culture="fr"
                  onNavigate={onNavigate}
                  onView={() => {}}
                  // min={new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 1)}
                  // max={new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 24)}
                  components={{
                     toolbar: (props) => CalendarToolbar({ ...props, setView }),
                     week: {
                        header: WeekHeader,
                     },
                     month: {
                        header: MonthHeader,
                     },
                     event: ({ event }) => <Event event={event} />,
                  }}
               />
            </WrapperBox>
         </div>

         <Dialog title="Контент" width={500} open={selectedEvent.isOpen} onCancel={() => setSelectedEvent({ isOpen: false })}>
            <SelectSlot handle={handle} selected={selectedEvent} refetch={refetch} filter={filter} />
         </Dialog>
      </StyledContainer>
   );
};
export default ReactBigCalendar;
const StyledContainer = styled.div`
   display: grid;
   grid-template-columns: 280px repeat(12, 1fr);
   gap: 30px;
   padding: 20px 0;
   .left-side {
      // grid-column: span 4 / auto;
      width: 280px;
      display: flex;
      flex-direction: column;
      gap: 30px;
   }
   .right-side {
      grid-column: span 12 / auto;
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
      maxWidth: '300px',
      maxHeight: '100%',
      width: '100%',
   },
   month: {
      width: '100%',
      height: '100%',
   },
   day: {
      width: '100%',
   },
};
