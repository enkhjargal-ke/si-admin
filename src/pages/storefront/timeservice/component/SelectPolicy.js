import { Checkbox, SelectInput, TextInput } from 'components/custom';
import React from 'react';
import { Controller } from 'react-hook-form';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';

const cancellationOptions = Object.freeze([
   { value: 'flexible', label: 'Уян хатан' },
   { value: 'moderate', label: 'Дунд' },
   { value: 'strict', label: 'Хатуу' },
]);
const rescheduleOptions = Object.freeze([
   { value: 'flexible', label: 'Уян хатан' },
   { value: 'moderate', label: 'Дунд' },
   { value: 'strict', label: 'Хатуу' },
]);
const SelectPolicy = ({ control }) => {
   return (
      <WrapperBox padding="24px">
         <SelectPolicyC
         // onSubmit={handleSubmitWithoutPropagation}
         >
            <TextInput name="policy.name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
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
               rules={{ required: 'Цуцлалт оруулна уу' }}
               control={control}
               label="Цуцлалт"
               // isMulti
               isClearable={false}
               placeholder="Цуцлалт"
               options={cancellationOptions}
               selectValue="value"
               selectLabel="label"
            />
            <SelectInput
               name="policy.reschedule"
               rules={{ required: 'Хуваарь өөрчлөлт оруулна уу' }}
               control={control}
               isClearable={false}
               label="Хуваарь өөрчлөлт"
               placeholder="Хуваарь өөрчлөлт..."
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
