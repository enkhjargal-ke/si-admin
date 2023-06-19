import React, { useState } from 'react';
// import { getRequest } from 'miscs/request';
import { queryClient } from "index"
import request from 'miscs/request';
import Header from 'components/layouts/Header';
import { useQuery, useMutation } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { HeadTitle } from 'miscs/elements/Styles';
import { VscAdd } from "react-icons/vsc"
import WebHandle from './webHandle';
import Button from 'components/library/Button';

// const listData = [
//     { name:'Дэлгүүр нэг', id:"one", },
//     { name:'Shop 2', id:"two", },
//     { name:'Дэлгүүр 3', id: "three", },
// ]

const LandingPage = () => {
    const { isLoading, data = [] } = useQuery({ queryKey:['web'], queryFn: ()=> request({ url:"web" }) })
    const [ modalOpen, setModalOpen ] = useState(false);

    return (
        <Container>
            <Header onClick={() => setModalOpen(true)} title="Бүтээгдэхүүн" />
            {/* <HeadTitle>
                <div className='text'>Бүтээгдэхүүн</div>
                <Button onClick={() => setModalOpen(true)} >Нэмэх</Button>
            </HeadTitle> */}
            <div className='store_list_parent'>
                {isLoading ? <span>loading...</span>: Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} />)}
                <StoreCard setModalOpen={setModalOpen} add />
            </div>
            <WebHandle modalOpen={modalOpen} setModalOpen={setModalOpen} />
            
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
    const { mutate } = useMutation({ mutationFn: (id) => request({ url:`web/${id}`, method:"delete" }) })
    const navigate = useNavigate()

    const asLinkTag = (id) =>{
        navigate(`webspaces/${id}`)
    }

    // const DeleteAction = () =>{
    //     mutate(data.id, { onSuccess: () =>{
    //         queryClient.setQueryData(['web'] , old => [ ...old.filter( item=> item.id !== data.id) ])
    //     } })
    // }
 
    return(
        <StoreCardStyle add={add}>
            {/* <h2 onClick={DeleteAction} className=''>delete</h2> */}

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