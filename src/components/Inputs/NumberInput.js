import NumberComponent from "components/library/Number";
import React from "react";
import { InputStyle } from 'miscs/elements/Styles';

const NumberInput = React.forwardRef(function Search(props, ref) {
  return (
    <InputStyle>
      {props.label && <div className="label">{props.label}</div>}
      <NumberComponent status={props.error?`error`:``} min={1} {...props} ref={ref} />
      <div className={`error_message ${props.error?.message?`err_active`:``}`}>{props.error?.message}</div>
    </InputStyle>
  )
});

export default NumberInput