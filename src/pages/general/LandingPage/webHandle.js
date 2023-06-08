import React,{ useContext } from "react";
import Context from "contexts/theme";
import { useForm } from 'react-hook-form';
import { Modal, Input } from 'antd';
import axios from "config/axiosbase"
// import useLoader from 'miscs/Loading';
import { Button, InputStyle } from 'miscs/elements/Styles';
import styled from 'styled-components';
import messageAlert from "miscs/MessageAlert";



const WebHandle = ({ modalOpen, setModalOpen, user, setData }) => {
    const { useLoading } = useContext(Context)
    // const [loader, showLoader, hideLoader] = useLoader();
    const { register, handleSubmit, watch, formState:{ errors }, clearErrors, setValue } = useForm({
        defaultValues: { name:"", key:"", description: "" }
    })
    
    const createWeb = watch();

    const changeHandle = (name, value) =>{
        clearErrors(name)
        setValue(name, value)
    }

    const submitHandle = async (data) => {
        useLoading(true)
        try{
            let res = await axios.post('web', {...data, domain: `${data.key.replace(/\s/g, '')}.siro.mn`} , { headers: { authorization:`Bearer ${user.signInUserSession.accessToken.jwtToken}` } })
            setModalOpen(false);
            setData(prev=> [ ...prev, res?.data?.data ])
            messageAlert("Амжилттай хадаглагдлаа", "success");
        }catch(err){
            console.log(err)
        }finally{
            useLoading(false)
        }
    }

  return (
    <Modal
        title="Шинэ сайт нээх"
        open={modalOpen}
        footer={null}
        onCancel={() => setModalOpen(false)}            
    >   
        
        <FormContainer onSubmit={handleSubmit(submitHandle)} >
            <InputStyle >
                <div className='label'>Сайтын нэр</div>
                <Input
                    {...register("name", { required: "Сайтын нэрийг оруулна уу" })}
                    value={createWeb?.name}
                    className={errors.name ? `err_style` : ``}
                    onChange={el => changeHandle(el.target.name, el.target.value)}
                    placeholder="Нэр оруулах..." 
                />
                <div className='err_message'>{errors.name?.message}</div>
            </InputStyle>

            <InputStyle >
                <div className='label'>Түлхүүр нэр оруулах</div>
                <Input
                    {...register("key", { required: "Түлхүүр нэрээ оруулна уу" })}
                    value={createWeb?.key}
                    className={errors.key ? `err_style` : ``}
                    onChange={el => changeHandle(el.target.name, el.target.value)}
                    placeholder="Түлхүүр нэр..." 
                />
                <div className='err_message'>{errors.key?.message}</div>
            </InputStyle>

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
                <Button width={140}>Хадаглах</Button>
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