import { PasswordInput } from 'components/library/Input';
import React from 'react';
import { InputStyle } from 'miscs/elements/Styles';
import { Controller } from 'react-hook-form';

const InputPassword = React.forwardRef(function Search(props) {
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
            {...props}
            render={({ field, fieldState }) => (
               <>
                  <PasswordInput
                     status={props.error||fieldState.error ? `error` : ``}
                     placeholder={props.placeholder ?? ''}
                     {...field}
                     disabled={props.disabled}
                     ref={field.ref}
                     onChange={(e) => {
                        if (props.onChange) {
                           props.onChange(e);
                        }
                        field.onChange(e);
                     }}
                  />
                  <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
               </>
            )}
         />

         {props.error&&<div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>}
      </InputStyle>
   );
});

export default InputPassword;
