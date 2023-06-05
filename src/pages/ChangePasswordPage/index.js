import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import React from 'react';
import { useAuth } from 'hooks/useAuth';
import styled from 'styled-components';
import { Button, Input } from 'antd';
import { AiOutlineUser } from 'react-icons/ai';

const ChangePasswordPage = () => {
    const auth = useAuth();
    const navigate = useNavigate();
    const formRef = React.useRef()

    const handleSubmit = async () => {
        const form = formRef.current
        if (form.password.value !== form.password2.value) {
            return window.alert('new passwords mismatch');
        }
        await auth.changePassword(form.oldpassword.value, form.password.value);
    };

    return (
        <Container>
            <div>
                <h1>Change password</h1>
                <form ref={formRef}>
                    <Input required size="medium" name="oldpassword" type="password" placeholder="Your old password" prefix={<AiOutlineUser />} />
                    <Input required size="medium" name="password" type="password" placeholder="Your new password" prefix={<AiOutlineUser />} />
                    <Input required size="medium" name="password2" type="password" placeholder="Repeat new password" prefix={<AiOutlineUser />} />
                    <Button onClick={handleSubmit} type='primary'>Change password</Button>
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
