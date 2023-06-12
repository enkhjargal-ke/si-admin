import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from 'hooks/useAuth';
import styled from 'styled-components';
import { Button, Input } from 'antd';
import { AiOutlineUser } from 'react-icons/ai';

const ChangePasswordPage = () => {
    const [user, setUser] = useState()
    const auth = useAuth();
    const navigate = useNavigate();
    const newPassFormRef = React.useRef()
    // const navigate = useNavigate();
    const formRef = useRef()

    // const handleSubmit = async () => {
    //     const form = formRef.current
    //     if (form.password.value !== form.password2.value) {
    //         return window.alert('new passwords mismatch');
    //     }
    //     await auth.changePassword(form.oldpassword.value, form.password.value);
    // };

    const handleNewPassword = async () => {
        const form = newPassFormRef.current
        const { success, message } = await auth.completeNewPassword(user.username, form.oldpassword.value, form.password.value);
        if (success) {
            toast.success('Successfully changed password in')
            navigate("/")
        } else {
            toast.error(message)
        }
    };

    return (
        <Container>
            <div>
                <h1>Change password</h1>
                <form ref={formRef}>
                    <Input required size="medium" name="oldpassword" type="password" placeholder="Your old password" prefix={<AiOutlineUser />} />
                    <Input required size="medium" name="password" type="password" placeholder="Your new password" prefix={<AiOutlineUser />} />
                    <Input required size="medium" name="password2" type="password" placeholder="Repeat new password" prefix={<AiOutlineUser />} />
                    <Button onClick={handleNewPassword} type='primary'>Change password</Button>
                </form>
            </div>
        </Container>
    );
};
export default ChangePasswordPage;

const Container = styled.div`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    & > div {
        width: 300px;
        padding-bottom: 150px;
        h1 {
            margin-bottom: 30px;
        }
        form {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
    }
`;
