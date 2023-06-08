import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import React from 'react';
import Signin from './Signin';
import Footer from 'pages/_auth/_Footer';
import { useAuth } from 'hooks/useAuth';
import { Button, Input } from 'antd';
import { AiOutlineKey, AiOutlineUser } from 'react-icons/ai';
import styled from 'styled-components';
import { toast } from 'react-hot-toast';

const SigninPage = () => {
    const auth = useAuth();
    const newPassFormRef = React.useRef()
    const [isFirstLogin, setIsFirstLogin] = useState(false)
    const navigate = useNavigate();
    const [user, setUser] = useState()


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
                <div className='middle_body'>
                    {/* <div className="head_logo">
                        <img src="/img/logo.webp" />
                    </div> */}
                    <div className='input_body'>
                        <div className="title"><div className="text">Нэвтрэх</div></div>

                        <Signin auth={auth} setIsFirstLogin={setIsFirstLogin} />
                    </div>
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
            <Footer />
        </Container>
    );
};
export default SigninPage;

const Container = styled.div`
    height:100vh;
    // background-image: url(/img/left_menu_background.png);
    // background-color:#051e34;
    // background-repeat: no-repeat;
    // background-position: center;
    // background-size: 100% 100%;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:space-between;
    .middle_body{
        width:300px;
        height:100%;
        display:flex;
        align-items:center;
        padding-bottom:20rem;
        @media (max-width:400px){
           width:100%;
           padding:0px 15px;
           padding-top:4rem;
        }
        .input_body{
            background-color:#fff;
            width:100%;
            border:1px solid rgba(0,0,0,0.1);
            padding:35px 35px;
            border-radius:5px;
            box-shadow:1px 1px 16px -11px;
            .title{
                display: flex;
                margin-bottom: 25px;
                box-shadow: rgb(0 0 0 / 10%) 0px -1px 0px inset;
                .text{
                    font-weight: 600;
                    font-size: 15px;
                    padding-bottom: 10px;
                    position: relative;
                    &:after {
                        content: "";
                        bottom: 0px;
                        left: 0px;
                        height: 2px;
                        width: 100%;
                        position: absolute;
                        background-color: ${props=>props.theme.mainColor};
                    }
                }
            }
        }
    }
`

const Container2 = styled.div`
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


