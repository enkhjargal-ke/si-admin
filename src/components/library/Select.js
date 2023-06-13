import React from 'react'
import { Select } from "antd"

const SelectComponent = (props) => {
  return <Select {...props} />
}

export default SelectComponent

export const Option = (props) => {
  return <Select.Option {...props} />
}
