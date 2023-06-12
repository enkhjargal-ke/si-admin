import React from 'react'
import { Container, Addition } from './Style'
import { useAuth } from 'hooks/useAuth';
import { useForm } from 'react-hook-form'
import Button from 'components/library/Button';
import Input, { PasswordInput } from 'components/library/Input';
// import { Input } from 'antd'
import { InputStyle } from 'miscs/elements/Styles'
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';
import styled from "styled-components"

// const initial = { email: '', password: '' }

const initial = { firstName: '', lastName:'', email:'', phoneNumber: '', password:"", passwordrepeat: ""  }

const Signup = () => {
    const auth = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, setError } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    const userHandle = async (data) => {
        console.log(data, "data ->")
        if(userInfo.passwordrepeat !== userInfo.password){
            setError("passwordrepeat", { type: 'manual', message: "Нууц үг адил биш байна" })
        }else if (userInfo.phoneNumber.length !== 8){
            setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
        }else if (userInfo.password.length < 8){
            setError("passwordrepeat", { type: 'manual', message: "8-аас дээш урттай байх ёстой" })
        }else{
            // const { success, user, message } = await auth.signIn(data.email, data.password);
            const {success, message} = await auth.signUp(data);
            if (success) {
                navigate("/")
                messageAlert("Амжилттай бүртгэгдлээ")
            } else {
                messageAlert(message, 'error')
            }
        }

        
    }

    console.log(userInfo)

    const handleChange = (name, value) => {
        clearErrors(name)
        setValue(name, value)
    }

    console.log(errors.passwordrepeat)

    return (
        <Container>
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
    .input_body{
        .rows{
            display:flex;
            gap:15px;
        }
    }
    
`