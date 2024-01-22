import { Button, Checkbox, SelectInput, TextInput } from 'components/custom';
import React from 'react';
import { Controller, useController, useForm } from 'react-hook-form';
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
const SelectPolicy = ({ name, data, setValue, control }) => {
   // const { field } = useController({ control, name:'policy' })
   // const {
   //    handleSubmit,
   //    control,
   //    formState: { isDirty },
   // } = useForm({ defaultValues: data ?? initial });
   // console.log(data)
   // const onSubmit = (data) => {
   //    console.log("data, --->", data)
   //    setValue('policy', data);
   // };
   // const handleSubmitWithoutPropagation = (e) => {
   //    e.preventDefault();
   //    e.stopPropagation();
   //    handleSubmit(onSubmit)(e);
   //  };

   return (
      <WrapperBox padding="24px">
         <SelectPolicyC
         // onSubmit={handleSubmitWithoutPropagation}
         >
            <TextInput
               autoFocus={true}
               name="policy.name"
               label="Нэр"
               control={control}
               rules={{ required: 'Нэр оруулна уу' }}
               placeholder="Нэр..."
            />
            <TextInput
               name="policy.description"
               label="Тайлбар"
               control={control}
               rules={{ required: 'Тайлбар оруулна уу' }}
               placeholder="Тайлбар..."
            />
            <TextInput
               name="policy.terms_of_service"
               label="Үйлчилгээний нөхцөл"
               control={control}
               rules={{ required: 'Үйлчилгээний нөхцөл оруулна уу' }}
               placeholder="Үйлчилгээний нөхцөл..."
            />
            <SelectInput
               name="policy.cancellation"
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
               name="policy.reschedule"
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
                  name={`policy.must_check`}
                  render={({ field }) => {
                     return <Checkbox onChange={(e) => field.onChange(e)} checked={field.value} label="Заавал бөглөх" />;
                  }}
               />
               {/* <p onClick={handleSubmitWithoutPropagation} disabled={!isDirty} type="button" className="main">
                  Хадгалах
               </p> */}
            </div>
         </SelectPolicyC>
      </WrapperBox>
   );
};

export default SelectPolicy;
const SelectPolicyC = styled.div`
   height: auto;
   .bottom {
      display: flex;
      justify-content: space-between;
   }
`;
