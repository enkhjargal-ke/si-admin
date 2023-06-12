import React from 'react'
import { Container, Addition } from './Style'
import { useForm } from 'react-hook-form'
import Button from 'components/library/Button';
import Input, { PasswordInput} from 'components/library/Input';
// import { Input } from 'antd'
import { InputStyle } from 'miscs/elements/Styles'
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';
import styled from "styled-components"

const initial = { email: '', password: '' }

// const initial = { firstName: '', lastName:'', email:'', phoneNumber: '', password:'',  }

const Signup = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    const userHandle = async (data) => {
        console.log(data, "data ->")

        // const { success, user, message } = await auth.signIn(data.email, data.password);
        // if (success) {
        //     if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
        //         setIsFirstLogin(true)
        //         messageAlert("Change your password to continue", success)
        //     } else {
        //         messageAlert("Successfully signed in", 'success')
        //         navigate("/")
        //     }
        // } else {
        //     messageAlert(message, 'error')
        // }
    }

    return (
        <Container>
            <SignupStyle className='middle_body'>
                <div className='input_body'>
                    <div className="title"><div className="text">Бүртгүүлэх</div></div>
                    <form onSubmit={handleSubmit(userHandle)}>
                        <div className='rows'>
                            <InputStyle >
                                <div className="label">Нэвтрэх нэр</div>
                                <Input
                                    {...register("email", { required: true })}
                                    value={userInfo?.email}
                                    status={errors.email ? `error` : ``}
                                    onChange={el => setValue(el.target.name, el.target.value)}
                                    size="middle"
                                    placeholder="Email"
                                />
                            </InputStyle>
                            <InputStyle >
                                <div className="label">Нэвтрэх нэр</div>
                                <Input
                                    {...register("email", { required: true })}
                                    value={userInfo?.email}
                                    status={errors.email ? `error` : ``}
                                    onChange={el => setValue(el.target.name, el.target.value)}
                                    size="middle"
                                    placeholder="Email"
                                />
                            </InputStyle>
                        </div>
                        
                        <InputStyle>
                            <div className="label">Нууц үг</div>
                            <PasswordInput
                                {...register("password", { required: true })}
                                onChange={el => setValue(el.target.name, el.target.value)}
                                className={errors.password ? `err_style` : ``}
                                size="middle"
                                placeholder="password"
                            />
                        </InputStyle>
                        <Button htmlType="submit" type="primary" style={{ width:`100%` }} >Бүртгүүлэх</Button>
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
    width:500px !important;
    
`