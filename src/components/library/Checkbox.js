import React from 'react'
import { Checkbox, ConfigProvider } from 'antd'

const CheckboxComponent = (props) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Checkbox.Group {...props} >{props.children}</Checkbox.Group>
    </ConfigProvider>
  )
}

export default CheckboxComponent

