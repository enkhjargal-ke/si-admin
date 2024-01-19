import { Button, Checkbox, SelectInput, TextInput } from 'components/custom';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { styled } from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';

const cancellationOptions = Object.freeze([
   { value: 'flexible', label: 'flexible' },
   { value: 'moderate', label: 'moderate' },
   { value: 'strict', label: 'strict' },
]);
const rescheduleOptions = Object.freeze([
   { value: 'flexible', label: 'flexible' },
   { value: 'moderate', label: 'moderate' },
   { value: 'strict', label: 'strict' },
]);
const initial = {
   name: '',
   description: '',
   terms_of_service: '',
   must_check: false,
   cancellation: '',
   reschedule: '',
};
const SelectPolicy = ({ name, data, setValue }) => {
   const {
      handleSubmit,
      control,
      formState: { isDirty },
   } = useForm({ defaultValues: data ?? initial });
   console.log(data)
   const onSubmit = (data) => {
      setValue('policy', data);
   };
   return (
      <WrapperBox padding="24px">
         <SelectPolicyC
            onSubmit={(e) => {
               e.stopPropagation();
               handleSubmit((data) => onSubmit(data))(e);
            }}
         >
            <TextInput name="name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
            <TextInput
               name="description"
               label="Тайлбар"
               control={control}
               rules={{ required: 'Тайлбар оруулна уу' }}
               placeholder="Тайлбар..."
            />
            <TextInput
               name="terms_of_service"
               label="Үйлчилгээний нөхцөл"
               control={control}
               rules={{ required: 'Үйлчилгээний нөхцөл оруулна уу' }}
               placeholder="Үйлчилгээний нөхцөл..."
            />
            <SelectInput
               name="cancellation"
               rules={{ required: 'Cancellation' }}
               control={control}
               label="Cancellation"
               // isMulti
               placeholder="Cancellation"
               options={cancellationOptions}
               selectValue="value"
               selectLabel="label"
            />
            <SelectInput
               name="reschedule"
               rules={{ required: 'Reschedule' }}
               control={control}
               label="Reschedule"
               placeholder="Reschedule..."
               options={rescheduleOptions}
               selectValue="value"
               selectLabel="label"
            />
            <div className="bottom">
               <Controller
                  control={control}
                  name={`must_check`}
                  render={({ field }) => {
                     return <Checkbox onChange={(e) => field.onChange(e)} checked={field.value} label="Заавал бөглөх" />;
                  }}
               />
               <Button disabled={!isDirty} type="submit" className="main">
                  Хадгалах
               </Button>
            </div>
         </SelectPolicyC>
      </WrapperBox>
   );
};

export default SelectPolicy;
const SelectPolicyC = styled.form`
   .bottom {
      display: flex;
      justify-content: space-between;
   }
`;
