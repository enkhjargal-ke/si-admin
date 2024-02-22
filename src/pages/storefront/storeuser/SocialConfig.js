import React, { useState } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import request from 'utils/request';
import { useQuery, useMutation } from '@tanstack/react-query';
import { WrapperBox } from 'utils/elements/Styles';
import { Button, TextInput, Tabs, Skeleton } from 'components/custom';
import { qKey } from 'utils/config/queryKeys';

// facebook_callback
// google_callback

const initial = {
   facebook: {
      facebook_client_id: '',
      facebook_secret: '',
   },
   google: {
      google_client_id: '',
      google_secret: '',
   },
};

const SocialConfig = () => {
   const [type, setType] = useState('facebook');
   const { storeid } = useParams();
   const { isLoading: instLoad, data } = useQuery({
      queryKey: ['instr'],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: 'admin/auth_instructions' }),
   });

   const {
      control,
      handleSubmit,
      reset,
      formState: { isDirty },
   } = useForm({ defaultValues: initial[type] });

   const { refetch, isLoading: fetchLoading } = useQuery({
      queryKey: [qKey.adminconfig, `${storeid}/${type}`],
      queryFn: () => request({ mainUrl: window.urls.userservice, url: 'admin/config' }),
      onSuccess: (resdata) => {
         reset(resdata);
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

   return (
      <StyledConfig padding="20px 25px">
         <Tabs className="custom_tab" activeKey={type} items={items} onChange={(e) => setType(e)} />
         <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row">
               {fetchLoading ? (
                  <>
                     <Skeleton range={2} height="54px" />
                  </>
               ) : type === 'facebook' ? (
                  <>
                     <TextInput
                        control={control}
                        rules={{ required: 'facebook_client_id' }}
                        name="facebook_client_id"
                        label="facebook client id"
                     />
                     <TextInput control={control} rules={{ required: 'facebook_secret' }} name="facebook_secret" label="facebook secret" />
                  </>
               ) : (
                  <>
                     <TextInput
                        control={control}
                        rules={{ required: 'google_client_id' }}
                        name="google_client_id"
                        label="google client id"
                     />
                     <TextInput control={control} rules={{ required: 'google_secret' }} name="google_secret" label="google secret" />
                  </>
               )}
            </div>

            <div className="btn_par">
               <Button disabled={!isDirty} loading={isLoading} type="submit">
                  Хадгалах
               </Button>
            </div>
         </form>
         <div className="section">
            <div className="title">Тохиргоо хийх заавар</div>
            {!instLoad && (
               <div
                  className='section_item'
                  dangerouslySetInnerHTML={{
                     __html:
                        data?.find((item) =>
                           type === 'facebook' ? item.key === 'facebook_instruction' : item.key === 'google_instruction'
                        )?.value ?? '',
                  }}
               />
            )}
         </div>
      </StyledConfig>
   );
};

export default SocialConfig;

const StyledConfig = styled(WrapperBox)`
   .section {
      padding: 20px 0px;
      .section_item{
         padding:15px 100px;
      }
      .title {
         margin-bottom: 15px;
         padding-bottom: 15px;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
   }
   .custom_tab {
      margin-bottom: 34px;
   }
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

import { BsFacebook } from 'react-icons/bs';
import { FcGoogle } from 'react-icons/fc';
const items = [
   {
      label: 'Facebook',
      key: 'facebook',
      icon: <BsFacebook />,
   },
   {
      label: 'Google',
      key: 'google',
      icon: <FcGoogle />,
      //   icon: UserConfig,
   },
];
