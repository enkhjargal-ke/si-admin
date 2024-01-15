import React from 'react';
import { styled } from 'styled-components';
import { useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import request from 'utils/request';
import { useQuery, useMutation } from '@tanstack/react-query';
import { WrapperBox } from 'utils/elements/Styles';
import { SelectInput, Switch, Button, Skeleton } from 'components/custom';
import { qKey } from 'utils/config/queryKeys';

const signin_method = Object.freeze([
   { label: 'PHONE_NUMBER', value: 'PHONE_NUMBER' },
   { label: 'EMAIL', value: 'EMAIL' },
   { label: 'PHONE_EMAIL', value: 'PHONE_EMAIL' },
]);
const signup_method = Object.freeze([
   { label: 'ALL_FIELDS', value: 'ALL_FIELDS' },
   { label: 'IDENTIFIER_ONLY', value: 'IDENTIFIER_ONLY' },
   { label: 'EMAIL_ONLY', value: 'EMAIL_ONLY' },
   { label: 'PHONE_ONLY', value: 'PHONE_ONLY' },
]);

const third_party_auth = Object.freeze([
   { label: 'GOOGLE', value: 'GOOGLE' },
   { label: 'FACEBOOK', value: 'FACEBOOK' },
   { label: 'NONE', value: 'NONE' },
   { label: 'BOTH', value: 'BOTH' },
]);

const initial = {
   signin_method: '',
   signup_method: '',
   third_party_auth: '',
   auth_verification: false,
};

const UserConfig = () => {
   const { storeid } = useParams();
   const {
      control,
      handleSubmit,
      reset,
      formState: { isDirty },
   } = useForm({ defaultValues: initial });

   const { refetch, isLoading: fetchLoading } = useQuery({
      queryKey: [qKey.adminconfig, storeid],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: 'admin/config' }),
      onSuccess: (resdata) => {
         reset({ ...resdata, auth_verification: !!resdata?.auth_verification });
      },
   });

   const { mutate, isLoading } = useMutation({
      mutationKey: [qKey.adminconfig, storeid],
      mutationFn: (body) =>
         request({ mainUrl: window.urls.userservice, body: body, method: 'post', url: 'admin/config', successAlert: true }),
      onSuccess: () => refetch(),
   });

   const onSubmit = (data) => {
      mutate(data);
   };

   // console.log(watch(), '------>watch');

   return (
      <StyledConfig padding="25px">
         <form onSubmit={handleSubmit(onSubmit)}>
            {fetchLoading ? (
               <div className="row">
                  <Skeleton range={4} height="54px" />
               </div>
            ) : (
               <>
                  <div className="row">
                     <SelectInput
                        control={control}
                        rules={{ required: 'Нэвтрэх төрөл' }}
                        name="signin_method"
                        options={signin_method}
                        label="Нэвтрэх төрөл"
                        isClearable={false}
                     />
                     <SelectInput
                        control={control}
                        rules={{ required: 'Бүртгүүлэх төрөл' }}
                        name="signup_method"
                        options={signup_method}
                        label="Бүртгүүлэх төрөл"
                        isClearable={false}
                     />
                  </div>
                  <div className="row">
                     <SelectInput
                        control={control}
                        name="third_party_auth"
                        rules={{ required: 'Бусад төрөл' }}
                        options={third_party_auth}
                        label="Бусад төрөл"
                        isClearable={false}
                     />
                     {/* <SelectInput label="Бүртгүүлэх төрөл" /> */}
                     <Controller
                        name="auth_verification"
                        control={control}
                        render={({ field }) => {
                           return <Switch label="auth_verification" checked={field.value} onChange={field.onChange} />;
                        }}
                     />
                  </div>
               </>
            )}

            <div className="btn_par">
               <Button disabled={!isDirty} loading={isLoading} type="submit">
                  Хадгалах
               </Button>
            </div>
         </form>
      </StyledConfig>
   );
};

export default UserConfig;

const StyledConfig = styled(WrapperBox)`
   .btn_par {
      display: flex;
      justify-content: flex-end;
      padding-top: 14px;
   }
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
   }
`;
