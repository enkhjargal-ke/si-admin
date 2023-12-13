import React, { useEffect } from 'react';
import styled from 'styled-components';
import { TextInput, Button } from 'components/custom';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
// import { useNavigate } from 'react-router-dom';
import DeleteContent from 'components/DeleteContent';
import { actionTypes } from 'utils/config/enums';

// const initial = { name: '' };

const initial = { title: '', description: '' };

const HandleForm = ({ selected, setSelected }) => {
   // const navigate = useNavigate();
   const atype = {
      add: { url: 'create', method: 'post' },
      edit: { url: 'full', method: 'patch' },
      delete: { url: `?id=${selected?.data?._id}`, method: 'delete' },
   };

   const { handleSubmit, control, reset } = useForm({
      defaultValues: initial,
      mode: 'all',
   });

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form/${atype[selected.type]?.url}`,
            method: atype[selected.type].method,
            body: { ...body, _id: selected?.data?._id },
         }),
      onSuccess: () => {
         useReFetch(qKey.ft);
         setSelected({ isOpen: false });
         // if (selected.type === 'add') {
         //    navigate(`formtype/${resdata._id}`);
         //    return;
         // }
      },
   });

   useEffect(() => {
      if (selected.type === 'edit') {
         reset({ title: selected.data?._source?.title, description: selected.data?._source?.description });
      }
   }, []);

   const subhandle = (inputdata) => {
      if (selected.type === 'add') {
         mutate({ ...inputdata, onlyAuth: false, status: 'active', fields: [] });
         return;
      }
      //daraa delete hii
      mutate({ ...inputdata, onlyAuth: false, status: 'active', fields: selected?.data?._source?.fields });
   };

   if (selected.type === 'delete')
      return <DeleteContent handle={() => subhandle({})} modal={(e) => setSelected({ isOpen: e })} isLoading={isLoading} />;

   return (
      <Container>
         <form onSubmit={handleSubmit(subhandle)}>
            <TextInput
               name="title"
               label="Форм нэр"
               control={control}
               rules={{
                  required: 'Форм нэр ээ оруулна уу',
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
                     message: 'Зөвхөн жижиг энгийн англи текст болон тоо ашиглана зай авалгүйгээр мөн үсэгний урт 3-15ийн хооронд байх',
                  },
               }}
               disabled={selected.type === 'delete'}
               placeholder="Форм нэр"
            />

            <TextInput
               name="description"
               label="Тайлбар"
               control={control}
               rules={{ required: false }}
               placeholder="Тайлбар"
               disabled={selected.type === 'delete'}
            />

            <div className="button_par">
               <Button loading={isLoading} type="submit">
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         </form>
      </Container>
   );
};

export default HandleForm;

const Container = styled.div`
   padding-top: 20px;
   .button_par {
      padding-top: 20px;
      display: flex;
      justify-content: flex-end;
   }
`;
