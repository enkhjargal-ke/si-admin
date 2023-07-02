import React from "react";
import styled from "styled-components";
import Svg from '../svg'

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const borderColor = "rgb(234, 234, 239)"
const lightTextColor = "#666688"
const secondaryColor = '#4db9aa1a'

const Filter = ({ grid, toggleClass }) => {
    const [sortActive, setSortActive] = React.useState(false)
    const [filterActive, setFilterActive] = React.useState(false)
    const toggleSort = () => {
        setFilterActive(false)
        if (sortActive === true)
            setSortActive(false)
        else
            setSortActive(true)
    }
    const toggleFilter = () => {
        setSortActive(false)
        if (filterActive === true)
            setFilterActive(false)
        else
            setFilterActive(true)
    }
    return (
        <Container>
            <div className="wrap">
                <div className="box">
                    <div className="selected"></div>
                </div>
                <div className="box sort">
                    <p onClick={toggleSort}>Sort by</p>
                    {sortActive && <div className="sort-wrap">
                        <div className="list active">Most recent uploads</div>
                        <div className="list">Oldest uploads</div>
                    </div>}
                </div>
                <div className="box filter">
                    <p onClick={toggleFilter}>Filters</p>
                    {filterActive && <div className="filter-wrap">
                        <div className="list active">
                            <select>
                                <option>CreatedAt</option>
                                <option>CreatedAt</option>
                                <option>CreatedAt</option>
                            </select>
                        </div>
                        <div className="list">
                            <select>
                                <option>Other</option>
                                <option>Other</option>
                                <option>other</option>
                            </select>
                        </div>
                    </div>}
                </div>
            </div>
            <div className="wrap">
                <div className="box" onClick={toggleClass}>
                    {grid == true ? <Svg name="grid" color="rgb(142, 142, 169)" size="1rem" /> : <Svg name="list" color="rgb(142, 142, 169)" size="1rem" />}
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
        width: fit-content;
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
            &.sort{
                position: relative;
                .sort-wrap{
                    position: absolute;
                    background: white;
                    top: 35px;
                    left: 0;
                    padding: 5px;
                    width: 200px;
                    box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
                    border-radius: 4px;
                    .list{
                        width: 100%;
                        padding: 10px;
                        color: ${lightTextColor};
                        border-radius: 4px;
                        font-size: 13px;
                        width: 100%;
                        &.active{
                            background: ${secondaryColor};
                            color: ${textColor};
                            font-weight: 500;
                        }
                    }
                }
            }
            &.filter{
                position: relative;
                .filter-wrap{
                    position: absolute;
                    background: white;
                    top: 35px;
                    left: 0;
                    padding: 5px;
                    width: 300px;
                    box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
                    border-radius: 4px;
                    .list{
                        width: 100%;
                        padding: 10px;
                        color: ${lightTextColor};
                        border-radius: 4px;
                        font-size: 13px;
                        select{
                            width: 100%;
                            padding: 0;
                            border: none;
                            background: transparent;
                            &:focus{
                                outline: none;
                            }
                        }
                        &.active{
                            background: ${secondaryColor};
                            color: ${textColor};
                            font-weight: 500;
                        }
                    }
                }
            }
        }
    }
`