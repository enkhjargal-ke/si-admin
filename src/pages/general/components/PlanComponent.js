import React from 'react'
import styled from 'styled-components'
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { ButtonStyle } from 'miscs/elements/Styles';

const features = [
    "Web builder",
    "SEO",
    "Онлайн захиалга",
    "Хэрэглэгчийн удирдлага",
    "Төлбөрийн шийдлүүд",
    "Сургалт, тусламж, засвар үйлчилгээ"
]

const PlanComponent = ({ data, setSearch, search }) => {
    return (
        <Container>
            <div className='top'>
                <div className='caption'>
                    <h5 className='title'>{data.name}</h5>
                    <div className='description'>{data.name}</div>
                </div>
                <div className='features'>
                    <ul>
                        {features.map((instance, i) => (
                            <li key={i}><IoIosCheckmarkCircle /><span>{instance}</span></li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className='bottom'>
                <div className='caption'>
                    <span><span className='count'>1</span>өдрийн</span> 
                    <h5> / {data.price} ₮</h5>
                </div>
                <ButtonStyle onClick={()=>setSearch({ ...search, detail:data.id })} secondary full>Сонгох</ButtonStyle>
            </div>
        </Container>
    )
}

export default PlanComponent

const Container = styled.div`
    width: 33%;
    border: 1px solid ${props => props.theme.sectionBorderColor};
    border-radius: 16px;
    height: 100%;
    cursor: pointer;
    background: ${props => props.theme.boxBackground};
    padding: 50px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .top{
        .caption{
            flex-direction: column;
            margin-bottom: 20px;
            .title{
                font-size: ${props => props.theme.fs6};
                font-weight: 700;
                margin-bottom: 5px;
                color: ${props => props.theme.textColor};
            }
            .description{
                color: ${props => props.theme.lightTextColor};
            }
        }
        .features{
            margin-bottom: 40px;
            ul{
                list-style: none;
                li{
                    margin-bottom: 10px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    svg{
                        width: 24px;
                        height: 24px;
                        color: ${props => props.theme.mainColor};
                    }
                    span{
                        width: calc(100% - 34px);
                        font-size: ${props => props.theme.fs2};
                        line-height: 1.5;
                        color: ${props => props.theme.lightTextColor};
                    }
                }
            }
        }
    }
    .bottom{
        .caption{
            display:flex;
            gap:10px;
            margin-bottom: 25px;
            h5{
                font-size: ${props => props.theme.fs6};
                font-weight: 700;
                margin-bottom: 14px;
                color: ${props => props.theme.textColor};
            }
            span{
                text-transform: uppercase;
                color: ${props => props.theme.lightTextColor};
            }
            .count{
                font-size: ${props => props.theme.fs6};
                font-weight: 600;
            }
        }
    }
`