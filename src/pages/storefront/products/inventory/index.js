import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from 'components/layouts/Header'
import { useMutation, useQuery } from '@tanstack/react-query'
import EmptyState from 'components/EmptyState'
import { Accordion, Skeleton, ImageHolder, Table, Dialog, Button, TagActive } from 'components/custom'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import { ProductAdd } from 'components/svgs/advanced'
import styled from 'styled-components'
import Action from './Action'
import { permissionKey } from 'components/PermissionWrapper'
import { RiFileExcel2Line } from 'react-icons/ri'
import Label from '../component/Label'
import messageAlert from 'utils/MessageAlert'
import { Loading } from 'components/custom/assets/svgs'

// import UseBardAi from 'components/UseBardAi';

const defaultpag = { pageSize: 10, pageIndex: 0 }

const inventoryFetchBody = {
   fullResponse: true,
   mainUrl: window.urls.product,
   url: 'inventory',
}

const Inventory = (props) => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   const [accordion, setAccordion] = useState(``)
   const [pagination, setPagination] = useState(defaultpag)
   const [download, setDownload] = useState(false)
   const [search, setSearch] = useState('')
   const [selected, setSelected] = useState({ isOpen: false, type: 'add', data: undefined });
   const [checkExcelData, setCheckExcelData] = useState(null)
   const [hasErrors, setHasErrors] = useState(false)
   const [excelData, setExcelData] = useState(null)

   //  const [search, setSearch] = useState('');

   const { data, isLoading, refetch } = useQuery({
      queryKey: [qKey.inventory, { ...pagination, search }], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            ...inventoryFetchBody,
            searchParams: {
               search: search,
               size: pagination?.pageSize,
               page: pagination?.pageIndex + 1,
               sort: 'createdAt:DESC',
            },
         }),
      onSuccess: (resdata) => {
         setAccordion(``)
         setPagination({
            pageSize: resdata.meta?.size,
            pageIndex: resdata.meta?.page - 1,
            total: resdata.meta?.itemCount,
         })
      },
   })

   const handleFileChange = (e) => {
      const file = e.target.files[0]
      if(file){
         const formData = new FormData()
         formData.append('file', file)
         formData.append('webId', storeid)
         setExcelData(formData)
         checkExcelImport(formData)
      }
   }

    const { isFetching: exportTemplate } = useQuery({
      enabled: download,
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'inventory/export',
            fullResponse: true,
            responseType: 'blob',
         }),
      onSuccess: (resdata) => {
         const url = URL.createObjectURL(new Blob([resdata], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }))
         const link = document.createElement('a')
         link.href = url
         link.setAttribute('download', 'Үлдэгдэл.xlsx')
         link.click()
         setDownload(false)
      },
   })

   const { mutate: checkExcelImport, isLoading: fileLoading } = useMutation({
      mutationFn: (formData) => request({
         mainUrl: window.urls.product,
         url: 'inventory/check-import',
         body: formData,
         method: 'POST',
         headers: {
            'Content-Type': 'multipart/form-data',
         }
      }),
      onSuccess: (resdata) => {
         if(resdata.length > 0){
            setCheckExcelData(resdata)
         }else{
            messageAlert('Хоосон excel файл эсвэл буруу template', 'warning')
         }
      }
   })

   const { mutate: discountImport, isLoading: uploading } = useMutation({
      mutationFn: (formData) => request({
         mainUrl: window.urls.product,
         url: 'inventory/import',
         body: formData,
         method: 'POST',
         headers: {
            'Content-Type': 'multipart/form-data',
         }
      }),
      onSuccess: () => {
         setSelected({ isOpen: false })
         setCheckExcelData(null)
         messageAlert('Амжилттай үлдэгдэл нэмлээ.')
         setTimeout(() => window.location.reload(), 500)
      }
   })

   useEffect(() => {
      if (checkExcelData && Array.isArray(checkExcelData)) {
        const filteredData = checkExcelData.filter(item => item.error)
        setHasErrors(filteredData.length > 0)
      }
    }, [checkExcelData])

   //  console.log(checkExcelData, "------>checkExcelData")

   //*** PRODUCT DETAIL DEER VARIANT NEMEHDEE DELETE HIIJ CHADAHGUI BN
   
   return (
      <>
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => setSelected({ isOpen: true, type: 'add' })} btntext="Excel Import"/>
         {/* isLoading ? (
            <Skeleton range={8} height="45px" styles="margin-bottom:4px;" />
         ) : */}
         {!search && data?.data?.length === 0 ? (
            <EmptyState icon={<ProductAdd />} action={() => navigate(`/webspaces/${storeid}/products/new`)} title="Анхны бүтээгдэхүүн үүсгэх" actionTitle={`Шинэ бүтээгдэхүүн`} />
         ) : (
            <Table
               protectedKey={permissionKey.ecom_product_update}
               asTable={
                  isLoading ? (
                     <Skeleton range={8} height="45px" styles="margin-bottom:4px;" />
                  ) : (
                     <Accordion
                        padding="0px"
                        value={accordion}
                        onValueChange={setAccordion}
                        opions={
                           data?.data?.map((item) => ({
                              id: item._id,
                              ...item._source,
                              title: (
                                 <CustomTrigger>
                                    <div className="label_main">
                                       <img src={item?._source?.image ?? ImageHolder} alt="img" /> {item?._source?.name}
                                    </div>
                                    <div className="count">{item?._source.stock}</div>
                                 </CustomTrigger>
                              ),
                              // content: <Variants data={item?._source?.variants??[]} />, {/* <Variants data={item?._source?.variants ?? []} /> */}
                              content: <Action data={item} setAccordion={setAccordion} refetch={refetch} />,
                           })) ?? []
                        }
                     />
                  )
               }
               hideHead
               isLoading={isLoading}
               setSearch={(val) => (setSearch(val), setPagination((prev) => ({ ...prev, pageIndex: 0 })))}
               searchValue={search}
               hideTable
               manualPagination
               pagination={pagination}
               setPagination={setPagination}
            />
         )}
         <Dialog title="Үлдэгдэлээ excel файлаар оруулах" width={1100} open={selected.isOpen} onCancel={() => {setSelected({ isOpen: false }), setCheckExcelData(null)}}>
            <ExcelImportStyles>
               {!checkExcelData ? 
                  <div className='body'>
                     <div className='parent'>
                        <Label className="label_v2" title="Excel Template татах" />
                        <Button
                           loading={exportTemplate}
                           fullradius
                           icon={<RiFileExcel2Line />}
                           onClick={() => setDownload(true)}
                        >
                           Татах
                        </Button>
                     </div>
                     <div className='line'></div>
                     <div className='parent'>
                        <Label className="label_v2" title="Excel файлаа шалгах" />
                        <div className={`upload-button ${fileLoading && `btn_loading`}`}>
                           {fileLoading && <Loading />}
                           <div className='file-input'>
                              <input
                                 type="file"
                                 id="file-input"
                                 className="file-input__input"
                                 accept=".xlsx"
                                 onChange={handleFileChange}
                              />
                              <label className="file-input__label" htmlFor="file-input">
                              <span>Upload file</span></label>
                           </div>
                        </div>
                     </div>
                  </div>
               : 
               <div className='wrapper'>
                  <Button disabled={hasErrors} onClick={() => discountImport(excelData)} loading={uploading} className="submit">Үлдэгдэл оруулах</Button>
                  <Table
                     columns={inventoryRef}
                     data={checkExcelData}
                  />
              </div>
               }
            </ExcelImportStyles>
         </Dialog>
      </>
   )
}

export default Inventory

const CustomTrigger = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   width: 100%;
   .count {
      color: ${(props) => props.theme.lightTextColor};
   }
   .label_main {
      display: flex;
      align-items: center;
      gap: 25px;
      img {
         border-radius: ${(props) => props.theme.halfBorderRadius};
         width: 30px;
         height: 30px;
         overflow: hidden;
         object-fit: cover;
         margin-left: 15px;
      }
   }
`

const ExcelImportStyles = styled.div`
.body{
   display: flex;
   width: 100%;
   gap: 15px;
   .parent{
      width: 50%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .upload-button{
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
         .file-input{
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
         @keyframes rotate{
            from {
               transform: rotate(0deg);
            }
            to {
               transform: rotate(360deg);
            }
         }
      }
   }
   .line{
      height: 60px;
      width: 1px;
      background: ${(props) => props.theme.borderColor};
   }
}
.wrapper{
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   position: relative;
   padding-bottom: 60px;
   & > div{
      width: 100%;
   }
   .submit{
      position: absolute !important;
      right: 0;
      bottom: 0;
   }
}
`

const inventoryRef = [
   {
      header: 'Бүтээгдэхүүний нэр',
      accessorKey: 'product.name',
      cell: ({ getValue }) => {
         return <span>{getValue()}</span>
      },
   },
   {
      header: 'Бүтээгдэхүүний сонголт',
      accessorKey: 'variant.options',
      cell: ({ row }) => {
         if(row.original.variant){
            const firstKey = Object.keys(row.original.variant.options)[0]
            return <span>{row.original.variant.options[firstKey]}</span>
         }
     },
   },
   {
      header: 'Үлдэгдэлээс үл хамаарах эсэх',
      accessorKey: 'product',
      cell: ({ row }) => {
         const canSupply = row.original.variant?.can_supply ?? row.original.product?.can_supply
         return <span>{canSupply ? 'Тийм' : 'Үгүй'}</span>
     },
   },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'variant.new_stock',
      cell: ({ row, getValue }) => {
         return <span>{getValue() ?? row.original.product?.new_stock}</span>
      },
   },
   {
      header: 'Алдаатай эсэх',
      accessorKey: 'error',
      cell: ({ row }) => {
         if(row.original.error)
            return <TagActive danger>{row.original.error}</TagActive>
      },
   },
]
