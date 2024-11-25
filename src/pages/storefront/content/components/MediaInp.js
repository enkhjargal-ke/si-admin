import styled from 'styled-components'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import messageAlert from 'utils/MessageAlert'
import { LabelStyle } from './RichText'
import { Media } from 'components/svgs/menu'
import { AiFillDelete } from 'react-icons/ai'
import { MdEdit } from 'react-icons/md'
import { IoAdd } from 'react-icons/io5'
import { BiLink } from 'react-icons/bi'
// import MediaIndex from 'pages/media/MediaIndex';
import MediaIndex from 'siro-media-library'
import { AiOutlineDrag } from 'react-icons/ai'

const MediaInp = (props) => {
   const { typeid } = useParams()
   const [mediaOpen, setMediaOpen] = useState(false)
   const [image, setImage] = useState({})

   useEffect(() => {
      setImage(props.value ?? {})
   }, [typeid, props.value])

   const selectImage = (data) => {
      props.onChange(props?.register?.name, data)
      setMediaOpen(false)
   }

   const ClickCopy = (url) => {
      messageAlert('Амжилттай хуулагдлаа')
      navigator.clipboard.writeText(url)
   }

   return (
      <Container className={props.className ?? ''} bgurl={image?.url} width={props.width} aspectratio={props.aspectRatio ?? ''} size={props.size ?? ``}>
         {props.errors && <LabelStyle witherror={true}>{props.errors.message}</LabelStyle>}

         {props.label && <LabelStyle className="label">{props.label}</LabelStyle>}
         {image.url ? (
            <div className="image_par">
               <div className="image_parent">
                  <div className="my_img" id={props?.dragid}>
                     {props.dragid && !props.dragActiveId ? (
                        <div className="drag_icon">
                           <AiOutlineDrag />
                        </div>
                     ) : null}
                     {props.dragid && props.dragActiveId
                        ? null
                        : !props?.fromDetail && (
                             <div className={props.secondary ? `secondary_btn buttons` : `buttons`}>
                                <div className="btn_svg" onClick={() => ClickCopy(image?.url)}>
                                   <BiLink />
                                </div>
                                <div onClick={() => setMediaOpen(true)} className="btn_svg">
                                   <MdEdit />
                                </div>
                                <div onClick={() => props.onChange(props.register?.name, null)} className="btn_svg">
                                   <AiFillDelete />
                                </div>
                             </div>
                          )}
                  </div>
                  {/* {image?.title && <div className="text">{image?.title}</div>} */}
               </div>
            </div>
         ) : props.secondary ? (
            <div onClick={() => setMediaOpen(true)} className="image_par secondary">
               {/* <Media className="holder" /> */}
               <div className="icons">
                  <IoAdd />
                  {/* Зураг нэмэх */}
               </div>
            </div>
         ) : (
            <div onClick={() => setMediaOpen(true)} className={`image_par image_holder ${props.errors ? `witherror` : ``}`}>
               <Media className="holder" />
               <div className="desc">
                  {/* <IoAdd />  */}
                  Зураг нэмэх
               </div>
            </div>
         )}

         <MediaIndex type={props.isFileType ? `file` : `image`} setImage={selectImage} open={mediaOpen} onCancel={() => setMediaOpen(false)} />
      </Container>
   )
}

export default MediaInp

// label iig neg gazar style aa zarlah
const Container = styled.div`
   .image_par {
      transition: all 0.3s ease;
      background-color: ${(props) => props.theme.bgHover};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      ${(props) => (props.aspectratio ? `aspect-ratio:${props.aspectratio};` : `height: 184px;`)}
      width: ${(props) => props.width ?? `386px`};
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      cursor: ${(props) => (props.bgurl ? `inheret` : `pointer`)};
      .image_parent {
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
            background-position: center center;
            background-size: cover;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            overflow: hidden;

            .drag_icon {
               position: absolute;
               top: 40%;
               left: 50%;
               display: none;
               transform: translate(-50%, -50%);
               svg {
                  font-size: 36px;
                  color: #fff;
               }
            }

            &::before {
               background-color: rgba(0, 0, 0, 0);
               content: '';
               display: block;
               height: 100%;
               position: absolute;
               width: 100%;
            }
            &:hover {
               &::before {
                  background-color: rgba(32, 69, 94, 0.5);
               }
               .drag_icon {
                  display: block;
               }
               .buttons {
                  display: flex;
               }
            }

            .buttons {
               position: absolute;
               bottom: 12px;
               width: 100%;
               display: none;
               gap: 15px;
               align-items: center;
               justify-content: center;
               .btn_svg {
                  background-color: ${(props) => props.theme.boxBackground};
                  padding: 8px;
                  border-radius: 4px;
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
                  cursor: pointer;
                  transition: all 0.2s ease;
                  &:hover {
                     transform: scale(1.1);
                     svg {
                        color: ${(props) => props.theme.mainColor};
                     }
                  }
                  svg {
                     color: ${(props) => props.theme.lightTextColor};
                     font-size: 18px;
                  }
               }
            }
            .secondary_btn {
               .btn_svg {
                  padding: 5px;
                  svg {
                     color: ${(props) => props.theme.lightTextColor};
                     font-size: 15px;
                  }
               }
            }
         }
         // .text {
         //    font-weight:  ${(props) => props.theme.fontSemiBold};
         //    padding: 4px 0px;
         //    text-align: center;
         // }
      }
      .holder {
         fill: ${(props) => props.theme.mainColor};
         width: 32px;
         height: 32px;
      }

      .desc {
         color: ${(props) => props.theme.lightTextColor};
         font-size: ${(props) => props.theme.fs3};
         display: flex;
         align-items: center;
         gap: 6px;
      }
   }
   .secondary {
      padding: ${(props) => (props.size === 'sm' ? `3px` : `10px`)};
      .icons {
         width: ${(props) => (props.size === 'sm' ? `26px` : `100%`)};
         height: ${(props) => (props.size === 'sm' ? `26px` : `100%`)};
         font-size: ${(props) => (props.size === 'sm' ? `17px` : `28px`)};
         color: ${(props) => props.theme.mainColor};
         border: 1px dashed ${(props) => props.theme.mainColor};
         display: grid;
         place-items: center;
         border-radius: ${(props) => (props.size === 'sm' ? `5px` : props.theme.halfBorderRadius)};
      }
   }
   .image_holder {
      border: 1px solid ${(props) => props.theme.borderColor};
      border-radius: ${(props) => props.theme.borderRadius};
      flex-direction: row;
      &:hover {
         background-color: ${(props) => props.theme.lightMainColor};
      }
   }
   .witherror {
      border: 1px solid ${(props) => props.theme.dangerColor};
      .holder {
         fill: ${(props) => props.theme.dangerColor};
      }
      .desc {
         color: ${(props) => props.theme.dangerColor};
      }
   }
`
