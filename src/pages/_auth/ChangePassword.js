import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Container } from './Style'
import SetErrorToInput, { validPhoneNum, validPassword } from 'utils/setErroToInput'
import messageAlert from 'utils/MessageAlert'
import { TextInput, Button } from 'components/custom'
import axios from 'axios'
import OtpInput from 'react-otp-input'
import { Label } from 'components/custom'
import styled from 'styled-components'

// import Confirm from './Confirm'

// end batalgaajuulah code oo oruuldag comp nemne
const render = {
   check: {
      Component: (setState) => <SendCode setCurrent={setState} />,
   },
   enterpassword: {
      Component: (setState, current) => <EnterNewPassword setCurrent={setState} current={current} />,
   },
}

const ChangePasswordPage = () => {
   const [current, setCurrent] = useState({ type: 'check', data: {} })

   return (
      <Container>
         <div className="middle_body">
            <div className="input_body">{render?.[current.type]?.Component(setCurrent, current)}</div>
         </div>
      </Container>
   )
}
export default ChangePasswordPage

const SendCode = ({ setCurrent }) => {
   // const [confirmModal, setConfirmModal] = useState(false)
   const { handleSubmit, control, setError, watch } = useForm({ defaultValues: { phoneNumber: '' } })
   const [loading, setLoading] = useState(false)

   // const startConfirmation = async () => {
   //    try {
   //       await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: watch()?.phoneNumber })
   //       // setAskConfig(false)
   //       setIsConfirmed(true)
   //    } catch (error) {
   //       messageAlert('Баталгаажуулах код илгээхэд алдаа гарлаа', 'error')
   //    }
   // }

   const SendCode = async (data) => {
      setLoading(true)
      let body = { username: data.phoneNumber?.toString() }
      try {
         const res = await axios.post(window.urls.auth + 'auth/start_reset_password', body)
         messageAlert(res.data.data)
         setCurrent({ type: 'enterpassword', data: { username: watch().phoneNumber } })
         // setConfirmModal(true) // end logic iin soli
      } catch (err) {
         SetErrorToInput(err.response?.data, setError)
      } finally {
         setLoading(false)
      }
   }

   // { openModal, setOpenModal, question, confirmHandle, userInfo }
   return (
      <>
         {/* <Confirm
            userInfo={{ ...watch(), username: watch().phoneNumber }}
            openModal={confirmModal}
            setOpenModal={setConfirmModal}
            confirmHandle={(otp) => setCurrent({ type: 'enterpassword', data: { username: watch().phoneNumber, code: otp } })}
         /> */}

         {/* // question={true} */}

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

            <Button fullradius size="lg" loading={loading} type="submit" width="100%">
               Нэг удаагийн код авах
            </Button>
         </form>
      </>
   )
}

const initial = { phoneNumber: '', password: '', passwordrepeat: '', code: '' }

const EnterNewPassword = ({ current }) => {
   const [otp, setOtp] = useState('')

   const [loading, setLoading] = useState(false)

   const navigate = useNavigate()

   const { handleSubmit, control, reset, watch } = useForm({
      mode: 'onChange',
      defaultValues: initial,
   })

   useEffect(() => {
      reset({ phoneNumber: current.data?.username?.toString() })
   }, [current.data?.username])

   const CheckCode = async (data) => {
      setLoading(true)

      if (!otp) {
         messageAlert('Баталгаажуулах код оо оруулна уу', 'error')
         return
      } else if (otp.length !== 6) {
         messageAlert('Баталгаажуулах код оо бүрэн оруулна уу', 'error')
         return
      }

      try {
         const res = await axios.post(window.urls.auth + 'auth/check_reset_password', { ...data, code: otp })
         messageAlert(res.data.data)
         navigate('/signin')
      } catch (err) {
         messageAlert(err.response?.data.message.at(0).message, 'error')
      } finally {
         setLoading(false)
      }
      setLoading(false)
   }

   return (
      <form onSubmit={handleSubmit(CheckCode)}>
         {/* <TextInput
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
         /> */}

         <StyledOtp className="ask">
            <div className="text">
               <span className="phone_num">{watch().phoneNumber}</span> - дугаарт баталгаажуулах код илгээлээ{' '}
            </div>
            <Label label="Баталгаажуулах код" required />
            <OtpInput
               containerStyle="custom_otp"
               inputStyle="custom_inputs"
               value={otp}
               shouldAutoFocus
               onChange={setOtp}
               numInputs={6}
               renderInput={(props) => <input {...props} style={{ ...props.style, width: '3em', height: '3em' }} />}
            />
         </StyledOtp>

         <TextInput control={control} label="Шинэ нууц үг" name="password" type="password" rules={validPassword} placeholder="Нууц үг" />

         <TextInput
            control={control}
            name="passwordrepeat"
            label="Шинэ нууц үг давтах"
            type="password"
            rules={{
               ...validPassword,
               validate: (value, { password }) => (value !== password ? 'Нууц үг адил биш байна' : null),
            }}
            placeholder="Нууц үг давтах"
         />
         <Button fullradius sizes="lg" loading={loading} type="submit" width="100%">
            Шинэ нууц үгээ оруулах
         </Button>
      </form>
   )
}

export const StyledOtp = styled.div`
   padding-top: 15px;
   .section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      margin-bottom:20px;
      .action{
         padding:20px;
         .desc{
            line-height:22px;
            margin-top:40px;
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
   }
   .custom_otp {
      margin-bottom: 8px;
      display: flex;
      width: 100%;
      .custom_inputs {
         border-width: 1px;
         background-color: transparent;
         border-style: solid;
         border-right: none;
         font-size: 14px;
         padding: 0px;
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
         &:first-child {
            border-top-left-radius: 6px;
            border-bottom-left-radius: 6px;
         }
         &:last-child {
            border-right-color: #81838f;
            border-right-width: 1px;
            border-right-style: solid;
            border-top-right-radius: 6px;
            border-bottom-right-radius: 6px;
         }
      }
   }
   .text {
      color: ${(props) => props.theme.lightTextColor};
      font-size: 14px;
      margin-bottom: 40px;
      .phone_num {
         color: ${(props) => props.theme.mainColor};
         padding-left: 5px;
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
   }
   .error_message {
      font-size: 13px;
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      height: 12px;
   }
`
