import React from 'react'
// import MediaIndex from 'pages/media/MediaIndex'
import MediaIndex from 'siro-media-library'
import { useAuth } from 'hooks/useAuth'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'

const MediaLibrary = () => {
    const { accessToken } = useAuth()
    const { storeid } = useParams()
    return <Container><MediaIndex open={false} accessToken={accessToken} page={true} webId={storeid} /></Container> 
}

export default MediaLibrary

const Container = styled.div`
    position:relative;
`