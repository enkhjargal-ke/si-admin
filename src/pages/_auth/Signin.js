import React, { useState } from 'react'
import styled from 'styled-components';
import { useAuth } from 'hooks/useAuth';
import { Link } from 'react-router-dom';
import axios from "axios"
import { Container, Addition } from './Style'
import { useForm } from 'react-hook-form'
import Input, { PasswordInput } from 'components/library/Input'
import { InputStyle } from 'miscs/elements/Styles'
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Confirm from './Confirm';
import { useNavigate } from 'react-router-dom';
import { ButtonStyle } from "miscs/elements/Styles";

const Signin = () => {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false)
    const auth = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm({
        defaultValues: { username: '', password: '' }
    })

    const userInfo = watch();

    const userHandle = async (data) => {
        setLoading(true)
        const { success, message, type } = await auth.signIn(data.username, data.password);
        if (success) {
            messageAlert("Амжилттай нэвтэрлээ")
            navigate("/")
            // if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
            //     messageAlert("Change your password to continue", success)
            // } else {
            //     messageAlert("Successfully signed in", 'success')
            //     navigate("/")
            // }
        } else {
            if (type === "UserNotConfirmedException") {
                messageAlert(message, 'error')
                setOpenModal(true)
            } else {
                reset({ username: userInfo.username, password: '' })
                messageAlert(message, 'error')
            }

        }

        setLoading(false)
    }

    const confirmHandle = async () => {
        try {
            const confirm = await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: userInfo.username })
            if (confirm.data.success) {
                messageAlert(confirm.data.message)
                const res = await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userInfo.username, code: "000000" })
                if (res.data.success) {
                    try {
                        const { success, message } = await auth.signIn(userInfo.username, userInfo.password);
                        if (success) {
                            messageAlert("Амжилттай нэвтэрлээ")
                            navigate("/")
                        } else {
                            messageAlert(message, 'error')
                        }
                    } catch (err) {
                        messageAlert(err.message, 'error')
                    }
                } else {
                    messageAlert(res.data.message, 'error')
                }
            } else {
                messageAlert(confirm.data.message)
            }


        } catch (err) {
            messageAlert(err.message, 'error')
        }
    }

    return (
        <Container >
            <Confirm question={true} openModal={openModal} confirmHandle={confirmHandle} setOpenModal={setOpenModal} phoneNum={userInfo.username} />
            <div className='middle_body'>
                <div className='input_body'>
                    <div className='logo'><img src="/img/siro.svg" alt="logo" /></div>
                    <div className="title"><div className="text">Нэвтрэх</div></div>
                    <form onSubmit={handleSubmit(userHandle)}>
                        <InputStyle>
                            {/* <div className="label">Нэвтрэх нэр</div> */}
                            <Input
                                {...register("username", { required: true })}
                                value={userInfo?.username}
                                status={errors.username ? `error` : ``}
                                onChange={el => setValue(el.target.name, el.target.value)}
                                size="middle"
                                placeholder="Утасны дугаар"
                            />
                        </InputStyle>
                        <InputStyle marginnon="true">
                            {/* <div className="label">Нууц үг</div> */}
                            <PasswordInput
                                {...register("password", { required: true })}
                                onChange={el => setValue(el.target.name, el.target.value)}
                                value={userInfo?.password}
                                status={errors.password ? `error` : ``}
                                size="middle"
                                placeholder="Нууц үг"
                            />
                        </InputStyle>
                        <Text><Link to="/">Нууц үг мартсан ?</Link></Text>
                        <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">Нэвтрэх</Button>
                    </form>
                    <Addition className='addition'>
                        <ButtonStyle  uppercase secondary onClick={() => navigate("/signup")} style={{ width: `100%` }}>
                            Бүртгүүлэх
                        </ButtonStyle>
                    </Addition>
                </div>
            </div>
        </Container>
    )
}

export default Signin



const Text = styled.div`
    display:flex;
    justify-content:flex-end;
    margin-bottom: 20px;
    a{
        text-decoration: none;
        color: ${props => props.theme.textColor};
        font-weight: 500;
        font-size: ${props => props.theme.fs2}
    }
`