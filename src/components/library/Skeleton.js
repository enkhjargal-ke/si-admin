import React from 'react'
import { Skeleton } from "antd"
import styled from 'styled-components'

const SkeletonComp = ({...props}) => {
  return (
    <ImageCard {...props}>
        <Skeleton.Node active />
    </ImageCard>
  )
}

export default SkeletonComp

const ImageCard = styled.div`
   .ant-skeleton {
      .ant-skeleton-image {
         width: ${props=>props.width??`100%`};
         height:${props=>props.height??`auto`};
         border-radius: ${(props) => props.theme.halfBorderRadius};
         svg{
            display:none;
         }
      }
   }
`;