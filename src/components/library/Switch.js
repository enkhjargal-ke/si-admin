import React from 'react'
import { Switch } from 'antd'

const SwitchComponent = (props) => {
  return (
    <Switch {...props} >{props.children}</Switch>
  )
}

export default SwitchComponent

