import React, { useEffect, useState } from 'react'
import Header from 'components/layouts/Header'
import request from 'utils/request'
import { useQuery, useMutation } from '@tanstack/react-query'
import { qKey } from 'utils/config/queryKeys'
import { Button, Dialog, Table, Tabs, TagActive } from 'components/custom'
import { CommaPrice } from 'utils/CellRenders'
import DeleteContent from 'components/DeleteContent'
import { useNavigate, useParams } from 'react-router-dom'
import { StyledPrice } from '..'
import { permissionKey } from 'components/PermissionWrapper'
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import { RiFileExcel2Line } from 'react-icons/ri'
import styled from 'styled-components'
import Label from '../component/Label'
import messageAlert from 'utils/MessageAlert'
import { Loading } from 'components/custom/assets/svgs'

const defaultpag = { pageSize: 10, pageIndex: 0 }

const discountTypes = [
   {
      label: 'Идэвхтэй',
      key: 'LIVE',
   },
   {
      label: 'Эхлээгүй',
      key: 'NOTSTARTED',
   },
   {
      label: 'Дууссан',
      key: 'EXPIRED',
   },
]

const initialSort = { id: 'startAt', desc: true }

const Discount = (props) => {
   const [confirm, setConfirm] = useState({ isOpen: false, id: '' })
   const navigate = useNavigate()
   const [search, setSearch] = useState('')
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', data: undefined })
   const [checkExcelData, setCheckExcelData] = useState(null)
   const [download, setDownload] = useState(false)
   const [sort, setSort] = useState([initialSort])
   const [hasErrors, setHasErrors] = useState(false)
   const [excelData, setExcelData] = useState(null)
   const { storeid } = useParams()

   const [current, setCurrent] = useState('LIVE')
   const [pagination, setPagination] = useState(defaultpag)

   const { isLoading, data, refetch, isRefetching } = useQuery({
      queryKey: [qKey.discount, JSON.stringify([pagination.pageSize, pagination.pageIndex, current, sort, search])],
      queryFn: () =>
         request({
            url: `discount`,
            fullResponse: true,
            mainUrl: window.urls.product,
            searchParams: { size: pagination?.pageSize, page: pagination?.pageIndex + 1, state: current, ...convertSort(sort), query: search },
         }),
      onSuccess: (resdata) => {
         setPagination({ pageSize: resdata.meta?.size, pageIndex: resdata.meta?.page - 1, total: resdata.meta?.itemCount })
      },
   })

   const { mutate, isLoading: updateLoad } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount/${body.id}`,
            method: 'delete',
            successAlert: true,
         }),
      onSuccess: () => {
         refetch()
         handle(false, 'delete')
      },
   })

   const { isFetching: exportTemplate } = useQuery({
      enabled: download,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'discount/export',
            fullResponse: true,
            responseType: 'blob',
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', 'Хямдрал.xlsx')
         link.click()
         setDownload(false)
      },
   })

   const { mutate: checkExcelImport, isLoading: fileLoading } = useMutation({
      mutationFn: (formData) =>
         request({
            mainUrl: window.urls.product,
            url: 'discount/check-import',
            body: formData,
            method: 'POST',
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         }),
      onSuccess: (resdata) => {
         if (resdata.length > 0) {
            setCheckExcelData(resdata)
         } else {
            messageAlert('Хоосон excel файл эсвэл буруу template', 'warning')
         }
      },
   })

   const { mutate: discountImport, isLoading: uploading } = useMutation({
      mutationFn: (formData) =>
         request({
            mainUrl: window.urls.product,
            url: 'discount/import',
            body: formData,
            method: 'POST',
            headers: {
               'Content-Type': 'multipart/form-data',
            },
         }),
      onSuccess: () => {
         setSelected({ isOpen: false })
         setCheckExcelData(null)
         messageAlert('Амжилттай хямдрал үүслээ.')
      },
   })

   const handleFileChange = (e) => {
      const file = e.target.files[0]
      if (file) {
         const formData = new FormData()
         formData.append('file', file)
         formData.append('webId', storeid)
         setExcelData(formData)
         checkExcelImport(formData)
      }
   }

   function convertSort(sortData) {
      if (sortData?.[0]) {
         return { sort: `${sortData?.[0].id}:${sortData?.[0].desc ? `desc` : `asc`}` }
      }
      return {}
   }

   const handle = (isOpen, type, data) => {
      if (type === 'delete') {
         setConfirm({ id: data?.id, isOpen: isOpen })
         return
      }
      navigate(type === 'add' ? `create` : data.id)
      // setSelectData({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
   }
   // ?number=100

   useEffect(() => {
      if (checkExcelData && Array.isArray(checkExcelData)) {
         const filteredData = checkExcelData.filter((item) => item.error)
         setHasErrors(filteredData.length > 0)
      }
   }, [checkExcelData])

   // console.log(checkExcelData, '--------->checkExcelData')

   return (
      <>
         <Header
            protectedKey={permissionKey.ecom_discount_create}
            headerAsset={props?.headerAsset}
            onClick={() => handle(true, 'add', {})}
            title={props.name}
            headAction={<Button onClick={() => setSelected({ isOpen: true, type: 'add' })}>Excel Import</Button>}
         />

         <Tabs
            items={discountTypes}
            activeKey={current}
            onChange={(e) => {
               setCurrent(e)
            }}
         />

         <Table
            loading={isLoading || isRefetching}
            columns={columnDef}
            action={handle}
            data={data?.data?.map((item) => ({ id: item?._id, ...item?._source }))}
            manualPagination
            // hideSearch
            pagination={pagination}
            searchValue={search}
            setSearch={setSearch}
            setPagination={setPagination}
            manualSorting
            sort={sort}
            setSort={setSort}
            searchPlaceHolder="Нэрээр хайх..."
         />

         <Dialog padding={`25px 25px`} width={600} title={props.name} open={confirm.isOpen} onCancel={() => setConfirm((prev) => ({ ...prev, isOpen: false }))}>
            <DeleteContent
               protectedKey={permissionKey.ecom_product_delete}
               handle={() => mutate({ id: confirm.id })}
               modal={(e) => setConfirm({ id: '', isOpen: e })}
               isLoading={updateLoad}
            />
         </Dialog>

         <Dialog
            title="Excel файлаар хямдрал үүсгэх"
            width={1100}
            open={selected.isOpen}
            onCancel={() => {
               setSelected({ isOpen: false }), setCheckExcelData(null)
            }}
         >
            <ExcelImportStyles>
               {!checkExcelData ? (
                  <div className="body">
                     <div className="parent">
                        <Label className="label_v2" title="Excel Template татах" />
                        <Button loading={exportTemplate} fullradius icon={<RiFileExcel2Line />} onClick={() => setDownload(true)}>
                           Татах
                        </Button>
                     </div>
                     <div className="line"></div>
                     <div className="parent">
                        <Label className="label_v2" title="Excel файлаа шалгах" />
                        <div className={`upload-button ${fileLoading && `btn_loading`}`}>
                           {fileLoading && <Loading />}
                           <div className="file-input">
                              <input type="file" id="file-input" className="file-input__input" accept=".xlsx" onChange={handleFileChange} />
                              <label className="file-input__label" htmlFor="file-input">
                                 <span>Upload file</span>
                              </label>
                           </div>
                        </div>
                     </div>
                  </div>
               ) : (
                  <div className="wrapper">
                     <Button disabled={hasErrors} onClick={() => discountImport(excelData)} loading={uploading} className="submit">
                        Хямдрал оруулах
                     </Button>
                     <Table columns={discountColumnDef} data={checkExcelData} />
                  </div>
               )}
            </ExcelImportStyles>
         </Dialog>
      </>
   )
}

export default Discount

const ExcelImportStyles = styled.div`
   .body {
      display: flex;
      width: 100%;
      gap: 15px;
      .parent {
         width: 50%;
         display: flex;
         flex-direction: column;
         justify-content: center;
         align-items: center;
         .upload-button {
            display: flex;
            border: 1px solid ${(props) => props.theme.borderColor};
            border-radius: 50px;
            background-color: ${(props) => props.theme.boxBackground};
            align-items: center;
            padding: 0px 14px;
            gap: 10px;
            &:hover {
               opacity: 0.8;
               background-color: ${(props) => props.theme.bgHover};
            }
            .file-input {
               .file-input__input {
                  width: 0.1px;
                  height: 0.1px;
                  opacity: 0;
                  overflow: hidden;
                  position: absolute;
                  z-index: -1;
               }
               .file-input__label {
                  cursor: pointer;
                  display: inline-flex;
                  align-items: center;
                  color: ${(props) => props.theme.mainColor};
                  height: 34px;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                  overflow: hidden;
                  max-width: 100%;
               }
            }
            svg {
               fill: ${(props) => props.theme.mainColor};
               color: ${(props) => props.theme.mainColor};
               width: 15px;
               height: 15px;
               font-size: 18px;
            }
            &.btn_loading {
               opacity: 0.6;
               cursor: not-allowed !important;
               svg {
                  font-size: 16px;
                  animation: rotate 0.7s linear infinite;
               }
               &:hover {
                  opacity: 0.6;
               }
            }
            @keyframes rotate {
               from {
                  transform: rotate(0deg);
               }
               to {
                  transform: rotate(360deg);
               }
            }
         }
      }
      .line {
         height: 60px;
         width: 1px;
         background: ${(props) => props.theme.borderColor};
      }
   }
   .wrapper {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: relative;
      padding-bottom: 60px;
      & > div {
         width: 100%;
      }
      .submit {
         position: absolute !important;
         right: 0;
         bottom: 0;
      }
   }
`

const columnDef = [
   {
      header: 'Хуудасны нэр',
      accessorKey: 'name',
      enableSorting: false,
   },
   {
      header: 'Тайлбар',
      accessorKey: 'description',
      enableSorting: false,
   },
   {
      header: 'Хөнгөлөлтийн дүн',
      accessorKey: 'amount',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price">₮</span>
            </StyledPrice>
         )
      },
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'startAt',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'endAt',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Бүтээгдэхүүний тоо',
      accessorKey: 'productIds',
      cell: ({ row }) => {
         return <TagActive>{row.original?.productIds?.length}</TagActive>
      },
      enableSorting: false,
   },
]

const discountColumnDef = [
   {
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'product_found.name',
      cell: ({ row }) => {
         return <span>{row.original?.product_found?.name}</span>
      },
   },
   {
      header: 'Хөнгөлөлтийн дүн',
      accessorKey: 'discount_amount',
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price">₮</span>
            </StyledPrice>
         )
      },
   },
   {
      header: 'Эхлэх огноо',
      accessorKey: 'start_date',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Дуусах огноо',
      accessorKey: 'end_date',
      cell: ({ getValue }) => {
         return formatDateToCustomISO(new Date(getValue()))?.slice(0, 16)?.replace('T', ' / ')
      },
   },
   {
      header: 'Үндсэн үнэ',
      accessorKey: 'product_found-->price',
      cell: ({ row }) => {
         return (
            <StyledPrice>
               {CommaPrice(row?.original?.product_found?.price)} <span className="price">₮</span>
            </StyledPrice>
         )
      },
   },
   {
      header: 'Хөнгөлөлтийн дараах үнэ',
      accessorKey: 'product_found.newSellingPrice',
      cell: ({ row }) => {
         return (
            <StyledPrice>
               {CommaPrice(row.original?.product_found?.newSellingPrice)} <span className="price">₮</span>
            </StyledPrice>
         )
      },
   },
   {
      header: 'Алдаатай эсэх',
      accessorKey: 'error',
      cell: ({ row }) => {
         if (row?.original?.error) return <TagActive danger>{row?.original?.error}</TagActive>
      },
   },
]
