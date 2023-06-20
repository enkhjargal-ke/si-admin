import React, { useState } from 'react'
import { Container, Addition } from './Style'
import { useAuth } from 'hooks/useAuth';
import { useForm } from 'react-hook-form'
import SetErrorToInput from 'miscs/setErroToInput';
import Button from 'components/library/Button';
import InputPassword from "components/Inputs/InputPassword"
import TextInput from "components/Inputs/TextInput"
import messageAlert from "miscs/MessageAlert"
import { useNavigate } from 'react-router-dom';
import Confirm from './Confirm';
import styled from "styled-components"
import axios from 'axios';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '', password: "", passwordrepeat: "" }

const Signup = () => {
    const auth = useAuth();
    const [loading, setLoading] = useState(false);
    const [userData, setUser] = useState({})
    const [openModal, setOpenModal] = useState(false)
    const navigate = useNavigate();
    const { register, handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, setError } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    const userHandle = async (data) => {
        if (userInfo.passwordrepeat !== userInfo.password) {
            setError("passwordrepeat", { type: 'manual', message: "Нууц үг адил биш байна" })
        } else if (userInfo.phoneNumber.length !== 8) {
            setError("phoneNumber", { type: 'manual', message: "Утасны дугаар буруу байна" })
        } else if (userInfo.password.length < 8) {
            setError("passwordrepeat", { type: 'manual', message: "8-аас дээш урттай байх ёстой" })
        } else {
            setLoading(true)
            try {
                const res = await axios.post(window.urls.auth + 'auth/signup', data)
                if (res.data.success === true) {
                    messageAlert(res.data.message)
                    setOpenModal(true)
                    setUser({ ...res.data.data?.user, password: userInfo.password })
                } else {
                    SetErrorToInput(res.data, setError, true)
                }
            } catch (err) {
                messageAlert(err.message, 'error')
            } finally {
                setLoading(false)
            }
        }
    }

    // ene function iig 1 bolgoh
    const confirmHandle = async () => {
        try {
            const confirm = await axios.post(window.urls.auth + 'auth/start_confirmation', { phoneNumber: userData.phoneNumber })
            if (confirm.data.success) {
                messageAlert(confirm.data.message)
                const res = await axios.post(window.urls.auth + 'auth/check_confirmation', { phoneNumber: userData.phoneNumber, code: "000000" })
                if (res.data.success) {
                    try {
                        const { success, message } = await auth.signIn(userData.phoneNumber, userData.password);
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

    const handleChange = (name, value) => {
        clearErrors(name)
        setValue(name, value)
    }

    return (
        <Container>
            <Confirm phoneNum={userInfo.phoneNumber} setOpenModal={setOpenModal} openModal={openModal} confirmHandle={confirmHandle} question={false} />
            <SignupStyle className='middle_body'>
                <div className='input_body'>
                    <div className='logo'><img src="https://beta-admin-tavanbogd.siro.mn/admin/c4570118aa143637a257e321153bb565.svg" alt="logo" /></div>
                    <div className="title"><div className="text">Бүртгүүлэх</div></div>
                    <p>Аль хэдийн хэрэглэгч болсон уу? <span onClick={() => navigate("/")}>Нэвтрэх</span></p>
                    <form onSubmit={handleSubmit(userHandle)}>
                        <div className='rows'>
                            <TextInput
                                control={control}
                                {...register("firstName", { required: true })}
                                value={userInfo?.firstName}
                                error={errors.firstName}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="Нэр"
                            />
                            <TextInput
                                control={control}
                                {...register("lastName", { required: true })}
                                value={userInfo?.lastName}
                                error={errors.lastName}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="Овог"
                            />
                        </div>
                        <div className='rows'>
                            <TextInput
                                control={control}
                                {...register("email", { required: true })}
                                value={userInfo?.email}
                                style={{ width: `100%` }}
                                error={errors.email}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="И-мэйл хаяг"
                                type="email"
                            />
                            <TextInput
                                control={control}
                                {...register("phoneNumber", { required: true })}
                                type="number"
                                value={userInfo?.phoneNumber}
                                error={errors.phoneNumber}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="Утасны дугаар"
                            />

                        </div>
                        <div className='rows'>
                            <InputPassword
                                {...register("password", { required: true })}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                error={errors.password}
                                placeholder="Нууц үг"
                            />
                            <InputPassword
                                {...register("passwordrepeat", { required: true })}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                error={errors.passwordrepeat}
                                placeholder="Нууц үг давтах"
                            />
                        </div>
                        <Button size="large" loading={loading} htmlType="submit" type="primary" style={{ width: `100%` }} >Бүртгэл үүсгэх</Button>
                    </form>
                </div>
            </SignupStyle>
        </Container>
    )
}

export default Signup

const SignupStyle = styled.div`
    width:700px !important;
    .input_body{
        p{
            font-size: 15px;
            margin-bottom: 30px;
            span{
                color: ${props => props.theme.mainColor};
                margin-left: 5px;
                font-weight: 700;
                cursor: pointer;
            }
        }
        .rows{
            display:flex;
            gap:15px;
        }
    }
    
`