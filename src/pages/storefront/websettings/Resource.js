import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { webAction } from 'pages/general/components/useQueryFn';
import { afterSuccess } from 'utils/request';
import { CheckSubmit } from './Index';
import DeleteContent from 'components/DeleteContent';
import { Button, TextInput, SelectInput } from 'components/custom';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';

const selectdata = [
   { value: 'js', label: 'js' },
   { value: 'css', label: 'css' },
];

const initial = { type: '', url: '' };

const Resource = ({ parentData, handle, selected }) => {
   const { storeid } = useParams();
   const { mutate, isLoading } = webAction({
      storeid: storeid,
      method: 'put',
      onSuccess: (data) => {
         afterSuccess({ isOne: true, key: 'web', id: data.id, data: data });
         handle(false);
      },
   });

   const { handleSubmit, control, setError, reset } = useForm({
      defaultValues: initial,
   });
   // const info = watch()

   useEffect(() => {
      reset(selected.data);
   }, []);

   const submitHandle = (data) => {
      const { success, data: bodyData } = CheckSubmit({ parentData, selected, data, mainKey: 'resource' });
      if (!success) return setError('url', { message: 'Утга давхцаж байна' });

      mutate(bodyData);
   };

   if (selected.type === 'delete') {
      return <DeleteContent modal={handle} handle={submitHandle} />;
   }

   return (
      <SettingComp>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="handle_body">
               <SelectInput
                  label="Төрөл сонгох"
                  name="type"
                  control={control}
                  rules={{ required: 'Төрлөө сонгоно уу' }}
                  options={selectdata}
                  isClearable={false}
               />

               <TextInput
                  label="Холбоос `Link`"
                  name="url"
                  rules={{ required: true }}
                  control={control}
                  placeholder="https://example.com"
               />
            </div>
            <div className="button_par">
               <Button loading={isLoading} type="submit">
                  {selected.type === 'delete' ? 'Устгах' : 'Хадгалах'}
               </Button>
            </div>
         </form>
      </SettingComp>
   );
};

export default Resource;

const SettingComp = styled.div`
   padding-top: 30px;
   user-select: none;
   .handle_body {
      display: flex;
      gap: 30px;
      .inputs_parent {
         width: 50%;
      }
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
