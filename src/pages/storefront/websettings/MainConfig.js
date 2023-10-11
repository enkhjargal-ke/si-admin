import styled from 'styled-components';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import request, { afterSuccess } from 'miscs/request';
import Button from 'components/library/Button';
import { useForm } from 'react-hook-form';
import TextInput from 'components/Inputs/TextInput';
import messageAlert from 'miscs/MessageAlert';
import { PlusOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import MediaInp from 'pages/storefront/CollectionType/components/MediaInp';

const initial = { title: '', description: '', thumbnail: '', thumbnail_sm: '' };
const MainConfig = ({ parentData, isSuccess, setCurrent }) => {
   const { storeid } = useParams();
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) => request({ url: `web/${storeid}`, method: 'put', body: body }),
      onSuccess: (data) => {
         messageAlert('Хүсэлт амжилттай');
         afterSuccess({ isOne: true, key: 'web', id: data.id, data: data });
         setCurrent('color')
      },
   });
   const {
      handleSubmit,
      control,
      reset,
      // formState: { errors },
      setValue,
      watch,
   } = useForm({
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
            <TextInput
               label="Вэбийн гарчиг"
               name="title"
               rules={{ required: 'Вэбийн гарчиг' }}
               control={control}
               placeholder="example.com"
               // value={info?.title}
               // error={errors.title}
            />
            <TextInput
               label="Вэбийн тайлбар"
               name="description"
               rules={{ required: 'Вэбийн тайлбар' }}
               control={control}
               // value={info?.description}
               // error={errors.description}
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
            <div className="image_par">
               <MediaInp
                  register={{ name: 'thumbnail_sm' }}
                  label="Жижиг зураг"
                  width={'100%'}
                  value={{ url: info.thumbnail_sm }}
                  onChange={onChange}
               />
            </div>
         </div>

         <div className="button_par">
            <Button form="hook-form" loading={isLoading} htmlType="submit" type="primary" icon={<PlusOutlined />}>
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
   padding: 30px 50px;
   .handle_body {
      display: flex;
      gap: 40px;
      .image_par {
         width: 100%;
      }
   }
   .button_par {
      padding: 50px 0px 10px 0px;
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
