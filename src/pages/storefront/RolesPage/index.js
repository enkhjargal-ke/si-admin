import React, { useState } from 'react'
import Modal from "components/library/Modal"
// import { useParams } from "react-router-dom"
// import request from 'miscs/request';
// import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import TableComponent from 'components/Table'
import RolesHandle from './handleRole'

const initalModal = { isOpen: false, type: 'add', data: {} }

const RolesPage = () => {
    const [modalOpen, setModalOpen] = useState(initalModal);
    
    const handle = () =>{
        setModalOpen({ isOpen:true, type: 'add' })
    }

    // console.log(data)

    return (
        <Container>
            <HeadTitle><div className='text'>Хэрэглэгчид</div></HeadTitle>
            <TableComponent isLoading={false} handle={handle}
                data={[]}
                TableData={Items}
            />
            <Modal
                title="Шинэ хэрэглэгч үүсгэх"
                open={modalOpen.isOpen}
                footer={null}
                onCancel={() => setModalOpen({ isOpen: false })}
            >
                <RolesHandle />
            </Modal>
        </Container>
    )
}

export default RolesPage

const Container = styled.div`

`

const Items = {
    columns: [
        {
          title: 'Хэрэглэгчийн эрх',
          dataIndex: 'name',
          key: 'name',
        },
        {
          title: 'Тайлбар',
          dataIndex: 'description',
          key: 'description',
        },
        {
          title: 'Хэрэглэгчид',
          dataIndex: 'permission_ids',
          key: 'permission_ids',
        },
    ]
}

    