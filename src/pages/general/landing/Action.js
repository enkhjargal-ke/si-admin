import React from 'react';
import { useLoad } from 'contexts/theme';
import { useForm } from 'react-hook-form';
import request, { getJwt } from 'miscs/request';
import { afterSuccess } from 'miscs/request';
// import useLoader from 'miscs/Loading';
import axios from 'axios';
import ButtonComponent from 'components/library/Button';
import TextInput from 'components/Inputs/TextInput';
import styled from 'styled-components';
import { useMutation } from '@tanstack/react-query';
// import { message } from 'antd';

const initial = { name: '', key: '', description: '' };

const WebAction = ({ setModalOpen }) => {
   const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: 'web', method: 'post', body: body }) });
   const { useLoading } = useLoad();
   const {
      handleSubmit,
      watch,
      control,
      setError,
      formState: { errors },
      reset,
   } = useForm({
      defaultValues: initial,
      mode:'all'
   });

   const createWeb = watch();

   const submitHandle = async (data) => {
      const res = await axios.get(`${window.urls.web}check_domain_name?domain=${data.key}.siro.mn`, {
         headers: { Authorization: `Bearer ${getJwt()}` },
      });
      if (res.data.data) {
         mutate(
            {
               ...data,
               domain: `${data.key}.siro.mn`,
               renderData: {
                  font: [
                     {
                        key: 'inter',
                        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
                        value: 'inter',
                     },
                  ],
                  color: [
                     {
                        key: 'Үндсэн өнгө',
                        value: '#4945ff',
                     },
                  ],
               },
            },
            {
               onSuccess: (data) => {
                  afterSuccess({ id: 'web', resdata: data, type: 'add' });
                  reset(initial);
                  setModalOpen(false);
               },
               onSettled: () => useLoading(false),
            }
         );
      } else {
         setError('key', { message: 'Энэ нэрийг ашиглах боломжгүй байна..' });
      }
   };

   return (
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
            addonBefore="http://"
            addonAfter=".siro.com"
            label="Домайн нэр оруулах"
            name="key"
            control={control}
            rules={{
               required: 'Домайн нэр ээ оруулна уу',
               maxLength: {
                  value: 15,
                  message: 'Үсэгний урт 15-аас ихгүй байх',
               },
               minLength: {
                  value: 3,
                  message: 'Үсэгний урт 3-аас багагүй байх',
               },
               pattern: {
                  value: /^[a-z0-9]+$/,
                  message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр',
               },
            }}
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
   );
};

export default WebAction;

const FormContainer = styled.form`
   padding-top: 30px;
   .buttons_par {
      padding-top: 15px;
      display: flex;
      justify-content: flex-end;
   }
`;
