import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import TextInput from "components/Inputs/TextInput"
import SelectInput from "components/Inputs/SelectInput"
import request, { afterSuccess } from "miscs/request"
import { CheckSubmit } from "./Index"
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

    const { handleSubmit, control, setError, reset } = useForm({
        defaultValues: initial
    })
    // const info = watch()

    useEffect(() => {
        if(selected.type === "add") return reset(initial)
        reset(selected.data)
    }, [])

    const submitHandle = (data) => {
        const { success, data:bodyData } = CheckSubmit({ parentData, selected, data, mainKey: 'resource' })
        if(!success) return setError('url', { message:'Утга давхцаж байна' })
             
        mutate(bodyData,
            {
                onSuccess: (data) => {
                    messageAlert("Хүсэлт амжилттай")
                    afterSuccess({ isOne:true, key:'web', id:data.id, data:data })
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
                        options={selectdata}
                    />
                    <TextInput
                        label="Холбоос `Link`"
                        name="url"
                        rules={{ required:true }}
                        control={control}
                        placeholder="https://example.com"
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