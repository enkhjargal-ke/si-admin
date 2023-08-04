import React from "react"
import styled from "styled-components"
import { MdDelete, MdEdit } from "react-icons/md"
import { BiDuplicate } from "react-icons/bi"

export const ActionButtons = ({ data, handle, additionbtn }) =>{
    return(
        <Container>
            {additionbtn &&  <div onClick={() => handle(true, 'copy', data)} className='action'><BiDuplicate /></div>}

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
    gap:7px;
    .action{
        cursor:pointer;
        svg{
            color:${props => props.theme.lightTextColor};
            font-size:18px;
        }
        &:hover{
            svg{
                color:${props => props.theme.mainColor};
            }
        }
    }
`