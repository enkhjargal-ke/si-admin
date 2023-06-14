import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import InputComponent from 'components/library/Input';

const TextInput = React.forwardRef(function Search(props, ref) {
    console.log(props.onChange)
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <InputComponent status={props.error? `error`: ``} {...props} ref={ref} />
            <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
        </InputStyle>
    )
});
  
export default TextInput