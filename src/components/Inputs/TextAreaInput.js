import React from 'react';
// import { TextAreaInputComponent } from 'components/library/Input';
import Input  from "antd/es/input";
const { TextArea } = Input;
import { InputStyle } from 'utils/elements/Styles';
import { Controller } from 'react-hook-form';

const TextAreaInput = React.forwardRef(function Search(props, ref) {
   return (
      <InputStyle>
         {props.label && <div className="label">{props.label}</div>}
         {props.control ? (
            <Controller
               control={props.control}
               rules={props.rules}
               name={props.name}
               ref={ref}
               render={({ field, fieldState }) => (
                  <TextArea {...props} {...field} status={fieldState.error ? `error` : ``} ref={field.ref} />
               )}
            />
         ) : (
            <TextArea {...props} status={props.error ? `error` : ``} ref={ref} />
         )}

         <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
      </InputStyle>
   );
});

export default TextAreaInput;
