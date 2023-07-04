import React from "react";
import styled from "styled-components";
import Svg from '../svg'
import { SecondaryButton, PrimaryButton } from "pages/media/components/MainWrapper"
const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Move = () => {
    return (
        <Container >
            <div className="main">
                <div className="body">
                    <div className="input-wrap">
                        <label>Байршил сонгох</label>
                        <select>
                            <option selected>Media Library</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="footer">
                <SecondaryButton >Цуцлах</SecondaryButton>
                <PrimaryButton >Хадгалах</PrimaryButton>
            </div>
        </Container>
    )
}

export default Move

const Container = styled.div`
    .body{
        display: flex;
        padding: 30px;
        align-items: center;
        .input-wrap{
            width: 100%;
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
        
`