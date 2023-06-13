import React, { useState } from 'react'
import Modal from "components/library/Modal"
import { useParams } from "react-router-dom"
import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import request from 'miscs/request'
import { useQuery } from '@tanstack/react-query'
import TableComponent from 'components/Table'
import RolesHandle from './handleRole'

const initalModal = { isOpen: false, type: 'add', data: {} }

const RolesPage = () => {
    const [ selectData, setSelectData ] = useState(initalModal);
    const { storeid } = useParams()
    const { isLoading, data = [] } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl:window.urls.auth, url: `role`, headerBody:{"web-id": storeid} }) })
    
    const handle = () =>{
        setSelectData({ isOpen:true, type: 'add'})
    }

    // console.log(data)
    return (
        <Container>
            <HeadTitle><div className='text'>Хэрэглэгчийн эрх удирдах</div></HeadTitle>
            <TableComponent 
                isLoading={isLoading} 
                handle={handle}
                data={data}
                TableData={Items}
            />
            <Modal
                title="Хэрэглэгч эрх"
                open={selectData.isOpen}
                footer={null}
                onCancel={() => setSelectData({ isOpen: false })}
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

    