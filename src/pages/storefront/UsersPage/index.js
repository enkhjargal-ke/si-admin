import React, { useState } from 'react'
import Modal from "components/library/Modal"
import { useParams } from "react-router-dom"
import Header from 'components/layouts/Header'
import { Tag } from "antd"
import request from 'miscs/request';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components'
import TableComponent from 'components/Table'
import HandleUsers from './handleUsers'

const initalModal = { isOpen: false, type: 'add', data: {} }

const Users = () => {
    const { storeid } = useParams()
    const { isLoading, data = [] } = useQuery({ queryKey: ['user'], queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, headerBody: { "web-id": storeid } }) })
    const [selectData, setSelectData] = useState(initalModal);

    const handle = (isOpen, type, data) => {
        setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
    }

    return (
        <Container>
            <Header title="Хэрэглэгчид" onClick={() => handle(true, 'add', {})} />
            <TableComponent
                isLoading={isLoading}
                handle={handle}
                data={data}
                TableData={Items}
            />
            <Modal
                title="Шинэ хэрэглэгч үүсгэх"
                open={selectData.isOpen}
                footer={null}
                onCancel={() => setSelectData({ isOpen: false })}
            >
                <HandleUsers storeid={storeid} selected={selectData} handle={handle} />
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
            dataIndex: 'roles',
            key: 'roles',
            render: (roles) => (
                <span>
                    {roles.map((item, ind) => {
                        let color = item.name !== "web-owner" ? 'geekblue' : 'green';
                        return (
                            <Tag color={color} key={ind}>
                                {item.name.toUpperCase()}
                            </Tag>
                        );
                    })}
                </span>
            ),
        },
    ]
}

