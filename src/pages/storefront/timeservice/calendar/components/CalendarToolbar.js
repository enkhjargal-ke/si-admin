import React from 'react';
import styled from 'styled-components';
import { GrLinkPrevious, GrLinkNext } from 'react-icons/gr';
import { Button, SelectInput } from 'components/custom';
const CalendarToolbar = ({ label, view, views, onNavigate, setOptions }) => {
   return (
      <StyledToolbar>
         <div className="left-side">
            <Button onClick={() => onNavigate('TODAY')}>Өнөөдөр</Button>
            <div className="items">
               <Button onClick={() => onNavigate('PREV')} className="clear-item">
                  <GrLinkPrevious color="#000" />
               </Button>
               <Button onClick={() => onNavigate('NEXT')} className="clear-item">
                  <GrLinkNext color="#000" />
               </Button>
            </div>
         </div>

         <h2 className="date">{label}</h2>
         <div className="right-side">
            <SelectInput
               value={view}
               onChange={(value) => setOptions((prev) => ({ ...prev, view: value }))}
               options={views?.map((item) => ({ value: item, label: translate(item) }))}
               isClearable={false}
               className="select-input"
            />
         </div>
      </StyledToolbar>
   );
};

export default CalendarToolbar;
const StyledToolbar = styled.div`
   padding: 20px;
   display: flex;
   align-items: center;
   justify-content: space-between;

   .left-side {
      display: flex;
      gap: 10px;
      .items {
         display: flex;
         .clear-item {
            background: none;
            border: none;
         }
      }
   }
   .date {
      font-size: ${(props) => props.theme.fs4};
   }
   .right-side {
      min-width: 150px;
      .select-input {
         margin-bottom: 0;
      }
   }
`;
const translate = (value) => {
   switch (value) {
      case 'day':
         return 'Өдрөөр';
      case 'today':
         return 'Өнөөдөр';
      case 'week':
         return '7 хоногоор';
      case 'month':
         return 'Сараар';
      default:
         break;
   }
};
