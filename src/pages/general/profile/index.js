import { TextInput, Switch } from 'components/custom'
import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { useAuth, useTheme } from 'utils/hooks/useZustand'
import TwoFactor from './TwoFactor'
// import { usePrompt } from 'miscs/useBlocker'
import { validEmail, validPhoneNum } from 'utils/setErroToInput'
import { useForm } from 'react-hook-form'
import AuthInstructions from './CreateAuthInstructions'
import Header from 'components/layouts/Header'

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '' }

const ProfilePage = () => {
   const { storeid } = useParams()
   const { darkMode, setDarkMode } = useTheme()

   const { user } = useAuth()
   const { handleSubmit, control, reset } = useForm({
      defaultValues: initial,
   })

   useEffect(() => {
      if (user) reset(user)
      return
   }, [user])

   const submitHandle = () => {
      reset(user)
   }

   // usePrompt(null, isDirty);

   return (
      <Container padding={storeid}>
         <form onSubmit={handleSubmit(submitHandle)}>
            <Header title={user?.firstName} />
            <div className="profile-wrap">
               <div className="wrap">
                  <h3>Профайл</h3>
                  <div className="inpt-wrap">
                     <div className="inpt">
                        <TextInput
                           control={control}
                           name="firstName"
                           rules={{
                              required: 'Өөрийн нэр ээ оруулна уу',
                              validate: (value, { lastName }) => (value === lastName ? 'Нэр болон овог адил байна' : null),
                              // ...olyMnText
                           }}
                           label="Нэр"
                           placeholder="Жнь: Батаа"
                           // onChange={el => handleChange(el.target.name, el.target.value)}
                        />
                     </div>
                     <div className="inpt">
                        <TextInput
                           control={control}
                           name="lastName"
                           rules={{
                              required: 'Өөрийн овог оо оруулна уу',
                              validate: (value, { firstName }) => (value === firstName ? 'Нэр болон овог адил байна' : null),
                              // ...olyMnText
                           }}
                           label="Овог"
                           placeholder="Жнь: Батаа"
                           // onChange={el => handleChange(el.target.name, el.target.value)}
                        />
                     </div>
                     <div className="inpt">
                        <TextInput
                           control={control}
                           name="email"
                           rules={{
                              required: 'Е-мэйл хаяг аа оруулна уу',
                              ...validEmail,
                           }}
                           label="И-Мэйл"
                           placeholder="Жнь: example@example.com"
                           // onChange={el => handleChange(el.target.name, el.target.value)}
                        />
                     </div>
                     <div className="inpt">
                        <TextInput
                           control={control}
                           name="phoneNumber"
                           rules={{
                              required: 'Утасны дугаараа оруулна уу',
                              ...validPhoneNum,
                           }}
                           label="Утасны дугаар"
                           placeholder="(Жнь: 9911****)"
                           type="number"
                           // onChange={el => handleChange("phoneNumber", el?.toString())}
                        />
                     </div>
                     <Switch label="Шөнийн горим" checked={darkMode} onChange={(e) => setDarkMode({ darkMode: e })} />
                  </div>
               </div>

               {/* <div className='wrap'>
                        <h3>Нууц үг солих</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Хуучин нууц үг" placeholder="Хуучин нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Шинэ нууц үг" placeholder="Шинэ нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Шинэ нууц үг давтах" placeholder="Шинэ нууц үг" />
                            </div>
                        </div>
                    </div> */}
            </div>
         </form>

         <TwoFactor />
         {user?.type === 'SUPER' && <AuthInstructions />}
      </Container>
   )
}

export default ProfilePage

const Container = styled.div`
   ${(props) => (props.padding ? `padding:0px 56px;` : `padding:0px 100px;`)}
   .top-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 30px;
      .text {
         font-weight: ${(props) => props.theme.fontBold};
         font-size: ${(props) => props.theme.fs4};
      }
   }
   .profile-wrap {
      display: flex;
      flex-direction: column;
      gap: 30px;
      padding-bottom: 30px;
      .wrap {
         border: 1px solid rgba(5, 5, 5, 0.06);
         border-radius: 15px;
         padding: 30px 30px 15px 30px;
         display: flex;
         flex-direction: column;
         gap: 30px;
         background: ${(props) => props.theme.boxBackground};
         h3 {
            // text-transform: uppercase;
            font-size: ${(props) => props.theme.fs3};
         }
         .inpt-wrap {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            .inpt {
               width: calc((100% - 20px) / 2);
            }
         }
      }
   }
`
