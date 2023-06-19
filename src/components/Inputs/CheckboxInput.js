import CheckboxComponent from "components/library/Checkbox";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";
import { Controller } from "react-hook-form";

const CheckboxInput = React.forwardRef(function Search(props, ref) {
    const onChange = (checkedValues) => {
        console.log('checked = ', checkedValues);
    };
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <Controller
                {...props}
                render={({ field }) => <CheckboxComponent
                    {...field} ref={ref}
                />}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default CheckboxInput