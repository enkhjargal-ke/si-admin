import React from 'react'
import { Checkbox } from 'antd'

const CheckboxComponent = (props) => {
  return (
      <Checkbox.Group {...props} >{props.children}</Checkbox.Group>
  )
}

export default CheckboxComponent

