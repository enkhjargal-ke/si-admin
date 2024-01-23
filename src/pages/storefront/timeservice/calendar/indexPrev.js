import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { styled } from 'styled-components';
import 'react-day-picker/dist/style.css';
import { Table } from 'components/custom';
import { mn } from 'date-fns/locale';

const index = () => {
   // const [selectedWeekDatas, setSelectedWeekDatas] = useState([]);
   // const [selectedDate, setSelectedDate] = useState();
   // //    const footer = selectedWeekDatas ? <p>You selected {format(selectedWeekDatas, 'PPP')}.</p> : <p>Please pick a day.</p>;

   // const handleDateChange = (date) => {
   //    setSelectedDate(date);
   //    const startDate = startOfWeek(date);
   //    const endDate = endOfWeek(date);
   //    const weekDatesArray = eachDayOfInterval({ start: startDate, end: endDate });
   //    setSelectedWeekDatas(weekDatesArray);
   // };

   // return (
   //    <StyledCalendar>
   //       <div className="left-side">
   //          <DayPicker mode="single" selected={selectedDate} onSelect={handleDateChange} />
   //       </div>
   //       <div className="right-side">
   //          <Table columns={handleColumnDef(selectedWeekDatas) ?? []} data={selectedWeekDatas} hidePagination hideHead />
   //       </div>
   //    </StyledCalendar>
   // );
};

export default index;
const StyledCalendar = styled.div`
   display: grid;
   grid-template-columns: repeat(12, 1fr);
   .left-side {
      grid-column: span 3 / auto;
   }
   .right-side {
      grid-column: span 10 / auto;
   }
`;
const handleColumnDef = (data) => {
   const week = data.map((item) => ({
      header: (
         <StyledTr>
            <span className="name">{format(item, 'EEE', { locale: mn })}</span>
            <span className="day">{format(item, 'dd')}</span>
         </StyledTr>
      ),
      accessorKey: 'hour',
      //    cell: ({ getValue }) => (
      //    ),
      //       <Tag isActive>{getValue()?.length}</Tag>
   }));
   return [
      {
         header: '',
         accessorKey: 'time',
         size: '30px',
      },
      ...week,
   ];
};

const columnDef = [
   {
      header: '',
      accessorKey: 'time',
      //    cell: ({ getValue }) => (
      //    ),
      //       <Tag isActive>{getValue()?.length}</Tag>
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   // {
   //    header: 'Хэрэглэгчид',
   //    accessorKey: 'permissions',
   //    cell: ({ getValue }) => (
   //       <Tag isActive>{getValue()?.length}</Tag>
   //    ),
   // },
];

const hoursData = () => {
   let x = 30; //minutes interval
   let times = []; // time array
   let tt = 0; // start time
   let ap = ['AM', 'PM']; // AM-PM
   for (let i = 0; tt < 24 * 60; i++) {
      let hh = Math.floor(tt / 60); // getting hours of day in 0-24 format
      let mm = tt % 60; // getting minutes of the hour in 0-55 format
      times[i] = ('0' + (hh % 12)).slice(-2) + ':' + ('0' + mm).slice(-2) + ap[Math.floor(hh / 12)]; // pushing data in array in [00:00 - 12:00 AM/PM format]
      tt = tt + x;
   }
   return times;
};
const StyledTr = styled.div`
   display: flex;
   flex-direction: column;
   gap: 10px;
   color: rgba(22, 45, 61, 0.3);
   .name {
      font-size: ${(props) => props.theme.fs};
   }
   .day {
      font-weight: 700;
      font-size: ${(props) => props.theme.fs4};
   }
`;
