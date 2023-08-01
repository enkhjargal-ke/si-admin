import styled from 'styled-components';
import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import { useAuth } from "hooks/useAuth"
import { IoIosEye } from "react-icons/io"
import BlotFormatter from 'components/BlobFormatter';
// import MediaIndex from 'pages/media/MediaIndex';
import MediaIndex from 'siro-media-library'
import { Drawer } from 'antd';

const RichText = ({ value, setChange, name, label, changeValue }) => {
    const { accessToken } = useAuth()
    const { storeid } = useParams()
    const [prev, setPrev] = useState(false)
    const [mediaOpen, setMediaOpen] = useState(false)
    const [image, setImage] = useState({})

    const selectImage = (data) => {
        setImage(data);
        setMediaOpen(false);
    }
    // const { signInUserSession: session } = await Auth.currentAuthenticatedUser()

    return (
        <Container>
            <LabelStyle onClick={() => setPrev(prev => !prev)}>{label} <div className='prew'><IoIosEye /></div> </LabelStyle>
            <Drawer
                title={label}
                open={prev}
                closable={true}
                placement="left"
                width={1058}
                onClose={() => setPrev(false)}
            >
                <Preview value={changeValue} />
            </Drawer>
            <BlotFormatter setImage={setImage} image={image} setMediaOpen={setMediaOpen} value={value} setChange={setChange} name={name} />
            {/* {mediaOpen && <Media hideThis={() => setMediaOpen(false)} modal={true} setImage={setImage}  />} */}
            <MediaIndex accessToken={accessToken} webId={storeid} setImage={selectImage} open={mediaOpen} onCancel={() => setMediaOpen(false)} />
        </Container>
    )
}

export default RichText

const Preview = ({ value }) => {
    return (
        <PreviewStyle>
            <iframe srcDoc={value} />
        </PreviewStyle>

    )
}

const PreviewStyle = styled.div`
    padding:0px 30px;
    border-radius:7px;
    border:1px solid rgba(0,0,0,0.1);
    height:100%;
    iframe{
        border:none;
        width:100%;
        height:100%;
    }
`

export const LabelStyle = styled.div`
    color: ${props => props.theme.lightTextColor};
    font-weight: 500;
    margin-bottom: 8px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    .prew{
        cursor:pointer;
        svg{
            font-size:20px;
        }
    }
`

const Container = styled.div`
    width:100%;
    
    .ql-container {
        border-bottom-left-radius: 0.5em;
        border-bottom-right-radius: 0.5em;
        background: ${props => props.theme.inputBackground};
    }
    
    .ql-toolbar {
        display: block;
        background: #eaecec;
        border-top-left-radius: ${props => props.theme.halfBorderRadius};
        border-top-right-radius: ${props => props.theme.halfBorderRadius};
    }
    
    .ql-editor {
        min-height: 18em;
    }
`