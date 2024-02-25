import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/mn';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { DayPicker } from 'react-day-picker';
import { mn } from 'date-fns/locale';
import { CustomCaption } from 'components/custom/DatePicker';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import CalendarToolbar from './components/CalendarToolbar';
import { MonthHeader, WeekHeader } from './components/Header';
import { qKey } from 'utils/config/queryKeys';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import './css/index.css';
import Event from './components/Event';
import SelectSlot from './components/SelectSlot';
import { Dialog } from 'components/custom';
import Filters from './components/Filters';
const initalModal = { isOpen: false, type: 'view', data: {} };

moment.locale('mn', {
   week: {
      dow: 1,
      doy: 1,
   },
});

const localizer = momentLocalizer(moment);
const today = new Date();

const ReactBigCalendar = () => {
   const [options, setOptions] = useState({
      date: today,
      slots: [],
      view: 'week',
      min: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0),
      max: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59),
      step: 60,
   });
   // const [selectedDate, setSelectedDate] = useState(new Date());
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
            start: moment(options.date).startOf(options?.view).format(),
            end: moment(options.date).endOf(options?.view).format(),
         },
      }));
   }, [options?.view]);

   const onNavigate = (date) => {
      setOptions((prev) => ({ ...prev, date }));
      setFilter((prev) => ({
         ...prev,
         range: {
            start: moment(date).startOf(options?.view).format(),
            end: moment(date).endOf(options?.view).format(),
         },
      }));
   };

   const { refetch } = useQuery({
      queryKey: [`${qKey.calendar}/list`, filter],
      enabled: Object.keys(filter).length !== 0 ? true : false,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'calendar/list',
            method: 'post',
            body: filter,
         }),
      onSuccess: (resdata) => {
         const limited = resdata?.limited_slot?.hits.map((item) => ({
            ...item?._source,
            id: item?._id,
            title: item?._source?.service_data?.name,
            start: new Date(item?._source?.date_with_time_zone),
            end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
         }));
         const unlimited = resdata?.unlimited_slot?.hits.map((item) => ({
            ...item?._source,
            id: item?._id,
            title: item?._source?.service_data?.name,
            start: new Date(item?._source?.date_with_time_zone),
            end: moment(item?._source?.date_with_time_zone).add(item?._source?.interval_duration_minute, 'minutes').format(),
         }));
         const slots = [...(limited ?? []), ...(unlimited ?? [])];
         const sortedArr = slots.sort(function (a, b) {
            if (a.time < b.time) {
               return -1;
            }
            if (a.time > b.time) {
               return 1;
            }
            return 0;
         });
         setOptions((prev) => ({
            ...prev,
            slots: slots,
            min: sortedArr[0]?.start,
            max: sortedArr[sortedArr.length - 1]?.end,
            step: sortedArr[0]?.interval_duration_minute,
         }));
      },
   });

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
                  selected={options?.date}
                  onSelect={onNavigate}
                  styles={dayStyles}
                  className="daypicker"
               />
            </WrapperBox>
            <Filters setFilter={setFilter} filter={filter} />
         </div>
         <div className="right-side">
            <WrapperBox padding="5px" className="wrapper-box">
               <Calendar
                  views={['day', 'week', 'month']}
                  view={options?.view}
                  localizer={localizer}
                  date={options?.date}
                  events={options?.slots}
                  style={{ height: '100vh' }}
                  onSelectEvent={(data) => handle(true, 'view', data)}
                  formats={formats}
                  step={options?.step}
                  timeslots={1}
                  culture="fr"
                  onNavigate={onNavigate}
                  onView={() => {}}
                  min={options?.min}
                  max={options?.max}
                  components={{
                     toolbar: (props) => CalendarToolbar({ ...props, setOptions }),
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
         <Dialog
            title={selectedEvent?.data?.title}
            width={600}
            open={selectedEvent.isOpen}
            onCancel={() => setSelectedEvent({ isOpen: false })}
         >
            <SelectSlot handle={handle} selected={selectedEvent} refetch={refetch} filter={filter} />
         </Dialog>
      </StyledContainer>
   );
};
export default ReactBigCalendar;
const StyledContainer = styled.div`
   display: grid;
   grid-template-columns: 230px repeat(12, 1fr);
   gap: 30px;
   padding: 20px 0;
   > .left-side {
      width: 100%;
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
   .daypicker {
      .rdp-cell {
         height: 100%;
      }
   }
   .rbc-day-slot .rbc-time-slot {
      // background: ${(props) => props.theme.bodyBackground};
   }
`;
const dayStyles = {
   table: {
      maxHeight: '100%',
      width: '100%',
   },
   month: {
      width: '100%',
      height: '100% !important',
   },
   day: {
      width: '100%',
      height: '100%',
      minHeight: '30px',
   },
};
