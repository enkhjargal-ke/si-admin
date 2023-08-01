import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { InputStyle } from 'miscs/elements/Styles';
import { Container } from './Style';
import InputPassword from 'components/Inputs/InputPassword';
import TextInput from 'components/Inputs/TextInput';
import messageAlert from 'miscs/MessageAlert';
import Input from 'components/library/Input';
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
            <div className="input_body">{render[current.type].Component(setCurrent, current)}</div>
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
      formState: { errors },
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
            rules={{
               required: 'Утасны дугаараа оруулна уу',
               pattern: {
                  value: /^[0-9]{8}$/,
                  message: 'Утасны дугаар буруу байна!',
               },
            }}
            type="number"
            // value={userInfo?.phoneNumber}
            error={errors.phoneNumber}
            placeholder="Утасны дугаар"
         />
         <InputPassword
            control={control}
            name="password"
            rules={{
               required: true,
               pattern: { value: /^(?=.{6,}$).*/, message: '6 ба түүнээс дээш урттай байх ёстой' },
            }}
            error={errors.password}
            placeholder="Нууц үг"
         />

         <InputPassword
            control={control}
            name="passwordrepeat"
            rules={{
               required: 'Нууц үгээ давтаж оруулна уу',
               validate: (value, { password }) => (value !== password ? 'Нууц үг адил биш байна' : null),
            }}
            error={errors.passwordrepeat}
            placeholder="Нууц үг давтах"
         />
         <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">
            Нэг удаагийн код авах
         </Button>
      </form>
   );
};

const SendCode = ({ setCurrent }) => {
   const {
      register,
      handleSubmit,
      formState: { errors },
      setValue,
      watch,
   } = useForm({ defaultValues: { username: '' } });
   const [loading, setLoading] = useState(false);

   const userInfo = watch();

   const SendCode = async (data) => {
      setLoading(true);
      try {
         const res = await axios.post(window.urls.auth + 'auth/start_reset_password', data);
         messageAlert(res.data.data);
         setCurrent({ type: 'enterpassword', data: data });
      } catch (err) {
         messageAlert(err.response?.data.message, 'error');
      } finally {
         setLoading(false);
      }
      setLoading(false);
   };

   return (
      <form onSubmit={handleSubmit(SendCode)}>
         <InputStyle>
            <div className="label">Утасны дугаараа оруулна уу</div>
            <Input
               {...register('username', {
                  required: 'Утасны дугаараа оруулна уу',
                  pattern: {
                     value: /^[0-9]{8}$/,
                     message: 'Утасны дугаар буруу байна!',
                  },
               })}
               value={userInfo?.username}
               status={errors.username ? `error` : ``}
               // status={errors.username ? `error` : ``}
               onChange={(el) => setValue(el.target.name, el.target.value)}
               size="middle"
               placeholder="Утасны дугаар"
            />
            <div className="error_message">{errors.username?.message}</div>
         </InputStyle>

         <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">
            Нэг удаагийн код авах
         </Button>
      </form>
   );
};
