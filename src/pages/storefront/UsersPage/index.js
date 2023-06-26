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
import InviteUser from './InviteUser'

const initalModal = { isOpen: false, type: 'add', data: {} }

const Users = () => {
    const { storeid } = useParams()
    const { data: rolesData } = useQuery({ queryKey: ['role'], queryFn: () => request({ mainUrl: window.urls.auth, url: `role`, headerBody: { "web-id": storeid } }) })
    const { isLoading, data = [] } = useQuery({ queryKey: ['user'], queryFn: () => request({ mainUrl: window.urls.auth, url: `user`, headerBody: { "web-id": storeid } }) })
    const [selectData, setSelectData] = useState(initalModal);
    const [inviteUser, setInviteUser] = useState(initalModal);

    const handle = (isOpen, type, data) => {
        setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
    }

    const handleInvite = (isOpen, type, data) => {
        setInviteUser({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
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
                title="Хэрэглэгч урих"
                open={inviteUser.isOpen}
                width={650}
                footer={null}
                onCancel={() => setInviteUser({ isOpen: false })}
            >
                <InviteUser rolesData={rolesData} handleInvite={handleInvite} />
            </Modal>

            <Modal
                title="Шинэ хэрэглэгч үүсгэх"
                open={selectData.isOpen}
                width={700}
                footer={null}
                onCancel={() => setSelectData({ isOpen: false })}
            >
                <HandleUsers rolesData={rolesData} selected={selectData} handle={handle} handleInvite={handleInvite} />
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

