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
    name: "", key: "", description: ""
}

const WebHandle = ({ modalOpen, setModalOpen }) => {
    const { mutate, isLoading } = useMutation({ mutationFn: (body) => request({ url: "web", method: "post", body: body }) })
    const { useLoading } = useLoad()
    const { handleSubmit, watch, control, formState: { errors }, reset } = useForm({
        defaultValues: initial
    })

    const createWeb = watch();


    const submitHandle = (data) => {
        useLoading(true)
        mutate({ ...data, domain: `${data.key}.siro.mn` },
            {
                onSuccess: (data) => {
                    messageAlert("Амжилттай хадгалагдлаа");
                    reset(initial)
                    setModalOpen(false)
                    queryClient.setQueryData(['web'], old => {
                        if (Array.isArray(old)) {
                            return [...old, data]
                        } else {
                            return [data]
                        }
                    })
                    // queryClient.setQueryData(['web', data.id], data)
                },
                onSettled: () => useLoading(false)
            }
        )
    }

    return (
        <Modal
            title="Шинэ сайт үүсгэх"
            onCancel={() => setModalOpen(false)}
            open={modalOpen}
            footer={null}
            
        >

            <FormContainer onSubmit={handleSubmit(submitHandle)} >
                <TextInput
                    name="name"
                    control={control}
                    rules={{ required: "Сайтын нэрийг оруулна уу" }}
                    value={createWeb?.name}
                    error={errors.name}
                    placeholder="Сайтын нэр оруулах"
                />

                <TextInput
                    name="key"
                    control={control}
                    rules={{ required: "Сайтын нэрийг оруулна уу" }}
                    value={createWeb?.key}
                    error={errors.key}
                    placeholder="Домайн нэр оруулах. Жнь: "
                />

                <TextInput
                    name="description"
                    control={control}
                    value={createWeb?.description}
                    error={errors.description}
                    placeholder="Тайлбар..."
                />

                <div className='buttons_par'>
                    <ButtonComponent loading={isLoading} htmlType="submit" size='large' style={{ minWidth: `150px` }}>Сайт үүсгэх</ButtonComponent>
                </div>

            </FormContainer>
        </Modal>
    )
}

export default WebHandle


const FormContainer = styled.form`
    padding-top: 30px;
    .buttons_par{
        padding-top:15px;
        display:flex;
        justify-content:flex-end;
    }
`