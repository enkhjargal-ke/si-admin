import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import InputComponent from 'components/library/Input';
import { Controller } from "react-hook-form";


export const TextInput = React.forwardRef(function Search(props, ref) {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}{props?.rules?.required ? <span className="req">*</span> : ``}</div>}
            {props.control
                ? <Controller
                    {...props}
                    ref={ref}
                    render={({ field }) => <InputComponent
                        {...props}
                        status={props.error ? `error` : ``}
                        {...field}
                        onChange={e => {
                            if (props.onChange) {
                                props.onChange(e)
                            }
                            field.onChange(e);
                        }}
                        ref={field.ref}
                    />}
                />
                : <InputComponent
                    {...props.register}
                    {...props}
                    onChange={e => props.onChange(e.target.name, e.target.value)}
                    status={props.error ? `error` : ``}
                    ref={ref}
                />
            }
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
});

export default TextInput



