import { PasswordInput } from 'components/library/Input';
import React from 'react';
import { InputStyle } from 'utils/elements/Styles';
import { Controller } from 'react-hook-form';

// ({ options, disabled, trigger, isGroup, ...props }, forwardRef)
const InputPassword = React.forwardRef(function Search(props, ref) {
   return (
      <InputStyle>
         {/* {props.label && <div className="label">{props.label}</div>} */}
         {props.label && (
            <div className="label">
               {props.label}
               {props?.rules?.required ? <span className="req">*</span> : ``}
            </div>
         )}
         <Controller
            control={props.control}
            name={props.name}
            rules={props.rules}
            ref={ref}
            render={({ field, fieldState }) => (
               <>
                  <PasswordInput
                     status={fieldState.error ? `error` : ``}
                     placeholder={props.placeholder ?? ''}
                     {...field}
                     disabled={props.disabled}
                     ref={field.ref}
                     // onChange={(e) => {
                     //    if (props.onChange) {
                     //       props.onChange(e);
                     //    }
                     //    field.onChange(e);
                     // }}
                  />
                  <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
               </>
            )}
         />

         {/* {props.error&&<div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>} */}
      </InputStyle>
   );
});

export default InputPassword;
