import { ConfigProvider, Menu } from 'antd';
import React from 'react'

const MenuComponent = (props) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Menu {...props} />
    </ConfigProvider>
  )
}

export default MenuComponent
