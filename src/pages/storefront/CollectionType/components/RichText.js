import styled from 'styled-components';
import React from 'react'
import BlotFormatter from 'components/BlobFormatter';

const RichText = ({ setChange, name }) => {
    return (
        <Container>
            <BlotFormatter setChange={setChange} name={name} />
        </Container>
    )
}

export default RichText

const Container = styled.div`
    // padding-top:30px;
    .ql-container {
        border-bottom-left-radius: 0.5em;
        border-bottom-right-radius: 0.5em;
        background: #fefcfc;
    }
    
    .ql-snow.ql-toolbar {
        display: block;
        background: #eaecec;
        border-top-left-radius: ${props=>props.theme.halfBorderRadius};
        border-top-right-radius: ${props=>props.theme.halfBorderRadius};
    }
    
    .ql-editor {
        min-height: 18em;
    }
`