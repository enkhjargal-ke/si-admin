import React from "react";
import styled from "styled-components";
import Svg from '../svg'
import Pagination from "./Pagination";
import MainWrapper from "./MainWrapper";
import Modal from "./Modal";

const mainColor = "#4db9aa"
const textColor =  '#4a5360'
const secondaryColor = '#4db9aa1a'
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"

const Main = ({ setImage, hideThis, setDetail, setDetailInfo, setIsUploadMode, selected, handleSetSelected, setFolderModal, setMove, modal, data, setSearch, fetch, setPaginateNumber, paginateNumber }) => {
    const [activeTab, setActiveTab] = React.useState(0)

    const [isHovered, setIsHovered] = React.useState(null)
    const handleMouseEnter = (i) => {
        setIsHovered(i)
    };
    const handleMouseLeave = () => {
        setIsHovered(null)
    }

    const detectSelected = (img) => {
        let tmp = false
        selected.map((inst) => {
            if (inst._id === img._id) tmp = true
        })
        return tmp
    }

    const handleEdit = (data) => {
        setDetailInfo(data)
        setDetail()
    }

    return (
        modal == true
            ?
            <Modal hideThis={hideThis}>
                <Container>
                    <div className="tab-wrap">
                        <div className="tablist">
                            <div className={`tab ${activeTab === 0 && "active"}`} onClick={() => { setActiveTab(0) }}>Browse</div>
                            <div className={`tab ${activeTab === 1 && "active"}`} onClick={() => { setActiveTab(1) }}>Selected ({selected.length})</div>
                        </div>
                        <div className="button-wrap">
                            <Button onClick={() => setFolderModal(true)}>Шинэ хавтас үүсгэх</Button>
                            <PrimaryButton onClick={() => setIsUploadMode(true)}>Шинэ файл нэмэх</PrimaryButton>
                        </div>
                    </div>
                    {activeTab === 0 && (
                        <div className="media-modal">
                            <MainWrapper hideThis={hideThis} setImage={setImage} setSearch={setSearch} handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} setMove={setMove} setDetailInfo={setDetailInfo} data={data} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} />
                        </div>
                    )}
                    {activeTab === 1 && (
                        <div className="media-modal">
                            {selected.length > 0 &&
                                <div className="media-wrap">
                                    <div className="assets">
                                        <div className="files">
                                            {selected.map((data, i) => (
                                                <div className='img_cards' onMouseEnter={() => handleMouseEnter(i)} onMouseLeave={handleMouseLeave} key={i}>
                                                    {detectSelected(data) ? (
                                                        <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                                            <Svg name="check" color="#4db9aa" size="24px" />
                                                        </div>
                                                    ) : (
                                                        <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                                    )}
                                                    {i === isHovered &&
                                                        <div className="edit" onClick={() => handleEdit(data)}>
                                                            <Svg name="edit" size="16px" />
                                                        </div>
                                                    }
                                                    <article className='ghost'>
                                                        <div className='image_sector'>
                                                            <div className='box'>
                                                                <img src={data._source.url} alt='img' />
                                                            </div>
                                                        </div>
                                                        <div className='info_sector'>
                                                            <div className='info'>
                                                                <div className='name'>{data._source.title}</div>
                                                                <div className='file_size'>{data._source.ext} - 600✕527</div>
                                                            </div>
                                                            <div className='tag_info'>
                                                                {data._source.ext}
                                                            </div>
                                                        </div>
                                                    </article>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <Pagination />
                                </div>}
                        </div>
                    )}
                </Container>
            </Modal>
            :
            <Container>
                <div className="head_title">
                    <div className="text">Media Library</div>
                    <div className="button">
                        <Button onClick={() => setFolderModal(true)}><Svg name="add" color={mainColor} /> Шинэ хавтас үүсгэх</Button>
                        <PrimaryButton onClick={() => setIsUploadMode(true)}><Svg name="add" color={"#fff"} /> Шинэ файл нэмэх</PrimaryButton>
                    </div>
                </div>
                <MainWrapper handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} setMove={setMove} setDetailInfo={setDetailInfo} setSearch={setSearch} data={data} fetch={fetch} setPaginateNumber={setPaginateNumber} paginateNumber={paginateNumber} />
            </Container>
    )
}

export default Main

const Container = styled.div`
.head_title{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30px 0;
    .text{
        color: ${textColor};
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
    border-bottom: 1px solid ${borderColor};
    .tablist{
        display: flex;
        .tab{
            padding: 15px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            color: ${textColor};
            letter-spacing: 0.4px;
            cursor: pointer;
            &.active{
            border-bottom: 2px solid ${mainColor};
            }
        }
    }
    .button-wrap{
        display: flex;
        gap: 15px;
    }
}
.media-modal{
    padding: 40px;
    height: calc(100% - 83px);
    overflow-y: auto;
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
`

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