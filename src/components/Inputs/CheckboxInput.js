import CheckboxComponent from "components/library/Checkbox";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";
import { Controller } from "react-hook-form";

const CheckboxInput = React.forwardRef(function Search(props, ref) {
    return (
        <InputStyle custom={props.customStyle ?? null}>
            {props.label && <div className="label">{props.label}</div>}
            <Controller
                // ref={ref}
                {...props}
                render={({ field }) => <CheckboxComponent
                    {...field}
                    checked={props.checked}
                    onChange={props.onChange}
                    // ref={field.ref}
                    ref={ref}
                />}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default CheckboxInput