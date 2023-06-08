import React, { useEffect, useState } from 'react';
import { Modal, Input } from 'antd';
import styled from 'styled-components';
import axios from "config/axiosbase"
import { useNavigate } from 'react-router-dom';
import { Button, HeadTitle, InputStyle } from 'miscs/elements/Styles';
import { VscAdd } from "react-icons/vsc"
import { useAuth } from 'hooks/useAuth'
import WebHandle from './webHandle';


// const listData = [
//     { name:'Дэлгүүр нэг', id:"one", },
//     { name:'Shop 2', id:"two", },
//     { name:'Дэлгүүр 3', id: "three", },
// ]

const LandingPage = () => {
    const [ modalOpen, setModalOpen ] = useState(false);
    const { user } = useAuth();
    const [ data, setData ] = useState([])
  

    useEffect(()=>{
        fetchData()
    },[])

    const fetchData = async () => { 
        try{
            let res = await axios.get('web', { headers: { authorization:`Bearer ${user.signInUserSession.accessToken.jwtToken}` } })
            setData(res?.data?.data)
            console.log(res)
        }catch(err){
            console.log(err)
        }
    }

    return (
        <Container>
          
            <HeadTitle >
                <div className='text'>Бүтээгдэхүүн</div>
                <Button onClick={() => setModalOpen(true)} width={80}>Нэмэх</Button>
            </HeadTitle>
            <div className='store_list_parent'>
                {data.map((El, ind) => <StoreCard data={El} key={ind} />)}
                <StoreCard setModalOpen={setModalOpen} add />
            </div>
            <WebHandle setData={setData} modalOpen={modalOpen} setModalOpen={setModalOpen} user={user} />
            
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

    const asLinkTag = (id) =>{
        navigate(`webspaces/${id}`)
    }
 
    return(
        <StoreCardStyle add={add}>
            {add 
            ? <div onClick={()=>setModalOpen(true)}  className='add_card'> <VscAdd /><span className='text'>Шинээр үүсгэх</span></div>
            : <div onClick={()=>asLinkTag(data?.id)} className='card_parent'>
                <div className='img_par'>
                    <img className='store_logo' src={`/img/test/one.jpg`} alt='logo' />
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