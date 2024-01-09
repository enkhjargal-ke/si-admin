import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
// import { PlusOutlined } from '@ant-design/icons';
import { afterSuccess } from 'utils/request';
import DeleteContent from 'components/DeleteContent';
import { CheckSubmit } from './Index';
import { webAction } from 'pages/general/components/useQueryFn';
import { Button, TextInput } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';
import styled from 'styled-components';

const initial = { key: '', value: '' };

const SelectColor = ({ parentData, handle, selected }) => {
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

   useEffect(() => {
      if (selected.type) reset(initial);
      reset(selected.data);
   }, [selected.data?.id, selected.type]);

   const submitHandle = (data) => {
      const { success, data: bodyData } = CheckSubmit({ parentData, selected, data, mainKey: 'color' });
      if (!success) return setError('key', { message: 'Нэр давхцаж байна' });

      mutate(bodyData);
   };

   if (selected.type === 'delete') {
      return <DeleteContent modal={handle} isLoading={isLoading} handle={submitHandle} />;
   }

   return (
      <SettingComp>
         <form onSubmit={handleSubmit(submitHandle)}>
            <div className="handle_body">
               <TextInput
                  name="key"
                  rules={{ required: 'Өнгөний нэр ээ оруулна уу' }}
                  control={control}
                  label="Өнгөний нэр"
                  placeholder="Жишээ нь: Хар"
               />
               <div className="inputs_parent">
                  <div className="picker">
                     <Controller
                        name="value"
                        control={control}
                        render={({ field }) => {
                           return <input className="color_inp" type="color" {...field} />;
                        }}
                     />
                     <TextInput
                        name="value"
                        label="Өнгөний код"
                        rules={{ required: 'Өнгөний код оо оруулна уу' }}
                        control={control}
                        placeholder="Жишээ нь: #000"
                     />
                  </div>
               </div>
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

export default SelectColor;

const SettingComp = styled.div`
   padding-top: 30px;
   user-select: none;
   .handle_body {
      display: flex;
      gap: 30px;
      .inputs_parent {
         width: 100%;
         .picker {
            display: flex;
            align-items: center;
            gap: 5px;
            .color_inp {
               cursor: pointer;
               border-radius: 50%;
               height: 35px;
               width: 35px;
               border: none;
               outline: none;
               padding: 0;
               -webkit-appearance: none;
            }

            .color_inp::-webkit-color-swatch-wrapper {
               padding: 0;
            }
            .color_inp::-webkit-color-swatch {
               border: none;
               height: 35px;
               width: 35px;
               border-radius: 50%;
            }
         }
      }
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
   }
`;
