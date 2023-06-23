import styled from 'styled-components';
import React from 'react'
import BlotFormatter from './BlobFormatter';

const RichText = () => {
    return (
        <Container>
            <BlotFormatter />
        </Container>
    )
}

export default RichText

const Container = styled.div`
    padding-top:100px;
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