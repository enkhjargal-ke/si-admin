import React, { useState } from 'react'
import Modal from "components/library/Modal"
import { useParams } from "react-router-dom"
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import TableComponent from 'components/Table'
import HandleUsers from './handleUsers'

const initalModal = { isOpen: false, type: 'add', data: {} }

const Users = () => {
    const { storeid } = useParams()
    const { isLoading, data = [] } = useQuery({ queryKey:['user'], queryFn: ()=> request({ mainUrl:window.urls.auth, url:`user`, headerBody: { "web-id": storeid } }) })
    const [modalOpen, setModalOpen] = useState(initalModal);
    
    const handle = (isOpen, type, data) =>{
        setModalOpen({ isOpen:isOpen, type: type??'add', data:data??{} })
    }

    return (
        <Container>
            <HeadTitle><div className='text'>Хэрэглэгчид</div></HeadTitle>
            <TableComponent 
                isLoading={isLoading}
                handle={handle}
                data={data}
                TableData={Items}
            />
            <Modal
                title="Шинэ хэрэглэгч үүсгэх"
                open={modalOpen.isOpen}
                footer={null}
                onCancel={() => setModalOpen({ isOpen: false })}
            >
                <HandleUsers selected={modalOpen} modalOpen={modalOpen} handle={handle} />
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
            title: 'Нэр',
            dataIndex: 'firstName',
            key: 'firstName',
        },
        {
            title: 'И-мэйл хаяг',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Утасны дугаар',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
        },
        {
            title: 'Хэрэглэгчийн төрөл',
            dataIndex: 'role',
            key: 'role',
        },
    ]
}

    