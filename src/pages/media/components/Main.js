import React, { useState } from "react";
import styled from "styled-components";
import Svg from '../svg'
import Pagination from "../components/Pagination";

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const secondaryColor = '#4db9aa1a'
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Main = ({ hideThis, setIsUploadMode, selected, handleSetSelected, handleFinish, setDetail }) => {
    const folder = [
        {
            title: "test",
            location: "media library",
            folder: [
                {
                    title: "aaan",
                    location: "media library/test"
                }
            ],
            assets: 0
        },
        {
            title: "qwerty",
            location: "media library",
            folder: 0,
            assets: [
                "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            ]
        },
    ]
    const media = [
        {
            id: 1,
            url: "https://images.pexels.com/photos/4901984/pexels-photo-4901984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 2,
            url: "https://images.pexels.com/photos/9354562/pexels-photo-9354562.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 3,
            url: "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            id: 4,
            url: "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        }
    ]

    const [activeTab, setActiveTab] = React.useState(0);
    const [isHovered, setIsHovered] = React.useState(null);
    const handleMouseEnter = (i) => {
        setIsHovered(i);
    };
    const handleMouseLeave = () => {
        setIsHovered(null);
    };

    const wrapperRef = React.useRef();
    const handleClose = (e) => {
        if (wrapperRef.current === e.target) {
            wrapperRef.current.classList.add("hide");
            setTimeout(() => {
                hideThis();
            }, 400);
        }
    };

    const detectSelected = (img) => {
        let tmp = false;
        selected.map((inst) => {
            if (inst.id === img.id) tmp = true;
        });
        return tmp;
    };


    return (
        <Container ref={wrapperRef} onClick={handleClose}>
            <div className="main-wrap">
                <div className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">Add new assets</div>
                        <div className="close" onClick={hideThis}><Svg name="close" color={textColor} /></div>
                    </div>
                    <div className="main">
                        <div className="tab-wrap">
                            <div className="tablist">
                                <div className={`tab ${activeTab === 0 && "active"}`} onClick={() => { setActiveTab(0) }}>Browse</div>
                                <div className={`tab ${activeTab === 1 && "active"}`} onClick={() => { setActiveTab(1) }}>Selected ({selected.length})</div>
                            </div>
                            <div className="button-wrap">
                                <Button onClick={() => setIsUploadMode(true)}>Add more assets</Button>
                            </div>
                        </div>
                        {activeTab === 0 && (
                            <div className="media-modal">
                                {folder.length > 0 &&
                                    <div className="folder-wrap">
                                        <h5>Хавтас ({folder.length})</h5>
                                        <div className="folders">
                                            {folder.map((data, i) => (
                                                <div className='folder_card' key={i}>
                                                    <div className="icon">
                                                        <Svg name="folder" color="#6CB7F1" size="24px" />
                                                    </div>
                                                    <div className='info'>
                                                        <h5>{data.title}</h5>
                                                        <p>{data.folder.length > 0 ? data.folder.length : "0"} хавтас, {data.assets.length > 0 ? data.assets.length : "0"} зураг</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="hr"></div>
                                    </div>
                                }
                                {media.length > 0 &&
                                    <div className="media-wrap">
                                        <div className="assets">
                                            <h5>Зураг ({media.length})</h5>
                                            <div className="files">
                                                {media.map((data, i) => (
                                                    <div className='img_cards' onMouseEnter={() => handleMouseEnter(i)} onMouseLeave={handleMouseLeave}  key={i}>
                                                        {detectSelected(data) ? (
                                                            <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                                                <Svg name="check" size="24px" />
                                                            </div>
                                                        ) : (
                                                            <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                                        )}
                                                        {i === isHovered &&
                                                            <div className="edit" onClick={() => setDetail(true)}>
                                                                <Svg name="edit" size="16px" />
                                                            </div>}
                                                        <article className='ghost'>
                                                            <div className='image_sector'>
                                                                <div className='box'>
                                                                    <img src={data.url} alt='img' />
                                                                </div>
                                                            </div>
                                                            <div className='info_sector'>
                                                                <div className='info'>
                                                                    <div className='name'>one.jpg</div>
                                                                    <div className='file_size'>JPG - 600✕527</div>
                                                                </div>
                                                                <div className='tag_info'>
                                                                    IMAGE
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
                                                            <div className="edit" onClick={() => setDetail(true)}>
                                                                <Svg name="edit" size="16px" />
                                                            </div>}
                                                        <article className='ghost'>
                                                            <div className='image_sector'>
                                                                <div className='box'>
                                                                    <img src={data.url} alt='img' />
                                                                </div>
                                                            </div>
                                                            <div className='info_sector'>
                                                                <div className='info'>
                                                                    <div className='name'>one.jpg</div>
                                                                    <div className='file_size'>JPG - 600✕527</div>
                                                                </div>
                                                                <div className='tag_info'>
                                                                    IMAGE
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
                    </div>
                    <div className="footer">
                        <SecondaryButton onClick={hideThis}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={() => handleFinish()}>Finish</PrimaryButton>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default Main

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
        max-width: 1100px;
        min-width: 900px;
        height: 600px;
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
        .main{
            display: flex;
            flex-direction: column;
            height: calc(100% - 132px);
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
            }
            .media-modal{
                padding: 40px;
                height: calc(100% - 83px);
                overflow-y: auto;
                .folder-wrap{
                    .hr{
                        margin: 30px 0;
                        background: ${borderColor};
                        height: 1px;
                    }
                    h5{
                        font-size: 16px;
                        font-weight: 600;
                        color: ${textColor};
                        margin-bottom: 15px;
                    }
                    .folders{
                        width: 100%;
                        display: flex;
                        flex-wrap: wrap;
                        gap: 15px;
                        .folder_card{
                            cursor:pointer;
                            grid-column: span 3 / auto;
                            width: calc((100% - 45px) / 4);
                            background: white;
                            box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
                            border: 1px solid rgb(234, 234, 239);
                            border-radius: 4px;
                            display: flex;
                            align-items: center;
                            padding: 12px;
                            gap: 8px;
                            .icon{
                                width: fit-content;
                                background: #eaf5ff;
                                padding: 8px 12px;
                                border-radius: 4px;
                            }
                            .info{
                                h5{
                                    margin: 0;
                                    color: ${textColor};
                                    font-size: 14px;
                                }
                                p{
                                    color: ${lightTextColor};
                                    font-size: 12px;
                                    margin-top: 3px;
                                }
                            }
                        }
                    }
                }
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
                                                argin: 0px;
                                                padding: 0px;
                                                max-height: 100%;
                                                max-width: 100%;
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