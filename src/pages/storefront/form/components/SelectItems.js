import React from 'react'
import styled from 'styled-components'
import { MdShortText, MdRadioButtonChecked, MdOutlineArrowDropDownCircle, MdOutlineEmail } from 'react-icons/md'
import { MdOutlineAttachFile } from "react-icons/md";
import { BsCalendar2Date, BsTextParagraph } from 'react-icons/bs'
import { BiCheckSquare } from 'react-icons/bi'
import { PiListNumbers } from 'react-icons/pi'
import { DateRender } from 'utils/CellRenders'

const SelectItems = ({ value, label, data }) => {
   return (
      <StyledItem>
         {data[value]?.icon}
         <span className="text one_line">{label}</span>
      </StyledItem>
   )
}

export default SelectItems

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
      font-weight: ${(props) => props.theme.fontBold};
   }
   svg {
      width: 48px;
      font-size: 25px;
   }
`

export const columns = (column) =>
   Object.keys(column).map((item) => {
      return {
         label: <SelectItems value={item} data={column} label={column[item].label} />,
         value: item,
         group: column[item]?.group,
         icon: column[item].icon,
      }
   })

export const ftAssets = {
   stringInput: {
      ellipsis: true,
      className: 'min_width_text',
      label: 'Богино текст',
      icon: <MdShortText />,
      group: 'write',
   },
   textArea: {
      ellipsis: true,
      className: 'min_width_text',
      icon: <BsTextParagraph />,
      group: 'write',
      label: 'Урт текст',
   },
   checkbox: {
      ellipsis: true,
      cell: (item) => cellCheck(item),
      icon: <BiCheckSquare />,
      group: 'select',
      label: 'Checkbox',
   },
   radio: {
      className: 'center',
      ellipsis: true,
      cell: (item) => customRender(item),
      icon: <MdRadioButtonChecked />,
      group: 'select',
      label: 'Radio',
   },
   dropdownSelect: {
      className: 'center',
      ellipsis: true,
      cell: (item) => customRender(item),
      icon: <MdOutlineArrowDropDownCircle />,
      group: 'select',
      label: 'Сонголттой',
   },
   number: {
      ellipsis: true,
      className: 'flex_right',
      cell: (item) => item ?? '',
      icon: <PiListNumbers />,
      group: 'advanced',
      label: 'Тоо',
   },
   date: {
      ellipsis: true,
      cell: (item) => DateRender(item),
      icon: <BsCalendar2Date />,
      group: 'advanced',
      label: 'Огноо',
   },

   email: {
      ellipsis: true,
      className: 'min_width_text',
      label: 'E-мэйл',
      icon: <MdOutlineEmail />,
      group: 'write',
   },

   file: {
      ellipsis: true,
      className: 'min_width_text',
      label: 'Файл',
      icon: <MdOutlineAttachFile />,
      group: 'advanced',
   },
}

// [ stringInput, textArea, number, numberRange, point, date, dateRange, time, timeRange, dropdownSelect, dropdownSelectWithOption, radio, radioWithOption, checkbox, checkboxWithOption ]

export const selectTypes = ['dropdownSelect', 'radio', 'checkbox']

const customRender = (item) => {
   return <StyleStatus>{item?.value ?? ``}</StyleStatus>
}

const StyleStatus = styled.span`
   background-color: ${(props) => props.theme.lightMainColor};
   padding: 5px 8px;
   border-radius: 5px;
   border: 1px solid ${(props) => props.theme.sectionBorderColor};
   color: ${(props) => props.theme.mainColor};
   font-size: 10px;
   font-weight: ${(props) => props.theme.fontSemiBold};
`

const cellCheck = (item) => {
   return (
      <StyledCheck>
         {item?.map((item, index) => {
            return (
               <StyleStatus key={index} className="items">
                  {item.value}
               </StyleStatus>
            )
         })}
      </StyledCheck>
   )
}

const StyledCheck = styled.div`
   display:flex;
   gap 10px;
`

export const tableAddition = {
   createdAt: { header: 'Оруулсан огноо', accessorKey: 'createdAt', type: 'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
   // status: { header: 'Оруулсан огноо', accessorKey: 'createdAt', type:'date', cell: (item) => item?.slice(0, 10), ellipsis: true },
}
