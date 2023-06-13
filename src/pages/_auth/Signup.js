import React, { useState } from 'react'
import { Container, Addition } from './Style'
import { useAuth } from 'hooks/useAuth';
import { useForm } from 'react-hook-form'
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import Input, { PasswordInput } from 'components/library/Input';
import { InputStyle } from 'miscs/elements/Styles'
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';
import Confirm from './Confirm';
import styled from "styled-components"
import axios from 'axios';

const initial = { firstName: '', lastName:'', email:'', phoneNumber: '', password:"", passwordrepeat: ""  }

const Signup = () => {
    const auth = useAuth();
    const [ loading, setLoading ] = useState(false);
    const [ userData, setUser ] = useState({})
    const [ openModal, setOpenModal ] = useState(false)
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, setError } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    const userHandle = async (data) => {
        if(userInfo.passwordrepeat !== userInfo.password){
            setError("passwordrepeat", { type: 'manual', message: "Нууц үг адил биш байна" })
        }else if (userInfo.phoneNumber.length !== 8){
            setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
        }else if (userInfo.password.length < 8){
            setError("passwordrepeat", { type: 'manual', message: "8-аас дээш урттай байх ёстой" })
        }else{
            setLoading(true)
            try{
                const res = await axios.post(window.urls.auth + 'auth/signup', data)
                if(res.data.success === true){
                    messageAlert(res.data.message)
                    setOpenModal(true)
                    setUser({ ...res.data.data?.user, password: userInfo.password})
                }else{
                    SetErrorToInput(res.data, setError, true)

                    // if(res.data.errors && (res.data.errors??[]).length > 0){
                    //     res.data.errors.forEach((item, index) => setError(item.field, { type: 'manual', message: item.message}, { shouldFocus: index === 0 } ))
                    // }else{
                    //     messageAlert(res.data.message, 'error')
                    // }
                }
            }catch(err){
                messageAlert(err.message, 'error')
            }finally{
                setLoading(false)
            }
        }
    }

    // ene function iig 1 bolgoh
    const confirmHandle = async () => {
        try{
            const confirm = await axios.post(window.urls.auth + 'auth/start_confirmation', {phoneNumber: userData.phoneNumber})
            if(confirm.data.success){
                messageAlert(confirm.data.message)
                const res = await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userData.phoneNumber, code: "000000" })
                if(res.data.success){
                    try{
                        const { success, message } = await auth.signIn(userData.phoneNumber, userData.password);
                        if (success) {
                            messageAlert("Амжилттай нэвтэрлээ")
                            navigate("/")
                        } else {
                            messageAlert(message, 'error')
                        }
                    }catch(err){
                        messageAlert(err.message, 'error')
                    }
                }else{
                    messageAlert(res.data.message, 'error')
                }
            }else{
                messageAlert(confirm.data.message)
            }
        }catch(err){
            messageAlert(err.message, 'error')
        }
    }

    const handleChange = (name, value) => {
        clearErrors(name)
        setValue(name, value)
    }

    return (
        <Container>
            <Confirm phoneNum={userInfo.phoneNumber} setOpenModal={setOpenModal} openModal={openModal} confirmHandle={confirmHandle} question={false} />

            <SignupStyle className='middle_body'>
                <div className='input_body'>
                    <div className="title"><div className="text">Бүртгүүлэх</div></div>
                    <form onSubmit={handleSubmit(userHandle)}>
                        <div className='rows'>
                            <InputStyle >
                                <div className="label">Нэр</div>
                                <Input
                                    {...register("firstName", { required: true })}
                                    value={userInfo?.firstName}
                                    status={errors.firstName ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    placeholder="Нэр..."
                                />
                            </InputStyle>
                            <InputStyle >
                                <div className="label">Овог</div>
                                <Input
                                    {...register("lastName", { required: true })}
                                    value={userInfo?.lastName}
                                    status={errors.lastName ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    placeholder="Овог..."
                                />
                            </InputStyle>
                        </div>

                        <div className='rows'>
                            <InputStyle >
                                <div className="label">И-мэйл хаяг</div>
                                <Input
                                    {...register("email", { required: true })}
                                    value={userInfo?.email}
                                    style={{ width:`100%` }}
                                    status={errors.email ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    placeholder="И-мэйл хаяг..."
                                    type="email"
                                />
                                <div className='err_message'>{errors.email?.message}</div>
                            </InputStyle>
                            <InputStyle >
                                <div className="label">Утасны дугаар</div>
                                <Input
                                    {...register("phoneNumber", { required: true })}
                                    type="number"
                                    value={userInfo?.phoneNumber}
                                    status={errors.phoneNumber ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    placeholder="Утасны дугаар..."
                                />
                                <div className='err_message'>{errors.phoneNumber?.message}</div>
                            </InputStyle>
                        </div>
                        <div className='rows'>
                            <InputStyle>
                                <div className="label">Нууц үг</div>
                                <PasswordInput
                                    {...register("password", { required: true })}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    status={errors.password ? `error` : ``}
                                    placeholder="password"
                                />
                            </InputStyle>
                            <InputStyle>
                                <div className="label">Нууц үг давтах</div>
                                <PasswordInput
                                    {...register("passwordrepeat", { required: true })}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    status={errors.passwordrepeat ? `error` : ``}
                                    placeholder="passwordrepeat"
                                />
                                <div className='err_message'>{errors.passwordrepeat?.message}</div>
                            </InputStyle>
                        </div>
                        
                        <Button size="large" loading={loading} htmlType="submit" type="primary" style={{ width:`100%` }} >Бүртгүүлэх</Button>
                    </form>

                    <Addition>
                        <Button onClick={() => navigate("/")} style={{ width:`100%` }} >Нэвтрэх</Button>
                    </Addition>
                </div>
            </SignupStyle>
        </Container>
    )
}

export default Signup

const SignupStyle = styled.div`
    width:600px !important;
    .input_body{
        .rows{
            display:flex;
            gap:15px;
        }
    }
    
`