import React from 'react'
import Header from 'components/layouts/Header'
import { useNavigate } from 'react-router-dom'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Table } from 'components/custom'

export const useSegment = ({ disabled }) => {
   return useQuery({ enabled: !disabled, queryKey: [qKey.segment], queryFn: () => request({ mainUrl: window.urls.userservice, url: `segment/list`, method: 'post' }) })
}

const SegmentHome = (props) => {
   const navigate = useNavigate()
   const { isLoading, data = [] } = useSegment({ disabled: false })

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

export default SegmentHome

const columnDef = [
   {
      header: 'Сегментийн нэр',
      accessorKey: 'title',
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
   },
]
