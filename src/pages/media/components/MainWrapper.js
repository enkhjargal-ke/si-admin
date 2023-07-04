import React from "react";
import styled from "styled-components";
import Grid from "./Grid";
import Svg from 'pages/media/svg'
// import Filter from "./Filter"; // tur hadgalna
// import List from "./List"; // neg comp deer oruulna 

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'
const lightTextColor = "#666688"
const textColor = '#4a5360'
const borderColor = "rgb(234, 234, 239)"

const MainWrapper = ({ setImage, setFocus, handleSetSelected, selected, data, page }) => {

    // const [grid, setGrid] = React.useState(false)
    // const toggleClass = () => {
    //     if (grid === true)
    //         setGrid(false)
    //     else
    //         setGrid(true)
    // }

    return (
        <Container>
            {page ? <PageHead setFocus={setFocus} /> : <ModalHead selected={selected} setFocus={setFocus} />}
            <div className={`${!page && `body2`}`}>
                {/* <Filter toggleClass={toggleClass} grid={grid} handleSetSelected={handleSetSelected} /> */}
                <div className="body">
                    {selected?.length > 0 &&
                        <div className="checkbox-wrap">
                            <p><b>{selected?.length}</b> файл сонгогдсон байна.</p>
                            <DeleteButton>Устгах</DeleteButton>
                            <Button onClick={() => setFocus({ type: 'move', title: 'Зөөх' })}>Move</Button>
                        </div>
                    }
                </div>
            </div>
            {/* setDetail, setDetailInfo, detailInfo, */}
            <div className={`${!page && `main`}`}>
                <div className={`${!page && `media-modal`}`}>
                    <Grid
                        setFocus={setFocus}
                        setImage={setImage}
                        handleSetSelected={handleSetSelected}
                        selected={selected}
                        media={data}
                    />
                    {/* {grid == true
                        ?
                        <List
                            handleSetSelected={handleSetSelected}
                            selected={selected}
                            setDetail={setDetail}
                            media={data}
                            setDetailInfo={setDetailInfo}
                            detailInfo={detailInfo}
                            fetch={fetch}
                            setPaginateNumber={setPaginateNumber}
                            paginateNumber={paginateNumber}
                            setSearch={setSearch}
                        />
                        :
                        <Grid
                            setFocus={setFocus}
                            hideThis={hideThis}
                            setImage={setImage}
                            setSearch={setSearch}
                            handleSetSelected={handleSetSelected}
                            selected={selected}
                            setDetail={setDetail}
                            media={data}
                            setDetailInfo={setDetailInfo}
                            detailInfo={detailInfo}
                            fetch={fetch}
                            setPaginateNumber={setPaginateNumber}
                            paginateNumber={paginateNumber}
                        />
                    } */}
                </div>
            </div>

            {!page && <div className="footer">
                <SecondaryButton >Цуцлах</SecondaryButton>
                <PrimaryButton>Хадгалах</PrimaryButton>
            </div>}

        </Container>
    )
}

export default MainWrapper

const Container = styled.div`
    .media-modal{
        padding: 40px;
        // height: calc(100% - 83px);
        // overflow-y: auto;
        .media-wrap{
            .assets{
                h5{
                    font-size: 16px;
                    font-weight: 600;
                    color: ${textColor};
                    margin-bottom: 15px;
                }
                .files{
                    width: 100%;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 15px;
                    .img_cards{
                        cursor:pointer;
                        grid-column: span 3 / auto;
                        width: calc((100% - 45px) / 4);
                        position: relative;
                        .selected_sign {
                            width: 20px;
                            height: 20px;
                            position: absolute;
                            top: 10px;
                            left: 10px;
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
                            width: 20px;
                            height: 20px;
                            position: absolute;
                            top: 10px;
                            left: 10px;
                            background: white;
                            border-radius: 4px;
                            z-index: 1;
                            border: 1px solid ${borderColor};
                        }
                        .edit{
                            position: absolute;
                            top: 5px;
                            right: 10px;
                            z-index: 2;
                            border: 1px solid ${borderColor};
                            border-radius: 4px;
                            background: white;
                            padding: 5px;
                            svg{
                                border: none;
                                path{
                                    border: none;
                                }
                            }
                        }
                        .ghost{
                            background: rgb(255, 255, 255);
                            border-radius: 4px;
                            border: 1px ${borderColor};
                            box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
                            height: 100%;
                            .image_sector{
                                position:relative;
                                -webkit-box-align: center;
                                align-items: center;
                                display: flex;
                                flex-direction: row;
                                -webkit-box-pack: center;
                                justify-content: center;
                                .box{
                                    display: flex;
                                    -webkit-box-pack: center;
                                    justify-content: center;
                                    height: 10.25rem;
                                    width: 100%;
                                    background: repeating-conic-gradient(rgb(246, 246, 249) 0%, rgb(246, 246, 249) 25%, transparent 0%, transparent 50%) 50% center / 20px 20px;
                                    border-top-left-radius: 4px;
                                    border-top-right-radius: 4px;
                                    img{
                                        margin: 0px;
                                        padding: 0px;
                                        height: 100%;
                                        width: 100%;
                                        border-radius: 4px 4px 0 0;
                                        object-fit: contain;
                                    }
                                }
                            }
                            .info_sector{
                                padding: 9px 12px;
                                display:flex;
                                align-items:center;
                                justify-content:space-between;
                                background: white;
                                .info{
                                    .name{
                                        font-weight:500;
                                        padding-bottom:5px;
                                        color: ${textColor};
                                    }
                                    .file_size{
                                        color: ${lightTextColor};
                                    }
                                }
                                .tag_info{
                                    font-weight:600;
                                    background-color: white;
                                    padding:5px 9px;
                                    border-radius:4px;
                                    color: ${lightTextColor};
                                    font-size:12px;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    .head_title{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 30px 0;
        .text{
            color: ${props => props.theme.textColor};
            font-size: 2rem;
            font-weight: 700;
            line-height: 1.25;
        }
        .button{
            display: flex;
            align-items: center;
            gap: 8px;
        }
    }
    .tab-wrap{
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 24px 40px 12px 40px;
        border-bottom: 1px solid ${props => props.theme.borderColor};
        .tablist{
            display: flex;
            .tab{
                padding: 15px;
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
                color: ${props => props.theme.textColor};
                letter-spacing: 0.4px;
                cursor: pointer;
                &.active{
                border-bottom: 2px solid ${props => props.theme.mainColor};
                }
            }
        }
        .button-wrap{
            display: flex;
            gap: 15px;
        }
    }
    
    .body{
        .checkbox-wrap{
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 30px;
            p{
                font-size: 16px;
                color: ${lightTextColor};
            }
        }
    }
    .body2{
        padding:12px 40px;
    }
    
`

const PageHead = ({ setFocus }) => {
    return (
        <div className="head_title">
            <div className="text">Media Library</div>
            <div className="button">
                <Button onClick={() => setFocus({ type: 'folder', title: 'Хавтас үүсгэх' })}><Svg name="add" color={mainColor} /> Шинэ хавтас үүсгэх</Button>
                <PrimaryButton onClick={() => setFocus({ type: 'upload', title: 'Файл нэмэх' })}><Svg name="add" color={"#fff"} /> Шинэ файл нэмэх</PrimaryButton>
            </div>
        </div>
    )
}

const ModalHead = ({ selected, setFocus }) => {
    return (
        <div className="tab-wrap">
            <div className="tablist">
                <div className={`tab `} >Browse</div>
                <div className={`tab `} >Selected ({selected?.length})</div>
            </div>
            <div className="button-wrap">
                <Button onClick={() => setFocus({ type: 'folder', title: 'Хавтас үүсгэх' })}>Шинэ хавтас үүсгэх</Button>
                <PrimaryButton onClick={() => setFocus({ type: 'upload', title: 'Файл нэмэх' })}>Шинэ файл нэмэх</PrimaryButton>
            </div>
        </div>
    )
}

const Button = styled.div`
    padding:10px 20px;
    align-items: center;
    gap: 10px;
    display: flex;
    border-radius: 4px;
    background: ${secondaryColor};
    color: ${mainColor};
    font-weight: 700;
    cursor: pointer;
    font-size: 12px;
`

const DeleteButton = styled.div`
    padding:10px 20px;
    align-items: center;
    width: fit-content;
    gap: 10px;
    display: flex;
    border-radius: 4px;
    background: #fcecea;
    color: #b72b1a;
    font-weight: 700;
    border: 1px solid rgb(245, 192, 184);
    cursor: pointer;
    font-size: 12px;
    svg{
        path{
            fill: ${mainColor};
        }
    }
    &:hover{
        background: white;
    }
`
export const PrimaryButton = styled.div`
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

export const SecondaryButton = styled.div`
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
    &:hover{
        background: rgba(0,0,0,0.037);
    }
`