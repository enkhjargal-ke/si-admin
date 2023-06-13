import React from 'react'
import styled from 'styled-components'
import { MdCheckCircle } from 'react-icons/md';
import { Button } from 'miscs/elements/Styles';
const PlanComponent = ({ data }) => {
    return (
        <Container>
            <div className='top'>
                <h5>{data.planName}</h5>
                <div className='price'>
                    <span>₮</span><h1>{data.price}</h1>
                </div>
            </div>
            <div className='bottom'>
                <ul>
                    {data.features.map((features, i) => (
                        <li key={i}><MdCheckCircle />{features}</li>
                    ))}
                </ul>
                <div className='button'>
                    <Button width="100%">Get Started</Button>
                </div>
            </div>
        </Container>
    )
}

export default PlanComponent

const Container = styled.div`
width: 100%;
border: 1px solid ${props => props.theme.mainColor};
border-radius: 16px;
height: 100%;
cursor: pointer;
.top{
    padding: 30px 30px 20px 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${props => props.theme.LayoutGap}px;
    border-bottom: 1px solid ${props => props.theme.sectionBorderColor};
    h5{
        font-size: ${props => props.theme.fs2};
        text-transform: uppercase;
        font-weight: 700;
    }
    .price{
        display: flex;
        align-items: flex-start;
        gap: 2px;
        span{
            font-size: ${props => props.theme.fs4};
        }
        h1{
            font-weight: 700;
            font-size: ${props => props.theme.xl};
            color: ${props => props.theme.mainColor};
        }
    }
}
.bottom{
    padding: 20px 30px 30px 30px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    justify-content: space-between;
    height: calc(100% - 115px);
    ul{
        list-style: none;
        li{
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: ${props => props.theme.LayoutGap}px;
            line-height: 140%;
            svg{
                width: 18px;
                height: 18px;
                color: ${props => props.theme.green};
            }
        }
    }
    .button{
        width: 100%;
        display: flex;
        justify-content: center;
    }
}
`