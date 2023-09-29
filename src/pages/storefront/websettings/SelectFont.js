import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import DeleteContent from "components/DeleteContent"
import TextInput from "components/Inputs/TextInput"
import { useMutation } from "@tanstack/react-query"
import request, { afterSuccess } from "miscs/request"
import messageAlert from "miscs/MessageAlert";
import { CheckSubmit } from "./Index"
import Button from "components/library/Button"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';

const initial = { key: '', value: '' }

const SelectFont = ({ parentData, handle, selected }) => {
    const { storeid } = useParams()
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `web/${storeid}`, method: "put", body: body }) })

    const { handleSubmit, control, reset, setError } = useForm({
        defaultValues: initial
    })

    useEffect(() => {
        if(selected.type) reset(initial)
        reset(selected.data)
    }, [selected.data?.id, selected.type])

    const submitHandle = (data) => {
        const { success, data:bodyData } = CheckSubmit({ parentData, selected, data, mainKey: 'font' })
        if(!success) return setError('key', { message:'Нэр давхцаж байна' })

        mutate(bodyData,
            {
                onSuccess: (data) => {
                    handle(false)
                    messageAlert("Хүсэлт амжилттай")
                    afterSuccess({ isOne:true, key:'web', id:data.id, data:data })
                }
            })
    }

    if(selected.type === "delete"){
        return <DeleteContent modal={handle} handle={submitHandle} />
    }

    return (
        <SettingComp >
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <TextInput
                        name="key"
                        rules={{ required:true }}
                        control={control}
                        label="Нэрлэх"
                        placeholder="Жишээ нь: font1"
                        cname="inputs_parent"
                    />
                    <TextInput
                        name="value"
                        rules={{ required:true }}
                        control={control}
                        label="Фонтны утга"
                        placeholder="font-family: 'Manrope', sans-serif;"
                        cname="inputs_parent"
                    />
                    <TextInput
                        name="url"
                        rules={{ required:true }}
                        control={control}
                        label="Линк"
                        placeholder="<link href=''>"
                        cname="inputs_parent"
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

export default SelectFont

const SettingComp = styled.div`
    padding-top: 30px;
    user-select:none;
    .handle_body{
      display:flex;
      flex-wrap: wrap;
      .inputs_parent{
        width: 100%;
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `