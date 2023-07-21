import React from 'react'
import styled from 'styled-components'
import ButtonComponent from 'components/library/Button'
import { CgDanger } from "react-icons/cg"
// import Modal

const DeleteContent = ({ handle, modal, isLoading }) => {
  return (
    <Container>
        {/* <h3 className='title'>Баталгаажуулалт</h3> */}
        <div className='bodys'>
            <CgDanger />
            <div className='text'>Мэдээллийг устгахдаа итгэлтэй байна уу</div>
        </div>
        <div className='buttons'>
            <ButtonComponent onClick={()=>modal(false)} size="large" style={{width:"100%"}} type="default">Болих</ButtonComponent>
            <ButtonComponent onClick={()=>handle()} size="large" loading={isLoading} style={{width:"100%"}} danger type="default">Устгах</ButtonComponent>
        </div>
    </Container>
  )
}

export default DeleteContent


const Container = styled.div`
    color:${props=>props.theme.textColor};
    display:flex;
    flex-direction:column;
    align-items:center;
    .bodys{
        padding:20px 0px;
        padding-bottom:40px;
        display:flex;
        flex-direction:column;
        align-items:center;
        gap:20px;
        svg{
            font-size:40px;
            color:#ff4d4f;
        }
    }
    .buttons{
        width:100%;
        display:flex;
        gap:50px;
    }
    // .title{
    //     display:flex;
    //     justify-content:center;
    //     width:100%;
    //     padding:20px 0px;
    //     border-bottom:1px solid rgba(0,0,0,0.0757) 
    // }
`