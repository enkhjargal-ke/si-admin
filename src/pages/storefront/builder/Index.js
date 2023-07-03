import React, { useState } from 'react'
import styled, { keyframes } from 'styled-components'

const Index = () => {
  const [isOpen, setIsOpen] = useState(false);

  console.log(isOpen)

  return (
    <Container isOpen={isOpen}>
      {isOpen === false && <div className='iframe_ghost' onClick={() => setIsOpen(true)} />}
      <div className={` ${isOpen? `iframe_body2` : `iframe_body`}`}>
        <iframe src={`https://www.builder.siro.mn/c795bdf9-8f8d-4fe0-b6c1-662a5ce2b840?slug=/`}> </iframe>
        {/* <iframe allowfullscreen="false" src={`https://gogo.mn/`}> </iframe> */}
      </div>
    </Container>
  )
}

export default Index

const animate = keyframes`
    0% { transform:translateX(-240px); opacity:1;  }
    100% { transform:translateX(0px)); opacity:1; }
`

const Container = styled.div`
  .iframe_ghost{
    position:fixed;
    z-index:9998;
    top:0px;
    left:0px;
    right:0px;
    bottom:0px;
    background-color:rgba(0,0,0,0.6);
  }
  .iframe_body{
    position:fixed;
    height:100vh;
    left: 150px;
    left: 230px;
    right:2px;
    top:2px;
    bottom:2px;
    z-index:9999;
   
    iframe{
      width: 100%;
      height: 100%;
      border:1px solid rgba(0,0,0,0.2);
    }
  }
  .iframe_body2{
    position:absolute;
    top:0;
    left:0;
    right:0;
    width:100%;
    height: calc(100vh - 2px);
    animation:${animate} 0.25s ease;
    
    iframe{
      width: 100%;
      height: 100%;
    }
  }
  
`