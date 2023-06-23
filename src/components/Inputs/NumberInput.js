import NumberComponent from "components/library/Number";
import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import { Controller } from "react-hook-form";

const NumberInput = React.forwardRef(function Search(props, ref) {
  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      <Controller
        {...props}
        render={({ field }) => <NumberComponent
          // {...props}
          {...field} 
          ref={ref} 
          min={1}
        />}
      />
      <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
    </InputStyle>
  )
});

export default NumberInput