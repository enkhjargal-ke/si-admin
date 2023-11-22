import React from 'react'
import styled from 'styled-components'
import { Button } from 'components/custom'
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
            <Button onClick={()=>modal(false, 'delete')} width="100%" variant="default">Болих</Button>
            <Button onClick={handle} loading={isLoading} width="100%" danger variant="default">Устгах</Button>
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
        justify-content:space-between;
        gap:50px;
    }
`