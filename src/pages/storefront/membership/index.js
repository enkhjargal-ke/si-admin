import React from 'react'
import Header from 'components/layouts/Header'
import { useNavigate } from 'react-router-dom'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Table } from 'components/custom'

const Membership = (props) => {
   const navigate = useNavigate()
   const { isLoading, data = [] } = useQuery({ queryKey: [qKey.membership], queryFn: () => request({ mainUrl: window.urls.userservice, url: qKey.membership }) })

   const handle = (_, type, data) => {
      if (type === 'add') {
         navigate('create')
         return
      }
      navigate(data?.id)
   }

   return (
      <>
         <Header headerAsset={props?.headerAsset} onClick={() => handle(true, 'add', {})} title={props.name} />
         <Table loading={isLoading} columns={columnDef} action={handle} data={data} hideActionType="delete" />
      </>
   )
}

export default Membership

const columnDef = [
   {
      header: 'Гишүүнчлэлийн нэр',
      accessorKey: 'name',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
   {
      header: 'Зэрэглэл',
      accessorKey: 'level',
   },
   {
      header: 'Зураг',
      accessorKey: 'icon',
   }
]