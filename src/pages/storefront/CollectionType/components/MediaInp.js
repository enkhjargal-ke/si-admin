import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import messageAlert from 'miscs/MessageAlert';
import { LabelStyle } from "./RichText"
import { useAuth } from 'hooks/useAuth';
import { RiImageAddLine } from 'react-icons/ri';
import { AiFillDelete } from 'react-icons/ai';
import { MdEdit } from 'react-icons/md';
import { BiLink } from 'react-icons/bi';
import MediaIndex from 'pages/media/MediaIndex';

const MediaInp = (props) => {
   const { accessToken } = useAuth();
   const { storeid, typeid } = useParams();
   const [mediaOpen, setMediaOpen] = useState(false);
   const [image, setImage] = useState({});

   useEffect(() =>{
    setImage(props.value??{})
   },[typeid, props.value])

   const selectImage = (data) => {
      console.log(data,"data------------------->")
      props.onChange( props.register.name, data)
      setMediaOpen(false);
   };

   const ClickCopy = (url) =>{
    messageAlert('Амжилттай хуулагдлаа')
    navigator.clipboard.writeText(url);
   }

   return (
      <Container bgurl={image?.url}>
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
                  <div className="text">{image?.title}</div>
                 </div>
              </div>
            ) : (
               <div onClick={() => setMediaOpen(true)} className='image_par'>
                  <RiImageAddLine />
                  <div className="desc">Шинээр зураг оруулах</div>
               </div>
            )}

         <MediaIndex
            accessToken={accessToken}
            webId={storeid}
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
      width: 380px;
      height: 170px;
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      border-radius: ${(props) => props.theme.halfBorderRadius};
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
            font-weight: 500;
            padding: 4px 0px;
            text-align: center;
         }
      }

      // &:hover {
      //    box-shadow: 0px 0px 12px -7px;
      //    transform: scale(1.027);
      // }
      svg {
         color: ${(props) => props.theme.mainColor};
         font-size: 34px;
      }
      .desc {
         font-weight: 600;
         color: ${(props) => props.theme.lightTextColor};
      }
   }
`;
