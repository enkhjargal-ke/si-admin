import { useMutation } from "@tanstack/react-query";
import request from "miscs/request";
import React from "react";
import { useForm } from "react-hook-form";
import SetErrorToInput from 'miscs/setErroToInput';
import styled from "styled-components";
import messageAlert from "miscs/MessageAlert";
import { queryClient } from "index"
import { InputStyle } from "miscs/elements/Styles";
import Input from "components/library/Input"
import Button from "components/library/Button"
import { PlusOutlined } from "@ant-design/icons"
import TextInput from "components/Inputs/TextInput";

const type = {
    add: {
        button_text: "Нэмэх",
        method: "post",
    },
    edit: {
        button_text: "Хадгалах",
        method: "put",
    },
    delete: {
        button_text: "Устгах",
        method: "delete",
    }
}

const initial = { name: '', slug: '', webId: "" }

const PagesList = ({ handle, storeid, selected }) => {
    console.log(selected, "ainn");
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `page/${selected.data.id??``}`, method: type[selected.type]?.method, body: body }) })

    const { register, handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, setError, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    React.useEffect(() => {
        reset(selected.data)
    }, [selected])
    // await queryClient.refetchQueries([queryKey])
    const submitHandle = (data) => {
        let bodyData = { ...data, webId: storeid }
        mutate(bodyData,
            {
                onSuccess: (resdata) => {
                    if (selected.type === 'add') {
                        queryClient.setQueryData(['page'], old =>{
                            console.log(old)
                            if(Array.isArray(old)){
                                return [...old, resdata]
                            }else{
                                return [resdata]
                            }
                        })
                    } else if (selected.type === 'edit') {
                        queryClient.setQueryData(['page'], old => [...old.filter(item => item.id !== resdata.id), resdata])
                    } else if (selected.type === "delete") {
                        queryClient.setQueryData(['page'], old => [...old.filter(item => item.id !== data.id)])
                    }

                    handle(false)
                    messageAlert("Амжилттай хадгалагдлаа");
                    reset(initial)
                },
                onError: (err) => SetErrorToInput(err, setError)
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
                        <TextInput
                            label="Хуудасны нэр"
                            name="name"
                            control={control}
                            rules={{ required: true }}
                            value={info?.name}
                            error={errors.name}
                            onChange={el => handleChange(el.target.name, el.target.value)}
                            placeholder="Хуудасны нэр"
                        />
                    </InputStyle>
                    <InputStyle className='inputs_parent'>
                        <TextInput
                            label="Холбоос (URL)"
                            name="slug"
                            control={control}
                            rules={{ required: true }}
                            value={info?.slug}
                            error={errors.slug}
                            onChange={el => handleChange(el.target.name, el.target.value)}
                            placeholder="Жнь: /pages"
                        />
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

export default PagesList

const SettingComp = styled.div`
    padding-top: 30px;
    user-select:none;
    .handle_body{
      display:flex;
      gap:30px;
      .inputs_parent{
        width:50%;
        .picker{
            display: flex;
        }
      }
    }
    .button_par{
      display:flex;
      justify-content:flex-end;
      gap:15px;
    }
  `