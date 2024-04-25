import React, { useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import EmptyState from 'components/EmptyState'
import { useNavigate } from 'react-router-dom'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { qKey } from 'utils/config/queryKeys'
import Header from 'components/layouts/Header'
import { CommaPrice } from 'utils/CellRenders'
import { FaEye } from 'react-icons/fa'
import { Button, Table, TagActive, SelectInput, DatePicker, Label } from 'components/custom'
// import { DebouncedInput } from 'components/custom/Table';
import { StyledPrice } from '../products'
import styled from 'styled-components'
import { LuListFilter } from 'react-icons/lu'
import { DialogHeader } from 'components/custom/Dialog'
import { AiOutlineClose } from 'react-icons/ai'
import { RiFileExcel2Line } from 'react-icons/ri'
// import fs from "fs"

const defaultpag = { pageSize: 8, pageIndex: 0 }

const OrderIndex = (props) => {
   const [download, setDownload] = useState(false)
   const [pagination, setPagination] = useState(defaultpag)
   const navigate = useNavigate()
   const selectRef = useRef()
   const [search, setSearch, removeParam] = useCustomSearchParams({})
   const [filterShow, setFilterShow] = useState(false)

   const { data: StatusData = [], isLoading: statusLoading } = useQuery({
      queryKey: [qKey.orderstatus],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   })

   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.order, { ...search, ...pagination }],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order',
            fullResponse: true,
            // searchParams: {},
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, sort: 'dt_updated_at:desc', ...search },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
         }
      },
   })

   const { isFetching: excelLoading } = useQuery({
      enabled: download,
      queryKey: [`${qKey.order}/excel`],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order/export',
            fullResponse: true,
            responseType: 'blob',
            searchParams: { sort: 'dt_updated_at:desc', ...search },
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', 'Захиалга.xlsx')
         link.click()
         setDownload(false)
      },
   })

   const tableAction = (_, __, rowData) => {
      navigate(rowData.id)
   }

   return (
      <StyledOrder active={filterShow ? `true` : ``}>
         <div className="right">
            <Header headerAsset={props?.headerAsset} title={props.name} />
            {Object.keys(search)?.length === 0 && data?.data?.length === 0 && !isLoading && !statusLoading ? (
               <EmptyState title="Захиалга байхгүй байна" />
            ) : (
               <Table
                  isScroll
                  action={tableAction}
                  additionalBtn={(rowdata) => {
                     return (
                        <div onClick={() => tableAction(true, 'to_web', rowdata?.data)} className="action">
                           <FaEye />
                        </div>
                     )
                  }}
                  hideAction
                  headAction={
                     <StyledHeadButtons>
                        <Button
                           disabled={!!data && data.data?.length === 0}
                           loading={excelLoading}
                           onClick={() => setDownload(true)}
                           sizes="sm"
                           variant="secondary"
                           fullradius
                           icon={<RiFileExcel2Line />}
                        >
                           Татах
                        </Button>
                        <Button onClick={() => setFilterShow((prev) => !prev)} sizes="sm" variant="secondary" fullradius icon={<LuListFilter />}>
                           Шүүх
                           {Object.keys(search)?.length === 0 ? null : <StyledCount className="count">{Object.keys(search)?.length}</StyledCount>}
                        </Button>
                     </StyledHeadButtons>
                  }
                  loading={isLoading || statusLoading}
                  columns={[
                     {
                        header: 'Төлөв',
                        accessorKey: 'status',
                        cell: ({ getValue }) => {
                           return <TagActive>{StatusData.find((item) => item.status_key === getValue())?.status_name ?? 'Алдаатай!'}</TagActive>
                        },
                     },
                     ...columnDef,
                  ]}
                  data={data?.data ?? []}
                  manualPagination
                  pagination={pagination}
                  setPagination={setPagination}
               />
            )}
         </div>
         <StyledFilter active={filterShow ? `true` : ``}>
            <DialogHeader>
               <div className="dialog_title">Захиалга шүүх</div>
               <button onClick={() => setFilterShow(false)} className="IconButton">
                  <AiOutlineClose />
               </button>
            </DialogHeader>
            <div className="filter_body">
               <SelectInput
                  // isSearchable={false}
                  value={search.status ?? false}
                  onChange={(value) => (value === null ? removeParam('status') : setSearch({ ...search, ['status']: value }))}
                  options={StatusData}
                  selectValue="status_key"
                  // isClearable={false}
                  selectLabel="status_name"
                  label="Төлөв"
                  ref={selectRef}
               />

               <div className="date_filter">
                  <Label label="Захиалга үүсгэсэн огноогоор шүүх" />
                  <div className="date_inputs">
                     <DatePicker
                        value={search?.[`dt_created_at:btwn[0]`]}
                        onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[0]') : setSearch({ ...search, ['dt_created_at:btwn[0]']: value }))}
                        label="Эхлэх огноо"
                     />
                     <DatePicker
                        value={search?.[`dt_created_at:btwn[1]`]}
                        onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[1]') : setSearch({ ...search, ['dt_created_at:btwn[1]']: value }))}
                        label="Дуусах огноо"
                     />
                  </div>
               </div>

               {/* <DebouncedInput
                     value={search.user_phone}
                     onChange={(value) => setSearch((prev) => ({ ...prev, ['user_phone:contains']: value }))}
                     label="Утасны дугаараар"
                     type="number"
                     placeholder="99801406"
                     width={"100%"}
                     sizes="md"
                     radiusfull={false}
                  /> */}
            </div>
            <div className={`footer ${Object.keys(search)?.length > 0 ? `footer_active` : ``}`}>
               <Button
                  disabled={Object.keys(search)?.length === 0}
                  onClick={() => (selectRef.current.clearValue(), setSearch({}), setTimeout(() => setFilterShow(false), 500))}
                  variant="default"
                  fullradius
                  sizes="sm"
               >
                  Цэвэрлэх
               </Button>
               {Object.keys(search)?.length} - шүүлт хийгдсэн
            </div>
         </StyledFilter>
      </StyledOrder>
   )
}

export default OrderIndex

const StyledHeadButtons = styled.div`
   display: flex;
   gap: 18px;
`

const StyledCount = styled.div`
   color: ${(props) => props.theme.dangerColor};
   font-weight: ${(props) => props.theme.fontSemiBold};
`
const StyledOrder = styled.div`
   display: grid;
   grid-template-columns: 1fr ${({ active }) => (active ? `440px` : `0px`)};
   transition: all 250ms ease;
   .right {
      transition: all 250ms ease;
   }
`

const StyledFilter = styled.div`
   width: 440px;
   height: 100dvh;
   // overflow: hidden;
   position: sticky;
   z-index: 3;
   top: 0;
   right: 0;
   background-color: ${(props) => props.theme.boxBackground};
   transform: translateX(${({ active }) => (active ? `0px` : `calc(56px + 440px)`)});
   transition: all 250ms ease-out;
   box-shadow: 0 3px 24px 0 rgba(22, 45, 61, 0.18), 0 8px 8px 0 rgba(22, 45, 61, 0.12);
   .filter_body {
      height: calc(100dvh - 47px - 47px);
      overflow-y: auto;
      padding: 25px;
      .date_filter {
         padding: 12px 0px;
         .label {
            border-bottom: 1px solid ${(props) => props.theme.borderColor};
            padding-bottom: 12px;
            margin-bottom: 20px;
         }
         .date_inputs {
            .label {
               border-bottom: none;
               padding-bottom: 0px;
               margin-bottom: 8px;
            }
            display: flex;
            gap: 20px;
         }
      }
   }
   .footer {
      height: 47px;
      padding: 0px 25px;
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: ${(props) => props.theme.fontSemiBold};
      color: ${(props) => props.theme.lightTextColor};
      user-select: none;
   }
   .footer_active {
      color: ${(props) => props.theme.textColor};
   }
`

const columnDef = [
   {
      header: 'Код',
      accessorKey: 'order_number',
   },
   {
      header: 'Огноо',
      accessorKey: 'dt_created_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Төлөх дүн',
      accessorKey: 'pmnt_items_total',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue())}
            </StyledPrice>
         )
      },
   },
   {
      header: 'Хэнээс',
      accessorKey: 'user_name',
   },
   {
      header: 'Холбогдох',
      accessorKey: 'user_phone',
   },
]
