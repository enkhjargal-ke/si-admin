import React from 'react';
import { useLoad } from 'contexts/theme';
import { useForm } from 'react-hook-form';
import Modal from 'components/library/Modal';
import request from 'miscs/request';
import { afterSuccess } from 'miscs/request';
// import useLoader from 'miscs/Loading';
import ButtonComponent from 'components/library/Button';
import TextInput from 'components/Inputs/TextInput';
import styled from 'styled-components';
import { useMutation } from '@tanstack/react-query';

const initial = { name: '', key: '', description: '' };

const WebHandle = ({ modalOpen, setModalOpen }) => {
   const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: 'web', method: 'post', body: body }) });
   const { useLoading } = useLoad();
   const {
      handleSubmit,
      watch,
      control,
      formState: { errors },
      reset,
   } = useForm({
      defaultValues: initial,
   });

   const createWeb = watch();

   const submitHandle = (data) => {
      useLoading(true);
      mutate(
         { ...data, domain: `${data.key}.siro.mn` },
         {
            onSuccess: (data) => {
               afterSuccess({ id: 'web', resdata:data, type:"add"  });
               reset(initial);
               setModalOpen(false);
            },
            onSettled: () => useLoading(false),
         }
      );
   };

   return (
      <Modal title="Шинэ сайт үүсгэх" onCancel={() => setModalOpen(false)} open={modalOpen} footer={null}>
         <FormContainer onSubmit={handleSubmit(submitHandle)}>
            <TextInput
               label="Сайтын нэр"
               name="name"
               control={control}
               rules={{ required: 'Сайтын нэрийг оруулна уу' }}
               value={createWeb?.name}
               error={errors.name}
               placeholder="Сайтын нэр оруулах"
            />

            <TextInput
               label="Домайн нэр оруулах"
               name="key"
               control={control}
               rules={{ required: 'Домайн нэр оруулах' }}
               value={createWeb?.key}
               error={errors.key}
               placeholder="Домайн нэр оруулах. Жнь: "
            />

            <TextInput
               label="Тайлбар"
               name="description"
               control={control}
               value={createWeb?.description}
               error={errors.description}
               placeholder="Тайлбар..."
            />

            <div className="buttons_par">
               <ButtonComponent loading={isLoading} htmlType="submit" style={{ minWidth: `150px` }}>
                  Сайт үүсгэх
               </ButtonComponent>
            </div>
         </FormContainer>
      </Modal>
   );
};

export default WebHandle;

const FormContainer = styled.form`
   padding-top: 30px;
   .buttons_par {
      padding-top: 15px;
      display: flex;
      justify-content: flex-end;
   }
`;
