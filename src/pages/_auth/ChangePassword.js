import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Container } from './Style';
import SetErrorToInput, { validPhoneNum } from 'utils/setErroToInput';
import messageAlert from 'utils/MessageAlert';
import { TextInput } from 'components/custom';
import Button from 'components/library/Button';
import styled from 'styled-components';
import axios from 'axios';

// end batalgaajuulah code oo oruuldag comp nemne
const render = {
   check: {
      Component: (setState) => <SendCode setCurrent={setState} />,
   },
   enterpassword: {
      Component: (setState, current) => <EnterNewPassword setCurrent={setState} current={current} />,
   },
};

const ChangePasswordPage = () => {
   const [current, setCurrent] = useState({ type: 'check', data: {} });

   return (
      <Container>
         <ForgotPassword className="middle_body">
            <div className="input_body">{render?.[current.type]?.Component(setCurrent, current)}</div>
         </ForgotPassword>
      </Container>
   );
};
export default ChangePasswordPage;

const ForgotPassword = styled.div``;

const initial = { phoneNumber: '', password: '', passwordrepeat: '' };

const EnterNewPassword = ({ current }) => {
   const navigate = useNavigate();
   const {
      handleSubmit,
      control,
      // formState: { errors },
      reset,
   } = useForm({
      defaultValues: initial,
   });

   const [loading, setLoading] = useState(false);

   useEffect(() => {
      reset({ phoneNumber: current.data?.username });
   }, [current.data?.username]);

   const SendCode = async (data) => {
      setLoading(true);
      try {
         const res = await axios.post(window.urls.auth + 'auth/check_reset_password', { ...data, code: '000000' });
         messageAlert(res.data.data);
         navigate('/signin');
      } catch (err) {
         messageAlert(err.response?.data.message, 'error');
      } finally {
         setLoading(false);
      }
      setLoading(false);
   };

   return (
      <form onSubmit={handleSubmit(SendCode)}>
         <TextInput
            control={control}
            name="phoneNumber"
            label="Утасны дугаар"
            rules={{
               required: 'Утасны дугаараа оруулна уу',
               ...validPhoneNum,
               // pattern: {
               //    value: /^[0-9]{8}$/,
               //    message: 'Утасны дугаар буруу байна!',
               // },
            }}
            type="number"
            // value={userInfo?.phoneNumber}
            // error={errors.phoneNumber}
            placeholder="Утасны дугаар"
         />

         <TextInput
            control={control}
            label="Шинэ нууц үг"
            name="password"
            type="password"
            rules={{
               required: true,
               pattern: { value: /^(?=.{6,}$).*/, message: '6 ба түүнээс дээш урттай байх ёстой' },
            }}
            placeholder="Нууц үг"
         />

         <TextInput
            control={control}
            name="passwordrepeat"
            label="Шинэ нууц үг давтах"
            type="password"
            rules={{
               required: 'Нууц үгээ давтаж оруулна уу',
               validate: (value, { password }) => (value !== password ? 'Нууц үг адил биш байна' : null),
            }}
            placeholder="Нууц үг давтах"
         />
         <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">
            Шинэ нууц үгээ оруулах
         </Button>
      </form>
   );
};

const SendCode = ({ setCurrent }) => {
   const {
      handleSubmit,
      control,
      setError,
   } = useForm({ defaultValues: { phoneNumber: '' } });
   const [loading, setLoading] = useState(false);

   // const userInfo = watch();

   const SendCode = async (data) => {
      setLoading(true);
      let body = { username: data.phoneNumber?.toString() };
      try {
         const res = await axios.post(window.urls.auth + 'auth/start_reset_password', body);
         messageAlert(res.data.data);
         setCurrent({ type: 'enterpassword', data: body });
      } catch (err) {
         SetErrorToInput(err.response?.data, setError);
         // console.log(err)
         // messageAlert(err?.response?.data.message, 'error');
      } finally {
         setLoading(false);
      }
   };

   return (
      <form onSubmit={handleSubmit(SendCode)}>
         <TextInput
            control={control}
            label="Утасны дугаар"
            name="phoneNumber"
            type="number"
            rules={{
               required: true,
               ...validPhoneNum,
            }}
            placeholder="Утасны дугаар"
         />

         <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">
            Нэг удаагийн код авах
         </Button>
      </form>
   );
};
