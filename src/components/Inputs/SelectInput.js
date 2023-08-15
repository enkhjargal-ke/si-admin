import SelectComponent, { Option as SelectOption } from "components/library/Select";
import { InputStyle } from "miscs/elements/Styles";
import { Controller } from "react-hook-form"
import React from "react";
export const Option = SelectOption

const SelectInput = (props) =>{
    return(
        <InputStyle custom={props.customStyle??null}>
            {props.label && <div className="label">{props.label}{props?.rules?.required ? <span className="req">*</span> : ``}</div>}
            {/* <InputComponent status={props.error ? `error` : ``} {...props} ref={ref} /> */}
            <Controller
                // ref={ref}
                {...props}
                render={({ field }) => 
                <SelectComponent
                    status={props.error?`error`:``}
                    {...props}
                    allowClear
                    {...field}
                 >{props.children}</SelectComponent>}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
}

export default SelectInput