import React, { useState } from 'react'
import styled from 'styled-components'
import { useAuthHook } from 'contexts/InitialWrapper'
import { Link, useNavigate } from 'react-router-dom'
import { Siro } from 'components/svgs/menu' //Signins
import { Container, Addition } from './Style'
import { useForm } from 'react-hook-form'
// import Button from 'components/library/Button';
import messageAlert from 'utils/MessageAlert'
import Confirm from './Confirm'
import { validPhoneNum } from 'utils/setErroToInput'
// import { ButtonStyle } from 'utils/elements/Styles';
import { TextInput, Button } from 'components/custom'
import EnableTwoFactor from './EnableTwoFactor'
import { WrapperBox } from 'utils/elements/Styles'

export async function confirmHandle(handleSignIn, navigate, userInfo) {
   const { success, type } = await handleSignIn(userInfo?.username?.toString() ?? '', userInfo.password)
   if (success) {
      messageAlert('Амжилттай нэвтэрлээ')
      navigate('/')
   } else {
      messageAlert(type, 'error')
   }
}

const SigninPage = () => {
   const [openModal, setOpenModal] = useState(false)
   const [loading, setLoading] = useState(false)
   const [requireConfirm, setRequireConfirm] = useState(false)
   const { handleSignIn } = useAuthHook()
   const navigate = useNavigate()

   const { handleSubmit, control, watch, setError } = useForm({
      defaultValues: { username: '', password: '' },
      mode: 'onChange',
   })

   const userInfo = watch()

   const userHandle = async (data) => {
      setLoading(true)
      const { success, type } = await handleSignIn(data.username?.toString(), data.password)

      setLoading(false)
      
      if (success) {
         messageAlert('Амжилттай нэвтэрлээ')
         navigate('/')
      } else {
         if (type === 'CONFIRM_SIGN_UP') {
            messageAlert('Баталгаажуулалт хийгдээгүй хэрэглэгч байна', 'error')
            setOpenModal(true)
            return
         }

         if (type === 'UserNotFoundException') {
            messageAlert('Бүртгэлгүй хэрэглэгч байна!', 'error')
            setError('username', { message: 'Дугаар дээр бүртгэл олдсонгүй' })
            return
         }

         if (type === 'NotAuthorizedException') {
            setError('password', { message: 'Нууц үг буруу байна. Дахин шалгана уу' })
            return
         }

         if (type === 'CONFIRM_SIGN_IN_WITH_TOTP_CODE') {
            setRequireConfirm(true)
            return
         }

         messageAlert(type, 'error')
      }
   }

   return (
      <Container>
         <Confirm
            question={true}
            openModal={openModal}
            confirmHandle={() => confirmHandle(handleSignIn, navigate, userInfo)}
            setOpenModal={setOpenModal}
            userInfo={{ ...userInfo, phoneNumber: userInfo.username }}
         />

         {requireConfirm ? (
            <WrapperBox padding="25px">
               <EnableTwoFactor isOnlyConfirm />
            </WrapperBox>
         ) : (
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
                           required: 'Нууц үгээ оруулна уу',
                        }}
                        type="password"
                        placeholder="Нууц үг"
                     />
                     <Text>
                        <Link to="/changepassword">Нууц үг мартсан</Link>
                     </Text>
                     <Button sizes="lg" fullradius loading={loading} type="submit" width="100%">
                        Нэвтрэх
                     </Button>
                  </form>
                  <Addition className="addition">
                     <div className="line_par">
                        <div className="line_text">Эсвэл</div>
                     </div>
                     <Button sizes="lg" fullradius variant="default" onClick={() => navigate('/signup')} width="100%">
                        Бүртгүүлэх
                     </Button>
                  </Addition>
               </div>
            </MiddleBody>
         )}
      </Container>
   )
}

export default SigninPage

const MiddleBody = styled.div`
   width: 420px !important;
   justify-content: space-between;
   gap: 20px !important;
   .input_body {
      // width:420px !important;
      width: 100%;
   }
`

const Text = styled.div`
   display: flex;
   justify-content: flex-end;
   margin-bottom: 20px;
   a {
      text-decoration: none;
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
   }
`
