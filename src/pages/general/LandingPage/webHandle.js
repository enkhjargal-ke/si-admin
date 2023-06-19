import React from "react";
import { useLoad } from "contexts/theme";
import { useForm } from 'react-hook-form';
import Modal from "components/library/Modal"
import Input from "components/library/Input";
import request from "miscs/request";
import { queryClient } from "index"
// import useLoader from 'miscs/Loading';
import { InputStyle } from 'miscs/elements/Styles';
import ButtonComponent from "components/library/Button";
import TextInput from "components/Inputs/TextInput";
import styled from 'styled-components';
import messageAlert from "miscs/MessageAlert";
import { useMutation } from "@tanstack/react-query";

const initial = {
    name:"", key:"", description: ""
}

const WebHandle = ({ modalOpen, setModalOpen }) => {
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url:"web", method:"post", body: body }) })
    const { useLoading } = useLoad()
    const { register, handleSubmit, watch, control, formState:{ errors }, clearErrors, setValue, reset } = useForm({
        defaultValues: initial
    })
    
    const createWeb = watch();

    const changeHandle = (name, value) =>{
        clearErrors(name)
        setValue(name, value)
    }

    
    const submitHandle = (data) => {
        console.log("data")
        useLoading(true)
        mutate({...data, domain: `${data.key}.siro.mn`},
            {
                onSuccess: (data) => {
                    messageAlert("Амжилттай хадгалагдлаа");
                    reset(initial)
                    setModalOpen(false)
                    queryClient.setQueryData(['web'] , old => [ ...old, data ])
                    // queryClient.setQueryData(['web', data.id], data)
                    // queryClient.invalidateQuery(["web"], { exact: true })
                },
                onSettled: () => useLoading(false)
            }
        )
      
    }
  return (
    <Modal
        title="Шинэ сайт нээх"
        open={modalOpen}
        footer={null}
        onCancel={() => setModalOpen(false)}            
    >   
        
        <FormContainer onSubmit={handleSubmit(submitHandle)} >
            <TextInput
                name="name"
                label="Сайтын нэр"
                control={control}
                rules={{ required: "Сайтын нэрийг оруулна уу" }}
                // {...register("name", { required: "Сайтын нэрийг оруулна уу" })}
                value={createWeb?.name}
                error={errors.name}
                onChange={el => changeHandle(el.target.name, el.target.value)}
                placeholder="Нэр оруулах..." 
            />

            {/* name="lastName"
            control={control}
            rules={{ required: "Овог оо оруулна уу" }}
            value={userInfo?.lastName}
            label="Овог"
            error={errors.lastName}
            placeholder="Жнь: Батаа"
            onChange={el => handleChange(el.target.name, el.target.value)} */}

            {/* <InputStyle >
                <div className='label'>Сайтын нэр</div>
                <Input
                    {...register("name", { required: "Сайтын нэрийг оруулна уу" })}
                    value={createWeb?.name}
                    className={errors.name ? `err_style` : ``}
                    onChange={el => changeHandle(el.target.name, el.target.value)}
                    placeholder="Нэр оруулах..." 
                />
                <div className='err_message'>{errors.name?.message}</div>
            </InputStyle> */}

            {/* <InputStyle >
                <div className='label'>Түлхүүр нэр оруулах</div>
                <Input
                    {...register("key", { required: "Түлхүүр нэрээ оруулна уу" })}
                    value={createWeb?.key}
                    className={errors.key ? `err_style` : ``}
                    onChange={el => changeHandle(el.target.name, el.target.value?.replace(/\s/g, ''))}
                    placeholder="Түлхүүр нэр..." 
                />
                <div className='err_message'>{errors.key?.message}</div>
            </InputStyle> */}

            <TextInput
                name="key"
                label="Түлхүүр нэр оруулах"
                control={control}
                rules={{ required: "Сайтын нэрийг оруулна уу" }}
                // {...register("name", { required: "Сайтын нэрийг оруулна уу" })}
                value={createWeb?.key}
                error={errors.key}
                onChange={el => changeHandle(el.target.key, el.target.value)}
                placeholder="Нэр оруулах..." 
            />

            <InputStyle >
                <div className='label'>Сайтын тайлбар</div>
                <Input
                    {...register("description")}
                    value={createWeb?.description}
                    className={errors.description ? `err_style` : ``}
                    onChange={el => changeHandle(el.target.name, el.target.value)}
                    placeholder="Тайлбар оруулах..." 
                />
            </InputStyle>
            <div className='buttons_par'>
                <ButtonComponent htmlType="submit" size='large' style={{minWidth:`150px`}}>Хадгалах</ButtonComponent>
            </div>
        </FormContainer>
    </Modal>
  )
}

export default WebHandle


const FormContainer = styled.form`
    padding:38px 20px;
    .buttons_par{
        padding-top:15px;
        display:flex;
        justify-content:flex-end;
    }
`