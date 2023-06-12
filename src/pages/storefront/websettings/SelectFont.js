import React from "react"
import { useParams } from "react-router-dom"
import { InputStyle } from "miscs/elements/Styles"
import { PlusOutlined } from "@ant-design/icons"
import Input from "components/library/Input"
import request from "miscs/request"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import { ColorPicker } from 'antd';
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
// import { Input } from "antd"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const initial = { key: '', value: '' }

const SelectFont = ({ parentData, handle, selected }) => {
    const { storeid } = useParams()
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `web/${storeid}`, method: "patch", body: body }) })

    const { register, handleSubmit, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    React.useEffect(() => {
        reset(selected.data)
    }, [selected])

    const submitHandle = (data) => {
        let bodyData;
        const font = parentData.renderData?.font ?? []
        if (selected.type === "delete") {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, font: font.filter(item => item.key !== selected.data?.key) } }
        } else if (selected.type === "edit") {
            bodyData = {
                ...parentData, renderData:
                {
                    ...parentData.renderData,
                    font: [...font.filter(item => item.key !== selected.data?.key), data]
                }
            }
        } else {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, font: [...font, data] } }
        }

        mutate(bodyData,
            {
                onSuccess: (data) => {
                    handle(false)
                    messageAlert("Амжилттай хадгалагдлаа");
                    reset(initial)
                    queryClient.setQueryData(['web', data.id], data)
                }
            })

    }

    const handleChange = (name, value) => {
        console.log(name)
        clearErrors(name)
        setValue(name, value)
    }

    return (
        <SettingComp >
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Нэрлэх</div>
                        <Input
                            {...register("key", { required: true })}
                            value={info?.key}
                            status={errors.key ? `error` : ``}
                            onChange={el => handleChange(el.target.name, el.target.value)}
                            placeholder="Фонтоо нэрлэх"
                        />
                        <div className='err_message'>{errors.key?.message}</div>
                    </InputStyle>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Фонтны утга</div>
                        <div>
                            <Input
                                {...register("value", { required: true })}
                                value={info?.value}
                                status={errors.value ? `error` : ``}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="font-family: 'Manrope', sans-serif;"
                            />
                        </div>
                        <div className='err_message'>{errors.value?.message}</div>
                    </InputStyle>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Линк</div>
                        <div>
                            <Input
                                {...register("url", { required: true })}
                                value={info?.url}
                                status={errors.url ? `error` : ``}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="<link href=''>"
                            />
                        </div>
                        <div className='err_message'>{errors.value?.message}</div>
                    </InputStyle>
                </div>
                <div className='button_par'>
                    <Button loading={isLoading} htmlType="submit" type="primary" icon={<PlusOutlined />}>
                        {selected.type === "delete" ? "Устгах" : "Хадгалах"}
                    </Button>
                </div>
            </form>
        </SettingComp>
    )
}

export default SelectFont

const SettingComp = styled.div`
    padding:35px 0px;
    user-select:none;
    .handle_body{
      display:flex;
      flex-wrap: wrap;
      gap:20px;
      .inputs_parent{
        width: calc((100% - 30px) / 2);
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `