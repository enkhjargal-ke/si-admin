import React from "react"
import styled from "styled-components"
import { MdDelete, MdEdit } from "react-icons/md"
import { FaEye } from "react-icons/fa"
import { ImLink } from "react-icons/im"

export const ActionButtons = ({ data, handle, Additionbtn, cdtable }) => {
    return(
        <Container>
            {Additionbtn ? <Additionbtn data={data} /> : null}
            {cdtable  && <>
                <div onClick={() => handle(true, 'to_builder', data)} className='action'><ImLink /></div>
                <div onClick={() => handle(true, 'to_web', data)} className='action'><FaEye /></div>
            </>}
            <div onClick={() => handle(true, 'edit', data)} className='action'><MdEdit /></div>
            <div onClick={() => handle(true, 'delete', data)} className='action'><MdDelete /></div>
        </Container>
    )
}

const Container = styled.div`
    display:flex;
    width:100%;
    align-items:center;
    justify-content:center;
    gap:8px;
    .action{
        cursor:pointer;
        svg{
            transition:all 0.2s ease;
            color:${props => props.theme.lightTextColor};
            font-size:16px;
        }
        &:hover{
            svg{
                transform:scale(1.4);
                color:${props => props.theme.mainColor};
            }
        }
    }
`

export const FTdataAction = ({ data, handle }) => {
    return(
        <Container>
           <div onClick={() => handle(true, 'edit', data)} className='action'><FaEye /></div>
        </Container>
    )
}