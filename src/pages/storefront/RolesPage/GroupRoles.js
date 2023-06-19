import React, { useEffect } from 'react'
import GroupBy from 'miscs/GroupBy'
import { IoMdArrowDropdown } from "react-icons/io"
import styled from 'styled-components'

const GroupRoles = ({ data = [] }) => {

  return (
    <Container>
        <div className='menu_item'>
          <div className='text_sector'>
            <div className='title'>its title</div>
            <div className='description'>description</div>
          </div>
          <div className='right_icon'> <IoMdArrowDropdown /></div>
        </div>
    </Container>
  )
}

export default GroupRoles

const Container = styled.div`
  background-color:${props=>props.theme.boxBackground};
  width:100%;

`