import React from 'react'
import styled from 'styled-components';
import { useAuth } from 'hooks/useAuth';
import { Link } from 'react-router-dom';
import { Container, Addition } from './Style'
import { useForm } from 'react-hook-form'
import Input, { PasswordInput } from 'components/library/Input'
import { InputStyle } from 'miscs/elements/Styles'
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';

const Signin = () => {
    const auth = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState:{ errors }, clearErrors, setValue, watch  } = useForm({
            defaultValues: { email:'', password:'' }
    })

    const userInfo = watch();

    const userHandle = async (data) =>{
        const { success, user, message, type } = await auth.signIn(data.email, data.password);
        console.log(type, " heeey")
       
        if (success) {
            if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
                // setIsFirstLogin(true)
                messageAlert("Change your password to continue", success)
            } else {
                messageAlert("Successfully signed in", 'success')
                navigate("/")
            }
        } else {
            if(type === "UserNotConfirmedException"){
                messageAlert(message, 'error')
                //modal open
            }else{
                messageAlert(message, 'error')
            }
        }
    }

    

    return (
        <Container >
            <div className='middle_body'>
                <div className='input_body'>
                    <div className="title"><div className="text">Нэвтрэх</div></div>
                    <form onSubmit={handleSubmit(userHandle)}>
                        <InputStyle>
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
                        <InputStyle marginnon="true">
                            <div className="label">Нууц үг</div>
                            <PasswordInput
                                {...register("password", { required: true })}
                                onChange={el => setValue(el.target.name, el.target.value)}
                                className={errors.password ? `err_style` : ``}
                                size="middle"
                                placeholder="password" 
                            />
                        </InputStyle>
                        <Text><Link to="/">Нууц үг мартсан</Link></Text>
                        <Button htmlType="submit" style={{ width:`100%` }} type="primary">Нэвтрэх</Button>
                    </form>
                    <Addition className='addition'>
                        <Button onClick={() => navigate("/signup")} style={{ width:`100%` }} >Бүртгүүлэх</Button>
                    </Addition>
                </div>
            </div>
        </Container>
    )
}

export default Signin



const Text = styled.div`
    margin-bottom:27px;
    display:flex;
    justify-content:flex-end;
`