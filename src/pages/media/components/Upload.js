import React, { useState } from "react";
import { Auth } from 'aws-amplify';
import styled from "styled-components";
import axios from "axios";
import Svg from '../svg'
import Detail from "./Detail";
import { useNavigate } from "react-router-dom";
import messageAlert from "miscs/MessageAlert";
import { useLoad } from "contexts/theme";

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

const Upload = ({ hideThis, setIsUploadMode, setSelected, selected, setMedia, setMain }) => {
    const navigate = useNavigate();
    const { useLoading } = useLoad()
    const [images, setImages] = useState([])
    const [imageFile, SetImageFile] = useState(null)
    const [detail, setDetail] = React.useState(false)
    const [detailInfo, setDetailInfo] = useState(null)


    const selectImage = async (file) => {
        // console.log(file);
        // toDataURL(file.url, function(dataUrl) {
        //     const sanitizedUrl = dataUrl.replace(`data:text/html`, 'data:image/png')
        //     console.log('RESULT:', sanitizedUrl)
        //     setSrc(sanitizedUrl)
        //     })
        // setSrc(URL.createObjectURL(file));
        // setSrc(file);
        // axios.post
        // SetImageFile(formData)

        const reader = new FileReader()
        reader.readAsBinaryString(file)
        SetImageFile(file)
        reader.onload = function () {
            const string = btoa(reader.result)
            // setImages(prev => [ ...prev, { id: prev.length + 1, data:string }   ])
            setImages([string])

            // SetImageFile(reader.result)
            // console.log(string, 'reader result')
        }

        // const array = Array.from(e.target.files)
        // await Promise.all(array.map(async (img, i) => {
        //     const result = await readURL(img)
        //     array[i].rename = img.name.slice(0, img.name.lastIndexOf('.'))
        //     array[i].extensionString = img.name.slice(img.name.lastIndexOf('.'), img.name.length)
        //     array[i].url = result.slice(result.indexOf(',') + 1, result.length)
        // }))
    };

    const convertFile = (base64) => {
        const blob = atob(base64)
        const newFile = new File([blob], imageFile.name, { type: imageFile.type })
        SetImageFile(newFile)
    }


    const handleSubmit = async () => {
        let formData = new FormData()
        formData.append("file", imageFile)
        formData.append("title", imageFile.name)
        formData.append("alt", imageFile.name)
        formData.append("webId", "c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840")

        const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        const token = { headers: { "content-type": "multipart/form-data", Authorization: `Bearer ${session.accessToken.jwtToken}`, } }
        useLoading(true)
        try {
            const res = await axios.post(`https://content-service.siro.mn/image/upload`, formData, token)
            messageAlert("Амжилттай хадгалагдлаа");
            // setIsUploadMode()
            navigate(0)
        } catch (err) {
            messageAlert(err)
        } finally {
            useLoading(false)
        }
    }

    // const [isHovered, setIsHovered] = React.useState(null)
    // const handleMouseEnter = (i) => {
    //     setIsHovered(i)
    // };
    // const handleMouseLeave = () => {
    //     setIsHovered(null)
    // };

    const handleEdit = (data) => {
        setDetailInfo(data)
        setDetail(true)
    }

    return (
        <Container>
            <div className="main-wrap">
                <div className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">Файл нэмэх</div>
                        <div className="close" onClick={() => setIsUploadMode(false)}><Svg name="close" color={textColor} /></div>
                    </div>
                    {images.length > 0 ?
                        <div className="new_assets">
                            <div className="top">
                                <h5>{images.length} {images.length == 1 && images.length > 1 ? "asset ready to upload" : "assets ready to upload"}</h5>
                                {/* <PrimaryButton onClick={() => setIsUploadMode(true)}>Add new assets</PrimaryButton> */}
                            </div>
                            <div className="input-wrap">
                                <label>Хавтас сонгох</label>
                                <select>
                                    <option selected>Media Library</option>
                                </select>
                            </div>
                            <div className="files">
                                {images.map((data, i) => (
                                    <div className='img_cards' key={i}>
                                        {/* {i === isHovered &&
                                        <div className="edit" onClick={() => handleEdit(data)}>
                                            <Svg name="edit" size="16px" />
                                        </div>} */}
                                        <div className="edit" onClick={() => handleEdit(data)}>
                                            <Svg name="edit" size="16px" />
                                        </div>
                                        <article className='ghost'>
                                            <div className='image_sector'>
                                                <div className='box'>
                                                    <img src={`data:image/png;base64, ${data}`} alt='img' />
                                                </div>
                                            </div>
                                            {/* <div className='info_sector'>
                                                <div className='info'>
                                                    <div className='name'>one.jpg</div>
                                                    <div className='file_size'>JPG - 600✕527</div>
                                                </div>
                                                <div className='tag_info'>
                                                    IMAGE
                                                </div>
                                            </div> */}
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </div>
                        : <div className="upload_wrap">
                            <div className="file-input">
                                <input
                                    type="file"
                                    name="filename"
                                    id="file-input"
                                    key={Math.random()}
                                    className="file-input__input"
                                    onChange={(e) => {
                                        selectImage(e.target.files[0])
                                    }}
                                />
                                <label className="file-input__label" htmlFor="file-input">
                                    <Svg name="add" color={mainColor} />
                                    <span>Файл оруулах</span>
                                </label>
                            </div>
                        </div>}
                    <div className="footer">
                        <SecondaryButton onClick={() => setIsUploadMode(false)}>Цуцлах</SecondaryButton>
                        {images.length !== 0 && <PrimaryButton onClick={() => handleSubmit()}>Хадгалах</PrimaryButton>}
                    </div>
                </div>
            </div>
            {detail && <Detail convertFile={convertFile} setImages={setImages} detailInfo={detailInfo} setDetail={setDetail} />}
        </Container>
    )
}

export default Upload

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
        height: 500px;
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
        .new_assets{
            height: calc(100% - 139px);
            overflow-y: auto;
            padding: 30px;
            display: flex;
            flex-direction: column;
            gap: 30px;
            .top{
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                h5{
                    color: ${textColor};
                    font-size: 14px;

                }
            }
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
                    color:${textColor};
                    font-weight:600;
                }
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
                    position:relative;
                    .edit{
                        position: absolute;
                        display:none;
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
                    &:hover{
                        .edit{
                            display:block;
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
        .upload_wrap{
            border: 1px dashed ${borderColor};
            border-radius: 4px;
            margin-top: 15px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            margin: 24px 40px;
            height: 100%;
            .file-input {
                width: 100%;
                height: 100%;
                .file-input__input {
                    width: 0.1px;
                    height: 0.1px;
                    opacity: 0;
                    overflow: hidden;
                    position: absolute;
                    z-index: -1;
                }
                .file-input__label {
                    cursor: pointer;
                    display: flex;
                    gap: 15px;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    font-size: 12px;
                    color: ${textColor};
                    font-weight: 700;
                    width: 100%;
                    height: 100%;
                }
                .file-input__label svg {
                    height: 25px;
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