import React from "react"
import Input  from "antd/es/input";
import { Tooltip } from 'antd';


export const TooltipComp = ({ children, tooltip }) => {
  return tooltip ? (
     <Tooltip trigger={['focus']} title={tooltip} placement="topLeft" overlayClassName="numeric-input">
        {children}
     </Tooltip>
  ) : (
     children
  );
};

const InputComponent = React.forwardRef(function Search(props, ref) {
  return (
    <Input {...props} ref={ref} />
  )
});

export default InputComponent;


export const PasswordInput = React.forwardRef(function Search(props, ref) {
  return (
    <Input.Password  {...props} ref={ref} />
  )
});

const { TextArea } = Input;

export const TextAreaInputComponent = React.forwardRef(function Search(props, ref) {
  return (
    <TextArea {...props} ref={ref} />
  )
});

