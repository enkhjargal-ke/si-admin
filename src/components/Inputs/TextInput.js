import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import InputComponent from 'components/library/Input';
import { Input } from "antd";
import { Controller } from "react-hook-form";

const TextInput = (props) => {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}{props?.rules?.required ? <span className="req">*</span> : ``}</div>}
            <Controller
                {...props}
                render={({ field }) => <InputComponent
                    status={props.error ? `error` : ``}
                    placeholder={props.placeholder ?? ""} 
                    {...field}
                    onChange={e => {
                        if(props.onChange){
                            props.onChange(e)
                        }
                        field.onChange(e);
                    }}
                />}f
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
}

export default TextInput


export const PasswordInput = (props) => {
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}{props?.rules?.required ? <span className="req">*</span> : ``}</div>}
            <Controller
                {...props}
                render={({ field }) => <Input.Password status={props.error ? `error` : ``} placeholder={props.placeholder ?? ""} {...field} />}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
}



