import React from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import request, { afterSuccess } from 'utils/request';
import SetErrorToInput from 'utils/setErroToInput';
import { validPhoneNum } from 'utils/setErroToInput';
import { Button, TextInput, SelectInput } from 'components/custom';

const initial = { phoneNumber: '', roleIds: [] };

const InviteUser = ({ rolesData, handleInvite }) => {
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) => request({ mainUrl: window.urls.auth, url: `user/invite`, body: body, method: 'post' }),
   });
   const { handleSubmit, control, setError, reset } = useForm({
      defaultValues: initial,
   });

   const submitHandle = async (data) => {
      mutate(
         { ...data, phoneNumber: data.phoneNumber?.toString() },
         {
            onSuccess: (resdata) => {
               afterSuccess({ id: 'user', resdata: resdata, type: 'add' });
               handleInvite(false);
               reset(initial);
            },
            onError: (err) => SetErrorToInput(err, setError),
         }
      );
      //   }
   };

   return (
      <Container>
         <form onSubmit={handleSubmit(submitHandle)}>
            <TextInput
               name="phoneNumber"
               rules={{
                  required: 'Утасны дугаараа оруулна уу',
                  ...validPhoneNum,
               }}
               control={control}
               label="Утасны дугаар"
               placeholder="Утасны дугаар..."
            />

            <SelectInput
               name="roleIds"
               rules={{ required: 'Хэрэглэгчийн эрх сонгонуу' }}
               control={control}
               label="Хэрэглэгчийн эрх"
               isMulti
               placeholder="Хэрэглэгчийн эрх"
               options={rolesData}
               selectValue="id"
               selectLabel="name"
            />
            <div className="button_par">
               <Button loading={isLoading} sizes="lg" type="submit">{`Урилга илгээх`}</Button>
            </div>
         </form>
      </Container>
   );
};

export default InviteUser;

const Container = styled.div`
   padding: 25px 0px;
   .rows {
      display: flex;
      gap: 20px;
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      padding-top: 20px;
   }
`;
