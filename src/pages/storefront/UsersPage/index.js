import React, { useState } from 'react'
import Modal from "components/library/Modal"
import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import TableComponent from 'components/Table'
import HandleUsers from './handleUsers'

const initalModal = { isOpen: false, type: 'add', data: {} }

const Users = () => {
    const [modalOpen, setModalOpen] = useState(initalModal);
    
    const handle = () =>{
        setModalOpen({ isOpen:true, type: 'add' })
    }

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
                <HandleUsers />
            </Modal>
        </Container>
    )
}

export default Users

const Container = styled.div`

`

const Items = {
    columns: [
        {
            title: 'Төрөл',
            dataIndex: 'type',
            key: 'type',
        },
        {
            title: 'Холбоос (url)',
            dataIndex: 'url',
            key: 'url',
        },
    ]
}

    