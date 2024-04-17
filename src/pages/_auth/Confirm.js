import React, { useState } from 'react'
// import Button from 'components/library/Button'
import { Button, Dialog } from 'components/custom'
import styled from 'styled-components'
import OtpInput from 'react-otp-input'
import messageAlert from 'utils/MessageAlert'
// import { useForm } from 'react-hook-form'
import { Label } from 'components/custom'
import axios from 'axios'

const Confirm = ({ openModal, setOpenModal, question, confirmHandle, userInfo }) => {
   const [otp, setOtp] = useState('')
   const [askCoconfirmnfig, setAskConfig] = useState(question)

   const sendCode = async () => {
      try {
         await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: userInfo?.phoneNumber?.toString() ?? '' })
         setAskConfig(false)
      } catch (error) {
         if(error.response?.data?.message?.at?.(0)){
            messageAlert(error.response?.data?.message?.at?.(0)?.message, 'error')
            return
         }
         messageAlert('Баталгаажуулах код илгээхэд алдаа гарлаа', 'error')
      }
   }

   const confirmSubmit = async () => {
      if (!otp) {
         messageAlert('Баталгаажуулах код оо оруулна уу', 'error')
         return
      } else if (otp.length !== 6) {
         messageAlert('Баталгаажуулах код оо бүрэн оруулна уу', 'error')
         return
      }

      try {
         await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userInfo?.phoneNumber?.toString() ?? '', code: otp }) //'000000'
         confirmHandle(otp)
      } catch (error) {
         if(error.response?.data?.message?.at?.(0)){
            messageAlert(error.response?.data?.message?.at?.(0)?.message, 'error')
            return
         }
         if(error.response?.data?.message){
            messageAlert(error.response?.data?.message, 'error')
            return
         }
        
         messageAlert('Баталгаажуулах код буруу байна', 'error')
      }
   }

   return (
      <Dialog title="Баталгаажуулах" width={450} open={openModal} onCancel={() => setOpenModal(false)}>
         <Container>
            {askCoconfirmnfig ? (
               <div className="ask">
                  <div className="text">
                     Дугаар: <span className="phone_num">{userInfo.phoneNumber}</span>{' '}
                  </div>
                  <Button className="custom_button" onClick={sendCode}>
                     Баталгаажуулах код авах
                  </Button>
               </div>
            ) : (
               <div className="ask">
                  <div className="text">
                     <span className="phone_num">{userInfo.phoneNumber}</span> - дугаарт баталгаажуулах код илгээлээ{' '}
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
                  <Button className="custom_button" fullradius onClick={confirmSubmit}>
                     Баталгаажуулах
                  </Button>
               </div>
            )}
         </Container>
      </Dialog>
   )
}
// renderSeparator={<span></span>}

export default Confirm

const Container = styled.div`
   .custom_button {
      margin-left: auto;
   }
   .custom_otp {
      margin-bottom: 40px;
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
   .ask {
      padding-bottom: 10px;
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
   }
`
