import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import axios from "config/axiosbase"
import { Modal, Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Button, HeadTitle, InputStyle } from 'miscs/elements/Styles';
import { VscAdd } from "react-icons/vsc"
import { useAuth } from 'hooks/useAuth'


const listData = [
    { name:'Дэлгүүр нэг', id:"one", },
    { name:'Shop 2', id:"two", },
    { name:'Дэлгүүр 3', id: "three", },
]

const LandingPage = () => {
    const { user } = useAuth()
    const { register, handleSubmit, watch, formState:{ errors }, setValue } = useForm({
        defaultValues: { name:"", description: "" }
    })
    const [ modalOpen, setModalOpen ] = useState(false);
    const createWeb = watch();

    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async () => { 
        let res = await axios.get('web', { headers: { authorization:`Bearer ${user.signInUserSession.accessToken.jwtToken}` } })
        console.log(res)
    }

    console.log(user)

    const submitHandle = (data) => {
        console.log(data, "data")
    }

    return (
        <Container>
            <Modal
                title="Шинэ сайт нээх"
                open={modalOpen}
                footer={null}
                onCancel={() => setModalOpen(false)}            
            >
                <form onSubmit={handleSubmit(submitHandle)} >
                    <InputStyle >
                        <div className='label'>Сайтын нэр</div>
                        <Input
                            {...register("name", { required: true })}
                            value={createWeb?.name}
                            className={errors.name ? `err_style` : ``}
                            onChange={el => setValue(el.target.name, el.target.value)}
                            placeholder="Нэр оруулах..." 
                        />
                    </InputStyle>
                    <InputStyle >
                        <div className='label'>Сайтын тайлбар</div>
                        <Input
                            {...register("description", { required: true })}
                            value={createWeb?.description}
                            className={errors.description ? `err_style` : ``}
                            onChange={el => setValue(el.target.name, el.target.value)}
                            placeholder="Тайлбар оруулах..." 
                        />
                    </InputStyle>
                    <div className='buttons_par'>
                        <Button width={140}>Хадаглах</Button>
                    </div>
                </form>
            </Modal>
            <HeadTitle >
                <div className='text'>Бүтээгдэхүүн</div>
                <Button onClick={() => setModalOpen(true)} width={80}>Нэмэх</Button>
            </HeadTitle>
            <div className='store_list_parent'>
                {listData.map((El, ind) => <StoreCard data={El} key={ind} />)}
                <StoreCard setModalOpen={setModalOpen} add />
            </div>
        </Container>
    );
};

export default LandingPage;

const Container = styled.div`
    .store_list_parent{
        display:flex;
        flex-wrap:wrap;
        gap:17px;
    }
`

const StoreCard = ({ data, add, setModalOpen }) =>{
    const navigate = useNavigate()

    const asLinkTag = () =>{
        navigate(`webspaces/${data.id}`)
    }
 
    return(
        <StoreCardStyle add={add}>
            {add 
            ? <div onClick={_=>setModalOpen(true)}  className='add_card'> <VscAdd /><span className='text'>Шинээр үүсгэх</span></div>
            : <div onClick={asLinkTag} className='card_parent'>
                <div className='img_par'>
                    <img className='store_logo' src={add ? `/img/logo.webp` : `/img/test/${data.id}.jpg`} alt='logo' />
                </div>
                <div className='text_par'>
                    <div className='title_item'>{data?.name}</div>
                </div>
              </div>
            }
        </StoreCardStyle>
    )
}

const StoreCardStyle = styled.div`
    cursor:pointer;
    position:relative;
    width:240px;
    height: 120px;
    border-radius: ${props => props.add ?`0px`:`12px`} ;
    overflow:hidden;
    .card_parent{
        width:100%;
        height:100%;
        .img_par{
            position:relative;
            height:100%;
            .store_logo{
                transition: all 0.3s ease 0s;
                margin: 0px auto;
                position: absolute;
                left: -9999px;
                right: -9999px;
                width: 100%;
                height: 100%;
                object-fit: cover;
                min-width:100%;
            }
        }
        .text_par{
            padding: 25px 20px 20px 20px;
            width: 100%;
            background-image: linear-gradient(rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.7) 100%);
            position: absolute;
            left: 0px;
            bottom: 0px;
            .title_item{
                font-size:15px;
                font-weight:500;
                color:white;
            }
        }
    }
    .add_card{
        border-radius: 12px;
        border:1px dashed rgba(0,0,0,0.2);
        background-color:#fafafa;
        width:100%;
        height:100%;
        display:flex;
        gap:8px;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        color:${props=>props.theme.textColor};
        svg{
            font-size:27px;
        }
        .text{
            font-size:14px;
        }
        
    }
    &:hover{
        .img_par{
            .store_logo{
                min-width:105%;
            }
        }
    }
    
`