import React from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import request, { useReFetch } from 'utils/request';
import { useQuery, useMutation } from '@tanstack/react-query';
import SelectWithSearch from 'components/custom/SelectWithSearch';
import styled from 'styled-components';
import { Button } from 'components/custom';
import { qKey } from 'utils/config/queryKeys';

const Action = ({ setSelect, listdata, refetch }) => {
   const { storeid } = useParams()
   const { setValue, watch } = useForm({ defaultValues: { name:'', key: '', img: '' } });
   const state = watch();
   const { data } = useQuery({ queryKey: ['language'], queryFn: () => request({ url: 'web/language/list' }) });

   const { mutate } = useMutation({
      mutationKey: ['language'],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body: {}, method: 'post', url: `web/language/${body.key}`, headerBody:{ webId: storeid } }),
      onSuccess: () => {
         useReFetch(qKey.web, storeid)
         setSelect({ isOpen:false, data:state })
         refetch()
      },
   });

   const selectCounty = async (name, value) => {
      setValue(name, value.key);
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
            <SelectWithSearch
               name="key"
               onChange={selectCounty}
               value={state.key}
               label="name"
               options={data?.filter((item) => item.key !== 'mn' && !listdata?.find(el=> el.key === item.key) )}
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
