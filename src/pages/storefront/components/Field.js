import React from "react";
import styled from "styled-components";

const Field = ({ data }) => {
    return (
        <Container>
            <div className="icon">
                <img src={data.icon} alt="icons" />
            </div>
            <div className="text">
                <p>{data.title}</p>
                <span>{data.description}</span>
            </div>
        </Container>
    )
}

export default Field

const Container = styled.div`
    height:100%;
    border: 1px solid ${props => props.theme.sectionBorderColor};
    border-radius: 4px;
    display: flex;
    gap: ${props => props.theme.LayoutGap}px;
    // align-items: center;
    padding: 16px;
    cursor: pointer;
    &:hover{
        border: 1px solid ${props => props.theme.mainColor};
    }
    .icon{
        img{
            width: 32px;
            height: auto;
        }
    }
    .text{
        width: calc(100% - 55px);
        p{
            font-size: ${props => props.theme.fs2};
            font-weight:  ${props=>props.theme.fontBold};
            line-height: 1;
            margin-bottom:5px;
        }
        span{
            font-size: 12px;
        }
    }
`