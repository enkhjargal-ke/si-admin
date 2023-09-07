
import React from 'react'
import styled from 'styled-components'
import { MdShortText } from 'react-icons/md'
import { GrTextAlignFull } from 'react-icons/gr'

const SelectItems = ({ icon, label }) => {
  return (
    <StyledItem>
      {icon}
      <span className='text'>{label}</span>
    </StyledItem>
  )
}

export default SelectItems

const StyledItem = styled.div`
    display:flex;
    align-items:center;
    gap:15px;
    cursor:pointer;
    .text{
        font-size:${props=>props.theme.fs3}
    }
    svg{
        font-size:18px;
    }
`

export const columns = [
    { label: <SelectItems icon={<MdShortText />} label="Богино текст" />, value:'stringInput' },
    { label: <SelectItems icon={<GrTextAlignFull />} label="Урт текст" />, value:'textArea' },
]

// [ stringInput, textArea, number, numberRange, point, date, dateRange, time, timeRange, dropdownSelect, dropdownSelectWithOption, radio, radioWithOption, checkbox, checkboxWithOption ]