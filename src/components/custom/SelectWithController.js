import React from 'react';
import { Controller } from 'react-hook-form';
import { TextInputStyle } from './TextInput';
import { TooltipWithTrigger, Select } from 'components/custom';

function SelectWithController({ sizes = 'md', width, tooltip, label, className, onlyInp, ...props }) {
   const inputprops = { width, sizes };
   return (
      <TextInputStyle justinp={onlyInp ? onlyInp?.toString() : ``} className={className}>
         {label && (
            <label className="label">
               {label}
               {props?.rules?.required ? <span className="req">*</span> : ``}
               {tooltip && <TooltipWithTrigger insideInp content={tooltip} className="toooltipv2" />}
            </label>
         )}
         <Controller
            // {...controller}
            control={props.control}
            rules={props.rules}
            name={props.name}
            render={({ field }) => {
               return (
                  <Select
                     // id={id}
                     // additionOnChange={props.onChange}
                     {...field}
                     {...props}
                     {...inputprops}
                     width={width ?? '100%'}
                     // error={fieldState?.error}
                  />
               );
            }}
         />
      </TextInputStyle>
   );
}

export default SelectWithController;
