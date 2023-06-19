import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import InputComponent from 'components/library/Input';
import { Controller } from "react-hook-form";

const TextInput = React.forwardRef(function Search(props, ref) {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            {/* <InputComponent status={props.error ? `error` : ``} {...props} ref={ref} /> */}

            <Controller
                {...props}
                render={({ field }) => <InputComponent
                    {...field} ref={ref}
                />}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>

    )
});

export default TextInput


