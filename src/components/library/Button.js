import React from 'react'
import { Button, ConfigProvider } from 'antd'

const ButtonComponent = (props) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Button {...props} >{props.children}</Button>
    </ConfigProvider>
  )
}

export default ButtonComponent

