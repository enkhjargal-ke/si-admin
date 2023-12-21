import React from 'react';
import DatePicker from 'components/library/DatePicker';
import { InputStyle } from 'utils/elements/Styles';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { Controller } from 'react-hook-form';
dayjs.extend(customParseFormat);

const DateInput = (props) => {
   const dateVal = (val) => {
      if (val) {
         return dayjs(new Date(val).toISOString(), 'YYYY-MM-DD HH:mm:ss');
      } else {
         return null;
      }
   };

   return (
      <InputStyle>
         {props.label && (
            <div className="label">
               {props.label}
               {props?.rules?.required ? <span className="req">*</span> : ``}
            </div>
         )}
         {props.control ? (
            <Controller
               control={props.control}
               rules={props.rules}
               name={props.name}
               render={({ field, fieldState }) => {
                  return (
                     <>
                        <DatePicker
                           {...field}
                           {...props}
                           status={fieldState.error ? `error` : ``}
                           value={dateVal(field.value)} // default value gaasa zorno
                           ref={field.ref}
                           // onChange={(value) => props.onChange(props.register.name, value, props.type)}
                           format={'YYYY-MM-DD'}
                           placeholder="Огноо"
                        />
                        <div className={`error_message ${fieldState.error?.message ? `err_active` : ``}`}>{fieldState.error?.message}</div>
                     </>
                  );
               }}
            />
         ) : (
            <>
               {' '}
               <DatePicker
                  {...props.register}
                  {...props}
                  value={dateVal(props.value)} // default value gaasa zorno
                  onChange={(value) => props.onChange(props.register.name, value, props.type)}
                  format={'YYYY-MM-DD'}
                  placeholder="Огноо"
               />
               <div className={`error_message ${props.error?.message ? `err_active` : ``}`}>{props.error?.message}</div>
            </>
         )}
      </InputStyle>
   );
};

export default DateInput;
