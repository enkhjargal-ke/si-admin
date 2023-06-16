import NumberInput from 'components/Inputs/NumberInput';
import TextInput from 'components/Inputs/TextInput';
import Button from 'components/library/Button';
import { HeadTitle } from 'miscs/elements/Styles';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useAuth } from 'hooks/useAuth';
import SelectInput from 'components/Inputs/SelectInput';
import InputPassword from 'components/Inputs/InputPassword';
import { useForm } from 'react-hook-form';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '' }

const changed = (defaults) => {
    if(JSON.stringify({...defaults.__default, __default: defaults.__default }) === JSON.stringify(defaults)){
        return true
    }else{
        return false
    }
}

const ProfilePage = () => {
    const { user } = useAuth();
    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    useEffect(()=>{
        reset({...user,__default: structuredClone(user)})
    },[user])

    const handleChange = (name, value) => {
        clearErrors(name)
        setValue(name, value)
    }

    // React.useMemo(() => {
    //     const chan = changed(userInfo)
    //     if( chan=== true ){
    //         console.log("changed---!")
    //         // window.prompt("dddddddd oorchlolt ustana")
    //         // setChanges(true)
    //     }else{
    //         console.log("none changed---!")
    //     }
    //     // setChanges()
    //     // console.log("changed", change )
    // }, [userInfo])

    return (
        <Container>
            <form onSubmit={handleSubmit()}>
                <HeadTitle><div className='text'>{user.firstName}</div><Button htmlType="submit" disabled={changed(userInfo)} type="primary">Хадгалах</Button></HeadTitle>
                <div className='profile-wrap'>
                    <div className='wrap'>
                        <h3>Профайл</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <TextInput
                                    label="Нэр"
                                    placeholder="Жнь: Батаа"
                                    {...register("firstName", { required: "Нэрээ оруулна уу" })}
                                    value={userInfo?.firstName}
                                    error={errors.firstName}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    label="Овог"
                                    placeholder="Жнь: Батаа"
                                    {...register("lastName", { required: true })}
                                    value={userInfo?.lastName}
                                    error={errors.lastName}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    label="И-Мэйл"
                                    placeholder="Жнь: example@example.com"
                                    {...register("email", { required: true })}
                                    value={userInfo?.email}
                                    error={errors.email}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <NumberInput
                                    {...register("phoneNumber", { required: true })}
                                    value={userInfo?.phoneNumber}
                                    label="Утасны дугаар"
                                    placeholder="(Жнь: 9911****)"
                                    status={errors.phoneNumber ? `error` : ``}
                                    onChange={el => handleChange("phoneNumber", el+"" )}
                                />
                            </div>
                        </div>
                    </div>
                    <div className='wrap'>
                        <h3>Нууц үг солих</h3>
                        <form className='inpt-wrap'>
                            <div className='inpt'>
                                <InputPassword label="Хуучин нууц үг" placeholder="Хуучин нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword label="Шинэ нууц үг" placeholder="Шинэ нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword label="Шинэ нууц үг давтах" placeholder="Шинэ нууц үг" />
                            </div>
                        </form>
                    </div>
                    <div className='wrap'>
                        <h3>Mode</h3>
                        <SelectInput options={[
                            { value: 'Dark mode', label: 'Dark mode' },
                            { value: 'Light mode', label: 'Light mode' }
                        ]} />
                    </div>
                </div>
            </form>
        </Container>
    );
};

export default ProfilePage;

const Container = styled.div`
.top-title{
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 30px;
    .text{
        font-weight: 600;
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
        background: ${props => props.theme.bg};
        h3{
            text-transform: uppercase;
            font-size: ${props => props.theme.fs2};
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