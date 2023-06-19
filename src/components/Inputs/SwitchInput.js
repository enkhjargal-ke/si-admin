import SwitchComponent from "components/library/Switch";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";
import { Controller } from "react-hook-form";

const SwitchInput = React.forwardRef(function Search(props, ref) {
    const onChange = (checked) => {
        console.log(`switch to ${checked}`);
    };
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <Controller
                {...props}
                render={({ field }) => <SwitchComponent
                    {...field} onChange={onChange} ref={ref}
                />}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default SwitchInput