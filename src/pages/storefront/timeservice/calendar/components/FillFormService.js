import React, { useEffect } from 'react';
import { styled } from 'styled-components';
import { TextInput, Button, Checkbox, SelectInput, DatePicker } from 'components/custom';
import { useFieldArray } from 'react-hook-form';

const FillFormService = ({ formdata, control, setValue }) => {
   const { fields, update } = useFieldArray({ control, name: 'booking_form_data' });
   useEffect(() => {
      setValue(
         'booking_form_data',
         formdata?.fields?.map((item) => ({
            ...item,
            ...(item.type === 'radio'
               ? { value_array: [] }
               : {
                    value: '',
                 }),
            // name: item.label,
            // price: item.price,
            // count: 0,
         }))
      );
   }, [formdata]);
   // console.log(fields);
   return (
      <StyledContainer>
         {fields?.map((item, index) => (
            <FormField fields={fields} update={update} control={control} index={index} key={index} data={item}></FormField>
            // <FormField control={control} index={index} key={index} data={item}></FormField>
         ))}
      </StyledContainer>
   );
};
// date;
export default FillFormService;
const StyledContainer = styled.div``;
const FormField = ({ data, index, fields, update, control }) => {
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
            // value={data.value}
            // onChange={(name, value) => {
            //    update(index, { ...fields[index], value: value });
            // }}
         />
      );
   }
   if (data?.type === 'radio') {
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               {data?.choices?.map((item, ind) => {
                  return (
                     <div key={ind} className="item">
                        <Checkbox
                           checked={data?.value_array?.find((value) => item === value) ? true : false}
                           onChange={() => {
                              data?.value_array?.find((value) => item === value)
                                 ? update(index, {
                                      ...fields[index],
                                      value_array: data?.value_array?.filter((element) => element !== item),
                                   })
                                 : update(index, {
                                      ...fields[index],
                                      value_array: [...(data?.value_array ?? []), item],
                                   });
                           }}
                           label={item}
                        />

                        {/* <span className="name">{item}</span> */}
                     </div>
                  );
               })}
            </div>
         </StyledCheckbox>
      );
   }
   if (data?.type === 'select') {
      console.log(data.value);
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               <SelectInput
                  value={data.value}
                  onChange={
                     (value) => {
                        update(index, { ...fields[index], value: value });
                     }
                     //
                  }
                  options={data?.choices?.map((item) => ({ value: item, label: item }))}
               />
               {/* {data?.choices?.map((item, ind) => {
                  return (
                     <div key={ind} className="item">
                        <Checkbox
                           checked={data.value === item}
                           onChange={() => {
                              update(index, { ...fields[index], value: item });
                           }}
                           label={item}
                        />
                     </div>
                  );
               })} */}
            </div>
         </StyledCheckbox>
      );
   }
   if (data?.type === 'checkbox') {
      return (
         <StyledCheckbox>
            <div className="label">{data?.label}</div>
            <div className="items">
               {data?.choices?.map((item, ind) => {
                  return (
                     <div key={ind} className="item">
                        <Checkbox
                           checked={data.value === item}
                           onChange={() => {
                              update(index, { ...fields[index], value: item });
                           }}
                           label={item}
                        />

                        {/* <span className="name">{item}</span> */}
                     </div>
                  );
               })}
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
                  rules={
                     data?.required
                        ? {
                             required: `${data.label} оруулна уу`,
                          }
                        : {}
                  }
                  value={data?.value}
                  onChange={(e, date, d) => {
                     update(index, { ...fields[index], value: date });
                  }}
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
