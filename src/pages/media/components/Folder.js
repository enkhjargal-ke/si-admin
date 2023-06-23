import React from "react";
import styled from "styled-components";
import Svg from '../svg'

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Folder = ({ setOpen }) => {
    const wrapperRef = React.useRef();
    const handleClose = (e) => {
        if (wrapperRef.current === e.target) {
            wrapperRef.current.classList.add("hide");
            setTimeout(() => {
                setOpen(false);
            }, 400);
        }
    };
    return (
        <Container ref={wrapperRef} onClick={handleClose}>
            <div className="main-wrap">
                <div className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">Add new assets</div>
                        <div className="close" onClick={() => setOpen(false)}><Svg name="close" color={textColor} /></div>
                    </div>
                    <div className="body">
                        <div className="input-wrap">
                            <label>Name</label>
                            <input type="text" />
                        </div>
                        <div className="input-wrap">
                            <label>Location</label>
                            <select>
                                <option selected>Media Library</option>
                            </select>
                        </div>
                    </div>
                    <div className="footer">
                        <SecondaryButton onClick={() => setOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton>Create</PrimaryButton>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default Folder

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
    }
    .main-content{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #fff;
        border-radius: 4px;
        max-width: 1000px;
        min-width: 800px;
        height: auto;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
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
        .body{
            display: flex;
            padding: 30px;
            align-items: center;
            gap: 15px;
            .checkbox-wrap{
                
            }
            .input-wrap{
                width: calc((100% - 15px) / 2);
                input, select{
                    width: 100%;
                    border-radius: 4px;
                    border: 1px solid ${borderColor};
                    margin-top:8px;
                    &:focus{
                        outline: none;
                    }
                }
                label{
                    color:${lightTextColor};
                    font-weight:500;
                }
            }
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