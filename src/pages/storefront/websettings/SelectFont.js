import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
// import { PlusOutlined } from '@ant-design/icons';
import DeleteContent from 'components/DeleteContent';
import { afterSuccess } from 'utils/request';
import { webAction } from 'pages/general/components/useQueryFn';
import { CheckSubmit } from './Index';
import { Button, TextInput, Switch } from 'components/custom';
import { useForm, useController } from 'react-hook-form';
import styled from 'styled-components';

const initial = { key: '', value: '', url: '', isDefault: false };

const SelectFont = ({ parentData, handle, selected }) => {
   const { storeid } = useParams();
   const { mutate, isLoading } = webAction({
      storeid: storeid,
      method: 'put',
      onSuccess: (data) => {
         afterSuccess({ isOne: true, key: 'web', id: data.id, data: data });
         handle(false);
      },
   });

   const { handleSubmit, control, reset, setError } = useForm({
      defaultValues: initial,
   });
   const { field } = useController({ name: 'isDefault', control });

   useEffect(() => {
      if (selected.type) reset(initial);
      reset(selected.data);
   }, [selected.data?.id, selected.type]);

   const submitHandle = (data) => {
      const { success, data: bodyData } = CheckSubmit({
         parentData: {
            ...parentData,
            renderData: {
               ...parentData.renderData,
               font: parentData.renderData?.font?.map((item) => (data?.isDefault === false ? item : { ...item, isDefault: false })),
            },
         },
         selected,
         data,
         mainKey: 'font',
      });
      if (!success) return setError('key', { message: 'Нэр давхцаж байна' });

      mutate(bodyData);
   };

   if (selected.type === 'delete') {
      return <DeleteContent modal={handle} handle={submitHandle} />;
   }

   return (
      <SettingComp>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="handle_body">
               <div className="row">
                  <TextInput name="key" rules={{ required: 'Нэрлэх' }} control={control} label="Нэрлэх" placeholder="Жишээ нь: font1" />
                  <Switch name="isDefault" checked={field.value} onChange={(e) => field.onChange(e)} label="Үндсэн фонт" />
               </div>

               <TextInput
                  name="value"
                  rules={{ required: 'Фонтны утга' }}
                  control={control}
                  label="Фонтны утга"
                  placeholder="font-family: 'Manrope', sans-serif;"
                  cname="inputs_parent"
               />
               <TextInput
                  name="url"
                  rules={{ required: 'Линк' }}
                  control={control}
                  label="Линк"
                  placeholder="<link href=''>"
                  cname="inputs_parent"
               />
            </div>
            <div className="button_par">
               <Button
                  loading={isLoading}
                  type="submit"
                  // icon={<PlusOutlined />}
               >
                  {selected.type === 'delete' ? 'Устгах' : 'Хадгалах'}
               </Button>
            </div>
         </form>
      </SettingComp>
   );
};

export default SelectFont;

const SettingComp = styled.div`
   padding-top: 30px;
   user-select: none;
   .handle_body {
      .row {
         width: 100%;
         display: grid;
         grid-template-columns: 1fr 160px;
         grid-gap: 30px;
      }
      .inputs_parent {
         width: 100%;
      }
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
