import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { SelectInput, TextInput, Button, Table, Dialog } from 'components/custom';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import DeleteContent from 'components/DeleteContent';
import { IoAdd } from 'react-icons/io5';

const provider = ['mobicom', 'unitel', 'skytel', 'gmobile', 'messagepro'];

const initial = {
   provider: 'mobicom',
   username: '',
   password: '',
   from: '',
};

export default function SMSConfigList() {
   const [selected, setSelected] = useState(initialAction);
   const { data = [], isLoading } = useQuery({ queryKey: [qKey.sms_credential], queryFn: () => request({ mainUrl: window.urls.notification, url: 'sms-credential' }) });

   return (
      <StyledList>
         <Table
            action={(cond, type, data) => setSelected({ isOpen: cond, type: type, data: data })}
            isScroll
            hidePagination
            loading={isLoading}
            columns={columnDef}
            data={data}
            headAction={
               <Button icon={<IoAdd />} fullradius onClick={() => setSelected({ isOpen: true, type: 'add' })}>
                  Нэмэх
               </Button>
            }
         />
         <Dialog title="Е-мэйл тохиргоо" width={600} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <SMSConfig selected={selected} setSelected={setSelected} />
         </Dialog>
      </StyledList>
   );
}

const StyledList = styled.div``;

const SMSConfig = ({ selected, setSelected }) => {
   const { control, handleSubmit, reset } = useForm({ mode: 'onChange', defaultValues: initial });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            successAlert: true,
            method: body.method,
            body: body.data,
            url: `sms-credential${selected.type !== 'add' ? `/${selected.data.id}` : ''}`,
         }),
      onSuccess: () => {
         setSelected((prev) => ({ ...prev, isOpen: false }));
         useReFetch(qKey.sms_credential);
      },
   });

   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data);
      }
   }, [selected.isOpen]);

   const onSubmit = (data) => {
      mutate({ data, method: selected.type !== 'add' ? 'put' : 'post' });
   };

   if (selected.type === 'delete')
      return <DeleteContent handle={() => mutate({ method: 'delete' })} isLoading={isLoading} modal={(cond, type) => setSelected({ isOpen: cond, type: type })} />;

   return (
      <StyledEmail onSubmit={handleSubmit(onSubmit)}>
         <div className="row">
            <SelectInput
               name="provider"
               isClearable={false}
               label="SMS провайдер"
               control={control}
               rules={{ required: true }}
               options={provider.map((p) => ({ label: p.toUpperCase(), value: p }))}
            />
            <TextInput placeholder="99801406" name="from" label="SMS илгээх дугаар" rules={{ required: true }} control={control} />
         </div>

         <div className="row">
            <TextInput name="username" label="Нэр" placeholder="SMS API-н нэвтрэх нэр" rules={{ required: true }} control={control} />
            <TextInput name="password" label="Нууц үг" placeholder="SMS API-н нууц үг" rules={{ required: true }} control={control} />
         </div>
         {/* <TextInput name="api_key" label="API Key" placeholder="Таны API түлхүүр" rules={{ required: true }} control={control} /> */}

         <div className="btn_par">
            <Button type="submit" loading={isLoading}>
               Хадгалах
            </Button>
         </div>
      </StyledEmail>
   );
};

const StyledEmail = styled.form`
   .row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 3rem;
   }
   .btn_par {
      display: flex;
      justify-content: flex-end;
   }
`;

const columnDef = [
   {
      header: 'SMS провайдер',
      accessorKey: 'provider',
   },
   {
      header: 'SMS илгээх дугаар',
      accessorKey: 'from',
   },
   {
      header: 'SMS API-н нэвтрэх нэр',
      accessorKey: 'username',
   },
];
