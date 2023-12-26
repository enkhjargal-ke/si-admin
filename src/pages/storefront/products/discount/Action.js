import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import request, { useReFetch } from 'utils/request';
import { useMutation } from '@tanstack/react-query';
import { TextInput, Button } from 'components/custom';
import { actionTypes } from 'utils/config/enums';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import DateInput from 'components/Inputs/DateInput';
import DeleteContent from 'components/DeleteContent';
import { CommaToPrice } from 'utils/CellRenders';
import SelectProduct from '../component/SelectProduct';

const initial = { name: '', description: '', startAt: '', endAt: '', amount: '', productIds: [], type: 'product_fixed' };

const Action = ({ selected, handle }) => {
   const { handleSubmit, control, reset } = useForm({ defaultValues: initial });

   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data);
      }
   }, []);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount${selected.data?.id ? `/${selected.data?.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: body,
         }),
      onSuccess: () => {
         useReFetch(qKey.discount);
         handle(false, handle.type);
      },
   });

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => mutate(selected.data)} />;
   }

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => mutate({ ...data, amount: CommaToPrice(data?.amount) }))(e);
         }}
      >
         <div className="rowv2">
            <TextInput rules={{ required: 'Нэр оруулна уу' }} name="name" control={control} placeholder="Нэр" label="Нэр" />
            <TextInput
               addonAfter="₮"
               // type="number"
               name="amount"
               isNumeric
               style={{ textAlign: 'right' }}
               control={control}
               placeholder="0.00"
               label="Дүн"
               rules={{ required: 'Үнийн дүн оруулна уу' }}
            />
         </div>

         <TextInput
            rules={{ required: 'Тайлбараа оруулна уу' }}
            name="description"
            control={control}
            placeholder="Тайлбар"
            type="textarea"
            label="Тайлбар"
         />


         <div className="row">
            <DateInput label="Эхлэх огноо" name="startAt" control={control} rules={{ required: 'Эхлэх огноогоо оруулна уу' }} />
            <DateInput label="Дуусах огноо огноо" name="endAt" control={control} rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }} />
         </div>
         
         <SelectProduct control={control} />

         <div className="button_par">
            <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
               {actionTypes[selected.type]?.button_text}
            </Button>
         </div>
      </StyledAction>
   );
};

export default Action;

const StyledAction = styled.form`
   //    padding: 25px 30px;
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 25px;
   }
   .rowv2 {
      display: grid;
      grid-template-columns: 1fr 200px;
      grid-gap: 25px;
   }
   .slugify {
      margin-bottom: 25px;
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 30px;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`;
