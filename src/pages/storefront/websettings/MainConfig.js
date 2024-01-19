import styled from 'styled-components';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { afterSuccess } from 'utils/request';
import { Button, TextInput } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';
// import { PlusOutlined } from '@ant-design/icons';
import { webAction } from 'pages/general/components/useQueryFn';
import MediaInp from 'pages/storefront/content/components/MediaInp';

const initial = { name: '', description: '', containerWidth: '', thumbnail: '', thumbnail_sm: '' };

const MainConfig = ({ parentData, isSuccess, setCurrent }) => {
   const { storeid } = useParams();

   const { mutate, isLoading } = webAction({
      storeid: storeid,
      method: 'put',
      onSuccess: (data) => {
         afterSuccess({ isOne: true, key: 'web', id: data.id, data: data });
         setCurrent('color');
      },
   });

   const {
      handleSubmit,
      control,
      reset,
      formState: { isDirty },
   } = useForm({
      defaultValues: initial,
   });

   useEffect(() => {
      if (parentData.renderData?.mainconfig) {
         reset({ ...parentData.renderData?.mainconfig, ...parentData });
      }
   }, [isSuccess]);

   const submitHandle = (data) => {
      let bodyData = { name: data.name, description: data.description, renderData: { ...parentData.renderData, mainconfig: data } };
      mutate(bodyData);
   };

   // const onChange = (name, data) => {
   //    setValue(name, data?.url ?? '');
   // };

   return (
      <Container>
         <div className="section">
            <form id="hook-form" onSubmit={handleSubmit(submitHandle)}>
               <div>
                  <TextInput
                     label="Вебийн гарчиг"
                     name="name"
                     rules={{ required: 'Вебийн гарчиг' }}
                     control={control}
                     placeholder="example.com"
                  />
                  <TextInput
                     label="Ерөнхий өргөн"
                     name="containerWidth"
                     rules={{ required: 'Ерөнхий өргөн' }}
                     control={control}
                     placeholder="1450"
                     type="number"
                     addonAfter="px"
                  />
                  <TextInput
                     areaheight="120px"
                     type="textarea"
                     label="Вебийн тайлбар"
                     name="description"
                     rules={{ required: 'Вебийн тайлбар' }}
                     control={control}
                  />
               </div>
            </form>
            <div className="handle_body">
               <div className="image_par">
                  <Controller
                     control={control}
                     name="thumbnail"
                     render={({ field }) => {
                        return (
                           <MediaInp
                              label="Үндсэн зураг"
                              width={'100%'}
                              aspectRatio="1.7 / 1"
                              value={{ url: field.value }}
                              onChange={(_, val) => field.onChange(val?.url ?? '')}
                           />
                        );
                     }}
                  />
               </div>
               <div className="image_par image_par_half">
                  <Controller
                     control={control}
                     name="thumbnail_sm"
                     render={({ field }) => {
                        return (
                           <MediaInp
                              label="Жижиг зураг"
                              width={'100%'}
                              aspectRatio="1.7 / 1"
                              value={{ url: field.value }}
                              onChange={(_, val) => field.onChange(val?.url ?? '')}
                           />
                        );
                     }}
                  />
               </div>
            </div>
         </div>
         <div className="button_par">
            <Button
               form="hook-form"
               loading={isLoading}
               type="submit"
               disabled={!isDirty}
               // icon={<PlusOutlined />}
            >
               Хадгалах
            </Button>
         </div>
      </Container>
   );
};

export default MainConfig;

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   padding: 30px 30px;

   .section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
   }
   .handle_body {
      display: grid;
      grid-template-columns: 60% 1fr;
      gap: 40px;
   }
   .button_par {
      padding: 50px 0px 10px 0px;
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
