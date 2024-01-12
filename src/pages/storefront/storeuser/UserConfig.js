import React from 'react';
import { styled } from 'styled-components';
import { useForm } from 'react-hook-form';
// import request from 'utils/request';
// import { useQuery } from '@tanstack/react-query';
import { WrapperBox } from 'utils/elements/Styles';
import { SelectInput, Switch, Button } from 'components/custom';
// import { qKey } from 'utils/config/queryKeys';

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
   auth_verification: true,
};

const UserConfig = () => {
   // const { data } = useQuery({
   //    queryKey: [qKey.adminconfig],
   //    queryFn: () => request({ mainUrl: window.urls.userservice, url: 'admin/config' }),
   //    onSuccess: (resdata) => {
   //      console.log(resdata, "--------->resdata")
   //    },
   // });
   const { control, handleSubmit } = useForm({ defaultValues: initial });

   const onSubmit = () => {
      return;
   };

   return (
      <StyledConfig padding="25px">
         <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
               <SelectInput
                  control={control}
                  rules={{ required: 'Нэвтрэх төрөл' }}
                  name="signin_method"
                  options={signin_method}
                  label="Нэвтрэх төрөл"
               />
               <SelectInput
                  control={control}
                  rules={{ required: 'Бүртгүүлэх төрөл' }}
                  name="signup_method"
                  options={signup_method}
                  label="Бүртгүүлэх төрөл"
               />
            </div>
            <div className="row">
               <SelectInput
                  control={control}
                  name="third_party_auth"
                  rules={{ required: 'Бусад төрөл' }}
                  options={third_party_auth}
                  label="Бусад төрөл"
               />
               {/* <SelectInput label="Бүртгүүлэх төрөл" /> */}
               <Switch label="auth_verification" />
            </div>
            <Button type="submit">Хадгалах</Button>
         </form>
      </StyledConfig>
   );
};

export default UserConfig;

const StyledConfig = styled(WrapperBox)`
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 50px;
   }
`;
