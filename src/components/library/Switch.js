import React from 'react'
import { Switch, ConfigProvider } from 'antd'

const SwitchComponent = (props) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Switch {...props} >{props.children}</Switch>
    </ConfigProvider>
  )
}

export default SwitchComponent

