import React, { useState } from 'react';
import { Container } from './Style';
import { useAuth } from 'hooks/useAuth';
import { useForm } from 'react-hook-form';
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import InputPassword from 'components/Inputs/InputPassword';
import TextInput from 'components/Inputs/TextInput';
import messageAlert from 'miscs/MessageAlert';
import { useNavigate } from 'react-router-dom';
import Confirm from './Confirm';
import styled from 'styled-components';
import axios from 'axios';
import { confirmHandle } from './Signin';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: '', passwordrepeat: '' };

const Signup = () => {
   const auth = useAuth();
   const [loading, setLoading] = useState(false);
   const [userData, setUser] = useState({});
   const [openModal, setOpenModal] = useState(false);
   const navigate = useNavigate();
   const { handleSubmit,  control, formState: { errors }, watch, setError } = useForm({
      defaultValues: initial,
   });

   const userInfo = watch();

   const userHandle = async (data) => {
      setLoading(true);
      try {
         const res = await axios.post(window.urls.auth + 'auth/signup', data);
         if (res.data.success === true) {
            messageAlert(res.data.message);
            setOpenModal(true);
            setUser({ ...res.data.data?.user, password: userInfo.password });
         } else {
            SetErrorToInput(res.data, setError, true);
         }
      } catch (err) {
         messageAlert(err.message, 'error');
      } finally {
         setLoading(false);
      }
   };

   return (
      <Container>
         <Confirm
            phoneNum={userInfo.phoneNumber}
            setOpenModal={setOpenModal}
            openModal={openModal}
            confirmHandle={() => confirmHandle(auth, navigate, userData)}
            question={false}
         />
         <SignupStyle className="middle_body">
            <div className="input_body">
               <div className="logo">
                  <img src="/img/siro.svg" alt="logo" />
               </div>
               <div className="title">
                  <div className="text">Бүртгүүлэх</div>
               </div>
               <p>
                  Аль хэдийн хэрэглэгч болсон уу? <span onClick={() => navigate('/')}>Нэвтрэх</span>
               </p>
               <form onSubmit={handleSubmit(userHandle)}>
                  <div className="rows">
                     <TextInput
                        control={control}
                        name="firstName"
                        rules={{ required: true }}
                        value={userInfo?.firstName}
                        error={errors.firstName}
                        placeholder="Нэр"
                     />
                     <TextInput
                        control={control}
                        name="lastName"
                        rules={{ required: true }}
                        value={userInfo?.lastName}
                        error={errors.lastName}
                        placeholder="Овог"
                     />
                  </div>
                  <div className="rows">
                     <TextInput
                        control={control}
                        name="email"
                        rules={{ required: true }}
                        value={userInfo?.email}
                        error={errors.email}
                        placeholder="И-мэйл хаяг"
                        type="email"
                     />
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
                        value={userInfo?.phoneNumber}
                        error={errors.phoneNumber}
                        placeholder="Утасны дугаар"
                     />
                  </div>
                  <div className="rows">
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
                  </div>
                  <Button size="large" loading={loading} htmlType="submit" type="primary" style={{ width: `100%` }}>
                     Бүртгэл үүсгэх
                  </Button>
               </form>
            </div>
         </SignupStyle>
      </Container>
   );
};

export default Signup;

const SignupStyle = styled.div`
   width: 700px !important;
   .input_body {
      p {
         font-size: 15px;
         margin-bottom: 30px;
         span {
            color: ${(props) => props.theme.mainColor};
            margin-left: 5px;
            font-weight: 700;
            cursor: pointer;
         }
      }
      .rows {
         display: flex;
         gap: 15px;
      }
   }
`;
