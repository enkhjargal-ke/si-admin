import React, { useState } from 'react'
import styled from 'styled-components';
import { useAuth } from 'hooks/useAuth';
import { Link } from 'react-router-dom';
import axios from "axios"
import { Siro } from '../../components/svgs'; //Signins
import { Container, Addition } from './Style'
import { useForm } from 'react-hook-form'
import Input, { PasswordInput, TooltipComp } from 'components/library/Input'
import { InputStyle } from 'miscs/elements/Styles'
import Button from 'components/library/Button';
import messageAlert from "miscs/MessageAlert"
import Confirm from './Confirm';
import { useNavigate } from 'react-router-dom';
import { ButtonStyle } from "miscs/elements/Styles";

const SigninPage = () => {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false)
    const auth = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, setValue, clearErrors, watch } = useForm({
        defaultValues: { username: '', password: '' },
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
                // reset({ username: userInfo.username, password: '' })
                messageAlert(message, 'error')
            }

        }
        setLoading(false)
    }

    const handleChange = (name, value) => {
        clearErrors(name)
        if(name === "username" && value.length > 8) return
        setValue(name, value)
    }
    // input error oo avj chadahgui bn soli
    return (
        <Container >
            <Confirm question={true} openModal={openModal} confirmHandle={()=>confirmHandle(auth, navigate, userInfo)} setOpenModal={setOpenModal} phoneNum={userInfo.username} />

            <MiddleBody className='middle_body'>
                {/* <div className='left_par'>
                    <Signin />
                </div> */}
                <div className='input_body'>
                    <div className='logo'>
                        <Siro className='logo_img' />
                    </div>
                    <div className="title"><div className="text">Нэвтрэх</div></div>
                    <form onSubmit={handleSubmit(userHandle)}>
                        
                        <InputStyle>
                            <TooltipComp tooltip="Зөвхөн утасны дугаараар нэвтрэх">
                                <Input
                                    {...register("username", { 
                                        required: "Утасны дугаараа оруулна уу",
                                        pattern: {
                                            value: /^[0-9]{8}$/,
                                            message: 'Утасны дугаар 8 оронтой байх ёстой',
                                        }
                                    })}
                                    value={userInfo?.username}
                                    status={errors.username ? `error` : ``}
                                    // status={errors.username ? `error` : ``}
                                    type="number"
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                    size="middle"
                                    placeholder="Утасны дугаар"
                                />
                            </TooltipComp>
                            <div className='error_message'>{errors.username?.message}</div>
                        </InputStyle>
                        <InputStyle marginnon="true">
                            <PasswordInput
                                {...register("password", { required: "Нууц үгээ оруулна уу" })}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                value={userInfo?.password}
                                status={errors.password ? `error` : ``}
                                size="middle"
                                placeholder="Нууц үг"
                            />
                            <div className='error_message'>{errors.password?.message}</div>
                        </InputStyle>
                        {/* <Text><Link to="/changepassword">Нууц үг мартсан </Link></Text> */}
                        <Text><Link to="/changepassword">Нууц үг мартсан </Link></Text>
                        <Button size="large" loading={loading} htmlType="submit" style={{ width: `100%` }} type="primary">Нэвтрэх</Button>
                    </form>
                    <Addition className='addition'>
                        <div className='line_par' ><div className='line_text'>Эсвэл</div></div>
                        <ButtonStyle  uppercase secondary onClick={() => navigate("/signup")} style={{ width: `100%` }}>
                            Бүртгүүлэх
                        </ButtonStyle>
                    </Addition>
                </div>
            </MiddleBody>
        </Container>
    )
}

export default SigninPage

const MiddleBody = styled.div`
    width:420px !important;
    justify-content:space-between;
    gap:20px !important; 
    // .left_par{
    //     padding:70px;
    //     flex:1;
    //     // border-right:1px solid ${props => props.theme.sectionBorderColor};
    //     svg{
    //         fill:${props => props.theme.mainColor};
    //     }
    // }
    .input_body{
        // width:420px !important;
        width:100%;
    }
`

const Text = styled.div`
    display:flex;
    justify-content:flex-end;
    margin-bottom: 20px;
    a{
        text-decoration: none;
        color: ${props => props.theme.lightTextColor};
        font-weight: 500;
        font-size: ${props => props.theme.fs2}
    }
`
export async function confirmHandle (auth, navigate, userInfo){
    try {
        const confirm = await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: userInfo.username })
        // batalgaajuulah code ilgeegdsen ued
        try{
            messageAlert(confirm.data.data)
            await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userInfo.username, code: "000000" })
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
        }catch(err){
            messageAlert(err?.response?.data?.message, 'error') 
        }
    } catch (err) {
        messageAlert(err?.response?.data?.message, 'error')
    }
}