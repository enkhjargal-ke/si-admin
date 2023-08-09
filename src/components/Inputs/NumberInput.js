import NumberComponent from "components/library/Number";
import React from "react";
import { InputStyle } from 'miscs/elements/Styles';
import { Controller } from "react-hook-form";

const NumberInput = React.forwardRef(function Search(props, ref) {
  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      {props.control
        ? <Controller
          {...props}
          render={({ field }) => <NumberComponent
            // {...props}
            {...field}
            ref={ref}
            min={1}
          />}
        />
        : <NumberComponent
          {...props.register}
          {...props}
          ref={ref}
          // min={0}
          onChange={value => props.onChange(props.register.name, value ? parseFloat(value) : null )}
          formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          parser={value => value.replace(/\$\s?|(,*)/g, '')}
        />
      }
      <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
    </InputStyle>
  )
});

export default NumberInput

