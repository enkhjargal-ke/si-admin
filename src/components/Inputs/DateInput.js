import React from 'react'
import DatePicker from 'components/library/DatePicker'
import { InputStyle } from 'miscs/elements/Styles';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const DateInput = (props) => {
  const dateVal = (val) =>{
    if(val){
      return dayjs(new Date(val).toISOString(), "YYYY-MM-DD HH:mm:ss")
    }else{
      return null
    }
  }

  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      <DatePicker
        {...props.register}
        {...props}
        value={dateVal(props.value)} // default value gaasa zorno
        // onChange={value => props.onChange(props.register.name, value?.$d ?value?.$d.toISOString().slice(0, 10) : null )}
        onChange={value => props.onChange(props.register.name, value, props.type)}
        format={"YYYY-MM-DD"}
        placeholder="Огноо"
      />
      <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
    </InputStyle>
  )
};

export default DateInput