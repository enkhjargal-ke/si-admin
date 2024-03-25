import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Container } from './Style'
import SetErrorToInput, { validPhoneNum, validPassword } from 'utils/setErroToInput'
import messageAlert from 'utils/MessageAlert'
import { TextInput, Button } from 'components/custom'
import axios from 'axios'
import Confirm from './Confirm'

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
   const [confirmModal, setConfirmModal] = useState(false)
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
         setConfirmModal(true)
      } catch (err) {
         SetErrorToInput(err.response?.data, setError)
         // console.log(err)
         // messageAlert(err?.response?.data.message, 'error');
      } finally {
         setLoading(false)
      }
   }

   // { openModal, setOpenModal, question, confirmHandle, userInfo }
   return (
      <>
         <Confirm
            userInfo={{ ...watch(), username: watch().phoneNumber }}
            openModal={confirmModal}
            setOpenModal={setConfirmModal}
            // question={true}
            confirmHandle={(otp) => setCurrent({ type: 'enterpassword', data: { username: watch().phoneNumber, code:otp } })}
         />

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
   const [loading, setLoading] = useState(false)
   const navigate = useNavigate()

   const { handleSubmit, control, reset } = useForm({
      mode: 'onChange',
      defaultValues: initial,
   })

   useEffect(() => {
      reset({ phoneNumber: current.data?.username, code: current.data?.code })
   }, [current.data?.username])

   const CheckCode = async (data) => {
      setLoading(true)
      try {
         const res = await axios.post(window.urls.auth + 'auth/check_reset_password', data)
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
