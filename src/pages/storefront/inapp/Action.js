import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import TextInput from 'components/Inputs/TextInput';
import styled from 'styled-components';
import { useMutation, useQuery } from '@tanstack/react-query';
import { actionTypes } from 'utils/config/enums';
import DeleteContent from 'components/DeleteContent';
import SetErrorToInput from 'utils/setErroToInput';
// import SelectComp, { Option } from 'components/Inputs/SelectInput';
import { Button, DatePicker, SelectInput, Switch } from 'components/custom';
// import { usePages } from '../pages/Index';
import { qKey } from 'utils/config/queryKeys';
// import { converts } from 'utils/hooks/queriesWithTranlate';
import request, { afterSuccess } from 'utils/request';

const initial = { name: '', status: 'inactive', pages: ['*'], startDate: null, endDate: null };
const selectOptions = [
   { label: 'Идэвхгүй', value: 'inactive' },
   { label: 'Идэвхтэй', value: 'active' },
];

const Action = ({ selected, handle }) => {
   // const { data: pagesData, isLoading } = getData({ qKey:qKey.pages });
   const { isLoading, data: pagesData } = useQuery({ queryKey: [qKey.pages], queryFn: () => request({ url: `page` }) });
   const { handleSubmit, control, setError, reset, setValue, watch } = useForm({ defaultValues: initial });

   const { mutate, isLoading: submitLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            url: `inapp/${selected.data.id ?? ''}`,
            body: body,
            method: actionTypes[selected.type].method,
         }),
      onSuccess: (resdata) => {
         afterSuccess({
            id: 'inapp',
            resdata: resdata,
            type: selected.type,
            dataid: selected?.data?.id,
         });
         handle(false);
      },
      onError: (err) => {
         SetErrorToInput(err, setError);
      },
   });

   useEffect(() => {
      if (selected?.type === 'edit') {
         reset({
            ...selected?.data,
            endDate: selected?.data?.rule?.endDate,
            startDate: selected?.data?.rule?.startDate,
            pages: selected?.data?.rule?.pages,
         });
      }
   }, []);

   const submitHandle = (data) => {
      mutate({
         data: null,
         name: data.name,
         status: data.status,
         rule: {
            startDate: data.startDate,
            endDate: data.endDate,
            waitTimeAfterClose: 12,
            waitTimeAfterCloseUnit: 'minute',
            repetition: 'always',
            audience: 'all',
            pages: data.pages,
         },
      });
   };

   if (selected.type === 'delete') {
      return <DeleteContent modal={handle} handle={() => mutate({})} />;
   }

   // console.log('*' === watch()?.pages.at(0));

   return (
      <Container>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="row">
               <TextInput
                  label="Мэдэгдлийн нэр"
                  name="name"
                  control={control}
                  rules={{ required: 'Нэрийг оруулна уу' }}
                  placeholder="Мэдэгдэлийн нэр"
               />
               <SelectInput
                  isDisabled={selected.type === 'add'}
                  control={control}
                  name="status"
                  options={selectOptions}
                  label="Төлөв"
                  isClearable={false}
               />
            </div>

            <div className="row">
               <DatePicker
                  width="100%"
                  label="Эхлэх огноо"
                  name="startDate"
                  control={control}
                  rules={{ required: 'Эхлэх огноогоо оруулна уу' }}
               />
               <DatePicker
                  label="Дуусах огноо огноо"
                  name="endDate"
                  control={control}
                  rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }}
                  width="100%"
               />
            </div>

            <div className={`row ${'*' === watch()?.pages?.at(0) ? `margin` : ``}`}>
               <Switch
                  checked={'*' === watch()?.pages?.at(0)}
                  label="Бүх хуудас дээр"
                  onChange={(e) => setValue('pages', e ? ['*'] : [])}
               />
               {'*' !== watch()?.pages?.at(0) && (
                  <SelectInput
                     name="pages"
                     rules={{ required: 'Хуудас сонгох сонгонуу' }}
                     control={control}
                     label="Хуудас сонгох"
                     isLoading={isLoading}
                     placeholder="Хуудас сонгох"
                     isMulti
                     isDisabled={'*' === watch()?.pages?.at(0)}
                     options={pagesData}
                     selectLabel="name"
                     selectValue="slug"
                  />
               )}
            </div>

            <div className="button_par">
               <Button loading={submitLoad} type="submit" icon={actionTypes[selected.type]?.icon}>
                  {actionTypes[selected.type]?.button_text}
               </Button>
            </div>
         </form>
      </Container>
   );
};

export default Action;

const Container = styled.div`
   padding-top: 15px;
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 25px;
   }
   .margin {
      margin-bottom: 24px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      padding-top: 10px;
   }
`;
