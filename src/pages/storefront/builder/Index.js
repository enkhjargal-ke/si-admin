import styled from 'styled-components'
import React from 'react'

const Index = () => {
  return (
    <Container>
      <iframe src={`https://www.builder.siro.mn/c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840?slug=/`}> </iframe>
    </Container>
  )
}

export default Index

const Container = styled.div`
  iframe{
    width: 100%;
    height: calc(100vh - 34px);
  }
`