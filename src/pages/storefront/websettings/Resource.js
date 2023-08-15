import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import TextInput from "components/Inputs/TextInput"
import SelectInput from "components/Inputs/SelectInput"
import request from "miscs/request"
import { queryClient } from "index"
import DeleteContent from "components/DeleteContent"
import messageAlert from "miscs/MessageAlert";
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';

const selectdata = [
    { value: "js" },
    { value: "css" },
]

const initial = { type: '', url: '' }

const Resource = ({ parentData, handle, selected }) => {
    const { storeid } = useParams()
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `web/${storeid}`, method: "put", body: body }) })

    const { handleSubmit, control, formState: { errors }, setError, watch, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    useEffect(() => {
        if(selected.type) reset(initial)
        reset(selected.data)
    }, [selected.data?.id, selected.type])

    const submitHandle = (data) => {
        let bodyData;
        const resource = parentData.renderData?.resource ?? []
        if(resource.find(item=> item?.url === data?.url)){
            setError('url', { message:'Утга давхцаж байна' })
            return
        }
            
        if (selected.type === "delete") {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, resource: resource.filter(item => item?.url !== selected.data?.url) } }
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
                    messageAlert("Амжилттай хадгалагдлаа")
                    queryClient.setQueryData(['web', data.id], data)
                    reset(initial)
                    handle(false)
                }
            })

    }

    if(selected.type === "delete"){
        return <DeleteContent modal={handle} handle={submitHandle} />
    }

    return (
        <SettingComp>
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <SelectInput
                        label="Төрөл сонгох"
                        name="type"
                        control={control}
                        rules={{ required: "Төрлөө сонгоно уу" }}
                        value={info.type}
                        options={selectdata}
                        error={errors.type}
                    />
                    <TextInput
                        label="Холбоос `Link`"
                        name="url"
                        rules={{ required:true }}
                        control={control}
                        placeholder="https://example.com"
                        value={info?.url}
                        error={errors.url}
                    />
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