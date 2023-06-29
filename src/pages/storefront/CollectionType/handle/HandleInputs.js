import styled from 'styled-components'
import TextInput from 'components/Inputs/TextInput'
import { useForm } from "react-hook-form"
import Button from 'components/library/Button';
import React, { useEffect } from 'react'

const initial = { label: "" }

const HandleCollection = ({ selectName, selected }) => {
    const { handleSubmit, control, formState: { errors }, setError,  watch, reset } = useForm({ defaultValues: initial })

    useEffect(()=>{
        if(selected?.label) return reset(selected)
        reset(initial)
    },[selected])

    const state = watch()

    const subhandle = (data) =>{
        if(data.label.length < 3){
            setError("name", { type: 'manual', message: "3 аас багагүй үсэг ашиглана уу" })
        }else if(data.label.length > 15){
            setError("name", { type: 'manual', message: "15 аас ихгүй үсэг ашиглана уу" })
        }else{
            const final = selectName(data, selected?.label)
            if(final){
                setError(final.field, { ...final.error })
            }else{
                reset(initial)
            }
        }
    }

    console.log(state)

    return (
        <Container>
            <form onSubmit={handleSubmit(subhandle)}>
                <TextInput
                    name="label"
                    label="Талбарын нэр"
                    control={control}
                    rules={{
                        required: "Талбарын нэр",
                        // pattern: {
                        //     value: inputs ? /^[a-zA-Z]+$/ : /^[a-zA-ZА-Яа-я0-9 ]/,
                        //     message:  inputs ? "Зөвхөн энгийн англи текст ашиглана зай авалгүйгээр ( Доорх Харагдах нэр хэсэгт монгол текст ээр нэрлэж болно )" : "Тэмдэгт ашиглаж болохгүй"
                        // },
                    }}
                    value={state?.label}
                    error={errors.label}
                    placeholder="Талбарын нэр"
                />

                <div className='button_par'>
                    <Button size="large" htmlType="submit" type="primary">Хадгалах</Button>
                </div>
            </form>
        </Container>
    )
}

export default HandleCollection

const Container = styled.div`
    padding-top:20px;
    .button_par{
        display:flex;
        justify-content:flex-end;
    }
`