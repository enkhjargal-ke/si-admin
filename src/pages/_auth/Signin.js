import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from 'contexts/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Siro } from 'components/svgs/menu'; //Signins
import { Container, Addition } from './Style';
import { useForm } from 'react-hook-form';
import Button from 'components/library/Button';
import messageAlert from 'utils/MessageAlert';
import Confirm from './Confirm';
import { validPhoneNum } from 'utils/setErroToInput';
import { ButtonStyle } from 'utils/elements/Styles';
import TextInput from 'components/Inputs/TextInput';

const SigninPage = () => {
   const [openModal, setOpenModal] = useState(false);
   const [loading, setLoading] = useState(false);
   const auth = useAuth();
   const navigate = useNavigate();

   const { handleSubmit, control, watch, setError } = useForm({
      defaultValues: { username: '', password: '' },
      mode:"onChange"
   });

   const userInfo = watch();

   const userHandle = async (data) => {
      setLoading(true);
      const { success, message, type } = await auth.signIn(data.username?.toString(), data.password);
      if (success) {
         messageAlert('Амжилттай нэвтэрлээ');
         navigate('/');
         // if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
         //     messageAlert("Change your password to continue", success)
         // } else {
         //     messageAlert("Successfully signed in", 'success')
         //     navigate("/")
         // }
      } else {
         if (type === 'UserNotConfirmedException') {
            messageAlert(message, 'error');
            setOpenModal(true);
         } else {
            if(message === "User does not exist."){
               messageAlert("Бүртгэлгүй хэрэглэгч байна!", 'error');
               setError('username', { message:'Дугаар дээр бүртгэл олдсонгүй' })
            }else{
               messageAlert(message, 'error');
            }
         }
      }
      setLoading(false);
   };

   return (
      <Container>
         <Confirm
            question={true}
            openModal={openModal}
            confirmHandle={() => confirmHandle(auth, navigate, userInfo)}
            setOpenModal={setOpenModal}
            phoneNum={userInfo.username}
         />

         <MiddleBody className="middle_body">
            <div className="input_body">
               <div className="logo">
                  <Siro className="logo_img" />
               </div>
               <div className="title">
                  <div className="text">Нэвтрэх</div>
               </div>
               <form onSubmit={handleSubmit(userHandle)}>

                  <TextInput
                     control={control}
                     // tooltip="Бүртгэлтэй утасны дугаараар нэвтэрнэ"
                     name="username"
                     rules={{
                        required: 'Нэвтрэх нэр',
                        ...validPhoneNum,
                     }}
                     sizes="lg"
                     type="number"
                     // label="Нэврэх нэр"
                     placeholder="Утасны дугаар"
                  />

                  <TextInput
                     control={control}
                     name="password"
                     sizes="lg"
                     rules={{
                        required: 'Нууц үгээ оруулна уу'
                     }}
                     type="password"
                     placeholder="Нууц үг"
                  />

                  {/* <InputPassword
                     control={control}
                     name="password"
                     rules={{
                        required: 'Нууц үгээ оруулна уу'
                     }}
                     placeholder="Нууц үг"
                  /> */}
                  
                  <Text><Link to="/changepassword">Нууц үг мартсан</Link></Text>
                  <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">
                     Нэвтрэх
                  </Button>
               </form>
               <Addition className="addition">
                  <div className="line_par">
                     <div className="line_text">Эсвэл</div>
                  </div>
                  <ButtonStyle uppercase secondary onClick={() => navigate('/signup')} style={{ width: `100%` }}>
                     Бүртгүүлэх
                  </ButtonStyle>
               </Addition>
            </div>
         </MiddleBody>
      </Container>
   );
};

export default SigninPage;

const MiddleBody = styled.div`
   width: 420px !important;
   justify-content: space-between;
   gap: 20px !important;
   // .left_par{
   //     padding:70px;
   //     flex:1;
   //     // border-right:1px solid ${(props) => props.theme.sectionBorderColor};
   //     svg{
   //         fill:${(props) => props.theme.mainColor};
   //     }
   // }
   .input_body {
      // width:420px !important;
      width: 100%;
   }
`;

const Text = styled.div`
   display: flex;
   justify-content: flex-end;
   margin-bottom: 20px;
   a {
      text-decoration: none;
      color: ${(props) => props.theme.lightTextColor};
      font-weight:  ${props=>props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
   }
`;
export async function confirmHandle(auth, navigate, userInfo) {
   try {
      const confirm = await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: userInfo.username });
      // batalgaajuulah code ilgeegdsen ued
      try {
         messageAlert(confirm.data.data);
         await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userInfo.username, code: '000000' });
         try {
            const { success, message } = await auth.signIn(userInfo.username, userInfo.password);
            if (success) {
               messageAlert('Амжилттай нэвтэрлээ');
               navigate('/');
            } else {
               messageAlert(message, 'error');
            }
         } catch (err) {
            messageAlert(err.message, 'error');
         }
      } catch (err) {
         messageAlert(err?.response?.data?.message, 'error');
      }
   } catch (err) {
      messageAlert(err?.response?.data?.message, 'error');
   }
}
