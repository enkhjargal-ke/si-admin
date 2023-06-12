import styled from 'styled-components'
import { HeadTitle } from 'miscs/elements/Styles'
import TableComponent from 'components/Table'
import HandleUsers from './handleUsers'
import React from 'react'

const Users = () => {
    
    const handle = () =>{

    }

    return (
        <Container>
            <HeadTitle><div className='text'>Хэрэглэгчид</div></HeadTitle>
            <TableComponent isLoading={false} handle={handle}
                data={[]}
                TableData={Items}
            />
            {/* <Modal
                title="Шинэ сайт нээх"
                open={modalOpen.isOpen}
                footer={null}
                onCancel={() => setModalOpen({ isOpen: false })}
            >
                {Items[current].actionComp({ selected: modalOpen, parentData: data, handle: handle })}
            </Modal> */}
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

    