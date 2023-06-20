import styled from 'styled-components'
import Svg from './svg'
import React from 'react'
import { HeadTitle } from 'miscs/elements/Styles'

const mainColor = "#4945ff"
const textColor = "#32324d"

const MediaHome = () => {
  return (
    <Container mainColor={mainColor} textColor={textColor}>
      <HeadTitle>
        <h1 className='text'>Media Library</h1>
        <div className='buttons'>
            <button className='button transparent'> <Svg name="add" color={mainColor} />Шинэ Folder нээх</button>
            <button className='button'><Svg name="add" color="#FFF" />Файл нэмэх</button>
        </div>
      </HeadTitle>
      <div className='images_parent'>
            <div className='sm_title'>Зурагнууд {`(1)`}</div>
            <div className='cards_body'>

                <div className='img_cards'>
                    <article className='ghost'>
                        <div className='image_sector'>
                            <div className='box'>
                                <img src="/img/test/one.jpg" alt='img' />
                            </div>
                        </div>
                        <div className='info_sector'>
                            <div className='info'>
                                <div className='name'>one.jpg</div>
                                <div className='file_size'>JPG - 600✕527</div>
                            </div>
                            <div className='tag_info'>
                                IMAGE
                            </div>
                        </div>
                    </article>
                </div>
                <div className='img_cards'>
                    <article className='ghost'>
                        <div className='image_sector'>
                            <div className='box'>
                                <img src="/img/test/one.jpg" alt='img' />
                            </div>
                        </div>
                        <div className='info_sector'>
                            <div className='info'>
                                <div className='name'>one.jpg</div>
                                <div className='file_size'>JPG - 600✕527</div>
                            </div>
                            <div className='tag_info'>
                                IMAGE
                            </div>
                        </div>
                    </article>
                </div>
                <div className='img_cards'>
                    <article className='ghost'>
                        <div className='image_sector'>
                            <div className='box'>
                                <img src="/img/test/one.jpg" alt='img' />
                            </div>
                        </div>
                        <div className='info_sector'>
                            <div className='info'>
                                <div className='name'>one.jpg</div>
                                <div className='file_size'>JPG - 600✕527</div>
                            </div>
                            <div className='tag_info'>
                                IMAGE
                            </div>
                        </div>
                    </article>
                </div>
                
            </div>
      </div>
    </Container>
  )
}

export default MediaHome

const Container = styled.div`
    color:${props=>props.textColor};
    .images_parent{
        .sm_title{
            padding-bottom:12px;
            font-weight:600;
            font-size:15px;
            color: ${props => props.theme.textColor};
        }
        .cards_body{
            display: grid;
            grid-template-columns: repeat(12, 1fr);
            gap: 16px;
            .img_cards{
                cursor:pointer;
                grid-column: span 3 / auto;
                max-width: 100%;
                .ghost{
                    background: rgb(255, 255, 255);
                    border-radius: ${props => props.theme.halfBorderRadius};
                    border: 1px solid ${props => props.theme.sectionBorderColor};
                    box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
                    height: 100%;
                    .image_sector{
                        position:relative;
                        -webkit-box-align: center;
                        align-items: center;
                        display: flex;
                        flex-direction: row;
                        -webkit-box-pack: center;
                        justify-content: center;
                        .box{
                            display: flex;
                            -webkit-box-pack: center;
                            justify-content: center;
                            height: 10.25rem;
                            width: 100%;
                            background: repeating-conic-gradient(rgb(246, 246, 249) 0%, rgb(246, 246, 249) 25%, transparent 0%, transparent 50%) 50% center / 20px 20px;
                            border-top-left-radius:${props => props.theme.halfBorderRadius};
                            border-top-right-radius: ${props => props.theme.halfBorderRadius};
                            img{
                                argin: 0px;
                                padding: 0px;
                                max-height: 100%;
                                max-width: 100%;
                                object-fit: contain;
                            }
                        }
                    }
                    .info_sector{
                        padding: 9px 12px;
                        display:flex;
                        align-items:center;
                        justify-content:space-between;
                        background: ${props => props.theme.boxBackground};
                        .info{
                            .name{
                                font-weight:500;
                                padding-bottom:5px;
                                color: ${props => props.theme.textColor};;
                            }
                            .file_size{
                                color: ${props => props.theme.lightTextColor};
                            }
                        }
                        .tag_info{
                            font-weight:600;
                            background-color: ${props => props.theme.boxBackground};
                            padding:5px 9px;
                            border-radius:4px;
                            color: ${props => props.theme.lightTextColor};
                            font-size:12px;
                        }
                    }
                }
            }
        }
    }
    .header{
        display:flex;
        justify-content:space-between;
        padding:40px 56px;
        .title{
            font-weight: bold;
            font-size: 36px;
            line-height: 1.25;
        }
        .buttons{
            display:flex;
            gap:15px;
            .button{
                display:flex;
                align-items:center;
                gap: 8px;
                border-radius:4px;
                padding: 8px 16px;
                border:1px solid ${props=>props.mainColor};
                background-color:${props=>props.mainColor};
                color:#fff;
                font-weight:600;
                &:hover{
                    opacity:0.85;
                }
            }
            .transparent{
                background-color: transparent;
                border-color: ${props=>props.mainColor};
                color:${props=>props.mainColor};
                &:hover{
                    background-color: rgba(0,0,0,0.057);
                }
            }
            
            
        }
    }
    
`