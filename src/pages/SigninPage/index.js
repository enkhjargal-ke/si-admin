import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import React from 'react';
import { useAuth } from 'hooks/useAuth';
import { Button, Input } from 'antd';
import { AiOutlineKey, AiOutlineUser } from 'react-icons/ai';
import styled from 'styled-components';
import { toast } from 'react-hot-toast';

const SigninPage = () => {
    const auth = useAuth();
    const loginFormRef = React.useRef()
    const newPassFormRef = React.useRef()
    const [isFirstLogin, setIsFirstLogin] = useState(false)
    const navigate = useNavigate();
    const [user, setUser] = useState()

    const handleLogin = async () => {
        const form = loginFormRef.current
        const { success, user, message } = await auth.signIn(form.email.value, form.password.value);
        if (success) {
            if (user.challengeName === "NEW_PASSWORD_REQUIRED") {
                setIsFirstLogin(true)
                setUser(user)
                toast.success('Change your password to continue')
            } else {
                toast.success('Successfully signed in')
                navigate("/")
            }
        } else {
            toast.error(message)
        }
    };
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
            {!isFirstLogin ?
                <div>
                    <h1>Sign In</h1>
                    <form ref={loginFormRef}>
                        <Input required size="medium" name="email" type="email" placeholder="Email" prefix={<AiOutlineUser />} />
                        <Input required size="medium" name="password" type="password" placeholder="Password" prefix={<AiOutlineKey />} />
                        <Button onClick={handleLogin} type='primary'>Login</Button>
                    </form>
                </div>
                :
                <div>
                    <h1>Change password</h1>
                    <form ref={newPassFormRef}>
                        <Input required size="medium" name="oldpassword" type="password" placeholder="Your old password" prefix={<AiOutlineUser />} />
                        <Input required size="medium" name="password" type="password" placeholder="Your new password" prefix={<AiOutlineUser />} />
                        <Input required size="medium" name="password2" type="password" placeholder="Repeat new password" prefix={<AiOutlineUser />} />
                        <Button onClick={handleNewPassword} type='primary'>Change password</Button>
                    </form>
                </div>
            }
        </Container>
    );
};
export default SigninPage;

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
