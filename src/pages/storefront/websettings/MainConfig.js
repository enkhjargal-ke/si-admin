import styled from 'styled-components';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { afterSuccess } from 'utils/request';
import { Button, TextInput } from 'components/custom';
import { useForm } from 'react-hook-form';
// import { PlusOutlined } from '@ant-design/icons';
import { webAction } from 'pages/general/components/useQueryFn';
import MediaInp from 'pages/storefront/content/components/MediaInp';

const initial = { title: '', containerWidth: '', description: '', thumbnail: '', thumbnail_sm: '' };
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

   const { handleSubmit, control, reset, setValue, watch } = useForm({
      defaultValues: initial,
   });

   const info = watch();

   useEffect(() => {
      if (parentData.renderData?.mainconfig) {
         reset(parentData.renderData?.mainconfig);
      }
   }, [isSuccess]);

   const submitHandle = (data) => {
      let bodyData = { renderData: { ...parentData.renderData, mainconfig: data } };
      mutate(bodyData);
   };

   const onChange = (name, data) => {
      setValue(name, data?.url ?? '');
   };

   return (
      <Container>
         <form className="handle_body" id="hook-form" onSubmit={handleSubmit(submitHandle)}>
            <div>
               <TextInput
                  label="Вэбийн гарчиг"
                  name="title"
                  rules={{ required: 'Вэбийн гарчиг' }}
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
            </div>

            <TextInput
               areaheight="120px"
               type="textarea"
               label="Вэбийн тайлбар"
               name="description"
               rules={{ required: 'Вэбийн тайлбар' }}
               control={control}
            />
         </form>
         <div className="handle_body">
            <div className="image_par">
               <MediaInp
                  register={{ name: 'thumbnail' }}
                  label="Үндсэн зураг"
                  width={'100%'}
                  value={{ url: info.thumbnail }}
                  onChange={onChange}
               />
            </div>
            <div className="image_par image_par_half">
               <MediaInp
                  register={{ name: 'thumbnail_sm' }}
                  label="Жижиг зураг"
                  width={'60%'}
                  value={{ url: info.thumbnail_sm }}
                  onChange={onChange}
               />
            </div>
         </div>

         <div className="button_par">
            <Button
               form="hook-form"
               loading={isLoading}
               type="submit"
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
   .handle_body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
   }
   .button_par {
      padding: 50px 0px 10px 0px;
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
