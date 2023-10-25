import React from 'react'
// import MediaIndex from 'pages/media/MediaIndex'
import MediaIndex from 'siro-media-library'
import styled from 'styled-components'

const MediaLibrary = () => {
    return <Container><MediaIndex open={false} page={true} /></Container> 
}

export default MediaLibrary

const Container = styled.div`
    // padding:0px ${props=>props.theme.mainPadding}px;
    position:relative;
`