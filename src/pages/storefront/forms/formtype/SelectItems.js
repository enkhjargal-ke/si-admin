import React from 'react';
import styled from 'styled-components';
import { MdShortText, MdRadioButtonChecked, MdOutlineArrowDropDownCircle } from 'react-icons/md';
import { BsCalendar2Date, BsTextParagraph } from 'react-icons/bs';
import { BiCheckSquare } from 'react-icons/bi';
import { PiListNumbers } from 'react-icons/pi';

const SelectItems = ({ value, label }) => {
   return (
      <StyledItem>
         {columns.find((item) => item.value === value)?.icon}
         <span className="text one_line">{label}</span>
      </StyledItem>
   );
};

export default SelectItems;

const StyledItem = styled.div`
   font-family: 'Manrope', sans-serif;
   display: flex;
   align-items: center;
   padding: 10px 5px;
   cursor: pointer;
   color: ${(props) => props.theme.lightTextColor};
   .text {
      font-size: ${(props) => props.theme.fs2};
      max-width: calc(100% - 48px);
      font-weight: 600;
   }
   svg {
      width: 48px;
      font-size: 25px;
   }
`;

const BodyContent = ({ value, label, ...props }) => {
    //console.log(props, '=---------');
    //buruu irj baigaa
   return (
      <StyledContent>
         {columns.find((item) => item.value === value)?.icon}
         <div className="text">{label}</div>
      </StyledContent>
   );
};

const StyledContent = styled(StyledItem)`
   opacity: 0.6;
   border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
   padding-bottom: 14px;
`;

export const columns = [
   {
      label: <SelectItems value="stringInput" label="Богино текст" />,
      icon: <MdShortText />,
      value: 'stringInput',
      group: 'write',
      Component: (props) => <BodyContent {...props} value="stringInput" label="Богино текст" />,
   },
   {
      label: <SelectItems value="textArea" label="Урт текст" />,
      icon: <BsTextParagraph />,
      value: 'textArea',
      group: 'write',
      Component: (props) => <BodyContent {...props} value="textArea" label="Урт текст" />,
   },
   {
      label: <SelectItems value="checkbox" label="Checkbox" />,
      icon: <BiCheckSquare />,
      value: 'checkbox',
      group: 'select',
      Component: (props) => <BodyContent {...props} value="checkbox" label="Checkbox" />,
   },
   {
      label: <SelectItems value="radio" label="Radio" />,
      icon: <MdRadioButtonChecked />,
      value: 'radio',
      group: 'select',
      Component: (props) => <BodyContent {...props} value="radio" label="Radio" />,
   },
   {
      label: <SelectItems value="dropdownSelect" label="Сонголттой" />,
      icon: <MdOutlineArrowDropDownCircle />,
      value: 'dropdownSelect',
      group: 'select',
      Component: (props) => <BodyContent {...props} value="dropdownSelect" label="Сонголттой" />,
   },
   {
      label: <SelectItems value="number" label="Тоо" />,
      icon: <PiListNumbers />,
      value: 'number',
      group: 'advanced',
      Component: (props) => <BodyContent {...props} value="number" label="Тоо" />,
   },
   {
      label: <SelectItems value="date" label="Огноо" />,
      icon: <BsCalendar2Date />,
      value: 'date',
      group: 'advanced',
      Component: (props) => <BodyContent {...props} value="date" label="Огноо" />,
   },
];

// [ stringInput, textArea, number, numberRange, point, date, dateRange, time, timeRange, dropdownSelect, dropdownSelectWithOption, radio, radioWithOption, checkbox, checkboxWithOption ]
