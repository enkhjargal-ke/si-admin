import React from 'react'
import { Select, ConfigProvider } from "antd"

const SelectComponent = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Select {...props} ref={ref} />
    </ConfigProvider>
  )
});

export default SelectComponent;


export const OptionComponent = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Select.Option {...props} ref={ref} />
    </ConfigProvider>
  )
});

