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
import ColorDescription from './components/ColorDescription';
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
            <div className="color-descs">
               <div className="row">
                  <ColorDescription className="item" item={{ key: 'blue', value: 'Нийт' }} />
                  <ColorDescription className="item" item={{ key: 'green', value: 'Баталгаажсан' }} />
               </div>
               <div className="row">
                  <ColorDescription className="item" item={{ key: 'yellow', value: 'Үлдсэн' }} />
                  <ColorDescription className="item" item={{ key: 'purple', value: 'Түгжигдсэн' }} />
               </div>
            </div>
            {/* <ColorDescription options={colorDescription} /> */}

            <Filters setFilter={setFilter} filter={filter} className="filters" />
         </div>
         <div className="right-side">
            <WrapperBox padding="0px" className="wrapper-box">
               <Calendar
                  views={['day', 'week', 'month']}
                  view={options?.view}
                  localizer={localizer}
                  date={options?.date}
                  events={options?.slots}
                  style={{ height: `calc(100vh - 40px)` }}
                  onSelectEvent={(data) => handle(true, 'view', data)}
                  formats={formats}
                  step={options?.step}
                  timeslots={1}
                  culture="fr"
                  onNavigate={onNavigate}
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
         <Dialog title={selectedEvent?.data?.title} width={600} open={selectedEvent.isOpen} onCancel={() => setSelectedEvent({ isOpen: false })}>
            <SelectSlot handle={handle} selected={selectedEvent} refetch={refetch} filter={filter} />
         </Dialog>
      </StyledContainer>
   );
};
export default ReactBigCalendar;

const StyledContainer = styled.div`
   display: grid;
   grid-template-columns: 230px repeat(12, 1fr);
   margin: 20px 0;
   width: 100%;
   height: calc(100vh - 40px);
   border: 1px solid ${(props) => props.theme.sectionBorderColor};

   > .left-side {
      width: 100%;
      display: flex;
      flex-direction: column;
      overflow-y: hidden;
      background: ${(props) => props.theme.boxBackground};
      .filters {
         border-radius: 0;
         border-left: none;
         border-right: none;
         overflow-y: auto;
         margin-bottom: 0px;
      }
      .color-descs {
         display: flex;
         flex-direction: column;
         gap: 10px;
         padding: 10px 20px;
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};

         .row {
            display: flex;
            .item {
               width: 50%;
            }
         }
      }
   }
   .right-side {
      grid-column: span 12 / auto;
      height: 100%;
      border-left: 1px solid ${(props) => props.theme.sectionBorderColor};

      .rbc-time-view {
         border: none;
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      }
      .rbc-time-content > * + * > * {
         border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
      }
      .rbc-timeslot-group {
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      }
      .rbc-time-header.rbc-overflowing {
         border-right: none;
      }
      .rbc-header {
         border-bottom: none;
      }
      .rbc-header.rbc-today {
         color: ${(props) => props.theme.mainColor};
      }
      .rbc-time-content {
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      }
      .rbc-today {
         background-color: ${(props) => props.theme.bgHover};
      }
   }
   .wrapper-box {
      border-radius: 0;
   }
   .rbc-time-view .rbc-row {
      height: 100%;
   }
   .daypicker {
      .rdp-month {
         height: 100%;
      }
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
      height: '100%',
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
