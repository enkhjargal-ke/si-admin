import styled from 'styled-components'
import TextInput from 'components/Inputs/TextInput'
import { useForm } from "react-hook-form"
import Button from 'components/library/Button';
import React, { useEffect } from 'react'

const initial = { label: "" }

const HandleCollection = ({ selectName, selected, isLoading }) => {
    const { handleSubmit, control, formState: { errors }, setError,  watch, reset } = useForm({ defaultValues: initial })

    useEffect(()=>{
        if(selected?.data?.label) return reset(selected?.data)
        reset(initial)
    },[selected?.data?.label])

    const state = watch()

    const subhandle = (data) =>{
        const final = selectName(data, selected?.data?.label)
        if(final){
            setError(final.field, { ...final.error })
        }
    }

    return (
        <Container>
            <form onSubmit={handleSubmit(subhandle)}>
                <TextInput
                    name="label"
                    label="Талбарын нэр"
                    control={control}
                    rules={{
                        required: "Талбарын нэр",
                        pattern: { value: /^(?=.{3,20}$).*/, message: 'Үсэгний урт 3-20ийн хооронд байх' },
                    }}
                    
                    value={state?.label}
                    error={errors.label}
                    disabled={selected.type === "delete"}
                    placeholder="Талбарын нэр"
                />

                <div className='button_par'>
                    <Button danger={selected.type === "delete"} loading={isLoading} size="large" htmlType="submit" type="primary">{selected.type === "delete"?`Устгах`:`Хадгалах`}</Button>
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