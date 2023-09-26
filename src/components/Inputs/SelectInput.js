import SelectComponent, { Option as SelectOption } from 'components/library/Select';
import { InputStyle } from 'miscs/elements/Styles';
import { Controller } from 'react-hook-form';
import React from 'react';
export const Option = SelectOption;

const SelectInput = (props) => {
   return (
      <InputStyle custom={props.customStyle ?? null}>
         {props.label && (
            <div className="label">
               {props.label}
               {props?.rules?.required ? <span className="req">*</span> : ``}
            </div>
         )}
         {/* <InputComponent status={props.error ? `error` : ``} {...props} ref={ref} /> */}
         {props.control ? (
            <Controller
               control={props.control}
               rules={props.rules}
               name={props.name}
               render={({ field, fieldState }) => (
                  <>
                     <SelectComponent status={fieldState.error ? `error` : ``} allowClear {...field} {...props}>
                        {props.children}
                     </SelectComponent>
                     <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
                  </>
               )}
            />
         ) : (
            <>
               <SelectComponent status={props.error ? `error` : ``}  allowClear {...props}>
                  {props.children}
               </SelectComponent>
               <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
            </>
         )}
      </InputStyle>
   );
};

export default SelectInput;
