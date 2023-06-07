import React from 'react'
import styled from 'styled-components'
import { useForm } from 'react-hook-form'
import { Input } from 'antd'
import { Button, InputStyle } from 'miscs/elements/Styles'
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';

const Signin = ({ auth, setIsFirstLogin }) => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState:{ errors }, clearErrors, setValue, watch  } = useForm({
            defaultValues: { email:'', password:'' }
    })

    const userInfo = watch();

    const userHandle = async (data) =>{
        const { success, user, message } = await auth.signIn(data.email, data.password);
        if (success) {
            if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
                setIsFirstLogin(true)
                messageAlert({message: "'Change your password to continue'", type: 'success'})
            } else {
                messageAlert({message: "Successfully signed in", type: 'success'})
                navigate("/")
            }
        } else {
            messageAlert({message: message, type: 'error'})
        }
    }

    return (
        <Container>
            <form onSubmit={handleSubmit(userHandle)}>
                <InputStyle >
                    <div className="label">Нэвтрэх нэр</div>
                    <Input
                        {...register("email", { required: true })}
                        value={userInfo?.email}
                        className={errors.email ? `err_style` : ``}
                        onChange={el => setValue(el.target.name, el.target.value)}
                        size="middle"
                        placeholder="Email" 
                    />
                </InputStyle>
                <InputStyle className="margin">
                    <div className="label">Нууц үг</div>
                    <Input.Password 
                        {...register("password", { required: true })}
                        onChange={el => setValue(el.target.name, el.target.value)}
                        className={errors.password ? `err_style` : ``}
                        size="middle"
                        placeholder="password" 
                    />
                </InputStyle>
                <Button full>Нэвтрэх</Button>
            </form>
        </Container>
    )
}

export default Signin


const Container = styled.div`
    .margin{
        margin-bottom:40px;
    }
`
