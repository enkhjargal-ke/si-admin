import { PasswordInput } from "components/library/Input";
import React from "react";
import { InputStyle } from 'miscs/elements/Styles';

const InputPassword = React.forwardRef(function Search(props, ref) {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <PasswordInput status={props.error?`error`:``} {...props} ref={ref} />
            <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
        </InputStyle>
    )
});

export default InputPassword