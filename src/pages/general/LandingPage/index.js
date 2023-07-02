import React, { useState } from 'react';
// import { getRequest } from 'miscs/request';
// import { queryClient } from "index"
import request from 'miscs/request';
import Header from 'components/layouts/Header';
import { useQuery, useMutation } from '@tanstack/react-query';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { VscAdd } from "react-icons/vsc"
import WebHandle from './webHandle';
import { FiMoreHorizontal } from 'react-icons/fi'

// const listData = [
//     { name:'Дэлгүүр нэг', id:"one", },
//     { name:'Shop 2', id:"two", },
//     { name:'Дэлгүүр 3', id: "three", },
// ]

const LandingPage = () => {
    const { isLoading, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: "web" }) })
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <Container>
            <Header onClick={() => setModalOpen(true)} title="Сайтууд" />
            <div className='store_list_parent'>
                <StoreCard setModalOpen={setModalOpen} add />
                {isLoading ? <StoreCard setModalOpen={setModalOpen} add loading /> : Array.isArray(data) && data?.map((El, ind) => <StoreCard data={El} key={ind} />)}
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
        gap:30px;
    }
`

const StoreCard = ({ data, add, setModalOpen, loading }) => {
    // const { mutate } = useMutation({ mutationFn: (id) => request({ url: `web/${id}`, method: "delete" }) })
    const navigate = useNavigate()

    const asLinkTag = (id) => {
        navigate(`webspaces/${id}`)
    }

    // const DeleteAction = () =>{
    //     mutate(data.id, { onSuccess: () =>{
    //         queryClient.setQueryData(['web'] , old => [ ...old.filter( item=> item.id !== data.id) ])
    //     } })
    // }

    return (
        <StoreCardStyle >
            {/* <h2 onClick={DeleteAction} className=''>delete</h2> */}

            {add
                ? <div onClick={() => setModalOpen(true)} className='add_card'> 
                    {loading?``:<><VscAdd /><span className='text'>Шинээр үүсгэх</span></> }
                </div>
                : <div onClick={() => asLinkTag(data?.id)} className='card_parent'>
                    <h5>{data?.name}</h5>
                    <div className='img_par'>
                        <img className='store_logo' src="/img/siro.svg" alt='logo' />
                    </div>
                    <div className='bottom'>
                        <p>Шинэчилсэн: 5 өдрийн өмнө</p>
                        <div className='wrap'>
                            <div className='users'>
                                <NameLetterStyle className='profile'>
                                    <div className='letter'>A</div>
                                </NameLetterStyle>
                                <NameLetterStyle className='profile'>
                                    <div className='letter'>Б</div>
                                </NameLetterStyle>
                            </div>
                            <div className='more'>
                                <FiMoreHorizontal />
                            </div>
                        </div>
                    </div>
                </div>
            }
        </StoreCardStyle>
    )
}

export const StoreCardStyle = styled.div`
    cursor:pointer;
    position:relative;
    width: calc((100% - 90px) / 4);
    height: 270px;
    overflow:hidden;
    .card_parent{
        width:100%;
        height:100%;
        box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.03);
        border-radius: ${props => props.theme.borderRadius};
        background: ${props => props.theme.boxBackground};
        padding: 30px;
        display: flex;
        flex-direction:column;
        justify-content: space-between;
        &:hover{
            border: 1px solid ${props => props.theme.mainColor};
        }
        h5{
            font-size: ${props => props.theme.fs2};
            font-weight: 600;
            color: ${props => props.theme.textColor};
        }
        .img_par{
            height: 40px;
            img{
                height: 100%;
                width: auto;
            }
        }
        .bottom{
            display: flex;
            flex-direction: column;
            gap: 20px;
            p{
                font-size: ${props => props.theme.fs2};
                font-weight: 400;
                color: ${props => props.theme.lightTextColor};
            }
            .wrap{
                display: flex;
                justify-content: space-between;
                align-items: center;
                .users{
                    display: flex;
                    gap: 10px;
                }
                .more{
                    border-radius: ${props => props.theme.halfBorderRadius};
                    border: 1px solid ${props => props.theme.mainColor};
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    svg{
                        color: ${props => props.theme.mainColor};
                        width: 18px;
                        height: 18px;
                    }
                }
            }
        }
    }
    
    .add_card{
        border-radius: ${props => props.theme.borderRadius};
        border:1px solid ${props => props.theme.mainColor};
        background-color: ${props => props.theme.boxBackground};
        width:100%;
        height:100%;
        display:flex;
        gap:8px;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        color:${props => props.theme.textColor};
        svg{
            font-size:24px;
            color: ${props => props.theme.mainColor};
        }
        .text{
            font-size:14px;
            color: ${props => props.theme.mainColor};
        }
    }
`
const NameLetterStyle = styled.div`
  display:flex;
  align-items:center;
  justify-content:center;
  .letter{
    background-color:${props => props.theme.mainColor};;
    width:32px;
    height:32px;
    font-size: ${props => props.theme.fs2};
    display:flex;
    align-items:center;
    justify-content:center;
    border-radius: ${props => props.theme.halfBorderRadius};
    color:white;
    font-weight:500;
  }
`