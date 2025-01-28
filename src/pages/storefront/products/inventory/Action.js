import React, { useEffect } from 'react';
import styled from 'styled-components';
import { TextInput, Switch, Button } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';
import Variants from '../container/Variants';
import { useSyncMutation } from 'utils/hooks/useQueries';
import request from 'utils/request';

const initial = {
   stock: 0,
   canSupply: false,
   isPublished: false,
   hasVariants: false,
   // images: 'string',
   variants: [],
};

// const TEnum = {
//    product: 'product',
//    variant: 'variant',
// };

// import {useMutation} from 'react-query';

const Action = ({ data, setAccordion, refetch }) => {
   const { control, reset, watch, setValue, handleSubmit } = useForm({ mode: 'onChange', defaultValues: initial });
   // const { field } = useFieldArray({ control, name:'variants' })

   const { mutate, isLoading } = useSyncMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `inventory?productId=${data?._id}`,
            method: 'put',
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         // if (request.type === TEnum.product) {
         setAccordion(``);
         refetch();
         // }
      },
   });

   useEffect(() => {
      reset({ id: data?._id, ...data?._source });
   }, []);

   // console.log(data)

   const onSubmit = (localdata) => {
      mutate(localdata);

      // ehleed variant aa update hiij duusgaad product update hiigdej baigaa
      // if (watch().hasVariants) {
      //    const dirtyVariants = localdata.variants?.filter((item) => item.isDirty);
      //    dirtyVariants.forEach((item, index) => {
      //       mutate(
      //          { body: item, type: TEnum.variant },
      //          {
      //             onSettled: () => {
      //                if (index + 1 === dirtyVariants?.length) {
      //                   mutate({ body: localdata, type: TEnum.product });
      //                }
      //             },
      //          }
      //       );
      //    });
      // } else {
      //    mutate({ body: localdata, type: TEnum.product });
      // }
   };

   return (
      <StyledContent onSubmit={handleSubmit(onSubmit)}>
         {!watch()?.hasVariants && (
            <div className="rows">
               <Controller
                  name="canSupply"
                  control={control}
                  render={({ field }) => {
                     return (
                        <Switch
                           checked={field.value}
                           label="Үлдэгдэлээс үл хамааран захиалга авах"
                           disabled={watch()?.hasVariants}
                           onChange={(e) => field.onChange(e)}
                           tooltip="Үлдэгдэл дууссан байсан ч захиалга авах боломжтой болно"
                        />
                     );
                  }}
               />

               <TextInput
                  control={control}
                  name="stock"
                  onlyInp
                  disabled={watch()?.hasVariants}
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
         )}

         <div className="variant_sector">{!!data?._source?.variants && <Variants skipKeys={['isDefault', 'price', 'sku']} data={watch()?.variants} setValue={setValue} />}</div>

         <div className="btn_par">
            <Button loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
      </StyledContent>
   );
};

export default Action;

const StyledContent = styled.form`
   .variant_sector {
      padding: 0px 25px;
      position:relative;
   }
   .btn_par {
      display: flex;
      padding: 25px;
      padding-bottom: 40px;
      justify-content: flex-end;
   }
   .rows {
      padding: 50px;
      padding-bottom:15px;
      display: grid;
      align-items: flex-start;
      grid-template-columns: 1fr 1fr;
      grid-column-gap: 25px;
   }
`;
