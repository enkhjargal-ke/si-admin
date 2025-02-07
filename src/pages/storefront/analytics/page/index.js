import { useQuery } from '@tanstack/react-query'
import { Table } from 'components/custom'
import Header from 'components/layouts/Header'
import React from 'react'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'
import { WrapperBox } from 'utils/elements/Styles'
import { useDateForDashboard } from 'utils/hooks/useZustand'
import request from 'utils/request'
import { getDefault } from '../../dashboard'
import DahsboardHeader from '../../dashboard/DahsboardHeader'
import DashboardStats from '../../dashboard/DashboardStats'

const index = (props) => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()

   const { data, isFetching } = useQuery({
      enabled: !!dates.start && !!dates.end,
      queryKey: ['page', [storeid, dates.start, dates.end]],
      queryFn: () =>
         request({
            url: `analytic/page`,
            method: 'post',
            successAlert: false,
            mainUrl: window.urls.collector,
            body: {
               start: dates.start,
               end: dates.end,
            },
         }),
      onError: () => {
         setDates(getDefault())
      },
   })
   return (
      <Container>
         <Header title={props.name} />
         <WrapperBox padding="16px 25px" className="wrapper_v2">
            <DashboardStats />
            <DahsboardHeader />
         </WrapperBox>
         <WrapperBox padding="0px" className="wrapper">
            <Table isScroll loading={isFetching} columns={columnDef} data={data?.visits_page ?? []} hideAction />
         </WrapperBox>
      </Container>
   )
}
const columnDef = [
   {
      header: 'Хуудасны зам',
      accessorKey: 'key',
      enableSorting: true,
   },
   {
      header: 'Хуудас үзэлт',
      accessorKey: 'doc_count',
      enableSorting: true,
      cell: ({ getValue }) => CommaPrice(getValue()),
   },
   {
      header: 'Зочлолт',
      accessorKey: 'unique_visits',
      enableSorting: true,
      cell: ({ getValue }) => CommaPrice(getValue()),
   },
   {
      header: 'Оролтын хувь',
      accessorKey: 'entry',
      enableSorting: false,
      cell: ({ getValue }) => (
         <>
            <span className="per">{getValue()?.percentage}%</span> {CommaPrice(getValue()?.count)}
         </>
      ),
   },
   {
      header: 'Гаралтын хувь',
      accessorKey: 'exit',
      enableSorting: false,
      size: 180,
      cell: ({ getValue }) => (
         <>
            <span className="per">{getValue()?.percentage}%</span> {CommaPrice(getValue()?.count)}
         </>
      ),
   },
   {
      header: 'Зочлолтын дундаж цаг',
      accessorKey: 'avg_visit_time',
      enableSorting: true,
   },
]

export default index
const Container = styled.div`
   padding-bottom: 30px;
   .wrapper_v2 {
      position: sticky;
      top: 0;
      left: 0;
      z-index: 3;
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 30px;
   }
   .wrapper {
      .per {
         color: #999999;
      }
   }
`
