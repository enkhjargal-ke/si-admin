import React, { useState } from "react";
import styled from "styled-components";
import Detail from "./components/Detail";
import Filter from "./components/Filter";
import Move from "./components/Move";
import Pagination from "./components/Pagination";
import MediaComponent from "./MediaComponent";
import Svg from './svg'

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"

const Media = ({ images }) => {
    // edit
    const [isHovered, setIsHovered] = React.useState(null)
    const handleMouseEnter = (i) => {
        setIsHovered(i)
    };
    const handleMouseLeave = () => {
        setIsHovered(null)
    };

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

    const folder = [
        {
            title: "test",
            id: 10,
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
            id: 20,
            location: "media library",
            folder: 0,
            assets: [
                "https://images.pexels.com/photos/10841439/pexels-photo-10841439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
            ]
        },
    ]
    const [move, setMove] = useState(false)
    const [grid, setGrid] = useState(false)
    const [isFileShow, setIsFileShow] = React.useState(false);
    const [detail, setDetail] = React.useState(false);
    const [selected, setSelected] = useState(images ? images : []);

    const toggleClass = () => {
        if (grid === true)
            setGrid(false);
        else
            setGrid(true);
    };

    const handleSetSelected = (img) => {
        const selectedCopy = [...selected];
        const found = selectedCopy.find((item) => item.id === img.id);
        const index = selectedCopy.indexOf(img);
        if (found) {
            selectedCopy.splice(index, 1);
            // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
            return setSelected(selectedCopy);
        }
        selectedCopy.push(img);
        // selectedCopy.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
        setSelected(selectedCopy);
    };

    const detectSelected = (img) => {
        let tmp = false;
        selected.map((inst) => {
            if (inst.id === img.id) tmp = true;
        });
        return tmp;
    };
    return (
        <Container>
            <div className="head_title">
                <div className="text">Media Library</div>
                <div className="button">
                    <PrimaryButton onClick={() => setIsFileShow()}><Svg name="add" color={mainColor} /> Шинэ файл нэмэх</PrimaryButton>
                </div>
            </div>
            <Filter toggleClass={toggleClass} grid={grid} detectSelected={detectSelected} handleSetSelected={handleSetSelected} />
            <div className="body">
                {selected.length > 0 && <div className="checkbox-wrap">
                    <p>1 folder - 1 assets</p>
                    <DeleteButton>Delete</DeleteButton>
                    <SecondaryButton onClick={() => setMove()}>Move</SecondaryButton>
                </div>}
            </div>
            {grid !== false
                ?
                <div className="body-list">
                    <table>
                        <tr>
                            <th>{detectSelected(media) ? (
                                <div className="selected_sign" onClick={() => handleSetSelected(media)}>
                                    <Svg name="check" size="24px" />
                                </div>
                            ) : (
                                <div className="selected" onClick={() => handleSetSelected(media)}></div>
                            )}</th>
                            <th>Харагдац</th>
                            <th>Файл</th>
                            <th>Файлын төрөл</th>
                            <th>Файлын хэмжээ</th>
                            <th>Үүссэн огноо</th>
                            <th></th>
                        </tr>
                        {media.map((data, i) => (
                            <tr key={i}>
                                <td>{detectSelected(data) ? (
                                    <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                        <Svg name="check" size="24px" />
                                    </div>
                                ) : (
                                    <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                )}</td>
                                <td>
                                    <div className="preview">
                                        <img src={data.url} alt='img' />
                                    </div>
                                </td>
                                <td>folder/placeholder.png</td>
                                <td style={{ "text-transform": "uppercase" }}>png</td>
                                <td style={{ "text-transform": "uppercase" }}>57KB</td>
                                <td>June 26, 2023</td>
                                <td onClick={() => setDetail(true)}><Svg name="edit" color={lightTextColor} size="16px" /></td>
                            </tr>
                        ))}
                    </table>
                </div>
                :
                <div className="body-grid">
                    {folder.length > 0 &&
                        <div className="folder-wrap">
                            <h5>Хавтас ({folder.length})</h5>
                            <div className="folders">
                                {folder.map((data, i) => (
                                    <div className='folder_card' key={i}>
                                        {detectSelected(data) ? (
                                            <div className="selected_sign" onClick={() => handleSetSelected(data)}>
                                                <Svg name="check" size="24px" />
                                            </div>
                                        ) : (
                                            <div className="selected" onClick={() => handleSetSelected(data)}></div>
                                        )}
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
                    {media.length == 0 && folder.length == 0 &&
                        <div className="empty">
                            <img src="/img/media/file.svg" alt="empty_svg" />
                            <h5>Upload your first assets...</h5>
                            <SecondaryButton onClick={() => setIsFileShow()}><Svg name="add" color={mainColor} /> Шинэ файл нэмэх</SecondaryButton>
                        </div>
                    }
                </div>}
            {move !== false && <Move setOpen={setMove} />}
            {isFileShow !== false && <MediaComponent hideThis={() => setIsFileShow(false)} />}
            {detail !== false && <Detail hideThis={() => setDetail(false)} />}
        </Container>
    )
}

export default Media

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
.body{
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
}
.body-list{
    width: 100%;
    background: white;
    border-radius: 4px;
    padding: 15px 0;
    box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
    table{
        width: 100%;
        background: white;
        border-radius: 4px;
        tr{
            th, td{
                padding: 10px 20px;
                text-align: left;
                &:first-of-type{
                    padding: 0;
                    padding-left: 10px;
                }
                .selected_sign {
                    width: 18px;
                    height: 18px;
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
                    width: 18px;
                    height: 18px;
                    background: white;
                    border-radius: 4px;
                    z-index: 1;
                    border: 1px solid ${borderColor};
                }
                .preview{
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    cursor: pointer;
                    img{
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        border-radius: 50%;
                    }
                }
            }
            th{
                text-transform: uppercase;
                color: ${lightTextColor}
                font-size: 11px;
            }
            td{
                color: ${textColor};
                cursor: pointer;
                font-size: 13px;
                &:hover{

                }
            }
        }
    }
}
.body-grid{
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

const PrimaryButton = styled.div`
padding:10px 20px;
align-items: center;
gap: 10px;
display: flex;
border-radius: 4px;
background: ${mainColor};
color: white;
font-weight: 700;
cursor: pointer;
font-size: 12px;
svg{
    path{
        fill: white;
    }
}
&:hover{
    background: white;
    color: ${mainColor};
    svg{
    path{
        fill: ${mainColor};
    }
}
}
`