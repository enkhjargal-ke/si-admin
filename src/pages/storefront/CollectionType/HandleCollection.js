import styled from 'styled-components'
import TextInput from 'components/Inputs/TextInput'
// import TextInput from 'components/library/Input'
import { useForm, Form } from "react-hook-form"
import Button from 'components/library/Button';
import React from 'react'
import SelectComponent from "../components/SelectComponent";


const initial = { name: "", displayName: "" }

const HandleCollection = ({ setSearch }) => {
    const { handleSubmit, control, formState: { errors, isDirty, submitCount },  watch, setError, reset } = useForm({
        defaultValues: initial
    })

    const state = watch()

    const submitHandle = (data) =>{
        // console.log(data)
        console.log("data --------------->")
        setSearch(data)
    }   

    console.log(state, "state --->")

    
    console.log(submitCount)
    // console.log(isDirty)


    return (
        <Container>
           
            <form onSubmit={handleSubmit(submitHandle)}>
                <TextInput
                    name="name"
                    label="Контентийн нэр"
                    control={control}
                    rules={{ required: "Контентийн нэр" }}
                    value={state?.name}
                    error={errors.name}
                    // onChange={handleChange}
                    placeholder="Контентийн нэр"
                />

                {/* <TextInput
                    name="displayName"
                    label="Контентийн нэр"
                    control={control}
                    rules={{ required: "Контентийн нэр" }}
                    value={state?.displayName}
                    error={errors.displayName}
                    onChange={el => handleChange(el.target.name, el.target.value)}
                    placeholder="Контентийн нэр"
                /> */}
              
                <div className='button_par'>
                    <Button size="large" htmlType="submit" type="primary">Хадгалах</Button>
                </div>
            </form>
            {/* <Modal title="Талбар сонгох" width={800} open={modalOpen} onCancel={()=>setModalOpen(false)} footer={null}>
                <SelectComponent />
            </Modal> */}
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