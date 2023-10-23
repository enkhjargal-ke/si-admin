import React from 'react';
import { InputStyle } from 'utils/elements/Styles';
import InputComponent, { TooltipComp } from 'components/library/Input';
import { Controller } from 'react-hook-form';
// import Tooltip from 'components/custom/Tooltip';

export const TextInput = React.forwardRef(function Search({onlyInp, width, ...props}, ref) {
   return (
      <InputStyle onlyInp={onlyInp??``} width={width} className={props.className??``}>
         {props.label && (
            <div className="label">
               <div>
                  {props.label}
                  {props?.rules?.required ? <span className="req">*</span> : ``}
               </div>
               {/* <Tooltip title="heeeeeeeeey" /> */}
            </div>
         )}

         {props.control ? (
            <Controller
               control={props.control}
               rules={props.rules}
               name={props.name}
               render={({ field, fieldState }) => {
                  return (
                     <TooltipComp tooltip={props.tooltip}>
                        <InputComponent
                           status={fieldState.error ? `error` : ``}
                           {...props}
                           {...field}
                           onChange={(e) => {
                              if (props.onChange) {
                                 props.onChange(e);
                              }
                              field.onChange(e);
                           }}
                           ref={field.ref}
                        />
                        <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
                     </TooltipComp>
                  );
               }}
            />
         ) : (
            <TooltipComp>
               <InputComponent
                  {...props.register}
                  {...props}
                  onChange={(e) => props.onChange(e.target.name, e.target.value)}
                  status={props.error ? `error` : ``}
                  ref={ref}
               />
               {props.error?.message && <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>}
            </TooltipComp>
         )}
      </InputStyle>
   );
});

export default TextInput;
