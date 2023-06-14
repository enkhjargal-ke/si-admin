import styled from 'styled-components'
import React from 'react'

const MediaHome = () => {
  return (
    <Container>
      <div className='header'>
        <h1 className='title'>Media Library</h1>
        <div className='buttons'>
            <button>add new folder</button>
        </div>
      </div>
    </Container>
  )
}

export default MediaHome

const Container = styled.div`
    .header{
        display:flex;
        
        .title{
            font-weight: 600;
            font-size: 2rem;
            line-height: 1.25;
            color: rgb(255, 255, 255);
        }
        .buttons{

        }
    }
    
`