import React from 'react';
import styled from 'styled-components';
import { Button, TextInput, Switch, SelectInput } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import { useForm, Controller } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { actionTypes } from 'utils/config/enums';
import { ConnectComponent } from './ConnectList';

const ConnectAction = ({ selected, setSelect, Roles }) => {
   const { handleSubmit, control } = useForm({ defaultValues: selected.data });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            url: `local-status-path${selected?.data?.id ? `/${selected?.data?.id}` : ``}`, // status_id gej yu ym bol ?
            method: actionTypes[selected.type]?.method,
            body: body,
            successAlert: true,
         }),
      onSuccess: () => {
         useReFetch(qKey.localStatusPath, 'list');
         useReFetch(qKey.localStatusPath);
         setSelect({ isOpen: false, type: 'edit' });
      },
   });

   const submitHandle = (data) => {
      mutate(data);
   };

   if (selected.type === 'delete') {
      return (
         <DeleteContent
            isLoading={isLoading}
            modal={() => setSelect({ isOpen: false, type: 'delete' })}
            handle={() => submitHandle(selected?.data)}
         />
      );
   }

   // status iin ner soligdohod - status-path deer ner ni soligdohgui baigaa
   return (
      <StyledAction>
         <form onSubmit={handleSubmit(submitHandle)} className="handle_body">
            <div className='name_parent'>
               <ConnectComponent from_status_name={selected?.data?.from_status_name} to_status_name={selected?.data?.to_status_name} />
            </div>

            <SelectInput
               label="Эрхийн түвшин"
               name="permitted_roles"
               isMulti
               control={control}
               rules={{ required: 'Эрхийн түвшин оруулна уу' }}
               // options={selected.data.permitted_roles?.map(item=> {
               //     const found = Roles.find(element => element.id === item)
               //     return { label:found.name, value:item }
               // })}
               options={Roles}
               selectValue="id"
               selectLabel="name"
            />
            <TextInput
               label="Холбоосын тэмдэглэл"
               name="note"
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

export default ConnectAction;

const StyledAction = styled.div`
   .name_parent{
      margin-bottom:30px;
   }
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
