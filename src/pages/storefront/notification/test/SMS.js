import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import request from 'utils/request';
import { TextInput, Button, Dialog } from 'components/custom';
import { AiOutlineSend } from 'react-icons/ai';
import { useParams } from 'react-router-dom';
import { useAuth } from 'utils/hooks/useZustand';
import { TestNotify } from 'components/NotificiationContent';

const initial = {
   to: '',
   message: '',
};

const SMSTest = () => {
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
      if (user.phoneNumber) {
         reset({ to: user.phoneNumber, message: '' });
      }
   }, [user.phoneNumber]);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.notification,
            method: 'post',
            body: { ...body, web_id: storeid },
            url: `sms/raw`,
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
            <TextInput name="to" label="СМС хүлээн авагчийн утасны дугаар" placeholder="99123456" rules={{ required: 'Хэрэглэгчийн утасны дугаар' }} control={control} />
            <TextInput name="message" label="SMS агуулга" placeholder="Hello, world!" rules={{ required: 'Илгээх мессежээ оруулна уу' }} control={control} />
         </div>
         <div className="btn_par">
            <Button disabled={!isDirty} width="200px" type="submit" icon={<AiOutlineSend />} loading={isLoading}>
               Илгээх
            </Button>
         </div>
         <Dialog title="SMS илгээж шалгах" width={600} open={final.isOpen} onCancel={() => setFinal((prev) => ({ ...prev, isOpen: false }))}>
            <TestNotify isSuccess={final.isSuccess} successContent="Амжилттай илгээгдлээ СМС - ээ шалгана уу" failedContent={'Хүсэлт амжилтгүй, Холболт алдаатай байна'} />
         </Dialog>
      </StyledEmail>
   );
};

export default SMSTest;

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
