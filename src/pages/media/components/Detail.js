import React, { useRef, useState } from "react";
import styled from "styled-components";
import Svg from '../svg'
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

const mainColor = "#4db9aa"
const textColor = "#4a5360"
const lightTextColor = "#666688"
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

const Detail = ({ detail, hideThis, setDetail }) => {
    const [src, setSrc] = useState(null);
    const [image, setImage] = useState(null);
    const [crop, setCrop] = useState({ aspect: 16 / 9 });
    const [output, setOutput] = useState(null);

    console.log(image);

    const selectImage = (file) => {
        // console.log(file);
        // toDataURL(file.url, function(dataUrl) {
        //     const sanitizedUrl = dataUrl.replace(`data:text/html`, 'data:image/png')
        //     console.log('RESULT:', sanitizedUrl)
        //     setSrc(sanitizedUrl)
        //     })
        // setSrc(URL.createObjectURL(file));
        // setSrc(file);
        const reader = new FileReader()
        reader.readAsBinaryString(file)
        reader.onload = function () {
            const string = btoa(reader.result)
            setSrc(string)
            console.log(string, 'reader result')
        }
    };

    const cropImageNow = () => {
        const canvas = document.createElement('canvas');
        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        canvas.width = crop.width;
        canvas.height = crop.height;
        const ctx = canvas.getContext('2d');

        const pixelRatio = window.devicePixelRatio;
        canvas.width = crop.width * pixelRatio;
        canvas.height = crop.height * pixelRatio;
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        ctx.imageSmoothingQuality = 'high';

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
        const base64Image = canvas.toDataURL('image/jpeg');
        setOutput(base64Image);
    };
    console.log(crop);

    return (
        <Container>
            <div className="main-wrap">
                <div className="overlay"></div>
                <div className="main-content">
                    <div className="title">
                        <div className="text">Details</div>
                        <div className="close" onClick={hideThis}><Svg name="close" color={textColor} /></div>
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            selectImage(e.target.files[0]);
                        }}
                    />
                    <div className="main">
                        <div className="left">
                            <article className='ghost'>
                                <div className='image_sector'>
                                    <div className='box'>
                                        <ReactCrop src={src} onComplete={(e) => {
                                            const img = document.querySelector('#cropInstance')
                                            setImage(img)
                                        }}
                                            crop={crop} onChange={c => setCrop(c)}>
                                            <img id="cropInstance" src={`data:image/png;base64, ${src}`} alt='img' />
                                        </ReactCrop>
                                    </div>
                                </div>
                            </article>
                        </div>
                        <div className="right">
                            <div className="input-wrap">
                                <label>File name</label>
                                <input type="text" />
                            </div>
                            <div className="input-wrap">
                                <label>Location</label>
                                <select>
                                    <option selected>Media Library</option>
                                </select>
                            </div>
                            <button onClick={cropImageNow}>Crop</button>
                        </div>
                    </div>
                    <div>{output && <img src={output} />}</div>
                    <div className="footer">
                        <SecondaryButton onClick={hideThis}>Cancel</SecondaryButton>
                        <PrimaryButton onClick={() => hideThis()}>Finish</PrimaryButton>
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
        .main{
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
                        .box{
                            display: flex;
                            -webkit-box-pack: center;
                            justify-content: center;
                            height: 100%;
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