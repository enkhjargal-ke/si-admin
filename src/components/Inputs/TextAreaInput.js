import React from "react";
import { TextAreaInputComponent } from 'components/library/Input';
import { InputStyle } from 'utils/elements/Styles';
import { Controller } from "react-hook-form";

const TextAreaInput = React.forwardRef(function Search(props, ref) {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            {
                props.control ?
                    <Controller
                        {...props}
                        render={({ field }) => <TextAreaInputComponent
                            {...props} {...field} status={props.error ? `error` : ``} ref={ref}
                        />}
                    />
                    : <TextAreaInputComponent {...props} status={props.error ? `error` : ``} ref={ref} />
            }

            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default TextAreaInput;
