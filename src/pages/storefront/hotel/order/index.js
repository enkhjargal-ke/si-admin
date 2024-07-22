import { useQuery } from '@tanstack/react-query'
import { Button, Dialog, Table, TagActive } from 'components/custom'
import Header from 'components/layouts/Header'
import React, { useEffect, useState } from 'react'
import { PiEyeLight } from 'react-icons/pi'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Order from '../orderCalendar/components/Order'
import Action, { statusTranslate } from './Action'
import moment from 'moment'
import { CommaPrice } from 'utils/CellRenders'
import styled from 'styled-components'
import { LuListFilter } from 'react-icons/lu'
import FilterComponent from './components/FilterComponent'
import { IoMdCloseCircle } from 'react-icons/io'

const defaultpag = { pageSize: 10, pageIndex: 0 }
const initialSort = { id: 'created_at', desc: true }
const index = (props) => {
   const [pagination, setPagination] = useState(defaultpag)
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const [filters, setFilters] = useState({})
   const [sort, setSort] = useState([initialSort])
   const [isOpen, setIsOpen] = useState(false)

   const {
      data = [],
      isLoading,
      refetch,
   } = useQuery({
      queryKey: [`${qKey.reservation}-item`, pagination?.pageSize, pagination?.pageIndex, sort, filters],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}-item`,
            method: 'get',
            fullResponse: true,
            searchParams: {
               page: pagination?.pageIndex + 1,
               size: pagination.pageSize,
               ...filters,
               ...convertSort(sort),
            },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination((prev) => ({ ...prev, total: resdata.meta?.itemCount }))
         }
      },
   })

   useEffect(() => {
      setPagination((prev) => ({ ...prev, pageIndex: 0 }))
   }, [filters?.checkin_date, filters?.checkout_date, filters?.room_type_id])

   const { data: roomTypeData = [] } = useQuery({
      queryKey: [`${qKey.reservationRoomType}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}?page=${1}&size=${1000}`,
         }),
   })

   const filterAsset = {
      room_type_id: roomTypeData?.map((item) => ({ value: item._id, label: item?._source?.name })) ?? [],
   }

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   const renderFilters = () => {
      return Object.keys(filters).map((item, index) => {
         return (
            <div className="filtered_button" key={index}>
               {item === 'checkin_date' || item === 'checkout_date'
                  ? moment(filters[item]).format('YYYY-MM-DD')
                  : filterAsset[item]?.find((element) => element.value === filters[item])?.label}
               <IoMdCloseCircle
                  onClick={() => {
                     delete filters[item]
                     setFilters({ ...filters }) // Update the filters state
                  }}
                  className="custom_icon"
               />
            </div>
         )
      })
   }

   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => setSelect({ isOpen: true, type: 'add' })} btntext="Захиалга үүсгэх" />
         <Table
            isScroll
            loading={isLoading}
            columns={columnDef}
            headAction={
               <StyledAction>
                  {renderFilters()}

                  {Object.keys(filters)?.length > 2 && (
                     <div onClick={() => setFilters({})} className="filtered_button v2">
                        <IoMdCloseCircle /> Цэвэрлэх
                     </div>
                  )}

                  <Button sizes="sm" variant="default" fullradius onClick={() => setIsOpen(true)} className="action" icon={<LuListFilter />}>
                     Шүүх
                  </Button>
               </StyledAction>
            }
            data={data?.data}
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
            hideAction
            additionalBtn={(data) => {
               return (
                  <div onClick={() => setSelect({ isOpen: true, type: 'view', data: data?.data })} className="action">
                     <PiEyeLight />
                  </div>
               )
            }}
         />

         <Dialog title={'Захиалга'} width={select?.type === 'view' ? 200 : 800} open={select.isOpen} onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}>
            {select?.type === 'add' && <Action setSelect={setSelect} refetch={refetch} />}
            {select?.type === 'view' && <Order selected={select} />}
         </Dialog>

         <Dialog drawer title="Захиалга шүүх" open={isOpen} onCancel={(e) => setIsOpen(e)} hideOverlay drawerplace="left">
            <FilterComponent filters={filters} setFilters={setFilters} roomTypeData={filterAsset['room_type_id']} />
         </Dialog>
      </>
   )
}

export default index
const columnDef = [
   {
      header: 'Захиалгын дугаар',
      accessorKey: 'order_number',
      enableHiding: false,
   },
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'user_name',
      enableSorting: false,
      cell: ({ row }) => row.original?.reservation?.user_name,
   },
   {
      header: 'Дугаар',
      accessorKey: 'user_phone',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => row.original?.reservation?.user_phone,
   },
   {
      header: 'Төлөв',
      accessorKey: 'status',
      enableSorting: false,
      cell: ({ row }) => (
         <TagActive isActive={row.original?.reservation?.status === 'success' ? true : false}>
            {statusTranslate[row.original?.reservation?.status] ?? row.original?.reservation?.status}
         </TagActive>
      ),
   },
   {
      header: 'Захиалгын дүн',
      accessorKey: 'pmnt_total',
      cell: ({ getValue }) => `₮${CommaPrice(getValue())}`,
   },
   {
      header: 'Төлбөрийн төлөв',
      accessorKey: 'is_paid',
      enableSorting: false,
      cell: ({ row }) => <TagActive isActive={true}>{row.original?.reservation?.is_paid === null ? '-' : row.original?.reservation?.is_paid}</TagActive>,
   },
   {
      header: 'Өрөөний төрөл',
      accessorKey: 'room_type_name',
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'checkin_date',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD'),
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'checkout_date',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD'),
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'created_at',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },
]
const StyledAction = styled.div`
   display: flex;
   align-items: center;
   gap: 14px;
   .filtered_button {
      max-width: 200px;
      width: max-content;
      border-radius: 50px;
      padding: 6px 10px;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.mainColor};
      position: relative;
      display: flex;
      align-items: center;
      gap: 6px;
      .custom_icon {
         position: absolute;
         right: -6px;
         top: -40%;
         opacity: 0;
         scale: 0.5;
         transition: all 0.2s ease;
         cursor: pointer;
         font-size: 20px;
         color: red;
         &:hover {
            color: ${(props) => props.theme.dangerColor};
         }
      }
      &:hover {
         .custom_icon {
            opacity: 1;
            scale: 1;
         }
      }
   }
   .v2 {
      cursor: pointer;
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
      svg {
         font-size: 16px;
      }
   }
`
