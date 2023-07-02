import React, { useRef, useState } from "react";
import styled from "styled-components";
import Svg from '../svg'
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const borderColor = "rgb(234, 234, 239)"
const gray = "#f6f6f9"

function toDataURL(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        var reader = new FileReader();
        reader.onloadend = function () {
            callback(reader.result);
        }
        reader.readAsDataURL(xhr.response);
    };
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
}

const Detail = ({ convertFile, setImages, setDetail, detailInfo }) => {
    console.log(detailInfo, "detailInfo");
    const [image, setImage] = useState(null)
    const [crop, setCrop] = useState({ aspect: 16 / 9 })

    const cropImageNow = () => {
        const canvas = document.createElement('canvas')
        const scaleX = image.naturalWidth / image.width
        const scaleY = image.naturalHeight / image.height
        canvas.width = crop.width
        canvas.height = crop.height
        const ctx = canvas.getContext('2d')

        const pixelRatio = window.devicePixelRatio
        canvas.width = crop.width * pixelRatio
        canvas.height = crop.height * pixelRatio
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
        ctx.imageSmoothingQuality = 'high'

        ctx.drawImage(
            image,
            crop.x * scaleX,
            crop.y * scaleY,
            crop.width * scaleX,
            crop.height * scaleY,
            0,
            0,
            crop.width,
            crop.height,
        );

        // Converting to base64
        if (detailInfo._source) {
            const base64Image = btoa(image)
            // setDetailInfo([base64Image])
            setDetail(false)
        } else {
            const base64 = canvas.toDataURL('image/jpeg')
            const base64Image = base64.slice(23)
            setImages([base64Image])
            convertFile(base64Image)
            setDetail(false)
        }
    };

    return (
        <Container>
            <div className="main-wrap">
                <div className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">Файлын дэлгэрэнгүй</div>
                        <div className="close" onClick={() => setDetail(false)}><Svg name="close" color={textColor} /></div>
                    </div>
                    <div className="main-detail">
                        <div className="left">
                            <article className='ghost'>
                                <div className='image_sector'>
                                    <div className='box'>
                                        <ReactCrop src={detailInfo._source ? detailInfo._source.url : detailInfo} onComplete={(e) => {
                                            const img = document.querySelector('#cropInstance')
                                            setImage(img)
                                        }}
                                            crop={crop} onChange={c => setCrop(c)}>
                                            <img id="cropInstance" src={detailInfo._source ? detailInfo._source.url : `data:image/png;base64, ${detailInfo}`} alt='img' />
                                        </ReactCrop>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div className="right">
                            <div className="input-wrap">
                                <label>Файлын нэр</label>
                                <input type="text" value="" />
                            </div>
                            <div className="input-wrap">
                                <label>Файлын байршил</label>
                                <select>
                                    <option selected>Media Library</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="footer">
                        <SecondaryButton onClick={() => setDetail(false)}>Цуцлах</SecondaryButton>
                        <PrimaryButton onClick={() => cropImageNow()}>Хадгалах</PrimaryButton>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export default Detail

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
        .main-detail{
            display: flex;
            width: 100%;
            gap: 30px;
            padding: 30px;
            height: 380px;
            .left{
                width: 50%;
                heihgt: 100%;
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
                        height: 100%;
                        width: 100%;
                        .box{
                            display: flex;
                            -webkit-box-pack: center;
                            justify-content: center;
                            align-items: center;
                            height: 100%;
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
                            .ReactCrop{
                                width: 100%;
                                height: 100%;
                                .ReactCrop__child-wrapper{
                                    width: 100%;
                                height: 100%;
                                }
                            }
                        }
                    }
                }
            }
            .right{
                width: 50%;
                display: flex;
                flex-direction: column;
                gap: 30px;
                .input-wrap{
                    width: 100%;
                    input, select{
                        width: 100%;
                        border-radius: 4px;
                        border: 1px solid ${borderColor};
                        margin-top:8px;
                        padding: 15px 20px;
                        &:focus{
                            outline: none;
                        }
                    }
                    label{
                        color:${textColor};
                        font-weight:600;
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