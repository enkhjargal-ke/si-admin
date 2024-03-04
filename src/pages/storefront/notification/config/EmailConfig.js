import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { SelectInput, TextInput, Button, Table, Checkbox, Dialog } from 'components/custom';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import { validEmail } from 'utils/setErroToInput';
import DeleteContent from 'components/DeleteContent';
import { IoAdd } from 'react-icons/io5';

const provider = ['smtp', 'sendgrid'];

const initial = {
   provider: provider.at(0),
   api_key: '',
   smtp_username: '',
   smtp_password: '',
   smtp_host: '',
   smtp_port: '',
   from_address: '',
   from_name: '',
   reply_to_address: '',
   reply_to_name: '',
   is_default: true,
};

export default function EmailConfigList() {
   const [selected, setSelected] = useState(initialAction);
   const { data = [], isLoading } = useQuery({ queryKey: [qKey.email_credential], queryFn: () => request({ mainUrl: window.urls.notification, url: 'email-credential' }) });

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
            <EmailConfig selected={selected} setSelected={setSelected} />
         </Dialog>
      </StyledList>
   );
}

const StyledList = styled.div``;

const EmailConfig = ({ selected, setSelected }) => {
   const { control, handleSubmit, reset } = useForm({ mode: 'onChange', defaultValues: initial });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            successAlert: true,
            method: body.method,
            body: body.data,
            url: `email-credential${selected.type !== 'add' ? `/${selected.data.id}` : ''}`,
         }),
      onSuccess: () => {
         setSelected((prev) => ({ ...prev, isOpen: false }));
         useReFetch(qKey.email_credential);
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
               label="Э-мэйл үйлчилгээний нэр"
               control={control}
               rules={{ required: true }}
               options={provider.map((p) => ({ label: p.toUpperCase(), value: p }))}
            />
            <TextInput name="api_key" label="API Key" rules={{ required: true }} control={control} />
         </div>
         <div className="row">
            <TextInput name="smtp_username" label="SMTP - Хэрэглэгчийн нэр" rules={{ required: true }} control={control} />
            <TextInput name="smtp_password" label="SMTP - Нууц үг" rules={{ required: true }} control={control} />
         </div>

         <div className="row">
            <TextInput name="smtp_host" label="SMTP Host" rules={{ required: true }} control={control} />
            <TextInput name="smtp_port" label="SMTP Port" type="number" rules={{ required: true }} control={control} />
         </div>
         <div className="row">
            <TextInput name="from_address" label="Илгээгчийн хаяг" rules={{ required: true, ...validEmail }} control={control} />
            <TextInput name="from_name" label="Илгээгчийн нэр" rules={{ required: true }} control={control} />
         </div>

         <div className="row">
            <TextInput name="reply_to_address" label="Хариу илгээх хаяг" rules={{ required: true, ...validEmail }} control={control} />
            <TextInput name="reply_to_name" label="Хариу илгээх нэр" rules={{ required: true }} control={control} />
         </div>

         <div className="row">
            <SelectInput
               name="is_default"
               label="Үндсэн"
               isClearable={false}
               control={control}
               // rules={{ required: true }}
               options={[
                  { label: 'Тийм', value: true },
                  { label: 'Үгүй', value: false },
               ]}
            />
         </div>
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
      header: 'Үндсэн',
      accessorKey: 'is_default',
      cell: ({ getValue }) => <Checkbox checked={getValue()} />,
   },
   {
      header: 'Э-мэйл үйлчилгээний нэр',
      accessorKey: 'provider',
   },
   // {
   //    header: 'API Key',
   //    accessorKey: 'api_key',
   // },
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'smtp_username',
   },
   // {
   //    header: 'SMTP Password',
   //    accessorKey: 'smtp_password',
   // },
   // {
   //    header: 'SMTP Host',
   //    accessorKey: 'smtp_host',
   // },
   // {
   //    header: 'SMTP Port',
   //    accessorKey: 'smtp_port',
   // },
   {
      header: 'Илгээгчийн хаяг',
      accessorKey: 'from_address',
   },
   {
      header: 'Илгээгчийн нэр',
      accessorKey: 'from_name',
   },
];
