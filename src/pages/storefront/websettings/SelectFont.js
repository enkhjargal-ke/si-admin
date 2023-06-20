import React from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import DeleteContent from "components/DeleteContent"
import Input from "components/Inputs/TextInput"
import request from "miscs/request"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const initial = { key: '', value: '' }

const SelectFont = ({ parentData, handle, selected }) => {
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

    if(selected.type === "delete"){
        return <DeleteContent modal={handle} handle={submitHandle} />
    }

    return (
        <SettingComp >
            <form onSubmit={handleSubmit(submitHandle)} >
                <div className='handle_body'>
                    <Input
                        name="key"
                        rules={{ required:true }}
                        control={control}
                        label="Нэрлэх"
                        value={info?.key}
                        error={errors.key}
                        onChange={el => handleChange(el.target.name, el.target.value)}
                        placeholder="Жишээ нь: font1"
                        cname="inputs_parent"
                    />
                    <Input
                        name="value"
                        rules={{ required:true }}
                        control={control}
                        label="Фонтны утга"
                        value={info?.value}
                        error={errors.value}
                        onChange={el => handleChange(el.target.name, el.target.value)}
                        placeholder="font-family: 'Manrope', sans-serif;"
                        cname="inputs_parent"
                    />
                    <Input
                        name="url"
                        rules={{ required:true }}
                        control={control}
                        label="Линк"
                        value={info?.url}
                        error={errors.url}
                        onChange={el => handleChange(el.target.name, el.target.value)}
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