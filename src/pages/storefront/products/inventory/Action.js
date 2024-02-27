import React, { useEffect } from 'react';
import styled from 'styled-components';
import { TextInput, Switch } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';

const initial = {
   stock: 0,
   canSupply: true,
   isPublished: true,
   images: 'string',
};

const Action = () => { //{ data }
   const { control, reset } = useForm({ mode: 'onChange', defaultValues: initial });

   useEffect(() => {
      reset({});
   }, []);

   return (
      <StyledContent>
         <div className="rows">
            <Controller
               name="canSupply"
               control={control}
               render={({ field }) => {
                  return (
                     <Switch
                        checked={field.value}
                        label="Үлдэгдэлээс үл хамааран захиалга авах"
                        onChange={(e) => field.onChange(e)}
                        tooltip="Үлдэгдэл дууссан байсан ч захиалга авах боломжтой болно"
                     />
                  );
               }}
            />

            <TextInput
               control={control}
               name="stock"
               // onlyInp
               //    disabled={product.hasVariants}
               rules={{
                  required: 'Үлдэгдлийн тоо',
                  valueAsNumber: true,
               }}
               type="number"
               label="Үлдэгдлийн тоо ширхэг"
               placeholder="0"
            />

            <Controller
               name="isPublished"
               control={control}
               render={({ field }) => {
                  return (
                     <Switch
                        onChange={(e) => field.onChange(e)}
                        checked={field.value}
                        label="Дэлгүүр дээр харагдана"
                        tooltip={field.value ? null : 'Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй'}

                        // checked={field.value}
                        // label="Үлдэгдэлээс үл хамааран захиалга авах"
                        // onChange={(e) => field.onChange(e)}
                        // tooltip="Үлдэгдэл дууссан байсан ч захиалга авах боломжтой болно"
                     />
                     // <Checkbox
                     //    onChange={(e) => field.onChange(e)}
                     //    checked={field.value}
                     //    label="Дэлгүүр дээр харагдана"
                     //    tooltip={field.value ? null : 'Хаалттай үед бүтээгдэхүүн дэлгүүр дээр харагдахгүй'}
                     //    // padding="0px 0px 30px 0px"
                     // />
                  );
               }}
            />
         </div>
         <div className='variant_sector'>
               variants
         </div>
      </StyledContent>
   );
};

export default Action;

const StyledContent = styled.div`
   .rows {
      display: grid;
      // align-items:flex-start;
      grid-template-columns: 1fr 1fr;
      grid-column-gap: 40px;
      margin-bottom:30px;
   }
`;
