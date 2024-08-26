import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import EmptyState from 'components/EmptyState'
import { useNavigate, useParams } from 'react-router-dom'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import useCustomSearchParams from 'utils/hooks/CustomSearchParams'
import { qKey } from 'utils/config/queryKeys'
import Header from 'components/layouts/Header'
import { CommaPrice } from 'utils/CellRenders'
import { FaEye } from 'react-icons/fa'
import { Button, Table, TagActive, DatePicker, Label, Tabs, Dialog, TooltipWithTrigger, Select } from 'components/custom'
import { DebouncedInput } from 'components/custom/Table'
import { StyledPrice } from '../products'
import styled from 'styled-components'
// import { LuListFilter } from 'react-icons/lu'
import { BsArrowRight } from 'react-icons/bs'
import { RiFileExcel2Line } from 'react-icons/ri'
// import { IoMdCloseCircle } from 'react-icons/io'
import { subDays, endOfDay, startOfDay } from 'date-fns'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const staticKeys = ['payment_pending', 'payment_success', 'canceled', 'out_for_delivery', 'delivered']

const initialSort = { id: 'dt_created_at', desc: true }

const OrderIndex = (props) => {
   const { storeid } = useParams()
   const [alert, setAlert] = useState(false)
   const navigate = useNavigate()
   const [sort, setSort] = useState([initialSort])
   const [isOpen, setIsOpen] = useState(false)
   const [download, setDownload] = useState(false)
   const [pagination, setPagination] = useState(defaultpag)
   const [search, setSearch, removeParam] = useCustomSearchParams({})

   const [filter, setFilter] = useState({ type: '', search: '' })

   const userId = props.user_id ? { ['user_id:contains']: props.user_id } : {}

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   function convertFilter(fdata) {
      if (fdata.type) {
         // return `${fdata.type}:contains=${fdata.search}`
         return { [`${fdata.type}:contains`]: `${fdata.search}` }
      }
      return {}
   }

   useEffect(() => {
      if (!search?.['dt_created_at:btwn[0]'] && !search?.['dt_created_at:btwn[1]'] && !search.status) {
         const currentDate = new Date()
         const pastDate = subDays(currentDate, 4)
         setSearch({
            ['dt_created_at:btwn[1]']: formatDateToCustomISO(endOfDay(currentDate))?.replace(' undefined', ''),
            ['dt_created_at:btwn[0]']: formatDateToCustomISO(startOfDay(pastDate))?.replace(' undefined', ''),
            ['status']: 'payment_success',
         })
      }
   }, [search.status])

   const { data: StatusData = [], isLoading: statusLoading } = useQuery({
      queryKey: [qKey.orderstatus],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   })

   const { data = [], isLoading } = useQuery({
      queryKey: [qKey.order, { ...search, ...pagination, ...sort, ...userId, search: filter.search }],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order',
            fullResponse: true,
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, ...search, ...convertSort(sort), ...convertFilter(filter), ...userId },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
         }
      },
   })

   const { isFetching: excelLoading } = useQuery({
      enabled: download,
      queryKey: [`${qKey.order}/excel`, { ...search, ...pagination, ...sort }],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order/export',
            fullResponse: true,
            responseType: 'blob',
            searchParams: { ...search, ...convertSort(sort), ...userId },
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', 'Захиалга.xlsx')
         link.click()
         setDownload(false)
         setAlert(false)
      },
   })

   const tableAction = (_, __, rowData) => {
      navigate(`/webspaces/${storeid}/order/${rowData.id}`)
   }

   // const FilteredComp = () => {
   //    return (
   //       <>
   //          {search[`dt_created_at:btwn[0]`] && (
   //             <FilterButtons>
   //                Эхлэх: {search[`dt_created_at:btwn[0]`]?.slice(0, 10)}
   //                <IoMdCloseCircle
   //                   onClick={() => {
   //                      removeParam('dt_created_at:btwn[0]')
   //                   }}
   //                   className="custom_icon"
   //                />
   //             </FilterButtons>
   //          )}
   //          {search[`dt_created_at:btwn[1]`] && search[`dt_created_at:btwn[0]`] && <BsArrowRight className="arrow" />}
   //          {search[`dt_created_at:btwn[1]`] && (
   //             <FilterButtons>
   //                Дуусах:{search[`dt_created_at:btwn[1]`]?.slice(0, 10)}
   //                <IoMdCloseCircle
   //                   onClick={() => {
   //                      removeParam('dt_created_at:btwn[1]')
   //                   }}
   //                   className="custom_icon"
   //                />
   //             </FilterButtons>
   //          )}
   //       </>
   //    )
   // }

   const FilteredComp2Date = ({ fromEXCEL }) => {
      return (
         <DateFilterInp>
            <DatePicker
               onlyInp={!fromEXCEL}
               radiusfull
               sizes="sm"
               value={search?.[`dt_created_at:btwn[0]`]}
               onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[0]') : setSearch({ ...search, ['dt_created_at:btwn[0]']: value }))}
               // label="Эхлэх огноо:"
               typeOFDate="startOf"
               // className={fromEXCEL ? `` : 'custom_inp'}
               width={fromEXCEL ? `180px` : '150px'}
            />
            <BsArrowRight className="arrow" />
            <DatePicker
               onlyInp={!fromEXCEL}
               sizes="sm"
               typeOFDate="endOf"
               radiusfull
               value={search?.[`dt_created_at:btwn[1]`]}
               onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[1]') : setSearch({ ...search, ['dt_created_at:btwn[1]']: value }))}
               // label="Дуусах огноо:"
               // className={fromEXCEL ? `` : 'custom_inp'}
               width={fromEXCEL ? `180px` : '150px'}
            />
         </DateFilterInp>
      )
   }

   // order_number
   // user_name


   return (
      <>
         {props.name && <Header headerAsset={props?.headerAsset} title={props.name} />}
         <Dialog title="Анхааруулга" open={alert} onCancel={(e) => setAlert(e)}>
            <StyledAlertEXCEL>
               <div className="title">Админ дээр харагдаж буй нийт тоогоор татна</div>
               <div className="alert_description">Эхлэх, дуусах өдөр болон статусаар шүүснийхээ дараагаар татах боломжтой</div>

               <div className="filters_par">
                  <FilteredComp2Date fromEXCEL={true} />
               </div>

               <div className="button_parent">
                  <div className="filters_par">
                     Нийт тоо: <span className="big"> {data?.data?.length ?? 0}</span>
                  </div>
                  <Button
                     disabled={!!data && data.data?.length === 0}
                     loading={excelLoading}
                     onClick={() => setDownload(true)}
                     // variant="secondary"
                     fullradius
                     icon={<RiFileExcel2Line />}
                  >
                     Татах
                  </Button>
               </div>
            </StyledAlertEXCEL>
         </Dialog>

         <Tabs
            items={[{ label: 'Бүгд', key: '' }, ...(StatusData.map((item) => ({ label: item.status_name, key: item.status_key }))?.filter((item) => staticKeys.includes(item.key)) ?? [])]}
            activeKey={search?.status ?? ''}
            onChange={(e) => {
               if (e === '') {
                  delete search?.status
                  setSearch(search)
                  return
               }
               setSearch({ ...search, status: e })
            }}
         />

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
               columnCacheKey="order"
               hideSearch
               additionalRight={
                  props.user_id ? null : (
                     <StyledTableFilter>
                        <Select
                           value={filter.type}
                           onChange={(value) => {
                              setFilter({ search: '', type: value })
                           }}
                           withCloseIcon
                           triggerClassName="custom_select one_line"
                           placeholder="Шүүх..."
                           onlyInp
                           options={[
                              { label: 'Хэрэглэгч нэрээр', value: 'user_name' },
                              { label: 'Захиалга дугаараар', value: 'order_number' },
                           ]}
                        />
                        <DebouncedInput
                           disabled={!filter.type}
                           value={filter.search}
                           width="200px"
                           onChange={(value) => {
                              setFilter((prev) => ({ ...prev, search: prev.type ? value : '' }))
                           }}
                           placeholder={filter.type === 'order_number' ? 'Захиалга дугаараар' : 'Хэрэглэгчийн нэрээр хайх...'}
                        />
                     </StyledTableFilter>
                  )
               }
               // searchValue=""
               // setSearch={(value) => {
               //    console.log(value, 'value')
               // }}
               hideAction
               headAction={
                  <StyledHeadButtons>
                     {/* <FilteredComp /> */}
                     <FilteredComp2Date />
                     <Button
                        disabled={!!data && data.data?.length === 0}
                        // loading={excelLoading}
                        onClick={() => setAlert(true)}
                        // sizes="sm"
                        variant="secondary"
                        fullradius
                        icon={<RiFileExcel2Line />}
                     >
                        Татах
                     </Button>

                     {/* <Button onClick={() => setIsOpen((prev) => !prev)} sizes="sm" variant="secondary" fullradius icon={<LuListFilter />}>
                        Шүүх
                        {Object.keys(search)?.length === 0 ? null : <StyledCount className="count">{Object.keys(search)?.length}</StyledCount>}
                     </Button> */}
                  </StyledHeadButtons>
               }
               loading={isLoading || statusLoading}
               columns={[
                  {
                     header: 'Төлөв',
                     accessorKey: 'status',
                     size: 180,
                     cell: ({ getValue }) => {
                        const foundType = listKeyAsset?.find((item) => item?.key === getValue())
                        return (
                           <TagActive danger={foundType?.danger} isActive={foundType?.isActive}>
                              {StatusData.find((item) => item.status_key === getValue())?.status_name ?? 'Алдаатай!'}
                           </TagActive>
                        )
                     },
                  },
                  ...columnDef,
               ]}
               data={data?.data ?? []}
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
               manualSorting
               sort={sort}
               setSort={setSort}
            />
         )}

         <Dialog drawer title="Захиалга шүүх" open={isOpen} onCancel={(e) => setIsOpen(e)} hideOverlay drawerplace="left">
            <StyledFilter>
               <div className="filter_body">
                  <div className="date_filter">
                     <Label label="Захиалга үүсгэсэн огноогоор шүүх" />
                     <div className="date_inputs">
                        <DatePicker
                           value={search?.[`dt_created_at:btwn[0]`]}
                           onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[0]') : setSearch({ ...search, ['dt_created_at:btwn[0]']: value }))}
                           label="Эхлэх огноо"
                        />
                        <BsArrowRight className="arrow" />
                        <DatePicker
                           value={search?.[`dt_created_at:btwn[1]`]}
                           onChange={(_, value) => (!value ? removeParam('dt_created_at:btwn[1]') : setSearch({ ...search, ['dt_created_at:btwn[1]']: value }))}
                           label="Дуусах огноо"
                        />
                     </div>
                  </div>
               </div>
               <div className={`footer ${Object.keys(search)?.length > 0 ? `footer_active` : ``}`}>
                  <Button disabled={Object.keys(search)?.length === 0} onClick={() => (setSearch({}), setIsOpen(false))} variant="default" fullradius sizes="sm">
                     Цэвэрлэх
                  </Button>
                  {Object.keys(search)?.length} - шүүлт хийгдсэн
               </div>
            </StyledFilter>
         </Dialog>
      </>
   )
}

export default OrderIndex

const StyledTableFilter = styled.div`
   display: flex;
   gap: 8px;
   align-items: center;
   .custom_select {
      border-radius: 50px;
      width: 260px;
      max-width: 260px;
   }
`

const StyledAlertEXCEL = styled.div`
   display: flex;
   flex-direction: column;
   gap: 10px;
   .title {
      font-size: ${(props) => props.theme.fs4};
      font-weight: 500;
   }
   .alert_description {
      font-size: ${(props) => props.theme.fs2};
      font-style: italic;
      color: ${(props) => props.theme.warnColor};
      line-height: 22px;
      margin-bottom: 22px;
   }
   .filters_par {
      display: flex;
      color: ${(props) => props.theme.mainColor};
      align-items: center;
      gap: 18px;
   }
   .button_parent {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
      .filters_par {
         display: flex;
         gap: 4px;
         .big {
            font-size: ${(props) => props.theme.fs3};
            font-weight: 600;
         }
      }
   }
`

// const FilterButtons = styled.div`
//    max-width: 200px;
//    width: max-content;
//    border-radius: 50px;
//    padding: 6px 10px;
//    border: 1px solid ${(props) => props.theme.borderColor};
//    background-color: ${(props) => props.theme.lightMainColor};
//    color: ${(props) => props.theme.mainColor};
//    position: relative;
//    display: flex;
//    align-items: center;
//    gap: 6px;
//    .custom_icon {
//       position: absolute;
//       right: -6px;
//       top: -40%;
//       opacity: 0;
//       scale: 0.5;
//       transition: all 0.2s ease;
//       cursor: pointer;
//       font-size: 20px;
//       color: red;
//       &:hover {
//          color: ${(props) => props.theme.dangerColor};
//       }
//    }
//    &:hover {
//       .custom_icon {
//          opacity: 1;
//          scale: 1;
//       }
//    }
// `

const StyledHeadButtons = styled.div`
   display: flex;
   align-items: center;
   gap: 18px;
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

// const StyledCount = styled.div`
//    color: ${(props) => props.theme.dangerColor};
//    font-weight: ${(props) => props.theme.fontSemiBold};
// `

const DateFilterInp = styled.div`
   display: flex;
   align-items: center;
   gap: 8px;
   // .custom_inp {
   //    display: flex;
   //    flex-direction: row;
   //    align-items: center;
   //    gap: 2px;
   //    .label {
   //       margin-bottom: 0;
   //    }
   // }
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

const StyledFilter = styled.div`
   height: 100dvh;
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
            display: flex;
            align-items: center;
            gap: 20px;
            .label {
               border-bottom: none;
               padding-bottom: 0px;
               margin-bottom: 8px;
            }
            .arrow {
               font-size: 36px;
               color: ${(props) => props.theme.lightTextColor};
            }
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

export const columnDef = [
   {
      header: 'Төлөх дүн',
      // accessorKey: 'pmnt_items_total',
      accessorKey: 'pmnt_full_amount',
      cell: ({ getValue, row }) => {
         // console.log(row.original, 'row-->')

         return (
            <StyledPrice>
               <span className="price">₮</span> {CommaPrice(getValue() ?? row?.original?.pmnt_total)}
            </StyledPrice>
         )
      },
      // enableHiding:false
   },
   {
      header: 'Төлбөр',
      accessorKey: 'is_paid',
      cell: ({ getValue }) => {
         return (
            <TagActive danger={!getValue()} isActive={getValue()}>
               {getValue() ? `Төлсөн` : `Төлөөгүй`}
            </TagActive>
         )
      },
   },
   {
      header: 'Огноо',
      accessorKey: 'dt_created_at',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Т / Төлсөн цаг',
      accessorKey: 'sdt_payment_success',
      cell: ({ getValue, row }) => {
         return row?.original?.is_paid ? formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ') : ''
      },
   },

   {
      header: 'Хаяг',
      accessorKey: 'addr_city',
      cell: ({ row }) => {
         const addList = ['addr_city', 'addr_district', 'addr_street_line_1', 'addr_street_line_2', 'addr_details']
         return (
            <TooltipWithTrigger
               content={addList.map((item, index) => {
                  return <span key={index}>{row.original?.[item] ?? ''}, </span>
               })}
            >
               <StyledLocation className="one_line">
                  {addList.map((item, index) => {
                     return <span key={index}>{row.original?.[item] ?? ''}, </span>
                  })}
               </StyledLocation>
            </TooltipWithTrigger>
         )
      },
      enableSorting: false,
   },
   {
      header: 'Хэрэглэгч',
      accessorKey: 'user_phone',
   },
   {
      header: 'Код',
      accessorKey: 'order_number',
      enableSorting: false,
   },
]

const StyledLocation = styled.div`
   height: 16px;
`

// const staticKeys = ['payment_pending', 'payment_success', 'canceled', 'out_for_delivery', 'delivered']

const listKeyAsset = [
   {
      key: 'payment_success',
      isActive: true,
   },
   {
      key: 'payment_pending',
   },
   {
      key: 'canceled',
      danger: true,
   },
   {
      key: 'out_for_delivery',
   },
   {
      key: 'delivered',
      isActive: true,
   },

   // enenees doosh er ni ashiglahgui

   {
      key: 'pending',
   },
   {
      key: 'order_confirmed',
   },

   {
      key: 'order_success',
      isActive: true,
   },
   {
      key: 'refunded',
      danger: true,
   },
   {
      key: 'declined',
      danger: true,
   },
   {
      key: 'awaiting_delivery',
   },
   {
      key: 'awaiting_pickup',
   },

   {
      key: 'disputed',
   },
]
