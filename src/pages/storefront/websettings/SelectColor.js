import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { PlusOutlined } from "@ant-design/icons"
import Input from "components/Inputs/TextInput"
import request from "miscs/request"
import DeleteContent from "components/DeleteContent"
import { queryClient } from "index"
import messageAlert from "miscs/MessageAlert";
// import { ColorPicker } from 'antd';
// import ColorPicker from 'antd/es/color-picker';
import { useMutation } from "@tanstack/react-query"
import Button from "components/library/Button"
// import { Input } from "antd"
import { useForm } from 'react-hook-form'
import styled from 'styled-components';


const initial = { key: '', value: '' }

const SelectColor = ({ parentData, handle, selected }) => {
    const { storeid } = useParams()
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `web/${storeid}`, method: "put", body: body }) })

    const { handleSubmit, control, formState: { errors }, clearErrors, setError, setValue, watch, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    useEffect(() => {
        if(selected.type) reset(initial)
        reset(selected.data)
    }, [selected.data?.id, selected.type])

    const submitHandle = (data) => {
        let bodyData;
        const color = parentData.renderData?.color ?? []
        if(color.find(item=> item?.key === data?.key)){
            setError('key', { message:'Нэр давхцаж байна' })
            return
        }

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
                        rules={{ required:"Өнгөний нэр ээ оруулна уу" }}
                        control={control}
                        label="Өнгөний нэр"
                        value={info?.key}
                        error={errors.key}
                        placeholder="Жишээ нь: Хар"
                    />
                    
                    <div className='inputs_parent'>
                        <div className="picker">
                            {/* <ColorPicker
                                value={info?.value} onChange={(_, value) => handleChange("value", value)}
                            /> */}
                            <input className="color_inp" type="color" value={info?.value} onChange={e => handleChange("value", e.target.value)} />
                            <Input
                                name="value"
                                label="Өнгөний код"
                                rules={{ required:"Өнгөний код оо оруулна уу" }}
                                control={control}
                                value={info?.value}
                                error={errors.value}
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
            .color_inp{
                cursor:pointer;
                // border-radius: ;
                height: 40px;
                width: 40px;
                border: none;
                outline: none;
                padding:0;
                -webkit-appearance: none;
            }
            
            .color_inp::-webkit-color-swatch-wrapper {
                padding: 0; 
            }
            .color_inp::-webkit-color-swatch {
                border: none;
                border-radius: 10px;
            }
        }
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `