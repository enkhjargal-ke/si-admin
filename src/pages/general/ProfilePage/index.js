import NumberInput from 'components/Inputs/NumberInput';
import TextInput from 'components/Inputs/TextInput';
import { Button } from 'miscs/elements/Styles';
import React from 'react';
import styled from 'styled-components';
import SelectInput from 'components/Inputs/SelectInput';
import InputPassword from 'components/Inputs/InputPassword';

const ProfilePage = () => {
    return (
        <Container>
            <div className='top-title'>
                <div className='text'>Гангаа Насанжаргал</div>
                <Button width={100}>Хадгалах</Button>
            </div>
            <div className='profile-wrap'>
                <div className='wrap'>
                    <h3>Профайл</h3>
                    <div className='inpt-wrap'>
                        <div className='inpt'>
                            <TextInput label="Нэр" placeholder="Жнь: Батаа" />
                        </div>
                        <div className='inpt'>
                            <TextInput label="Овог" placeholder="Жнь: Батаа" />
                        </div>
                        <div className='inpt'>
                            <TextInput label="И-Мэйл" placeholder="Жнь: example@example.com" />
                        </div>
                        <div className='inpt'>
                            <NumberInput label="Утасны дугаар" placeholder="(Жнь: 9911****)" />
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