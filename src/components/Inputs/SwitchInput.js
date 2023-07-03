import SwitchComponent from "components/library/Switch";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";

const SwitchInput = React.forwardRef(function Search(props, ref) {
    
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}{props?.rules?.required ? <span className="req">*</span> : ``}</div>}
            <SwitchComponent
                {...props.register}
                {...props}
                checked={props.value}
                onChange={checked=>props.onChange(props.register.name, checked)}
                ref={ref}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default SwitchInput