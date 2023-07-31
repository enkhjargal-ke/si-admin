import React from 'react'
import { Select } from "antd"

const SelectComponent = React.forwardRef(function Search(props, ref) {
  return (
    <Select className={props.defaultStyle?``:'styled_select'} {...props} ref={ref} >{props.children}</Select>
  )
});

export default SelectComponent;


export const OptionComponent = React.forwardRef(function Search(props, ref) {
  return (
    <Select.Option {...props} ref={ref} />
  )
});

