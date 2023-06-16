import React, { useState } from 'react'
import Modal from "components/library/Modal"
import { useParams } from "react-router-dom"
import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import request from 'miscs/request'
import { Tag } from "antd"
import { useQuery } from '@tanstack/react-query'
import TableComponent from 'components/Table'
import ButtonComponent from 'components/library/Button';
import { PlusOutlined } from "@ant-design/icons"
import RolesHandle from './handleRole'

const initalModal = { isOpen: false, type: 'add', data: {} }

const RolesPage = () => {
    const [ selectData, setSelectData ] = useState(initalModal);
    const { storeid } = useParams()
    const { isLoading, data = [] } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl:window.urls.auth, url: `role`, headerBody:{"web-id": storeid} }) })
    
    const handle = (isOpen, type, data) =>{
        setSelectData({ isOpen:isOpen, type: type??'add', data:data??{} })
    }

    return (
        <Container>
            <HeadTitle>
                <div className='text'>Хэрэглэгчийн эрх удирдах</div>
                <ButtonComponent onClick={() => handle(true, 'add', {})} type="primary" icon={<PlusOutlined />}>Нэмэх</ButtonComponent>
            </HeadTitle>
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
                <RolesHandle handle={handle} selected={selectData} storeid={storeid} />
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
          dataIndex: 'permissions',
          key: 'permissions',
          render: (data) => <Tag type="circle" color='green'>{data?.length}</Tag>
        },
    ]
}

// permissions