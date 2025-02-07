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
import { CardTitle, getDefault } from '../../dashboard'
import DahsboardHeader from '../../dashboard/DahsboardHeader'
import DashboardStats from '../../dashboard/DashboardStats'
import Country from '../../dashboard/Country'
import RenderData from 'pages/storefront/dashboard/RenderData'
import ReactCountryFlag from 'react-country-flag'

const index = (props) => {
   const { storeid } = useParams()
   const { dates, setDates } = useDateForDashboard()

   const { data, isFetching } = useQuery({
      retry: false,
      enabled: !!dates.start && !!dates.end,
      queryKey: ['city', [storeid, dates.start, dates.end]],
      queryFn: () =>
         request({
            url: `analytic/city`,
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
   const { data: countries } = useQuery({
      retry: false,
      enabled: !!dates.start && !!dates.end,
      queryKey: ['country', [storeid, dates.start, dates.end]],
      queryFn: () =>
         request({
            url: `analytic/dashboard`,
            method: 'post',
            successAlert: false,
            mainUrl: window.urls.collector,
            body: {
               start: dates.start,
               end: dates.end,
               agg_type: 'country',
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
            <div className="section_row">
               <Country data={countries?.result} />
               <WrapperBox padding="0" className="wrapbox2">
                  <CardTitle>Улс орон</CardTitle>
                  <RenderData
                     name="country"
                     data={countries?.result?.map((item) => ({
                        ...item,
                        icon: (
                           <ReactCountryFlag
                              countryCode={item.code}
                              svg
                              style={{
                                 width: '20px',
                                 height: '13px',
                              }}
                           />
                        ),
                        count: item?.uniq?.value,
                     }))}
                  />
               </WrapperBox>
            </div>
            <Table isScroll loading={isFetching} columns={columnDef} data={data?.result ?? []} hideAction />
         </WrapperBox>
      </Container>
   )
}
const columnDef = [
   {
      header: 'Хот',
      accessorKey: 'city',
      enableSorting: true,
   },
   {
      header: 'Улс',
      accessorKey: 'country_code',
      enableSorting: true,
   },
   {
      header: 'Хувь',
      accessorKey: 'percentage',
      enableSorting: false,
      cell: ({ getValue }) => `${getValue()}%`,
   },
   {
      header: 'Зочлолт',
      accessorKey: 'uniq',
      enableSorting: true,
      cell: ({ getValue }) => CommaPrice(getValue()),
   },
   {
      header: 'Хуудас үзэлт',
      accessorKey: 'doc_count',
      enableSorting: true,
      cell: ({ getValue }) => CommaPrice(getValue()),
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
      .section_row {
         display: grid;
         grid-template-columns: 2fr 1fr;
      }
   }
   .footer_parent {
      padding: 10px 24px;
   }
`
