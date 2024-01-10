import React from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import request, { useReFetch } from 'utils/request';
import { useQuery, useMutation } from '@tanstack/react-query';
import styled from 'styled-components';
import { Button, SelectInput } from 'components/custom';
import { qKey } from 'utils/config/queryKeys';

const initial = { name: '', key: '', img: '' };
const Action = ({ setSelect, listdata, refetch }) => {
   const { storeid } = useParams();
   const { control, setValue, watch, reset } = useForm({ defaultValues: initial });
   const state = watch();
   const { data } = useQuery({ queryKey: ['language'], queryFn: () => request({ url: 'web/language/list' }) });

   const { mutate } = useMutation({
      mutationKey: ['language'],
      mutationFn: (body) =>
         request({ mainUrl: window.urls.web, body: {}, method: 'post', url: `web/language/${body.key}`, headerBody: { webId: storeid } }),
      onSuccess: () => {
         useReFetch(qKey.web, storeid);
         setSelect({ isOpen: false, data: state });
         refetch();
      },
   });

   const selectCounty = (value) => {
      if (!value) return reset(initial);
      setValue('img', value.img);
      setValue('name', value.name);
   };

   const saveAction = () => {
      mutate(state);
   };

   return (
      <Container>
         <div className="content">
            {state.key ? <img src={state.img} alt="" /> : <div />}
            <SelectInput
               onlyInp
               control={control}
               name="key"
               options={data?.filter((item) => item.key !== 'mn' && !listdata?.find((el) => el.key === item.key)) ?? []}
               onChange={(value) => selectCounty(value)}
               selectValue="key"
               selectLabel="name"
            />
           
         </div>
         <Button disabled={!state.key} onClick={saveAction} className="submit_btn">
            Хадгалах
         </Button>
      </Container>
   );
};

export default Action;

const Container = styled.div`
   display: flex;
   flex-direction: column;
   gap: 30px;
   .content {
      display: grid;
      grid-template-columns: 34px 1fr;
      align-items: center;
      grid-gap: 25px;
      img {
         height: 34px;
         object-fit: contain;
         border-radius: 10px;
      }
   }
   .submit_btn {
      margin-left: auto;
      width: fit-content;
   }
`;
