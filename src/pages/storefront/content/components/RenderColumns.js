import styled from 'styled-components';
import { LineText } from 'utils/elements/Styles';
import React from 'react';
import placeholder from "components/assets/img/placeholder.jpeg"

export const RenderText = (item) => {
   return (
      <LineText line={item.line ?? 1} className="text">
         {item}
      </LineText>
   );
};

export const RenderImage = (image) => {
   return (
      <Container url={image?.url}>
         <img className="hover_img" src={image?.url ?? placeholder} alt={image?.alt ?? 'i'} />
         {/* <div className="zoom_image">
            <img src={image?.url ?? window?.location?.origin + `/img/placeholder.jpeg`} alt={image?.alt ?? 'i'} />
         </div> */}
      </Container>
   );
};

const Container = styled.div`
   width: 32px;
   height: 32px;
   position: relative;
   border-radius: 50%;
   ${(props) => (props.url ? `` : `padding:0px;`)}
   // .zoom_image {
   //    border-radius: 50%;
   //    transition: all 0.12s ease;
   //    width: 60px;
   //    height: 60px;
   //    position: absolute;
   //    top: 0%;
   //    left: 50%;
   //    transform: translate(-50%, -100%) scale(0);
   //    z-index: 1000;
   //    opacity: 1;
   // }
   img {
      ${(props) => (props.url ? `border-radius:50%;` : `opacity:0.6;`)}
      width:100%;
      height: 100%;
      object-fit: cover;
   }
   .hover_img {
      border-radius: 500px;
   }
   // .hover_img{
   //     &:hover ~ .zoom_image{
   //         width:120px;
   //         height:120px;
   //         z-index:1000;
   //         transform: translate(-50%, -110%) scale(1);
   //         opacity:1;
   //     }
   // }
`;
