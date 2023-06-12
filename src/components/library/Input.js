import React from "react"
import { Input } from "antd";


const InputComponent = (props) => {
  return <Input {...props} />
}

export default InputComponent


export const PasswordInput = (props) => {
  return <Input.Password {...props} />
}
