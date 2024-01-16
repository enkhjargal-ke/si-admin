import React, { useState } from 'react';
import { Container } from './Style';
import useIninitalHook from 'contexts/useIninitalHook';
import { useForm } from 'react-hook-form';
import SetErrorToInput from 'utils/setErroToInput';
// import Button from 'components/library/Button';
import { TextInput, Button } from 'components/custom';
import messageAlert from 'utils/MessageAlert';
import { useNavigate } from 'react-router-dom';
import Confirm from './Confirm';
import styled from 'styled-components';
import { validEmail, validPhoneNum } from 'utils/setErroToInput';
import axios from 'axios';
import { confirmHandle } from './Signin';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: '', passwordrepeat: '' };

const Signup = () => {
   const auth = useIninitalHook();
   const [loading, setLoading] = useState(false);
   const [userData, setUser] = useState({});
   const [openModal, setOpenModal] = useState(false);
   const navigate = useNavigate();
   const { handleSubmit, control, watch, setError } = useForm({
      defaultValues: initial,
      mode: 'onChange',
   });
   // ene heregtsee  baihgui arilga
   const userInfo = watch();

   const userHandle = async (data) => {
      setLoading(true);
      try {
         const res = await axios.post(window.urls.auth + 'auth/signup', { ...data, phoneNumber:data.phoneNumber?.toString() });
         messageAlert('Амжилттай');
         setOpenModal(true);
         setUser({ ...res.data.data, username: res.data.data?.phoneNumber, password: userInfo.password });
      } catch (err) {
         // messageAlert(err.response?.message, 'error');
         SetErrorToInput(err.response?.data, setError);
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
                        rules={{
                           required: 'Өөрийн нэр ээ оруулна уу',
                           validate: (value, { lastName }) => (value === lastName ? 'Нэр болон овог адил байна' : null),
                           // ...olyMnText
                        }}
                        placeholder="Нэр"
                     />
                     <TextInput
                        control={control}
                        name="lastName"
                        // rules={{ required: "Овог" }}
                        rules={{
                           required: 'Өөрийн овог оо оруулна уу',
                           validate: (value, { firstName }) => (value === firstName ? 'Нэр болон овог адил байна' : null),
                           // ...olyMnText
                        }}
                        placeholder="Овог"
                     />
                  </div>
                  <div className="rows">
                     <TextInput
                        control={control}
                        name="email"
                        rules={{
                           required: 'Е-мэйл хаяг аа оруулна уу',
                           ...validEmail,
                        }}
                        placeholder="И-мэйл хаяг"
                        // type="email"
                     />
                     <TextInput
                        control={control}
                        // tooltip="Оруулсан утасны дугаараар нэвтэрнэ"
                        name="phoneNumber"
                        rules={{
                           required: 'Утасны дугаараа оруулна уу',
                           ...validPhoneNum,
                        }}
                        type="number"
                        placeholder="Утасны дугаар"
                     />
                  </div>
                  <div className="rows">
                     <TextInput
                        control={control}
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
                        type="password"
                        rules={{
                           required: 'Нууц үгээ давтаж оруулна уу',
                           validate: (value, { password }) => (value !== password ? 'Нууц үг адил биш байна' : null),
                        }}
                        placeholder="Нууц үг давтах"
                     />
                  </div>
                  <Button fullradius sizes="lg" loading={loading} type="submit" width="100%">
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
            font-weight: ${(props) => props.theme.fontBold};
            cursor: pointer;
         }
      }
      .rows {
         display: flex;
         gap: 28px;
         margin-bottom:8px;
      }
   }
`;
