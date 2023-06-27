import React from "react";
import styled from "styled-components";
import Svg from '../svg'

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const borderColor = "rgb(234, 234, 239)"

const Filter = ({ media, grid, handleSetSelected, detectSelected, toggleClass }) => {
    return (
        <Container>
            <div className="wrap">
                <div className="box">
                    {detectSelected(media) ? (
                        <div className="selected_sign" onClick={() => handleSetSelected(media)}>
                            <Svg name="check" size="24px" />
                        </div>
                    ) : (
                        <div className="selected" onClick={() => handleSetSelected(media)}></div>
                    )}
                </div>
                <div className="box"><p>Sort by</p></div>
                <div className="box"><p>Filters</p></div>
            </div>
            <div className="wrap">
                <div className="box" onClick={toggleClass}>
                    {grid !== false ? <Svg name="grid" color="rgb(142, 142, 169)" size="1rem" /> : <Svg name="list" color="rgb(142, 142, 169)" size="1rem" />}
                </div>
                <div className="box">
                    <Svg name="setting" color="rgb(142, 142, 169)" size="16px" />
                </div>
                <div className="box">
                    <Svg name="search" color="rgb(142, 142, 169)" size="1rem" />
                    <input type="search" placeholder="Search ..." />
                </div>
            </div>
        </Container>
    )
}

export default Filter

const Container = styled.div`
display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    .wrap{
        display: flex;
        align-items: center;
        gap: 10px;
        .box{
            background: rgb(255, 255, 255);
            padding: 8px;
            border-radius: 4px;
            border: 1px solid ${borderColor};
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            p{
                font-weight: 600;
                font-size: 13px;
                color: ${textColor};
                margin: 0 10px;
            }
            input{
                padding: 0;
                width: 200px;
                border: none;
                margin-left: 10px;
                &:focus{
                    outline: none;
                }
            }
            .selected_sign {
                width: 16px;
                height: 16px;
                z-index: 1;
                background: ${mainColor};
                border-radius: 4px;
                svg{
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    color: #fff;
                    path{
                        fill: #fff;
                    }
                }
            }
            .selected{
                width: 16px;
                height: 16px;
                background: white;
                border-radius: 4px;
                z-index: 1;
                border: 1px solid ${borderColor};
            }
        }
    }
`