import React from "react"
import { ConfigProvider, Input } from "antd";

const InputComponent = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Input {...props} ref={ref} />
    </ConfigProvider>
  )
});

export default InputComponent;


export const PasswordInput = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <Input.Password  {...props} ref={ref} />
    </ConfigProvider>
  )
});

const { TextArea } = Input;

export const TextAreaInputComponent = React.forwardRef(function Search(props, ref) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "rgb(77, 185, 170)"
        },
      }}
    >
      <TextArea {...props} ref={ref} />
    </ConfigProvider>
  )
});

