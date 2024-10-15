import { useMutation, useQuery } from '@tanstack/react-query'
import { Button, DatePicker, Dialog, Table, TagActive } from 'components/custom'
import Header from 'components/layouts/Header'
import React, { useState } from 'react'
import { qKey } from 'utils/config/queryKeys'
import request from 'utils/request'
import Action, { statusTranslate } from './Action'
import { permissionKey } from 'components/PermissionWrapper'
import moment from 'moment'
// import { CommaPrice } from 'utils/CellRenders'
import styled from 'styled-components'
import { LuListFilter } from 'react-icons/lu'
import FilterComponent from './components/FilterComponent'
import { IoMdCloseCircle } from 'react-icons/io'
import { SlPencil } from 'react-icons/sl'
import { GoTrash } from 'react-icons/go'
import messageAlert from 'utils/MessageAlert'
import DeleteContent from 'components/DeleteContent'
import ActionStatus from './components/ActionStatus'
import { BsArrowRight } from 'react-icons/bs'
import { PiEyeLight } from 'react-icons/pi'
import Order from '../orderCalendar/components/Order'

// const defaultpag = { pageSize: 10, pageIndex: 0 }
const initialSort = { id: 'created_at', desc: true }
const now = moment()

const index = (props) => {
   // const [pagination, setPagination] = useState(defaultpag)
   const [select, setSelect] = useState({ isOpen: false, type: 'add', data: {} })
   const [selectStatus, setSelectStatus] = useState({ isOpen: false, id: '' })
   const [filters, setFilters] = useState({})
   const [sort, setSort] = useState([initialSort])
   const [range, setRange] = useState({
      start: now.startOf('month').format('YYYY-MM-DD'),
      end: now.endOf('month').format('YYYY-MM-DD'),
   })
   const [data, setData] = useState([])
   const [isOpen, setIsOpen] = useState(false)
   const { isLoading, refetch } = useQuery({
      queryKey: [`${qKey.reservation}-item`, range, filters, sort],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}-item`,
            method: 'get',
            searchParams: {
               // page: pagination?.pageIndex + 1,
               // size: pagination.pageSize,
               ...filters,
               ...range,
               ...convertSort(sort),
            },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setData(resdata?.data?.map((item) => ({ ...item, rowAction })) ?? [])
         }
      },
   })

   const { mutate, isLoading: updateLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: 'delete',
            url: `${qKey.reservation}/${body.id}`,
         }),
      onSuccess: () => {
         setSelect({ isOpen: false, id: '', type: '' })
         messageAlert('Хүсэлт амжилттай')
         refetch()
         // if (pagination.pageIndex > 0) {
         //    setPagination(defaultpag)
         //    return
         // }
      },
   })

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
               {filterAsset[item]?.find((element) => element.value === filters[item])?.label}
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

   const rowAction = (name, condition, id) => {
      if (name === 'action') {
         setSelect({ isOpen: true, type: condition, id })
      } else if (name === 'status') {
         setSelectStatus({ isOpen: true, id })
      }
   }

   return (
      <>
         <Header protectedKey={permissionKey.reservation_create} headerAsset={props?.headerAsset} title={props.name} onClick={() => setSelect({ isOpen: true, type: 'add' })} btntext="Захиалга үүсгэх" />
         <Table
            isScroll
            loading={isLoading}
            columns={columnDef}
            headAction={
               <StyledFilter>
                  {renderFilters()}
                  {Object.keys(filters)?.length > 2 && (
                     <div onClick={() => setFilters({})} className="filtered_button v2">
                        <IoMdCloseCircle /> Цэвэрлэх
                     </div>
                  )}

                  <DateFilterInp>
                     <DatePicker
                        onlyInp={true}
                        radiusfull
                        sizes="sm"
                        value={range?.start}
                        name="start"
                        onChange={(_, value) => setRange({ ...range, start: moment(value).format('YYYY-MM-DD') })}
                        width={`100px`}
                        hideClose
                     />
                     <BsArrowRight className="arrow" />
                     <DatePicker
                        onlyInp={true}
                        sizes="sm"
                        radiusfull
                        value={range?.end}
                        onChange={(_, value) => setRange({ ...range, end: moment(value).format('YYYY-MM-DD') })}
                        width={`100px`}
                        hideClose
                     />
                  </DateFilterInp>

                  <Button sizes="sm" variant="default" fullradius onClick={() => setIsOpen(true)} className="action" icon={<LuListFilter />}>
                     Шүүх
                  </Button>
               </StyledFilter>
            }
            data={data}
            manualSorting
            sort={sort}
            setSort={setSort}
            hideAction
         />

         <Dialog
            title={`Захиалга ${select?.type === 'add' ? 'үүсгэх' : select?.type === 'edit' ? 'засах' : select?.type === 'show' ? 'дэлгэрэнгүй' : 'цуцлах'}`}
            width={select?.type === 'add' || select?.type === 'edit' ? 800 : 600}
            open={select.isOpen}
            onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}
         >
            {(select?.type === 'add' || select?.type === 'edit') && <Action select={select} setSelect={setSelect} refetch={refetch} />}
            {select?.type === 'show' && <Order selected={select} />}
            {select?.type === 'delete' && (
               <DeleteContent
                  protectedKey={permissionKey.reservation_delete}
                  handle={() => mutate({ id: select?.id })}
                  modal={(e) => setSelect({ id: '', isOpen: e })}
                  isLoading={updateLoading}
                  useMutation
               />
            )}
         </Dialog>
         <Dialog drawer title="Захиалга шүүх" open={isOpen} onCancel={(e) => setIsOpen(e)} hideOverlay drawerplace="left">
            <FilterComponent filters={filters} setFilters={setFilters} roomTypeData={filterAsset['room_type_id']} />
         </Dialog>
         <Dialog title={`Төлөв өөрчлөх`} width={800} open={selectStatus.isOpen} onCancel={(e) => setSelectStatus((prev) => ({ ...prev, isOpen: e }))}>
            <ActionStatus select={selectStatus} setSelect={setSelectStatus} refetch={refetch} />
         </Dialog>
      </>
   )
}

export default index

const columnDef = [
   {
      header: 'Хэрэглэгчийн нэр',
      accessorKey: 'reservation_id.user_name',
      enableSorting: false,
      size: 180,
   },
   {
      header: 'Check In',
      accessorKey: 'checkin_date',
      enableHiding: false,
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },
   {
      header: 'Check Out',
      accessorKey: 'checkout_date',
      enableHiding: false,
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },
   {
      header: 'Өрөөний дугаар',
      accessorKey: 'room_number',
      enableHiding: false,
   },
   {
      header: 'Төлөв',
      accessorKey: 'reservation_id.status',
      enableSorting: false,
      cell: ({ row, getValue }) => (
         <StatusWrapper>
            <TagActive isActive={getValue() === 'success' ? true : false}>{statusTranslate[getValue()] ?? getValue()}</TagActive>
            {getValue() !== 'canceled' && (
               <Actionstyle className="table_actions">
                  <div onClick={() => row.original?.rowAction('status', 'edit', row?.original?.reservation_id?.id)} className="action">
                     <SlPencil />
                  </div>
               </Actionstyle>
            )}
         </StatusWrapper>
      ),
   },
   {
      header: 'Утасны дугаар',
      accessorKey: 'reservation_id.user_phone',
      enableHiding: false,
   },
   {
      header: 'Төлбөрийн төлөв',
      accessorKey: 'reservation_id.is_paid',
      enableSorting: false,
      cell: ({ row }) => (
         <TagActive isActive={row?.original?.reservation_id?.is_paid ? true : false}>{row?.original?.reservation_id?.is_paid ? 'Төлбөр төлөгдсөн' : 'Хүлээгдэж буй'}</TagActive>
      ),
   },
   {
      header: 'Суваг',
      accessorKey: 'reservation_id.channel',
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (row?.original?.reservation_id?.channel === null ? 'admin' : row?.original?.reservation_id?.channel),
   },
   {
      header: 'Үүсгэсэн огноо',
      accessorKey: 'created_at',
      cell: ({ getValue }) => moment(getValue()).format('YYYY-MM-DD / HH:mm'),
   },
   {
      header: 'Захиалгын дугаар',
      accessorKey: 'order_number',
      enableHiding: false,
   },

   // {
   //    header: 'Захиалгын дүн',
   //    accessorKey: 'pmnt_full_amount',
   //    cell: ({ getValue }) => `₮${CommaPrice(getValue())}`,
   // },

   {
      header: '',
      accessorKey: 'action',
      size: 150,
      enableSorting: false,
      cell: ({ row }) => {
         return (
            row.original?.status !== 'canceled' && (
               <Actionstyle className="table_actions">
                  <div className="action" onClick={() => row.original?.rowAction('action', 'show', row?.original?.reservation_id?.id)}>
                     <PiEyeLight />
                  </div>
                  <div className="action" onClick={() => row.original?.rowAction('action', 'edit', row?.original?.reservation_id?.id)}>
                     <SlPencil />
                  </div>
                  <div className="action" onClick={() => row.original?.rowAction('action', 'delete', row?.original?.reservation_id?.id)}>
                     <GoTrash />
                  </div>
               </Actionstyle>
            )
         )
      },
   },
]

const StatusWrapper = styled.div`
   display: flex;
   gap: 12px;
`
const Actionstyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
   opacity: 0;
   .action {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.boxBackground};
      cursor: pointer;
      display: grid;
      place-items: center;
      svg {
         transition: all 0.2s ease;
         // color: ${(props) => props.theme.lightTextColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 16px;
      }
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         svg {
            transform: scale(1.1);
            color: #fff;
         }
      }
   }
`
const StyledFilter = styled.div`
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
const DateFilterInp = styled.div`
   display: flex;
   align-items: center;
   gap: 8px;
   .custom_inp {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 2px;
      .label {
         margin-bottom: 0;
      }
   }
   .label {
      border-bottom: none;
      padding-bottom: 0px;
      margin-bottom: 8px;
   }
   .arrow {
      font-size: 36px;
      color: ${(props) => props.theme.mainColor};
   }
`
