import styled from 'styled-components';
import TextInput from 'components/Inputs/TextInput';
import { useForm } from 'react-hook-form';
import Button from 'components/library/Button';
import React, { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';

const initial = { name: '' };

const HandleCollection = ({ selectName, selected, storeid }) => {
   const {
      handleSubmit,
      control,
      formState: { errors },
      watch,
      reset,
   } = useForm({
      defaultValues: initial,
   });
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            restype: 'elastic',
            mainUrl: window.urls.elasticsearch,
            headerBody: { webId: storeid },
            url: `/collection/ct/${body.url}`,
            method: body.method,
            body: body.data,
         }),
   });

   const state = watch();

   //set select name not working
   useEffect(() => {
      if (selected.name) return reset({ name: selected.name });
      reset(initial);
   }, [selected.name]);

   const subhandle = (passData) => {
       // const datas = queryData('collection')
         if (selected._id) {
            mutate(
                { ...passData, data: { ...passData.data, _id: selected._id} },
               {
                  onSuccess: () => {
                    useReFetch('collection', selected._id)
                    selectName(passData.data, true);
                    reset(initial)
                  },
               }
            );
         } else {
            selectName(passData.data, selected?.name);
            reset(initial);
         }
   };

   return (
      <Container>
         <form onSubmit={handleSubmit(e=>subhandle({ url: 'updateCt', method: 'put', data:e }))}>
            <TextInput
               name="name"
               label="Контентийн нэр"
               control={control}
               rules={{
                  required: 'Контентийн нэр',
                  pattern: { value: /^(?=.{3,15}$).*/, message: 'Үсэгний урт 3-15ийн хооронд байх' },
               }}
               value={state?.name}
               error={errors.name}
               placeholder="Контентийн нэр"
            />

            <div className="button_par">
               {selected._id ? (
                  <Button onClick={() => subhandle({ url: 'deleteCt', method: 'delete', data: {} })} loading={isLoading} htmlType="button" danger>
                     Устгах
                  </Button>
               ) : (
                  <div />
               )}
               <Button loading={isLoading} htmlType="submit">
                  Хадгалах
               </Button>
            </div>
         </form>
      </Container>
   );
};

export default HandleCollection;

const Container = styled.div`
   padding-top: 20px;
   .button_par {
      padding-top: 20px;
      display: flex;
      justify-content: space-between;
   }
`;
