import React from 'react'
import DatePicker from 'components/library/DatePicker'
import { InputStyle } from 'miscs/elements/Styles';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

var isDate = function(date) {
  return (new Date(date) !== "Invalid Date") && !isNaN(new Date(date));
}

const DateInput = (props) => {
  const dateVal = (val) =>{
    if(val){
      return dayjs(isDate(val) ? val : new Date().toISOString().slice(0, 10), "YYYY-MM-DD")
    }else{
      return ""
    }
  }

  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      <DatePicker
        {...props.register}
        {...props}
        value={dateVal(props.value)}
        defaultValue={dateVal(props.defaultValue)}
        onChange={value => props.onChange(props.register.name, value?.$d ?value?.$d.toISOString().slice(0, 10) : null )}
        format={"YYYY-MM-DD"}
        placeholder="Огноо"
      />
      <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
    </InputStyle>
  )
};

export default DateInput