import styled from 'styled-components';
import TextInput from 'components/Inputs/TextInput';
import { useForm } from 'react-hook-form';
import Button from 'components/library/Button';
import React, { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';
import { useNavigate } from 'react-router-dom';
import ModalComp from 'components/library/Modal';
import DeleteContent from 'components/DeleteContent';

const initial = { name: '' };

const HandleCollection = ({ selectName, selected, storeid }) => {
   const navigate = useNavigate();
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
            url: `/collection/ct/${body.url}`,
            method: body.method,
            body: body.data,
         }),
   });

   const state = watch();

   useEffect(() => {
      if (selected.name) return reset({ name: selected.name });
   }, [selected.name]);

   const subhandle = (passData) => {
      if (selected._id) {
         mutate(
            { ...passData, data: { ...passData.data, _id: selected._id } },
            {
               onSuccess: () => {
                  useReFetch('collectiontype');
                  setConfirm(false);
                  selectName(passData.data, true);
                  navigate(`/webspaces/${storeid}/collectiontype/new`);
               },
            }
         );
      } else {
         selectName(passData.data, selected?.name);
      }
   };

   const [confirm, setConfirm] = useState(false);

   const handle = () => {
      subhandle({ url: 'deleteCt', method: 'delete', data: {} });
   };

   return (
      <Container>
         <form onSubmit={handleSubmit((e) => subhandle({ url: 'updateCt', method: 'put', data: e }))}>
            <TextInput
               name="name"
               label="Контентийн нэр"
               control={control}
               // rules={{
               //    required: 'Контентийн нэр',
               //    pattern: { value: /^[a-z]{3,15}$/, 
               //    message: 'Зөвхөн жижиг энгийн англи текст ашиглана зай авалгүйгээр мөн үсэгний урт 3-15ийн хооронд байх' 
               //    },
               // }}
               rules={{
                  required: 'Контентийн нэр ээ оруулна уу',
                  maxLength:{
                     value:15,
                     message:'Үсэгний урт 15-аас ихгүй байх'
                  },
                  minLength:{
                     value:3,
                     message:'Үсэгний урт 3-аас багагүй байх'
                  },
                  pattern: {
                     value: /^[a-z0-9]+$/,
                     message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр мөн үсэгний урт 3-15ийн хооронд байх',
                  },
               }}
               value={state?.name}
               error={errors.name}
               placeholder="Контентийн нэр"
            />

            <ModalComp title="Мэдээлэл устгах" open={confirm} onCancel={() => setConfirm(false)}>
               <DeleteContent handle={handle} modal={setConfirm} isLoading={isLoading} />
            </ModalComp>

            <div className="button_par">
               {selected._id ? (
                  <Button onClick={() => setConfirm(true)} loading={isLoading} htmlType="button" danger>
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
