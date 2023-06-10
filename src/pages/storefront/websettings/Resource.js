import React from "react"
import { Input, Select } from 'antd';
import { InputStyle, Button } from "miscs/elements/Styles"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const cityData = {
    Zhejiang: ['Hangzhou', 'Ningbo', 'Wenzhou'],
    Jiangsu: ['Nanjing', 'Suzhou', 'Zhenjiang'],
};

const Resource = ({ text }) => {
    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch } = useForm({
        defaultValues: { type: '', url: '' }
    })

    const info = watch()

    const submitHandle = (data) => {
        console.log(data)
    }

    console.log(text)

    return (
        <SettingComp >
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Төрөл сонгох</div>
                        <Input
                            {...register("type", { required: "Төрөлөө сонгоно уу" })}
                            value={info?.type}
                            className={errors.type ? `err_style` : ``}
                            onChange={el => setValue(el.target.name, el.target.value)}
                            size="middle"
                            placeholder="type"
                        />
                        <div className='err_message'>{errors.type?.message}</div>
                    </InputStyle>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Холбоос `Link`</div>
                        <Input
                            {...register("url", { required: true })}
                            value={info?.url}
                            className={errors.url ? `err_style` : ``}
                            onChange={el => setValue(el.target.name, el.target.value)}
                            size="middle"
                            placeholder="https://example.com"
                        />
                        <div className='err_message'>{errors.url?.message}</div>
                    </InputStyle>
                </div>
                <div className='button_par'><Button type='button' delete>Устгах</Button><Button >Хадгалах</Button></div>
            </form>
        </SettingComp>
    )
}

export default Resource

const SettingComp = styled.div`
    padding:35px 0px;
    user-select:none;
    .handle_body{
      display:flex;
      gap:30px;
      .inputs_parent{
        width:50%;
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `