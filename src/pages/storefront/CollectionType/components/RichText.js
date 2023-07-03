import styled from 'styled-components';
import React, { useState } from 'react'
import Modal from "components/library/Modal"
import { IoIosEye } from "react-icons/io"
import BlotFormatter from 'components/BlobFormatter';

const RichText = ({ value, setChange, name, label, changeValue }) => {
    const [prev, setPrev] = useState(false)
    return (
        <Container>
            <div onClick={() => setPrev(prev => !prev)} className='label'>{label} <div className='prew'><IoIosEye /></div> </div>
            <Modal
                title={label}
                open={prev}
                width={1000}
                style={{
                    top: 0,
                    // marginRight:`0px`
                    marginLeft:`0px`
                }}
                footer={null}
                onCancel={() => setPrev(false)}
            >
                <Preview value={changeValue} />
            </Modal>
            <BlotFormatter value={value} setChange={setChange} name={name} />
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
    iframe{
        border:none;
        width:100%;
        height:84vh;
    }
`

const Container = styled.div`
    width:100%;
    .label{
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
    }
    .ql-container {
        border-bottom-left-radius: 0.5em;
        border-bottom-right-radius: 0.5em;
        background: #fefcfc;
    }
    
    .ql-snow.ql-toolbar {
        display: block;
        background: #eaecec;
        border-top-left-radius: ${props => props.theme.halfBorderRadius};
        border-top-right-radius: ${props => props.theme.halfBorderRadius};
    }
    
    .ql-editor {
        min-height: 18em;
    }
`