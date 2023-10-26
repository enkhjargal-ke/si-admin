import React, { useEffect } from 'react';
import styled from 'styled-components';
import TextInput from 'components/Inputs/TextInput';
import { useForm } from 'react-hook-form';
import Button from 'components/library/Button';
import { useMutation } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import { useNavigate } from 'react-router-dom';
import DeleteContent from 'components/DeleteContent';
import { actionTypes } from 'utils/config/enums';

const initial = { name: '' };

export const atype = {
   add: {
      url: 'createCt',
   },
   edit: {
      url: 'updateCt',
   },
   delete: {
      url: 'deleteCt',
   },
};

const HandleCollection = ({ selected, setSelected }) => {
   const navigate = useNavigate();

   const { handleSubmit, control, reset } = useForm({
      defaultValues: initial,
      mode: 'all',
   });

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/collection/ct/${atype[selected.type]?.url}`,
            method: actionTypes[selected.type].method,
            body: { ...body, _id: selected?.data?._id },
         }),
      onSuccess: (resdata) => {
         useReFetch(qKey.ct);
         setSelected({ isOpen: false });
         if (selected.type === 'add') {
            navigate(`collectiondata/${resdata._id}`);
            return;
         }
      },
   });

   useEffect(() => {
      if (selected.type === 'edit') {
         reset({ name: selected?.data?._source?.name });
      }
   }, []);

   const subhandle = (inputdata) => {
      if(selected.type === "add"){
         mutate({ ...inputdata, fields:[]});
         return
      }
      mutate({ ...inputdata });
   };

   if (selected.type === 'delete') return <DeleteContent handle={()=>subhandle({})} modal={(e) => setSelected({ isOpen: e })} isLoading={isLoading} />;

   return (
      <Container>
         <form onSubmit={handleSubmit(subhandle)}>
            <TextInput
               name="name"
               label="Контентийн нэр"
               control={control}
               rules={{
                  required: 'Контентийн нэр ээ оруулна уу',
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
               // value={state?.name}
               // error={errors.name}
               placeholder="Контентийн нэр"
            />

            <div className="button_par">
               <Button loading={isLoading} htmlType="submit">
                  {actionTypes[selected.type].button_text}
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
      justify-content: flex-end;
   }
`;
