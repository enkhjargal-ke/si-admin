import NumberInput from 'components/Inputs/NumberInput';
import TextInput from 'components/Inputs/TextInput';
import Button from 'components/library/Button';
// import { useBeforeUnload } from 'react-router-dom';
import { HeadTitle, ContentParent } from 'miscs/elements/Styles';
import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from 'hooks/useAuth';
import SelectInput from 'components/Inputs/SelectInput';
import InputPassword from 'components/Inputs/InputPassword';
import { useForm, Controller } from 'react-hook-form';

import {
    Location,
    NavigationType,
    useLocation,
    useNavigationType,
} from "react-router-dom";

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '' }

// const changed = (defaults) => {
//     if (JSON.stringify({ ...defaults.__default, __default: defaults.__default }) === JSON.stringify(defaults)) {
//         return true
//     } else {
//         return false
//     }
// }




// let renderCount = 0

const ProfilePage = () => {
    const location = useLocation()
    const navType = useNavigationType();
    const { user } = useAuth();
    const { register, handleSubmit, control, formState: { errors, isDirty }, clearErrors, setValue, watch, reset } = useForm({
        defaultValues: initial
    })

    const userInfo = watch();

    useEffect(() => {
        if (user) reset(user)
        return
    }, [user])

    useEffect(() => {
        if (navType === "POP" && location.key !== "default") {
            console.log("changed !!!!")
            window.alert("heey")
            //   else {
            //     console.log("changed !!!!")
            //   }
        }
    }, [location]);






    // useEffect(() => {
    //     const onBeforeUnload = (ev) => {

    //       //#############     
    //       console.log("SOME CODE HERE");
    //       //#############

    //       if(isDirty){
    //         ev.returnValue = "Anything you wanna put here!";
    //       }

    //       return "Anything here as well, doesn't matter!";
    //     };

    //     const handlePageExit  = () =>{
    //         Alert("heey")
    //     }

    //     window.addEventListener("beforeunload", onBeforeUnload);
    //     window.removeEventListener("onbeforeunload", handlePageExit)
    //     return () => {
    //       window.removeEventListener("beforeunload", onBeforeUnload);
    //       window.removeEventListener("onbeforeunload", handlePageExit);
    //     };
    //   }, [isDirty]);

    const handleChange = (name, value) => {
        clearErrors(name)
        console.log(value, "----");
        if (name === "phoneNumber") {
            setValue(name, value.toString())
        } else {
            setValue(name, value)
        }
    }
    const submitHandle = (data) => {
        console.log(data, "datas")
    }

    // renderCount++
    // console.log(dirtyFields, "dirtyFields")
    // console.log(touchedFields, "touchedFields")
    console.log(isDirty, "isDirty")

    console.log(userInfo);


    return (
        <Container>
            <h1>count </h1>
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
                                    value={userInfo?.firstName}
                                    label="Нэр"
                                    error={errors.firstName}
                                    placeholder="Жнь: Батаа"
                                    control={control}
                                    rules={{ required: "Нэрээ оруулна уу" }}
                                    {...register("firstName", { required: true })}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    name="lastName"
                                    control={control}
                                    rules={{ required: "Овог оо оруулна уу" }}

                                    value={userInfo?.lastName}
                                    label="Овог"
                                    error={errors.lastName}
                                    placeholder="Жнь: Батаа"
                                    {...register("lastName", { required: true })}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    control={control}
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
                                    control={control}
                                    {...register("phoneNumber", { required: true })}
                                    value={userInfo?.phoneNumber}
                                    label="Утасны дугаар"
                                    placeholder="(Жнь: 9911****)"
                                    status={errors.phoneNumber ? `error` : ``}
                                    onChange={el => handleChange("phoneNumber", el?.toString())}
                                />
                            </div>
                        </div>
                    </div>
                    <div className='wrap'>
                        <h3>Нууц үг солих</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <InputPassword label="Хуучин нууц үг" placeholder="Хуучин нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword label="Шинэ нууц үг" placeholder="Шинэ нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword label="Шинэ нууц үг давтах" placeholder="Шинэ нууц үг" />
                            </div>
                        </div>
                    </div>
                    <div className='wrap'>
                        <h3>Mode</h3>
                        <SelectInput
                            options={[
                                { value: 'Dark mode', label: 'Dark mode' },
                                { value: 'Light mode', label: 'Light mode' }
                            ]}
                        />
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