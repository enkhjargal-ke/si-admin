import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextInput, Button, Switch, Dialog } from 'components/custom';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import ImagesAction from '../container/ImagesAction';
import { CiTrash } from 'react-icons/ci';
import { MdCheck } from 'react-icons/md';
import DeleteContent from 'components/DeleteContent';

const initial = { name: '', image: '', images: [], published: true, method: 'manual' };

const Action = ({ select, setSelect }) => {
   const [confirm, setConfirm] = useState(false);
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial });
   const collection = watch();

   useEffect(() => {
      if (select?.type !== 'add') {
         reset(select.data);
      }
   }, [select?.type]);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `collection${select?.data?.id ? `/${select.data.id}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.collection}/search`);
         setConfirm(false);
         setSelect({ isOpen: false, type: select.type });
      },
   });

   function onSubmit(data) {
      mutate({ data: data, method: select.type === 'edit' ? `put` : `post` });
   }

   return (
      <StyledAction onSubmit={handleSubmit(onSubmit)}>
         <div className="row">
            <TextInput
               onlyInp
               name="name"
               control={control}
               rules={{ required: 'Ангилалын нэр ээ оруулна уу' }}
               placeholder="Ангилалын нэр..."
            />

            <Controller
               name="published"
               control={control}
               rules={{ required: false }}
               render={({ field }) => {
                  return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />;
               }}
            />
         </div>

         <ImagesAction state={collection} setValue={setValue} onChange={setValue} />
         <div className="button_header">
            {select?.data?.id ? (
               <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button icon={<MdCheck />} loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>

         <Dialog depth={1} open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledAction>
   );
};

export default Action;

const StyledAction = styled.form`
   padding: 25px 30px;
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 35px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 25px 0px;
      background-color: ${(props) => props.theme.boxBackground};
   }
`;
