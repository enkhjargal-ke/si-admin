import React, { useState, useEffect } from 'react'
import { setUpTOTP, getCurrentUser, updateMFAPreference, verifyTOTPSetup } from 'aws-amplify/auth'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'
import { useAuthHook } from 'contexts/InitialWrapper'
import styled from 'styled-components'
import { Button, Label } from 'components/custom'
import { IoMdCheckmark } from 'react-icons/io'
import OtpInput from 'react-otp-input'
import { StyledOtp } from './ChangePassword'
import messageAlert from 'utils/MessageAlert'
import AppLinks from 'pages/general/profile/AppLinks'

const EnableTwoFactor = ({ isOnlyConfirm, isActiveTFA, onFinish }) => {
   const [loading, setLoading] = useState(false)
   const { signInWithConfirm, currentSession } = useAuthHook()
   const [isDownloaded, setIsDownloaded] = useState(false)
   const navigate = useNavigate()
   const {
      watch,
      handleSubmit,
      setError,
      setValue,
      formState: { errors },
   } = useForm({ defaultValues: { otpCode: '' } })
   const [QR, setQR] = useState('')

   const TOTP = async () => {
      const cognitoUser = await getCurrentUser()
      const code = await setUpTOTP(cognitoUser)
      setQR(code.getSetupUri('SIRO-Admin')?.href) // Save TOTP code for QR generation
   }

   useEffect(() => {
      if (!isOnlyConfirm) {
         TOTP()
      }

      if(isOnlyConfirm || isActiveTFA){
         setIsDownloaded(true)
      }
   }, [isOnlyConfirm, isActiveTFA])

   const confirmSubmit = async (toptp) => {
      const output = await signInWithConfirm(toptp)

      if (output?.isSignedIn) {
         try {
            await currentSession()

            messageAlert('Давхар баталгаажуулалт амжилттай хийгдлээ')
            navigate('/')
         } catch (err) {
            setError('otpCode', { message: 'Та code - оо дахин шалгана уу' })
         }
         return
      }

      setError('otpCode', { message: 'Оруулсаг code буруу байна - дахин шалгана уу' })
   }

   const handleVerifyMFA = async () => {
      if (watch('otpCode')?.length < 6) {
         setError('otpCode', { message: 'Код оо бүрэн оруулна уу' })
         return
      }

      setLoading(true)
      if (isOnlyConfirm) {
         await confirmSubmit(watch('otpCode'))
      } else {
         try {
            await verifyTOTPSetup({ code: watch('otpCode') })
            await updateMFAPreference({ totp: isActiveTFA ? 'DISABLED' : 'ENABLED' }) // Verify the token
            onFinish?.()
         } catch (err) {
            setError('otpCode', { message: 'Оруулсаг code буруу байна - дахин шалгана уу' })
         }
      }
      setLoading(false)
   }

   return (
      <STyledForm onSubmit={handleSubmit(handleVerifyMFA)}>
         {/* <h2>Баталгаажуулах код оруулах</h2> */}

         {!isOnlyConfirm && !isActiveTFA && QR && (
            <>
               {!isDownloaded && (
                  <div className="warn_section">
                     <div className="warn">Та үүнийг идэвхжүүлэхээсээ өмнө баталгаажуулалт хийх Апп-аа утсан дээрээ татна уу.</div>
                     <AppLinks />
                     <Button type="button" onClick={() => setIsDownloaded(true)} sizes="lg" variant="secondary" fullradius width="100%">
                        <IoMdCheckmark /> Апп-аа татсан
                     </Button>
                  </div>
               )}

               {isDownloaded && (
                  <div className="qr_section">
                     <h3>QR-кодыг баталгаажуулах Апп-дээрээ уншуулна уу</h3>
                     <QRCodeCanvas size={300} value={QR} />
                  </div>
               )}
            </>
         )}

         {/* <TextInput control={control} name="otpCode" rules={{ required: true }} placeholder="Enter MFA Code" /> */}

         {isDownloaded && (
            <StyledOtp>
               <Label label="Баталгаажуулах код оруулах" />
               <OtpInput
                  containerStyle="custom_otp"
                  inputStyle="custom_inputs"
                  value={watch('otpCode')}
                  shouldAutoFocus
                  onChange={(value) => setValue('otpCode', value)}
                  numInputs={6}
                  renderInput={(props) => <input {...props} style={{ ...props.style, width: '3em', height: '3em' }} />}
               />
               {errors?.otpCode && <span className="error_message">{errors?.otpCode?.message}</span>}
            </StyledOtp>
         )}

         {isDownloaded && (
            <Button width="100%" fullradius onClick={() => handleVerifyMFA()} loading={loading} type="button">
               {isOnlyConfirm ? `Баталгаажуулах` : isActiveTFA ? `Идэвхгүй болгох` : `Идэвхтэй болгох`}
            </Button>
         )}
      </STyledForm>
   )
}

export default EnableTwoFactor

const STyledForm = styled.form`
   display: flex;
   // align-items: center;
   // justify-content: center;
   gap: 12px;
   flex-direction: column;
   padding: 0px 25px;
   .qr_section {
      display:flex;
      flex-direction:column;
      align-items:center;
      margin-bottom:14px;
      h3 {
         margin-bottom: 14px;
         line-height:20px;
         color:${props=>props.theme.lightTextColor};
      }
   }
   .warn_section {
      display: flex;
      flex-direction: column;
      gap: 30px;
      .warn {
         font-size: 15px;
         font-weight: 500;
         line-height: 25px;
         // color: #d69d0e;
      }
   }
`
