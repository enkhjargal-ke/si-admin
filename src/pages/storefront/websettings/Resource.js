import React from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import Input from "components/Inputs/TextInput"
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

    const { handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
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
                    messageAlert("Амжилттай хадгалагдлаа")
                    reset(initial)
                    queryClient.setQueryData(['web', data.id], data)
                }
            })

    }

    const handleChange = (name, value) => {
        clearErrors(name)
        setValue(name, value)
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
                        onChange={(value) => handleChange("type", value)}
                        error={errors.type}
                    />
                    <Input
                        label="Холбоос `Link`"
                        name="url"
                        rules={{ required:true }}
                        control={control}
                        placeholder="https://example.com"
                        value={info?.url}
                        status={errors.url}
                        onChange={el => handleChange(el.target.name, el.target.value)}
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