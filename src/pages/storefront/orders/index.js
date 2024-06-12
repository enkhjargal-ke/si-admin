import React, { useEffect, useState } from 'react'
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
import { Button, Table, TagActive, DatePicker, Label, Tabs, Dialog, TooltipWithTrigger } from 'components/custom'
// import { DebouncedInput } from 'components/custom/Table';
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
   const [alert, setAlert] = useState(false)
   const navigate = useNavigate()
   const [sort, setSort] = useState([initialSort])
   const [isOpen, setIsOpen] = useState(false)
   const [download, setDownload] = useState(false)
   const [search, setSearch, removeParam] = useCustomSearchParams({})
   const [pagination, setPagination] = useState(defaultpag);

   useEffect(() => {
      setSearch({ ...search, pageIndex: pagination.pageIndex, pageSize: pagination.pageSize })
   }, [pagination])

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   useEffect(() => {
      if (!search?.['dt_created_at:btwn[0]'] && !search?.['dt_created_at:btwn[1]']) {
         const currentDate = new Date()
         const pastDate = subDays(currentDate, 4)
         setSearch({
            ['dt_created_at:btwn[1]']: formatDateToCustomISO(endOfDay(currentDate))?.replace(' undefined', ''),
            ['dt_created_at:btwn[0]']: formatDateToCustomISO(startOfDay(pastDate))?.replace(' undefined', ''),
            status:'payment_success',
            pageIndex: 0,
            pageSize: 10
         })
      }else{
         setPagination({ ...pagination, pageIndex: parseInt(search.pageIndex), pageSize: parseInt(search.pageSize) })
      }
   }, [])

   useEffect(() => {
      if(search.status == 'payment_success'){
         setSort([{ id: 'sdt_payment_success', desc: true }])
         return
      }
      setSort([initialSort])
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
      queryKey: [
         qKey.order, 
         { 
            ...(search?.['dt_created_at:btwn[0]'] ? { ['dt_created_at:btwn[0]']: search?.['dt_created_at:btwn[0]'] } : {}),
            ...(search?.['dt_created_at:btwn[1]'] ? { ['dt_created_at:btwn[1]']: search?.['dt_created_at:btwn[1]'] } : {}),
            ...(search?.status ? { status: search.status } : {}), 
            ...pagination, 
            ...sort 
         }
      ],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order',
            fullResponse: true,
            // searchParams: {},
            searchParams: { 
               size: pagination?.pageSize, 
               page: pagination?.pageIndex + 1, 
               ...(search?.['dt_created_at:btwn[0]'] ? { ['dt_created_at:btwn[0]']: search?.['dt_created_at:btwn[0]'] } : {}),
               ...(search?.['dt_created_at:btwn[1]'] ? { ['dt_created_at:btwn[1]']: search?.['dt_created_at:btwn[1]'] } : {}),
               ...(search?.status ? { status: search.status } : {}), 
               ...convertSort(sort) },
         }),
      onSuccess: (resdata) => {
         if (resdata) {
            setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
         }
      },
   })

   const { isFetching: excelLoading } = useQuery({
      enabled: download,
      queryKey: [`${qKey.order}/excel`, { ['dt_created_at:btwn[0]']: search?.['dt_created_at:btwn[0]'], ['dt_created_at:btwn[1]']: search?.['dt_created_at:btwn[1]'], ...(search?.status ? { status: search.status } : {}), ...pagination, ...sort }],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'order/export',
            fullResponse: true,
            responseType: 'blob',
            searchParams: { ['dt_created_at:btwn[0]']: search?.['dt_created_at:btwn[0]'], ['dt_created_at:btwn[1]']: search?.['dt_created_at:btwn[1]'], ...(search?.status ? { status: search.status } : {}), ...convertSort(sort) },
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
      navigate(rowData.id)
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
               label="Эхлэх огноо:"
               typeOFDate="startOf"
               className={fromEXCEL ? `` : 'custom_inp'}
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
               label="Дуусах огноо:"
               className={fromEXCEL ? `` : 'custom_inp'}
               width={fromEXCEL ? `180px` : '150px'}
            />
         </DateFilterInp>
      )
   }
   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} />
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
                  setPagination(defaultpag)
                  return
               }
               setSearch({ ...search, status: e })
               setPagination(defaultpag)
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
               hideSearch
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

const columnDef = [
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
