import React from "react"
import { Input } from "antd";

const InputComponent = React.forwardRef(function Search(props, ref) {
  return <Input {...props} ref={ref}/>
});

export default InputComponent;


export const PasswordInput = React.forwardRef(function Search(props, ref) {
  return <Input.Password {...props} ref={ref} />
});

