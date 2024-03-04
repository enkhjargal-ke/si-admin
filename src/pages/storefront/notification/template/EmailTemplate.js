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
import { TagString } from '.';

/// endees ehleed hiigeed yv
const initial = {
   name: '',
   // content: 'Таны захиалга баталгаажлаа. Захиалгын дугаар: {{order_id}}',
   content: '',
   event: '',
};

export default function EmailTemplateList({ eventList }) {
   const [selected, setSelected] = useState(initialAction);
   const { data = [], isLoading } = useQuery({ queryKey: [qKey.email_template], queryFn: () => request({ mainUrl: window.urls.notification, url: 'email-template' }) });

   return (
      <>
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
         <Dialog title="Е-мэйл загвар" width={600} open={selected.isOpen} onCancel={() => setSelected({ isOpen: false })}>
            <EmailTemplate eventList={eventList} selected={selected} setSelected={setSelected} />
         </Dialog>
      </>
   );
}


const EmailTemplate = ({ selected, setSelected, eventList }) => {
   const { control, handleSubmit, reset, watch } = useForm({ mode: 'onChange', defaultValues: initial });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            successAlert: true,
            method: body.method,
            body: body.data,
            url: `email-template${selected.type !== 'add' ? `/${selected.data.id}` : ''}`,
         }),
      onSuccess: () => {
         setSelected((prev) => ({ ...prev, isOpen: false }));
         useReFetch(qKey.email_template);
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
            <TextInput name="name" label="Загварын нэр" rules={{ required: true }} control={control} />

            <SelectInput name="event" isClearable={false} label="Үйл явдал" control={control} rules={{ required: true }} options={eventList.map((p) => ({ label: p.name, value: p.key }))} />
         </div>

         <TextInput
            name="content"
            placeholder="Таны захиалга баталгаажлаа. Захиалгын дугаар: {{order_id}}"
            type="textarea"
            label="Загварын агуулга"
            rules={{ required: true }}
            control={control}
         />

         <TagString selected={eventList.find((item) => item.key === watch('event'))} />

         <div className="btn_par">
            <Button type="submit" loading={isLoading}>
               Хадгалах
            </Button>
         </div>
      </StyledEmail>
   );
};

const StyledEmail = styled.form`
   textarea {
      height: 140px !important;
   }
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
      header: 'Загварын нэр',
      accessorKey: 'name',
   },
   {
      header: 'Загварын агуулга',
      accessorKey: 'content',
   },
   {
      header: 'Үйл явдал',
      accessorKey: 'event',
   },
];
