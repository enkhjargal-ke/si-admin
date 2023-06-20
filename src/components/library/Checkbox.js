import React from 'react'
import { Checkbox } from 'antd'

const CheckboxComponent = (props) => {
  return (
      <Checkbox {...props} >{props.children}</Checkbox>
  )
}

export default CheckboxComponent

