import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import TextInput from 'components/Inputs/TextInput';
import styled from 'styled-components';
import { useMutation, useQuery } from '@tanstack/react-query';
import { actionTypes } from 'utils/config/enums';
import DeleteContent from 'components/DeleteContent';
import SetErrorToInput from 'utils/setErroToInput';
import SelectComp, { Option } from 'components/Inputs/SelectInput';
import { Button } from 'components/custom';
import DateInput from 'components/Inputs/DateInput';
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
   const { handleSubmit, control, setError, reset } = useForm({ defaultValues: initial });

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
            startDate: data.startDate?.$d,
            endDate: data.endDate?.$d,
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

   // console.log(selected.type === "add", "------->")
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
               <SelectComp
                  disabled={selected.type === 'add'}
                  name="status"
                  label="Төлөв"
                  control={control}
                  allowClear={false}
                  options={selectOptions}
               />
            </div>

            <SelectComp
               name="pages"
               rules={{ required: 'Хуудас сонгох сонгонуу' }}
               control={control}
               label="Хуудас сонгох"
               loading={isLoading}
               mode="multiple"
               style={{ width: `100%` }}
               placeholder="Хуудас сонгох"
               maxTagCount="responsive"
            >
               {/* {[{ name: 'Бүх хуудас дээр', slug: '*' }].concat(converts[qKey.pages](pagesData)).map((el, ind) => { */}
               {[{ name: 'Бүх хуудас дээр', slug: '*' }].concat(pagesData).map((el, ind) => {
                  return (
                     <Option key={ind} name={el?.name} value={el?.slug}>
                        {el?.name}
                     </Option>
                  );
               })}
            </SelectComp>
            <div className="dates">
               <DateInput
                  size="small"
                  label="Эхлэх огноо"
                  name="startDate"
                  control={control}
                  rules={{ required: 'Эхлэх огноогоо оруулна уу' }}
               />
               <DateInput
                  size="small"
                  label="Дуусах огноо огноо"
                  name="endDate"
                  control={control}
                  rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }}
               />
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
      display: flex;
      gap: 25px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      padding-top: 10px;
   }
   .dates {
      display: flex;
      gap: 25px;
   }
`;
