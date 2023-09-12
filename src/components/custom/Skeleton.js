import React from 'react'
import styled, { keyframes } from 'styled-components'

const Skeleton = () => {
  return (
    <StyledSkeleton />
  )
}

export default Skeleton

const loading = keyframes`
    100% { 
        background-position: 350% 0,        
        0 0;
    }
`

const StyledSkeleton = styled.div`
    background-repeat: no-repeat;
    background-image: radial-gradient(circle 16px, white 99%, transparent 0),
    linear-gradient(white 40px, transparent 0),
    linear-gradient(gray 100%, transparent 0);

    background-size:100% 100%;
    background-position:0 0;
    animation: ${loading} 1.5s infinite;
`

// background-size:
// 32px 32px,  /* avatar */
// 200px 40px, /* title */
// 100% 100%;  /* card bg */

// background-position:
//     24px 24px,  /* avatar */
//     24px 200px, /* title */
//     0 0; 