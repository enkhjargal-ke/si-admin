import React from 'react';
import { styled } from 'styled-components';

export const MonthHeader = (date) => {
   return (
      <StyledHeader>
         <span className="top">{date?.label}</span>
         {/* <span className="bottom">{date?.localizer.format(date?.date, 'DD')}</span> */}
      </StyledHeader>
   );
};
export const WeekHeader = (date) => {
   const arr = date?.label?.split(' ');
   return (
      <StyledHeader>
         <span className="top">{arr[1]}</span>
         <span className="bottom">{arr[0]}</span>
      </StyledHeader>
   );
};

const StyledHeader = styled.div`
   padding: 5px;
   display: flex;
   flex-direction: column;
   gap: 3px;
   color: rgba(22, 45, 61, 0.6);
   .top {
      font-weight: 400;
   }
`;
