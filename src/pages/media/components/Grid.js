import React from "react";
import styled from "styled-components";
import Svg from '../svg'
import Pagination from "../components/Pagination";

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const secondaryColor = '#4db9aa1a'

const Grid = ({ media, folder, selected, handleSetSelected, setDetail, setIsFileShow, setDetailInfo }) => {
    const detectSelected = (img) => {
        let tmp = false;
        selected?.map((inst) => {
            if (inst.id === img.id) tmp = true;
        });
        return tmp;
    };

    const [isHovered, setIsHovered] = React.useState(null)
    const handleMouseEnter = (i) => {
        setIsHovered(i)
    };
    const handleMouseLeave = () => {
        setIsHovered(null)
    };

    const handleEdit = (data) => {
        setDetailInfo(data)
        setDetail(true)
    }
    console.log(media, "what");
    return (
        <Container>
            {folder.length > 0 &&
                <div className="folder-wrap">
                    <h5>Хавтас ({folder.length})</h5>
                    <div className="folders">
                        {folder.map((data, i) => (
                            <div className='folder_card' key={i}>
                                {/* {detectSelected(data) ? (
                                    <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                        <Svg name="check" size="24px" />
                                    </div>
                                ) : (
                                    <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                )} */}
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
                                <div className='img_cards' onMouseEnter={() => handleMouseEnter(i)} onMouseLeave={handleMouseLeave} key={i}>
                                    {detectSelected(data) ? (
                                        <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                            <Svg name="check" size="24px" />
                                        </div>
                                    ) : (
                                        <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                    )}
                                    {i === isHovered &&
                                        <div className="edit" onClick={() => handleEdit(data)}>
                                            <Svg name="edit" size="16px" />
                                        </div>}
                                    <article className='ghost'>
                                        <div className='image_sector'>
                                            <div className='box'>
                                                <img src={`data:image/png;base64, ${data}`} alt='img' />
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
            {media.length == 0 && folder.length == 0 &&
                <div className="empty">
                    <img src="/img/media/file.svg" alt="empty_svg" />
                    <h5>Upload your first assets...</h5>
                    <SecondaryButton onClick={() => setIsFileShow()}><Svg name="add" color={mainColor} /> Шинэ файл нэмэх</SecondaryButton>
                </div>
            }
        </Container>
    )
}

export default Grid

const Container = styled.div`
width: 100%;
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
                                    object-fit: cover;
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
                .selected_sign {
                    width: 20px;
                    height: 20px;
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
                    background: white;
                    border-radius: 4px;
                    z-index: 1;
                    border: 1px solid ${borderColor};
                }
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
    .empty{
        background: white;
        border-radius: 16px;
        width: 100%;
        padding: 50px 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        img{
            width: 200px;
            height: 200px;
        }
        h5{
            color: ${lightTextColor};
            font-size: 16px;
        }
    }
`

const SecondaryButton = styled.div`
padding:10px 20px;
align-items: center;
width: fit-content;
gap: 10px;
display: flex;
border-radius: 4px;
background: ${secondaryColor};
color: ${mainColor};
font-weight: 700;
cursor: pointer;
font-size: 12px;
border: 1px solid ${mainColor};
svg{
    path{
        fill: ${mainColor};
    }
}
&:hover{
    background: white;
}
`