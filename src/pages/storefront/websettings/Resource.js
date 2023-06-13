import React from "react"
import { useParams } from "react-router-dom"
import { InputStyle } from "miscs/elements/Styles"
import { PlusOutlined } from "@ant-design/icons"
import Input from "components/library/Input"
import request from "miscs/request"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
import Select from "components/library/Select"
// import { Input } from "antd"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const selectdata = [
    { value: "js" },
    { value: "css" },
]

const initial = { type: '', url: '' }

const Resource = ({ parentData, handle, selected }) => {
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
        const resource = parentData.renderData?.resource ?? []
        if (selected.type === "delete") {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, resource: resource.filter(item => item.url !== selected.data?.url) } }
        } else if (selected.type === "edit") {
            bodyData = {
                ...parentData, renderData:
                {
                    ...parentData.renderData,
                    resource: [...resource.filter(item => item.url !== selected.data?.url), data]
                }
            }
        } else {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, resource: [...resource, data] } }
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
        clearErrors(name)
        setValue(name, value)
    }

    return (
        <SettingComp >
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Төрөл сонгох</div>
                        <Select
                            {...register("type", { required: "Төрлөө сонгоно уу" })}
                            value={info.type}
                            style={{ width: `100%` }}
                            options={selectdata}
                            placeholder="type"
                            onChange={(value) => handleChange("type", value)}
                            status={errors.type ? `error` : ``}
                        />
                        <div className='err_message'>{errors.type?.message}</div>
                    </InputStyle>
                    <InputStyle className='inputs_parent'>
                        <div className='label'>Холбоос `Link`</div>
                        <Input
                            {...register("url", { required: true })}
                            value={info?.url}
                            status={errors.url ? `error` : ``}
                            onChange={el => handleChange(el.target.name, el.target.value)}
                            placeholder="https://example.com"
                        />
                        <div className='err_message'>{errors.url?.message}</div>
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

export default Resource

const SettingComp = styled.div`
    padding-top: 30px;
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