import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import messageAlert from 'utils/MessageAlert';
import { LabelStyle } from "./RichText"
import { Media } from 'components/svgs/menu';
import { AiFillDelete } from 'react-icons/ai';
import { MdEdit } from 'react-icons/md';
import { IoAdd } from 'react-icons/io5';
import { BiLink } from 'react-icons/bi';
// import MediaIndex from 'pages/media/MediaIndex';
import MediaIndex from 'siro-media-library'

const MediaInp = (props) => {
   const { typeid } = useParams();
   const [mediaOpen, setMediaOpen] = useState(false);
   const [image, setImage] = useState({});

   useEffect(() =>{
    setImage(props.value??{})
   },[typeid, props.value])

   const selectImage = (data) => {
      props.onChange( props.register.name, data)
      setMediaOpen(false);
   };

   const ClickCopy = (url) =>{
      messageAlert('Амжилттай хуулагдлаа')
      navigator.clipboard.writeText(url);
   }

   return (
      <Container bgurl={image?.url} width={props.width}>
         <LabelStyle className="label">{props.label}</LabelStyle>
            {image.url ? (
              <div className='image_par'>
                <div className="image_parent">
                  <div className="my_img">
                     <div className="buttons">
                        <div className='btn_svg' onClick={()=>ClickCopy(image?.url)}><BiLink /></div>
                        <div onClick={() => setMediaOpen(true)} className='btn_svg'><MdEdit /></div>
                        <div onClick={() => props.onChange( props.register.name, null)}  className='btn_svg'><AiFillDelete /></div>
                     </div>
                  </div>
                  {image?.title && <div className="text">{image?.title}</div>}
                 </div>
              </div>
            ) : (
               <div onClick={() => setMediaOpen(true)} className='image_par'>
                  <Media className='holder' />
                  <div className="desc"><IoAdd /> Зураг нэмэх</div>
               </div>
            )}

         <MediaIndex
            setImage={selectImage}
            open={mediaOpen}
            onCancel={() => setMediaOpen(false)}
         />
      </Container>
   );
};

export default MediaInp;

// label iig neg gazar style aa zarlah
const Container = styled.div`
   .image_par {
      background-color: ${(props) => props.theme.inputBackground};
      background-color: #f4f7ff;
      width: ${props=>props.width??`386px`};
      height: 170px;
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      border-radius: ${(props) => props.theme.borderRadius};
      
      cursor: ${(props) => props.bgurl?`inheret`:`pointer`};
      .image_parent {
         padding: 8px;
         width: 100%;
         height: 100%;
         display: flex;
         flex-direction: column;
         .my_img {
            position: relative;
            height: 100%;
            width: 100%;
            background-image: url('${(props) => props.bgurl}');
            background-repeat: no-repeat;
            background-position: center;
            background-size: contain;
            .buttons {
               position: absolute;
               bottom: 4px;
               width: 100%;
               display:flex;
               gap:15px;
               align-items:center;
               justify-content:center;
               .btn_svg {
                  background-color: ${(props) => props.theme.boxBackground};
                  padding:8px;
                  border-radius:4px;
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
                  cursor:pointer;
                  transition: all 0.2s ease;
                  &:hover{
                    transform:scale(1.1);
                    svg{
                      color: ${(props) => props.theme.mainColor};
                    }
                  }
                  svg {
                    color: ${(props) => props.theme.lightTextColor};
                    font-size: 18px;
                  }
               }
            }
         }
         .text {
            font-weight:  ${props=>props.theme.fontSemiBold};
            padding: 4px 0px;
            text-align: center;
         }
      }
      .holder{
         fill: ${(props) => props.theme.mainColor};
         width: 34px;
         height:34px;
      }
     
      .desc {
         font-weight:  ${props=>props.theme.fontSemiBold};
         color: ${(props) => props.theme.lightTextColor};
         font-size:${props=>props.theme.fs2};
         display:flex;
         align-items:center;
         gap:6px;
         svg{
            font-size:16px;
         }
      }
   }
`;
