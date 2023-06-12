import NumberInput from 'components/Inputs/NumberInput';
import TextInput from 'components/Inputs/TextInput';
import { Button } from 'miscs/elements/Styles';
import React from 'react';
import styled from 'styled-components';
import SelectInput from 'components/Inputs/SelectInput';
import InputPassword from 'components/Inputs/InputPassword';
import { useForm } from 'react-hook-form';

const initial = { firstName: '', lastName: '', email: '', phoneNumber: '' }

const ProfilePage = () => {

    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch } = useForm({
        defaultValues: initial
    })
    const userInfo = watch();
    console.log(userInfo, "whatt");

    const handleChange = (name, value) => {
        console.log(name)
        clearErrors(name)
        setValue(name, value)
    }

    return (
        <Container>
            <form>
                <div className='top-title'>
                    <div className='text'>Гангаа Насанжаргал</div>
                    <Button width={100} htmlType="submit" type="primary">Хадгалах</Button>
                </div>
                <div className='profile-wrap'>
                    <div className='wrap'>
                        <h3>Профайл</h3>
                        <div className='inpt-wrap'>
                            <div className='inpt'>
                                <TextInput
                                    label="Нэр"
                                    placeholder="Жнь: Батаа"
                                    {...register("firstName", { required: true })}
                                    value={userInfo?.firstName}
                                    status={errors.firstName ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    label="Овог"
                                    placeholder="Жнь: Батаа"
                                    {...register("lastName", { required: true })}
                                    value={userInfo?.lastName}
                                    status={errors.lastName ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <TextInput
                                    label="И-Мэйл"
                                    placeholder="Жнь: example@example.com"
                                    {...register("email", { required: true })}
                                    value={userInfo?.email}
                                    status={errors.email ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
                                />
                            </div>
                            <div className='inpt'>
                                <NumberInput
                                    label="Утасны дугаар"
                                    placeholder="(Жнь: 9911****)"
                                    {...register("phoneNumber", { required: true })}
                                    value={userInfo?.phoneNumber}
                                    status={errors.phoneNumber ? `error` : ``}
                                    onChange={el => handleChange(el.target.name, el.target.value)}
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
                                <InputPassword label="Шинэ нууц үг" placeholder="ШИнэ нууц үг" />
                            </div>
                            <div className='inpt'>
                                <InputPassword label="Шинэ нууц үг давтах" placeholder="ШИнэ нууц үг" />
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
    .wrap{
        border: 1px solid rgba(5, 5, 5, 0.06);
        border-radius: 15px;
        padding: 30px;
        display: flex;
        flex-direction: column;
        gap: 15px;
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