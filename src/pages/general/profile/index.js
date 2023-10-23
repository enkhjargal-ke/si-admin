import TextInput from 'components/Inputs/TextInput';
import Button from 'components/library/Button';
import { HeadTitle } from 'utils/elements/Styles';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from 'contexts/useAuth';
import ThemeSettings from './ThemeSettings';
// import { usePrompt } from 'miscs/useBlocker'
import { validEmail, validPhoneNum } from 'utils/setErroToInput';
// import InputPassword from 'components/Inputs/InputPassword';
import { useForm } from 'react-hook-form';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '' }

const ProfilePage = () => {
    const { storeid } = useParams()
    const { user } = useAuth();
    const { handleSubmit, control, formState: { errors, isDirty }, watch, reset } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    useEffect(() => {
        if (user) reset(user)
        return
    }, [user])

 
    const submitHandle = () => {
        reset(user)
    }

    // usePrompt(null, isDirty);

    return (
        <Container padding={storeid}>
            <form onSubmit={handleSubmit(submitHandle)}>
                <HeadTitle><div className='text'>{user?.firstName}</div>
                    <Button
                        htmlType="submit"
                        disabled={!isDirty}
                        type="primary">Хадгалах
                    </Button>
                </HeadTitle>
                <div className='profile-wrap'>
                    <div className='wrap'>
                        <h3>Профайл</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <TextInput
                                    control={control}
                                    name="firstName"
                                    rules={{
                                        required: "Өөрийн нэр ээ оруулна уу",
                                        validate: (value, { lastName }) => (value === lastName ? 'Нэр болон овог адил байна' : null),
                                        // ...olyMnText
                                    }}
                                    value={userInfo?.firstName}
                                    label="Нэр"
                                    error={errors.firstName}
                                    placeholder="Жнь: Батаа"
                                    // onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    control={control}
                                    name="lastName"
                                    rules={{
                                        required: "Өөрийн овог оо оруулна уу",
                                        validate: (value, { firstName }) => (value === firstName ? 'Нэр болон овог адил байна' : null),
                                        // ...olyMnText
                                    }}
                                    value={userInfo?.lastName}
                                    label="Овог"
                                    error={errors.lastName}
                                    placeholder="Жнь: Батаа"
                                    // onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    control={control}
                                    name="email"
                                    rules={{ 
                                        required: "Е-мэйл хаяг аа оруулна уу",
                                        ...validEmail
                                    }}
                                    label="И-Мэйл"
                                    placeholder="Жнь: example@example.com"
                                    value={userInfo?.email}
                                    error={errors.email}
                                    // onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    control={control}
                                    name="phoneNumber"
                                    rules={{
                                        required: 'Утасны дугаараа оруулна уу',
                                        ...validPhoneNum
                                    }}
                                    value={userInfo?.phoneNumber}
                                    label="Утасны дугаар"
                                    placeholder="(Жнь: 9911****)"
                                    type="number"
                                    error={errors.phoneNumber}
                                    // onChange={el => handleChange("phoneNumber", el?.toString())}
                                />
                            </div>
                        </div>
                    </div>
                    {/* <div className='wrap'>
                        <h3>Нууц үг солих</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Хуучин нууц үг" placeholder="Хуучин нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Шинэ нууц үг" placeholder="Шинэ нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword control={control} name="pass" label="Шинэ нууц үг давтах" placeholder="Шинэ нууц үг" />
                            </div>
                        </div>
                    </div> */}
                    {/* <div className='wrap'>
                        <h3>Системийн өнгө</h3>
                        <SelectInput
                            options={[
                                { value: 'Dark mode', label: 'Dark mode' },
                                { value: 'Light mode', label: 'Light mode' }
                            ]}
                        />
                    </div> */}
                </div>
            </form>

            <ThemeSettings />
        </Container>
    );
};

export default ProfilePage;

const Container = styled.div`
    ${props=>props.padding? `padding:0px 56px;`: `padding:0px 100px;`}
    .top-title{
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 30px;
        .text{
            font-weight:  ${props=>props.theme.fontBold};
            font-size: ${props => props.theme.fs4};
        }
    }
    .profile-wrap{
        display: flex;
        flex-direction: column;
        gap: 30px;
        padding-bottom: 30px;
        .wrap{
            border: 1px solid rgba(5, 5, 5, 0.06);
            border-radius: 15px;
            padding: 30px 30px 15px 30px;
            display: flex;
            flex-direction: column;
            gap: 30px;
            background: ${props => props.theme.boxBackground};
            h3{
                // text-transform: uppercase;
                font-size: ${props => props.theme.fs3};
            }
            .inpt-wrap{
                display: flex;
                gap: 20px;
                flex-wrap: wrap;
                .inpt{
                    width: calc((100% - 20px) / 2);
                }
            }
        }
    }
`