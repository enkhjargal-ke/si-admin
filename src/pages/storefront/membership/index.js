import React from 'react'
import Header from 'components/layouts/Header'
import { useNavigate } from 'react-router-dom'
import request from 'utils/request'
import { useQuery } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import styled from 'styled-components'
import { Table, ImageHolder } from 'components/custom'

export const useMembership = ({ disabled = false }) => {
   return useQuery({ enabled: !disabled, queryKey: [qKey.membership], queryFn: () => request({ mainUrl: window.urls.userservice, url: `${qKey.membership}/list` }) })
}

const Membership = (props) => {
   const navigate = useNavigate()
   const { isLoading, data = [] } = useMembership({ disabled:false })

   const handle = (_, type, data) => {
      if (type === 'add') return navigate('create')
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
      size: 50,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               <img src={getValue() ? getValue() : ImageHolder} alt="img" />
            </StyledImage>
         )
      },
   },
]

const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: 50px;
      width: 40px;
      height: 40px;
      overflow: hidden;
      object-fit: cover;
   }
`
