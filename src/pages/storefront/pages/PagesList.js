import { useMutation } from "@tanstack/react-query";
import request, { afterSuccess } from "miscs/request";
import React from "react";
import DeleteContent from "components/DeleteContent";
import { useForm } from "react-hook-form";
import SetErrorToInput from 'miscs/setErroToInput';
import styled from "styled-components";
import { InputStyle } from "miscs/elements/Styles";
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
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: `page/${selected.data.id ?? ``}`, method: type[selected.type]?.method, body: body }) })

    const { handleSubmit, control, formState: { errors }, clearErrors, setValue, watch, setError, reset } = useForm({
        defaultValues: initial
    })

    const info = watch()

    React.useEffect(() => {
        reset(selected.data)
    }, [selected])
    const submitHandle = (data) => {
        let bodyData = { ...data, webId: storeid }
        mutate(bodyData,
            {
                onSuccess: (resdata) => {
                    afterSuccess({ id: 'page', resdata:resdata, type:selected.type, dataid:selected?.data?.id  })
                    handle(false)
                    reset(initial)
                },
                onError: (err) => SetErrorToInput(err, setError)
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
                </div>
                <div className='button_par'>
                    <Button loading={isLoading} htmlType="submit" type="primary" size='large' icon={<PlusOutlined />}>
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