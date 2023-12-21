import React from 'react'
import { DatePicker } from "antd"

const DatePickerComponent = React.forwardRef(function Search(props, ref) {
  return <DatePicker size="small" {...props} format={"YYYY-MM-DD"} ref={ref} />
  
});

export default DatePickerComponent;