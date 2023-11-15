import React from 'react'
import styled from 'styled-components'

const CountNotif = ({ count }) => {
  // if(count === 0 || !count) return <></>
  return (
    <Container >
      {count}
    </Container>
  )
}

export default CountNotif

const Container = styled.div`
    line-height: 20px;
    height: 20px;
    width:20px;
    display:flex;
    align-items:center;
    justify-content:center;
    font-weight: ${props=>props.theme.fontBold};
    background-color:${props => props.theme.mainColor};
    border-radius:100px;
    // ${props=>props.fitItem?``:`
    // position:absolute;
    // right:8px;
    // top:50%;
    // transform:translate(0%, -50%);`}
    font-size:10px;
    color:#fff;
    
`