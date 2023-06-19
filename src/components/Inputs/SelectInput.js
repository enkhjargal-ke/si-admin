import SelectComponent from "components/library/Select";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";

const SelectInput = React.forwardRef(function Search(props, ref) {
    const onChange = (value) => {
        console.log(`selected ${value}`);
    };
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <SelectComponent
                size={props.size}
                defaultValue={props.options[0]}
                style={{ width: props.width }}
                allowClear
                options={props.options}
                onChange={onChange}
                ref={ref}
            />
            <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default SelectInput