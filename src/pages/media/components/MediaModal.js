import React from "react";
import styled from "styled-components";
import Svg from "../svg";

const textColor = "#4a5360"
const mainColor = "#4db9aa"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Modal = (props) => {

    if(!props.open) return
    return (
        <Container>
            <div className="main-wrap">
                <div onClick={props.onCancel} className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">{props.title ?? `Медиа файл`}</div>
                        <div className="close" onClick={props.onCancel}><Svg name="close" color={textColor} /></div>
                    </div>
                    {props.children}
                    {/* <div className="main">
                        {props.children}
                    </div>
                    <div className="footer">
                        <SecondaryButton onClick={props.onCancel}>Цуцлах</SecondaryButton>
                        <PrimaryButton>Хадгалах</PrimaryButton>
                    </div> */}
                </div>
            </div>
        </Container>
    )
}

export default Modal

const Container = styled.div`
.main-wrap{
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    position: fixed;
    z-index: 1000;
    .overlay {
        width: 100vw;
        height: 100vh;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        position: fixed;
        background: rgba(50, 50, 77, 0.2);
        z-index: 1001;
    }
    .main-content{
        position: absolute;
        top: 45%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #fff;
        border-radius: 4px;
        max-width: 1100px;
        min-width: 900px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        z-index: 1002;
        .title{
            width: 100%;
            border-radius: 4px 4px 0px 0px;
            border-bottom: 1px solid ${borderColor};
            background: ${gray};
            padding: 16px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .text{
                color: ${textColor};
                font-size: 13px;
                font-weight: 700;
            }
            .close{
                border: 1px solid ${borderColor};
                background: white;
                padding: 8px;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                svg{
                    width: 12px;
                    heihgt: 12px;
                }
            }
        }
        .main{
            display: flex;
            flex-direction: column;
            // max-height: calc(100% - 132px);
            // max-height: 100%;
            max-height: 400px;
            overflow-y: auto;
            
        }
        .footer{
            width: 100%;
            border-radius: 0px 0px 4px 4px;
            border-top: 1px solid ${borderColor};
            background: ${gray};
            padding: 16px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
    }
}
`


const SecondaryButton = styled.div`
padding:10px 20px;
align-items: center;
gap: 10px;
display: flex;
border-radius: 4px;
background: white;
color: ${textColor};
font-weight: 700;
cursor: pointer;
font-size: 12px;
border: 1px solid ${borderColor};
`
const PrimaryButton = styled.div`
padding:10px 20px;
align-items: center;
gap: 10px;
display: flex;
border-radius: 4px;
background: white;
color: white;
font-weight: 700;
cursor: pointer;
font-size: 12px;
background: ${mainColor};
`