import SwitchComponent from "components/library/Switch";
import { InputStyle } from "miscs/elements/Styles";
import React from "react";

const SwitchInput = React.forwardRef(function Search(props, ref) {
    const onChange = (checked) => {
        console.log(`switch to ${checked}`);
      };
    return (
        <InputStyle>
            {props.label && <div className="label">{props.label}</div>}
            <SwitchComponent  onChange={onChange} ref={ref}  />
            <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
        </InputStyle>
    )
})

export default SwitchInput