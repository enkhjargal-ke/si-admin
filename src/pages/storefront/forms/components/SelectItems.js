import React from 'react';
import styled from 'styled-components';
import { MdShortText, MdRadioButtonChecked, MdOutlineArrowDropDownCircle } from 'react-icons/md';
import { BsCalendar2Date, BsTextParagraph } from 'react-icons/bs';
import { BiCheckSquare } from 'react-icons/bi';
import { PiListNumbers } from 'react-icons/pi';
import { DateRender, Comma } from 'miscs/utility/CellRenders';

const SelectItems = ({ value, label }) => {
   return (
      <StyledItem>
         {columns.find((item) => item.value === value)?.icon}
         <span className="text one_line">{label}</span>
      </StyledItem>
   );
};

export default SelectItems;

export const StyledItem = styled.div`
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

export const columns = [
   {
      label: <SelectItems value="stringInput" label="Богино текст" />,
      icon: <MdShortText />,
      value: 'stringInput',
      group: 'write',
    //   Component: () => <BodyContent value="stringInput" label="Богино текст" />,
   },
   {
      label: <SelectItems value="textArea" label="Урт текст" />,
      icon: <BsTextParagraph />,
      value: 'textArea',
      group: 'write',
    //   Component: () => <BodyContent value="textArea" label="Урт текст" />, 
   },
   {
      label: <SelectItems value="checkbox" label="Checkbox" />,
      icon: <BiCheckSquare />,
      value: 'checkbox',
      group: 'select',
    //   Component: (props) => <SelectBody {...props} value="checkbox" label="Checkbox" />,
   },
   {
      label: <SelectItems value="radio"  label="Radio" />,
      icon: <MdRadioButtonChecked />,
      value: 'radio',
      group: 'select',
    //   Component: (props) => <SelectBody {...props} value="radio" label="Radio" />,
   },
   {
      label: <SelectItems value="dropdownSelect" label="Сонголттой" />,
      icon: <MdOutlineArrowDropDownCircle />,
      value: 'dropdownSelect',
      group: 'select',
    //   Component: (props) => <SelectBody {...props} value="dropdownSelect" label="Сонголттой" />,
   },
   {
      label: <SelectItems value="number" label="Тоо" />,
      icon: <PiListNumbers />,
      value: 'number',
      group: 'advanced',
    //   Component: () => <BodyContent value="number" label="Тоо" />,
   },
   {
      label: <SelectItems value="date" label="Огноо" />,
      icon: <BsCalendar2Date />,
      value: 'date',
      group: 'advanced',
    //   Component: () => <BodyContent value="date" label="Огноо" />,
   },
];

// [ stringInput, textArea, number, numberRange, point, date, dateRange, time, timeRange, dropdownSelect, dropdownSelectWithOption, radio, radioWithOption, checkbox, checkboxWithOption ]


export const selectTypes = [ 'dropdownSelect', 'radio',  'checkbox' ]

const customRender = (item) =>{
   return <StyleStatus>{item.value}</StyleStatus>
}

const StyleStatus = styled.span`
   background-color: ${(props) => props.theme.lightMainColor};
   padding: 5px 8px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   color: ${(props) => props.theme.mainColor};
   font-size: 10px;
   font-weight: 500;
`;

const cellCheck = (item) =>{
   return <StyledCheck>
      {item?.map((item,index)=>{
         return(
            <StyleStatus key={index} className='items'>{item.value}</StyleStatus>
         )
      })}
   </StyledCheck>
}

const StyledCheck = styled.div`
   display:flex;
   gap 10px;
`

export const tableAddition = {
   createdAt: { title: 'Оруулсан огноо', key: 'createdAt', type:'date', render: (item) => item?.slice(0, 10), ellipsis: true },
};


export const tableColumns = {
   stringInput: {
      ellipsis: true,
      className:"min_width_text",
   },
   textArea: {
      ellipsis: true,
      className: 'min_width_text',
      
   },

   checkbox: {
      ellipsis: true,
      render: (item) => cellCheck(item)
   },
   radio: {
      className:"center",
      ellipsis: true,
      render: (item) => customRender(item)
   },
   dropdownSelect: {
      className:"center",
      ellipsis: true,
      render: (item) => customRender(item)
   },
   number: {
      ellipsis: true,
      className: 'flex_right',
      render: (item) => Comma(item)
   },
   date: {
      ellipsis: true,
      render: (item) => DateRender(item)
   },
};