import React from 'react'
import DatePicker from 'components/library/DatePicker'
import { Controller } from "react-hook-form";
import { InputStyle } from 'miscs/elements/Styles';
import dayjs from 'dayjs';

const DateInput = (props) => {
  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      <Controller
        {...props}
        render={({ field }) => <DatePicker
          {...props}
          {...field}
          onChange={(e, datestr) => {
            console.log(field, "fields")
            
            // console.log(e.target?.date)
            // if (props.onChange) {
            //   props.onChange( props.name, datestr ? new Date(datestr)?.toISOString()?.slice(0, 10) : null)
            // }
            field.onChange(e);
          }}
          // defaultValue={dayjs('2015-01-01', "YYYY-MM-DD")} 
        />}
      />
      <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
    </InputStyle>
  )
};

export default DateInput