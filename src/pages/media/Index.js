import React, { useState } from "react";
import styled from "styled-components";
import Detail from "./components/Detail";
import Folder from "./components/Folder";
import MainWrapper from "./components/MainWrapper";
import Move from "./components/Move";
import Upload from "./components/Upload";
import MediaComponent from "./MediaComponent";
import Svg from './svg'

const mainColor = "#4db9aa"
const secondaryColor = '#4db9aa1a'
const textColor = "#4a5360"
const lightTextColor = "#666688"

const Media = ({ images }) => {
    const [media, setMedia] = useState({})
    const [move, setMove] = useState(false)
    const [file, setFile] = useState(false)
    const [isFileShow, setIsFileShow] = React.useState(false)
    const [isUploadMode, setIsUploadMode] = React.useState(false)
    const [detail, setDetail] = React.useState(false)
    const [detailInfo, setDetailInfo] = useState(null)
    const [selected, setSelected] = useState(images ? images : [])

    const handleSetSelected = (img) => {
        const selectedCopy = [...selected]
        const found = selectedCopy.find((item) => item._id === img._id)
        const index = selectedCopy.indexOf(img)
        if (found) {
            selectedCopy.splice(index, 1)
            return setSelected(selectedCopy)
        }
        selectedCopy.push(img)
        setSelected(selectedCopy)
    }

    return (
        <Container>
            <div className="head_title">
                <div className="text" onClick={() => setIsFileShow(true)}>Media Library</div>
                <div className="button">
                    <SecondaryButton onClick={() => setFile()}><Svg name="add" color={mainColor} /> Шинэ хавтас үүсгэх</SecondaryButton>
                    <PrimaryButton onClick={() => setIsUploadMode(true)}><Svg name="add" color={mainColor} /> Шинэ файл нэмэх</PrimaryButton>
                </div>
            </div>
            <MainWrapper handleSetSelected={handleSetSelected} selected={selected} setDetail={setDetail} setMove={setMove} media={media} setMedia={setMedia} detailInfo={detailInfo} setDetailInfo={setDetailInfo}/>
            {file !== false && <Folder hideThis={() => setFile(false)} />}
            {move !== false && <Move hideThis={() => setMove(false)}  />}
            {isFileShow !== false && <MediaComponent hideThis={() => setIsFileShow(false)} />}
            {isUploadMode !== false && <Upload hideThis={() => setIsUploadMode(false)} />}
            {detail !== false && <Detail detailInfo={detailInfo} hideThis={() => setDetail(false)}/>}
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