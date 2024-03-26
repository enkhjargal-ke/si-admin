import React from 'react';
import styled from 'styled-components';
import { Button, TextInput, Switch } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';

const StatusAction = ({ selected, setSelect }) => {
   const { handleSubmit, control } = useForm({ defaultValues: selected?.data });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `local-status/${selected?.data.id}`, // status_id gej yu ym bol ?
            method: 'put',
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         useReFetch(qKey.orderstatus);
         setSelect({ isOpen: false, type: 'edit' });
      },
   });

   const submitHandle = (data) => {
      mutate(data);
   };

   // begin here
   return (
      <StyledAction>
         <form onSubmit={handleSubmit(submitHandle)} className="handle_body">
            <TextInput
               label="Төлөвийн нэр"
               name="status_name"
               control={control}
               rules={{
                  required: 'Төлөвийн нэр ээ оруулна уу',
                  maxLength: {
                     value: 30,
                     message: 'Үсэгний урт 30-аас ихгүй байх',
                  },
               }}
               placeholder="Төлөвийн нэр"
            />
            <TextInput
               label="Төлөвийн тайлбар"
               name="description"
               control={control}
               rules={{ required: 'Төлөвийн тайлбар ээ оруулна уу' }}
               placeholder="Төлөвийн тайлбар"
               type="textarea"
            />
            <div className="acions">
               <Controller
                  name="notify_email"
                  control={control}
                  rules={{ required: false }}
                  render={({ field }) => {
                     delete field.ref;
                     return <Switch label="Е-Мэйл илгээх эсэх" {...field} checked={field.value} />;
                  }}
               />
               <Controller
                  name="notify_sms"
                  control={control}
                  rules={{ required: false }}
                  render={({ field }) => {
                     delete field.ref;
                     return <Switch label="Мессеж илгээх эсэх" {...field} checked={field.value} />;
                  }}
               />

               <Controller
                  name="notify_web"
                  control={control}
                  rules={{ required: false }}
                  render={({ field }) => {
                     delete field.ref;
                     return <Switch label="Вэб мэдэгдэл илгээх эсэх" {...field} checked={field.value} />;
                  }}
               />
            </div>
            <div className="button_par">
               <Button loading={isLoading} type="submit">
                  Хадгалах
               </Button>
            </div>
         </form>
      </StyledAction>
   );
};

export default StatusAction;

const StyledAction = styled.div`
   .acions {
      display: flex;
      flex-direction: column;
      gap: 18px;
      padding-bottom: 30px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
   }
`;
