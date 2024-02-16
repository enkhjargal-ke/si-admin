import React, { useEffect } from 'react';
import { styled } from 'styled-components';
import { TextInput, Button, Checkbox, SelectInput, DatePicker } from 'components/custom';
import { Controller, useFieldArray } from 'react-hook-form';

const FillFormService = ({ formdata, control, setValue }) => {
   useEffect(() => {
      setValue(
         'booking_form_data',
         formdata?.fields?.map((item) => {
            // console.log(item);
            return {
               ...item,
               ...(item.type === 'checkbox'
                  ? { value_array: [] }
                  : {
                       value: '',
                    }),
            };
         })
      );
   }, [formdata]);
   // console.log(fields);
   return (
      <StyledContainer>
         {formdata?.fields?.map((item, index) => (
            <FormField control={control} index={index} key={index} data={item}></FormField>
         ))}
      </StyledContainer>
   );
};
// date;
export default FillFormService;
const StyledContainer = styled.div``;
const FormField = ({ data, index, control }) => {
   if (data?.type === 'text' || data?.type === 'textarea' || data?.type === 'number') {
      return (
         <TextInput
            label={data.label}
            rules={
               data?.required
                  ? {
                       required: `${data.label} оруулна уу`,
                    }
                  : {}
            }
            name={`booking_form_data.${index}.value`}
            control={control}
            type={data?.type}
            placeholder={data?.placeholder}
         />
      );
   }
   if (data?.type === 'checkbox') {
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               <Controller
                  control={control}
                  name={`booking_form_data.${index}.value_array`}
                  rules={
                     data?.required
                        ? {
                             required: `${data.label} оруулна уу`,
                          }
                        : {}
                  }
                  render={({ field }) =>
                     data?.choices?.map((item, ind) => {
                        return (
                           <div key={ind} className="item">
                              <Checkbox
                                 checked={field?.value?.find((value) => item === value) ? true : false}
                                 onChange={() => {
                                    field?.value?.find((value) => item === value)
                                       ? field.onChange(field?.value?.filter((element) => element !== item))
                                       : field.onChange([...(field.value ?? []), item]);
                                 }}
                                 label={item}
                              />
                           </div>
                        );
                     })
                  }
               />
            </div>
         </StyledCheckbox>
      );
   }
   if (data?.type === 'select') {
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               <SelectInput
                  options={data?.choices?.map((item) => ({ value: item, label: item }))}
                  name={`booking_form_data.${index}.value`}
                  control={control}
                  rules={
                     data?.required
                        ? {
                             required: `${data.label} оруулна уу`,
                          }
                        : {}
                  }
               />
            </div>
         </StyledCheckbox>
      );
   }
   if (data?.type === 'radio') {
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               <Controller
                  control={control}
                  name={`booking_form_data.${index}.value`}
                  rules={
                     data?.required
                        ? {
                             required: `${data.label} оруулна уу`,
                          }
                        : {}
                  }
                  render={({ field }) =>
                     data?.choices?.map((item, ind) => {
                        return (
                           <div key={ind} className="item">
                              <Checkbox onChange={() => field.onChange(item)} checked={field.value === item} label={item} />
                           </div>
                        );
                     })
                  }
               />
            </div>
         </StyledCheckbox>
      );
   }
   if (data?.type === 'date') {
      return (
         <StyledCheckbox>
            <div className="items">
               <DatePicker
                  width="100%"
                  label={data?.label}
                  control={control}
                  name={`booking_form_data.${index}.value`}
                  rules={
                     data?.required
                        ? {
                             required: `${data.label} оруулна уу`,
                          }
                        : {}
                  }
               />
            </div>
         </StyledCheckbox>
      );
   }
};
const StyledCheckbox = styled.div`
   display: flex;
   flex-direction: column;
   gap: 15px;
   margin-top: 20px;
   .items {
      display: flex;
      flex-direction: column;
      gap: 20px;
   }
`;
