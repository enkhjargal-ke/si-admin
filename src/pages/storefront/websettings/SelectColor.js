import React from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import Input from "components/Inputs/TextInput"
import request from "miscs/request"
import DeleteContent from "components/DeleteContent"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
import { ColorPicker } from 'antd';
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
// import { Input } from "antd"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const initial = { key: '', value: '' }

const SelectColor = ({ parentData, handle, selected }) => {
    const { storeid } = useParams()
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `web/${storeid}`, method: "put", body: body }) })

    const { register, handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    React.useEffect(() => {
        reset(selected.data)
    }, [selected])

    const submitHandle = (data) => {
        let bodyData;
        const color = parentData.renderData?.color ?? []
        if (selected.type === "delete") {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, color: color.filter(item => item.key !== selected.data?.key) } }
        } else if (selected.type === "edit") {
            bodyData = {
                ...parentData, renderData:
                {
                    ...parentData.renderData,
                    color: [...color.filter(item => item.key !== selected.data?.key), data]
                }
            }
        } else {
            bodyData = { ...parentData, renderData: { ...parentData.renderData, color: [...color, data] } }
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
                        label="Өнгөний нэр"
                        value={info?.key}
                        error={errors.key}
                        onChange={el => handleChange(el.target.name, el.target.value)}
                        placeholder="Жишээ нь: Хар"
                    />
                    
                    <div className='inputs_parent'>
                        <div className="picker">
                            <ColorPicker
                                value={info?.value}
                                onChange={(_, value) => handleChange("value", value)}
                            />
                            <Input
                                name="value"
                                label="Өнгөний код"
                                rules={{ required:true }}
                                control={control}
                                value={info?.value}
                                error={errors.value}
                                onChange={el => handleChange(el.target.name, el.target.value)}
                                placeholder="Жишээ нь: #000"
                            />
                        </div>
                    </div>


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

export default SelectColor

const SettingComp = styled.div`
    padding-top: 30px;
    user-select:none;
    .handle_body{
      display:flex;
      gap:30px;
      .inputs_parent{
        width:100%;
        .picker{
            display: flex;
            align-items:center;
            gap:5px;
        }
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `