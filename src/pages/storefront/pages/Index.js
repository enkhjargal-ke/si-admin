import React, { useState } from 'react'
import styled from 'styled-components';
import { HeadTitle } from 'miscs/elements/Styles';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';
import TableComponent from 'components/library/Table';
import ModalComp from 'components/library/Modal';
import PagesList from './PagesList';

const initalModal = { isOpen: false, type: 'add', data: {} }

const Index = () => {
  const [selectData, setSelectData] = useState(initalModal);
  const { storeid } = useParams()
  const { isLoading, data = [] } = useQuery({ queryKey: ['web'], queryFn: () => request({ url: `page`, headerBody: { "web-id": storeid } }) })

  const handle = (isOpen, type, data) => {
    setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
  }

  console.log(data, "what");
  return (
    <Container>
      <HeadTitle><div className='text'>Хуудас удирдах</div></HeadTitle>
      <TableComponent
        isLoading={isLoading}
        data={data}
        TableData={Items}
        handle={handle}
      />
      <ModalComp
        title="Шинэ хуудас үүсгэх"
        open={selectData.isOpen}
        footer={null}
        onCancel={() => setSelectData({ isOpen: false })}
      >
        <PagesList handle={handle} selected={selectData} storeid={storeid} />
      </ModalComp>
    </Container>
  )
}

export default Index

const Container = styled.div`
  
`

const Items = {
  columns: [
    {
      title: 'Хуудасны нэр',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Холбоос (slug)',
      dataIndex: 'slug',
      key: 'slug',
    },
  ]
}