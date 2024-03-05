import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import request from 'utils/request';
import { TextInput, Button, Dialog } from 'components/custom';
import { validEmail } from 'utils/setErroToInput';
import { AiOutlineSend } from 'react-icons/ai';
import { useParams } from 'react-router-dom';
import { useAuth } from 'utils/hooks/useZustand';
import { TestNotify } from 'components/NotificiationContent';

const initial = {
   to: '',
   subject: '',
   body: '',
};

const Email = () => {
   const [final, setFinal] = useState({ isSuccess: false, isOpen: false });
   const { user } = useAuth();
   const { storeid } = useParams();
   const {
      control,
      formState: { isDirty },
      handleSubmit,
      reset,
      watch,
   } = useForm({ mode: 'onChange', defaultValues: initial });

   useEffect(() => {
      if (user.email) {
         reset({ to: user.email, subject: 'Э-мэйл илгээх', body: '' });
      }
   }, [user.email]);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            method: 'post',
            body: { ...body, web_id: storeid },
            url: `email/raw`,
         }),
      onSuccess: () => {
         setFinal({ isSuccess: true, isOpen: true });
         reset(watch());
      },
      onError: () => {
         setFinal({ isSuccess: false, isOpen: true });
      },
   });

   const onSubmit = (data) => {
      mutate(data);
   };

   return (
      <StyledEmail onSubmit={handleSubmit(onSubmit)}>
         <div className="row">
            <TextInput name="to" label="Э-мэйл хүлээн авагчийн хаяг" placeholder="lkhagvadorj0510@gmail.com" rules={{ required: true, ...validEmail }} control={control} />
            <TextInput name="subject" label="Э-мэйлийн гарчиг" placeholder="Э-мэйл илгээх" rules={{ required: true }} control={control} />
         </div>
         <TextInput type="textarea" name="body" label="Э-мэйлийн агуулга" placeholder="Э-мэйл илгээх" rules={{ required: true }} control={control} />
         <div className="btn_par">
            <Button disabled={!isDirty} width="200px" type="submit" icon={<AiOutlineSend />} loading={isLoading}>
               Илгээх
            </Button>
         </div>
         <Dialog title="Имэйл илгээж шалгах" width={600} open={final.isOpen} onCancel={() => setFinal((prev) => ({ ...prev, isOpen: false }))}>
            <TestNotify isSuccess={final.isSuccess} successContent="Амжилттай илгээгдлээ е-мэйл ээ шалгана уу" failedContent={'Хүсэлт амжилтгүй, Холболт алдаатай байна'} />
         </Dialog>
      </StyledEmail>
   );
};

export default Email;

const StyledEmail = styled.form`
   .row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 3rem;
   }
   .btn_par {
      padding-top: 15px;
      display: flex;
      justify-content: flex-end;
   }
`;
