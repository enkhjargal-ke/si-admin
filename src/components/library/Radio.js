import React from 'react'
import { Radio, ConfigProvider } from "antd"

const RadioComponent = (props) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Radio {...props} />
    </ConfigProvider>
  )
}

export default RadioComponent